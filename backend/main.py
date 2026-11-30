import os
from pathlib import Path

import resend
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator
from fastapi.responses import StreamingResponse

load_dotenv(Path(__file__).resolve().parent / ".env")

from app.services.ai_service import get_ai_response_stream

# Initialize Resend with its API key.
resend.api_key = os.getenv("RESEND_API_KEY")

app = FastAPI()

# --- MIDDLEWARE ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "https://mindcare-apllication.web.app",
        "https://mindcare-apllication.firebaseapp.com",
        "https://gtkk98.github.io",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- 1. DEFINE ALL MODELS FIRST ---
class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=2000)

    @field_validator("message")
    @classmethod
    def message_must_not_be_blank(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Message cannot be blank")
        return value

class ContactRequest(BaseModel):
    name: str
    email: str  # <--- Changed this from EmailStr to str
    message: str

# --- 2. DEFINE ALL ROUTES SECOND ---

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.post("/api/chat")
async def chat(request: ChatRequest):
    if not os.getenv("AI_API_KEY"):
        raise HTTPException(status_code=503, detail="Chat service is not configured")

    return StreamingResponse(
        get_ai_response_stream(request.message), 
        media_type="text/plain"
    )
@app.post("/api/contact")
async def contact_form(request: ContactRequest):
    try:
        params = {
            "from": "Portfolio Contact <onboarding@resend.dev>",
            "to": os.getenv("NOTIFICATION_EMAIL"),
            "subject": f"New Portfolio Message from {request.name}",
            "html": f"""
                <h3>New Message from Portfolio Form</h3>
                <p><strong>Name:</strong> {request.name}</p>
                <p><strong>Email:</strong> {request.email}</p>
                <p><strong>Message:</strong> {request.message}</p>
            """
        }
        
        resend.Emails.send(params)
        return {"status": "success", "message": "Email sent successfully!"}
        
    except Exception as e:
        return {"status": "error", "message": str(e)}
