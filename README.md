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

⚙️ Installation & Setup
1. Backend Setup
Navigate to the backend directory:

Bash
cd backend
Create and activate a Python virtual environment:

Bash
# On Windows:
py -3.11 -m venv venv
.\venv\Scripts\activate
# On macOS/Linux:
python3.11 -m venv venv
source venv/bin/activate
Install dependencies:

Bash
pip install -r requirements.txt
Create a .env file in the root of the /backend folder and add your free Google AI Studio key:

Plaintext
AI_API_KEY=your_gemini_api_key_here
Spin up the development server:

Bash
uvicorn main:app --reload --port 8002
2. Frontend Setup
Navigate to your frontend directory (adjust according to your structure):

Bash
cd ../frontend
Install npm packages:

Bash
npm install
Start the Vite/React development server:

Bash
npm run dev

The Vite development server proxies `/api` requests to the backend at `http://127.0.0.1:8002`.

For Firebase Hosting, the backend must be deployed to a public HTTPS URL. Create `frontend/.env.production.local` with that service URL before building and deploying:

```text
VITE_API_URL=https://your-backend-service-url
```

Then run `npm run build` and deploy the `frontend` directory with Firebase Hosting. The backend CORS origins must include the Firebase Hosting domain.

## GitHub Pages Deployment

Push changes to `main` to build and deploy the frontend through `.github/workflows/deploy-pages.yml`. The site will be published at `https://gtkk98.github.io/Tk98/` after GitHub Pages is enabled with **GitHub Actions** as its publishing source in the repository settings.

If GitHub reports that Pages is not enabled, add a fine-grained personal access token as the repository Actions secret `PAGES_ENABLEMENT_TOKEN`, with **Pages: Read and write** access for this repository. The workflow uses this token only to enable the Pages site; once enabled, normal deployments use `GITHUB_TOKEN`.

The chatbot also needs a publicly reachable backend. Add a repository Actions variable named `VITE_API_URL` with the backend's HTTPS origin under **Settings → Secrets and variables → Actions → Variables**. Do not put API keys in this frontend variable; browser code is public. If `VITE_API_URL` is unset, the deployed site displays a backend configuration message instead of calling localhost.
🔒 Security & Best Practices
Environment Separation: API credentials and secret tokens are strictly maintained inside the .env context layer and kept out of public version control via .gitignore.

Resource Optimization: The backend leverages native non-blocking async operations (client.aio) alongside target output token caps (max_output_tokens=150) to provide high execution speeds on a zero-dollar runtime footprint.
