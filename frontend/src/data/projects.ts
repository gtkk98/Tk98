export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[]; // ['React', 'Python', etc.]
  image: string;
  github: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "RAG AI Agent",
    description: "Production-ready RAG AI Agent built with Python, LlamaIndex, OpenAI, Qdrant, Inngest, FastAPI, and Streamlit for intelligent document Q&A with citations and background indexing.",
    tags: ["Python 3.12", "FastAPI", "OpenAI gpt-4o-mini", "OpenAI text-embedding-3-large", "Docker"],
    image: "/project2.jpg",
    github: "https://github.com/gtkk98/rag-ai-agent"
  },
  {
    id: 2,
    title: "LexiFlow AI Article Writer",
    description: "A tool that takes a single prompt and generates structured 2,000-word articles.",
    tags: ["Python", "FastAPI", "AI", "React", "TailwindCSS",],
    image: "/project1.jpg",
    github: "https://github.com/gtkk98/Long-Form-AI-Article-SEO-Writer"
  },
  {
    id: 3,
    title: "Predictive Maintenance & Asset Anomaly Detection Platform",
    description: "Predictive Maintenance & Asset Anomaly Detection Platform | ML-powered equipment failure prediction using XGBoost, FastAPI, React, Docker, and GitHub Actions CI/CD.",
    tags: ["Python 3.12", "React 19", "Python", "FastAPI", "Docker", "GitHub Actions", "GHCR"],
    image: "/project2.jpg",
    github: "https://github.com/gtkk98/predictive-maintenance-platform"
  },
  {
    id: 4,
    title: "Inventory & Demand Forecasting System",
    description: "An end-to-end ML project that forecasts retail product demand from historical sales and turns demand statistics into inventory replenishment recommendations.",
    tags: ["Python 3.14+", "scikit-learn", "XGBoost", "Python", "Streamlit", "Docker", "Git, GitHub"],
    image: "/project2.jpg",
    github: "https://github.com/gtkk98/predictive-maintenance-platform"
  },
];