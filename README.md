# Tk98 Portfolio Website

A modern, responsive personal portfolio featuring section-specific animations and an animated AI robot welcome popup. The site uses a React frontend and a FastAPI contact backend.

---

## 🚀 Key Features

* **Animated welcome popup:** A motion-enabled robot greets visitors and shows an online status.
* **Editorial portfolio:** Five scroll-linked sections with matching animated visual themes.
* **Responsive UI:** Built with React, Tailwind CSS, and Motion.
* **Contact backend:** FastAPI sends contact form messages through Resend.

---

## 🛠️ Tech Stack

### Frontend
* **Framework:** React (TypeScript)
* **Styling:** Tailwind CSS
* **Animations:** Motion (Framer Motion)
* **Icons:** React Icons

### Backend
* **Framework:** Python / FastAPI
* **Email Integration:** Resend
* **Server:** Uvicorn (Asynchronous Server Gateway Interface)

---

## 📁 Repository Structure

```text
Tk98/
├── backend/
│   ├── main.py                 # FastAPI contact endpoint and CORS middleware
│   ├── .env                    # System environment keys (Ignored by Git)
│   └── requirements.txt        # Python backend dependencies
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── AIGreetingPopup.tsx # Animated welcome popup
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
Create a .env file in the root of the /backend folder with your Resend configuration:

Plaintext
RESEND_API_KEY=your_resend_api_key_here
NOTIFICATION_EMAIL=you@example.com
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

Then run `npm run build` and deploy the `frontend` directory with Firebase Hosting if needed.

## GitHub Pages Deployment

Push changes to `main` to build and deploy the frontend through `.github/workflows/deploy-pages.yml`. The site will be published at `https://gtkk98.github.io/Tk98/` after GitHub Pages is enabled with **GitHub Actions** as its publishing source in the repository settings.

If GitHub reports that Pages is not enabled, add a fine-grained personal access token as the repository Actions secret `PAGES_ENABLEMENT_TOKEN`, with **Pages: Read and write** access for this repository. The workflow uses this token only to enable the Pages site; once enabled, normal deployments use `GITHUB_TOKEN`.

🔒 Security & Best Practices
Environment Separation: API credentials and secret tokens are strictly maintained inside the .env context layer and kept out of public version control via .gitignore.
