from telegram import Update
from telegram.ext import Application, CommandHandler, MessageHandler, filters, ContextTypes
from app.llm_factory import get_llm
from app.routes.agent_routes import get_agent_by_id # your function
import os
from dotenv import load_dotenv

load_dotenv()

BOT_TOKEN = os.getenv("TELEGRAM_BOT_TOKEN")

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    args = context.args

    if args:
        agent_id = args[0]
        context.user_data["agent_id"] = agent_id

        await update.message.reply_text(
            f"Connected to agent {agent_id}. Ask me anything!"
        )
    else:
        await update.message.reply_text("No agent selected.")

async def handle_message(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user_text = update.message.text
    agent_id = context.user_data.get("agent_id")

    if not agent_id:
        await update.message.reply_text("Please start with an agent.")
        return

    agent = get_agent_by_id(agent_id)

    llm = get_llm(agent.model)

    response = llm.invoke(
        agent.system_prompt + "\nUser: " + user_text
    )

    await update.message.reply_text(response.content)


def run_bot():
    app = Application.builder().token(BOT_TOKEN).build()

    app.add_handler(CommandHandler("start", start))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_message))

    app.run_polling()