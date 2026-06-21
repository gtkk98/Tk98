# Tk98 Portfolio Website

A modern, responsive personal portfolio website featuring a custom, real-time streaming AI chatbot assistant. The platform is designed with a decoupled architecture, leveraging a blazing-fast FastAPI backend and a dynamic React frontend.

---

## 🚀 Key Features

* **Real-Time Streaming AI Assistant:** A custom chatbot driven by the Google Gemini 2.5 Flash SDK that streams answers word-for-word using asynchronous chunking via FastAPI's `StreamingResponse`.
* **Grounded AI Knowledge Base:** The chatbot is securely pre-programmed with a specific portfolio context regarding Tk98's professional background, skill sets, projects, and contact info.
* **Modern UI/UX:** Built with React, Tailwind CSS, and `motion` (Framer Motion) for buttery-smooth animations and transition elements.
* **Auto-Scrolling Chat Window:** A custom-hook structure that automatically pins the chat interface down as new text tokens streaming from the server arrive.

---

## 🛠️ Tech Stack

### Frontend
* **Framework:** React (TypeScript)
* **Styling:** Tailwind CSS
* **Animations:** Motion (Framer Motion)
* **Icons:** React Icons

### Backend
* **Framework:** Python / FastAPI
* **AI Integration:** Google GenAI SDK (Gemini 2.5 Flash)
* **Server:** Uvicorn (Asynchronous Server Gateway Interface)

---

## 📁 Repository Structure

```text
Tk98/
├── backend/
│   ├── app/
│   │   └── services/
│   │       └── ai_service.py   # Gemini API configuration and streaming logic
│   ├── main.py                 # FastAPI routing, schemas, and CORS middleware
│   ├── .env                    # System environment keys (Ignored by Git)
│   └── requirements.txt        # Python backend dependencies
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── ChatBot.tsx     # Chat interface & ReadableStream reader UI
    │   └── App.tsx             # Main application entry point
