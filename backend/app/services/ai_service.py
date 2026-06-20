import os
import httpx
from dotenv import load_dotenv

load_dotenv()

async def get_ai_response(user_message: str):
    api_key = os.getenv("AI_API_KEY")
    
    async with httpx.AsyncClient() as client:
        response = await client.post(
            "https://api.openai.com/v1/chat/completions",
            headers={"Authorization": f"Bearer {api_key}"},
            json={
                "model": "gpt-3.5-turbo",
                "messages": [{"role": "system", "content": "You are Tk98's professional AI assistant."}, 
                             {"role": "user", "content": user_message}]
            }
        )
        return response.json()