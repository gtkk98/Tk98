import os
from pathlib import Path

import resend
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

load_dotenv(Path(__file__).resolve().parent / ".env")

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
class ContactRequest(BaseModel):
    name: str
    email: str  # <--- Changed this from EmailStr to str
    message: str

# --- 2. DEFINE ALL ROUTES SECOND ---

@app.get("/health")
async def health():
    return {"status": "ok"}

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
