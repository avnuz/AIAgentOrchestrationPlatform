from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.llm_factory import get_llm

router = APIRouter()

@router.websocket("/ws/chat/{session_id}")
async def chat(websocket: WebSocket, session_id: str):
    await websocket.accept()

    print("WebSocket connected:", session_id)

    try:
        while True:

            data = await websocket.receive_json()

            message = data.get("message")
            model = data.get("model")
            system_prompt = data.get("system_prompt")

            #get correct model dynamically
            llm = get_llm(model)

            response = llm.invoke(message)

            await websocket.send_json({
                "response": response.content
            })

    except WebSocketDisconnect:
        print("Client disconnected")