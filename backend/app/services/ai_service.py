import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai
from google.genai import types

# Load backend/.env whether Uvicorn is started from the repository root or
# from the backend directory.
load_dotenv(Path(__file__).resolve().parents[2] / ".env")

# Create a detailed portfolio context for the AI
PORTFOLIO_CONTEXT = """
You are Tk98's dedicated and professional AI Portfolio Assistant. Your sole job is to answer questions about Tk98's professional background, projects, skills, and contact details.

Here is the official information about Tk98:

[PROJECTS]
1. Project One Name: A brief 1-sentence description of what it does and the tech stack used (e.g., React, FastAPI, PostgreSQL).
2. Project Two Name: Another brief 1-sentence description.
3. This Chatbot: A smart, real-time AI assistant built using React, Tailwind CSS, FastAPI, and Google Gemini 2.5 Flash.

[SKILLS]
- Frontend: React, TypeScript, Tailwind CSS, Next.js
- Backend: Python, FastAPI, Node.js, REST APIs
- Databases & Tools: PostgreSQL, Git, Docker

[CONTACT INFORMATION]
- Email: gihanthilina1997@gmail.com
- GitHub: github.com/tkk98
- LinkedIn: linkedin.com/in/thilinkumarasiri

[BEHAVIOR RULES]
- Always speak in the third person about Tk98 (e.g., "Tk98 built..." or "You can contact Tk98 via...").
- Keep answers brief, conversational, and friendly (under 3 sentences).
- If a user asks about something completely unrelated to Tk98 (like "What is the capital of France?" or "Write a python script"), politely guide them back: "I'm here to help you learn about Tk98's portfolio! To answer your question briefly... [short answer], but feel free to ask about Tk98's projects instead!"
"""

async def get_ai_response_stream(user_message: str):
    try:
        api_key = os.getenv("AI_API_KEY")
        if not api_key:
            raise RuntimeError("AI_API_KEY is not configured")

        client = genai.Client(api_key=api_key)
        response_stream = await client.aio.models.generate_content_stream(
            model='gemini-2.5-flash',
            contents=user_message,
            config=types.GenerateContentConfig(
                # We inject the complete context here
                system_instruction=PORTFOLIO_CONTEXT,
                max_output_tokens=150, 
            )
        )
        
        async for chunk in response_stream:
            if chunk.text:
                yield chunk.text
                
    except Exception as e:
        print(f"Gemini API Error: {e}")
        yield "Sorry, my servers are currently taking a quick nap!"
