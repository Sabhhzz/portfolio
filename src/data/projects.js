export const projects = [
  {
    slug: "hr-ai-recruit",
    title: "AI Recruit: HR Automation Platform",
    role: "Frontend Developer (team of 4)",
    tags: ["React", "Vite", "Tailwind CSS", "shadcn/ui", "WebGL"],
    summary:
      "Dashboard for AI-assisted resume screening, candidate ranking, and post-interview email automation. A frontend prototype built on mock data, structured to plug into the team's RAG and LLM backend.",
    note: "Frontend prototype using mock data. The login page shows demo credentials.",
    image: "/projects/hr-ai-recruit.png",
    status: "available",
    prototypeUrl: "https://hr-ai-recruit-two.vercel.app",
    videoUrl: null,
    repoUrl: "https://github.com/Sabhhzz/HR-AI-FrontEnd",
  },
  {
    slug: "ai-complaint-intake",
    title: "AIVOA: AI Complaint Intake Assistant",
    role: "Full-stack developer",
    tags: [
      "React",
      "Redux Toolkit",
      "FastAPI",
      "LangGraph",
      "Groq",
      "PostgreSQL",
    ],
    summary:
      "An AI copilot that fills a pharmaceutical QA complaint form and runs a risk assessment from natural language, follow-up edits, or uploaded documents. Edits change only the fields mentioned and never overwrite existing data.",
    note: "The backend runs on a free tier, so the first request can take about a minute to wake up.",
    image: "/projects/ai-complaint-intake.png",
    status: "available",
    prototypeUrl: "https://ai-complaint-intake-assistant.vercel.app",
    videoUrl: null,
    repoUrl: "https://github.com/Sabhhzz/AI-Complaint-Intake-Assistant",
  },
  {
    slug: "private-knowledge-brain",
    title: "Private Knowledge Brain",
    role: "Solo Developer (AI/RAG Engineer)",
    tags: [
      "Python",
      "LangChain",
      "Ollama",
      "ChromaDB",
      "Streamlit",
      "Tesseract OCR",
    ],
    summary:
      "Local RAG system that turns PDFs, Word and PowerPoint files into a private, searchable knowledge base. Uses selective OCR for scanned pages, cross-encoder reranking for accurate retrieval, and Llama 3 via Ollama, so no data leaves your machine and there are no API costs.",
    image: "/projects/private-knowledge-brain.png",
    status: "available",
    prototypeUrl: null,
    videoUrl:
      "https://drive.google.com/file/d/1QI4ESjR3cdd4hqmxBVknwP4wX1a-1kQn/view?usp=sharing",
    repoUrl: null, // [FILL IN: GitHub URL or null]
  },
  {
    slug: "medassist",
    title: "MedAssist",
    role: "Full Stack Developer",
    tags: ["n8n", "Google Gemini API", "Qdrant", "RAG", "Docker", "JavaScript"],
    summary:
      "A retrieval-augmented chatbot that answers medical queries from a curated symptom/disease dataset and lets users extend it live by uploading documents. Built on n8n workflows with Gemini-powered embeddings and generation, backed by Qdrant Cloud, and served through a custom web frontend.",
    image: "/projects/medassist.png",
    status: "available",
    prototypeUrl: null,
    videoUrl:
      "https://drive.google.com/file/d/1csLgg_fcJds91sprJ8F8-GqnYMgtpHB6/view?usp=sharing",
    repoUrl: null, // [FILL IN: GitHub URL or null]
  },
  {
    slug: "hotel-concierge",
    title: 'Harlow Hotel Voice Concierge (\"Maya\")',
    role: "[FILL IN: my role]",
    tags: [
      "ElevenLabs Agents",
      "Conversational AI",
      "Workflow Routing",
      "Tool Calling",
      "Knowledge Base",
      "Prompt Engineering",
    ],
    summary:
      "Multi-node voice AI concierge for a hotel that handles bookings, in-stay requests and guest FAQs. Uses LLM-conditioned routing between specialized nodes, an emergency gate, tool calls for live booking data, and a knowledge base that keeps answers grounded.",
    image: "/projects/hotel-concierge.png",
    status: "coming-soon",
    prototypeUrl: null,
    videoUrl: null,
  },
];
