from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.services.ai_service import get_ai_response
from pydantic import BaseModel

app = FastAPI(
    title = "TK98 Portfolio - AI Powered",
    description= "Backend for AI Chatbot and Portfolio services",
    version = "1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", # Keep local for testing
        "https://mindcare-apllication.web.app"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatResquest(BaseModel):
    message: str

@app.get("/api/chat")
async def chat(response: ChatResquest):
    response = await get_ai_response(request.message)
    return {"reply": response['choices'][0]['message']['content']}