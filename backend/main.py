from fastapi import FastAPI

app = FastAPI(
    title = "TK98 Portfolio - AI Powered",
    description= "Backend for AI Chatbot and Portfolio services",
    version = "1.0.0"
)

@app.get("/api/health")
async def health_check():
    return {"status": "success", "message": "Backend is running!"}