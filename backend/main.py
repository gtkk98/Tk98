import os
import resend
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel # Assuming you still have this!
from fastapi.responses import StreamingResponse
from app.services.ai_service import get_ai_response_stream

# Initialize resend with your API key
resend.api_key = os.getenv("RESEND_API_KEY")

app = FastAPI()

# --- MIDDLEWARE ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173", 
        "https://mindcare-apllication.web.app" 
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- 1. DEFINE ALL MODELS FIRST ---
class ChatRequest(BaseModel):
    message: str

class ContactRequest(BaseModel):
    name: str
    email: str  # <--- Changed this from EmailStr to str
    message: str

# --- 2. DEFINE ALL ROUTES SECOND ---

@app.post("/api/chat")
async def chat(request: ChatRequest):
    # We pass the generator directly into the StreamingResponse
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