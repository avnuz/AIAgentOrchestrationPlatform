from langchain_openai import ChatOpenAI
from langchain_anthropic import ChatAnthropic
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_groq import ChatGroq
import os
from dotenv import load_dotenv

load_dotenv()
GRQO_API_KEY = os.getenv("GRQO_API_KEY")



def get_llm(model: str):
  
    
    if model.startswith("gpt"):
        return ChatOpenAI(
            model=model,
            temperature=0.7
        )


    if model.startswith("claude"):
        return ChatAnthropic(
            model=model,
            temperature=0.7
        )

  
    if model.startswith("gemini"):
        return ChatGoogleGenerativeAI(
            model=model,
            temperature=0.7
        )
    
    if "llama" in model or "mixtral" in model:
        return ChatGroq(
            model=model,
            temperature=0.7,
            api_key = GRQO_API_KEY
            
        )

    raise ValueError(f"Unsupported model: {model}")