from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.services.ai_service import get_ai_response
from pydantic import BaseModel
import os
import resend
from pydantic import BaseModel, EmailStr

app = FastAPI(
    title = "TK98 Portfolio - AI Powered",
    description= "Backend for AI Chatbot and Portfolio services",
    version = "1.0.0"
)

resend.api_key = os.getenv("RESEND_API_KEY")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", # Keep local for testing
        "https://mindcare-apllication.web.app"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatResquest(BaseModel):
    name: str
    email: EmailStr
    message: str

@app.get("/api/chat")
async def chat(response: ChatResquest):
    response = await get_ai_response(request.message)
    return {"reply": response['choices'][0]['message']['content']}

@app.post("/api/contact")
async def contact_form(request: ContactRequest):
    try:
        # Send email via Resend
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