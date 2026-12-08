export const projects = [
  {
    id: 1,
    number: "01 / 03",
    title: "Synapse AI — Agentic Chatbot",
    date: "December 2025",
    description:
      "A full-stack agentic chatbot built on LangGraph, with 10 tools, a bounded self-evaluation loop, real-time token streaming, persistent memory and secure authentication.",
    highlights: [
      "LangGraph agent with 10 tools including web search, RAG, weather and stock prices",
      "SQLite checkpoint memory with rolling summarization; SSE token streaming with stop generation",
      "Bounded self-evaluation loop checks whether tool evidence is sufficient before answering, with hard limits on evaluations and tool calls",
      "Web search ranking pipeline with semantic + keyword scoring, de-duplication and freshness-based caching",
      "Authentication with bcrypt, JWT cookies & email OTP; voice chat and PDF, DOCX & image uploads",
      "Backend covered by 100+ pytest tests; React.js frontend on Vercel, Dockerized backend on Hugging Face Spaces",
    ],
    tech: ["Python", "FastAPI", "LangGraph", "Groq", "gpt-oss-120b / 20b", "Qwen", "FAISS", "SQLite", "React.js", "Docker"],
    github: "https://github.com/Devamsingh09/SynapseAI",
    demo: "https://synapse-ai-orcin.vercel.app/",
    hasDemo: true,
  },
  {
    id: 2,
    number: "02 / 03",
    title: "AI Powered SQL-Agent",
    date: "February 2026",
    description:
      "A natural language-to-SQL agent that empowers non-technical users to query any CSV dataset in plain English through a robust 4-node LangGraph pipeline. Zero SQL knowledge required.",
    highlights: [
      "Engineered a 4-node LangGraph pipeline: generate → validate → execute → summarize",
      "Read-only safety enforced at 3 levels — LLM prompt, validation node & retry logic — with auto-retry up to 3×",
      "One-click dataset profiling via ydata-profiling with downloadable HTML reports",
      "Dockerized with Supervisor (FastAPI + Streamlit in one container); deployed on Render + Streamlit Cloud",
    ],
    tech: ["Python", "LangGraph", "Groq Llama 3.3-70B", "FastAPI", "Streamlit", "SQLite", "Docker", "Render"],
    github: "https://github.com/Devamsingh09/sql_agent",
    demo: "https://aisqlagent.streamlit.app/",
    hasDemo: true,
  },
  {
    id: 3,
    number: "03 / 03",
    title: "Sentiment Analysis App",
    date: "January 2025",
    description:
      "A deep learning-powered sentiment prediction system using a custom multi-layer LSTM trained on a vocabulary of 10,000 tokens — outperforming classical ML baselines significantly.",
    highlights: [
      "Designed and trained a multi-layer LSTM with 10,000-token vocabulary for sequence-based prediction",
      "Achieved 89% accuracy and 88% F1-score, outperforming TF-IDF + Logistic Regression baselines",
      "Deployed as an interactive Streamlit app with real-time inference",
    ],
    tech: ["Python", "TensorFlow", "Keras", "LSTM", "NLP", "Streamlit"],
    github: "https://github.com/Devamsingh09/Sentiment_Analysis_App",
    demo: null,
    hasDemo: false,
  },
];

export const skills = [
  {
    icon: "💻",
    title: "Languages",
    tags: ["Python", "C++", "SQL"],
  },
  {
    icon: "🤖",
    title: "Agentic AI",
    tags: ["LangGraph", "LangChain", "ReAct Agents", "Multi-Agent Systems", "Supervisor-based Agents", "Collaborative Agents"],
  },
  {
    icon: "🧠",
    title: "Generative AI",
    tags: ["RAG", "GraphRAG", "Neo4j", "ChromaDB", "FAISS", "OpenAI APIs", "Groq", "LLM APIs"],
  },
  {
    icon: "⚙️",
    title: "ML / Deep Learning",
    tags: ["Scikit-learn", "TensorFlow", "Keras", "NumPy", "Pandas", "Neural Networks", "LSTM"],
  },
  {
    icon: "🚀",
    title: "Backend & Tools",
    tags: ["FastAPI", "Pydantic", "LangSmith", "Docker", "Git", "Streamlit", "Jupyter", "Google Colab", "VS Code"],
  },
  {
    icon: "🔬",
    title: "ML Expertise & Visualization",
    tags: ["Regression", "Classification", "Clustering", "NLP", "Hyperparameter Tuning", "Matplotlib", "Seaborn", "Pandas Profiling"],
  },
];

export const experience = [
  {
    role: "AI Engineer Intern",
    company: "UltraTech",
    period: "Aug 2026 — Present",
    points: [
      "Implemented targeted GraphRAG updates for a 97K-node Neo4j knowledge graph, replacing 8-hour full rebuilds with re-indexing that completed in under 25 minutes, about 95% faster",
      "Optimized re-indexing with content-hash diffing to re-embed only changed documents (a 3-sensor edit touched just 9 of 189K), with an embedding cache, manager approval and rollback",
      "Engineered a LangGraph Root Cause Analyst agent with Pydantic-validated outputs, traced and debugged with LangSmith",
      "Automated RCA reporting end to end: generated PDF reports with auto-adjusted, auto-aligned content in under 8 seconds and delivered them through email automation",
    ],
  },
  {
    role: "Gen AI Developer Intern",
    company: "Wiingy",
    period: "Apr 2026 — Jun 2026",
    points: [
      "Developed an agentic RAG-based tutor discovery application for 4,500+ tutors worldwide across 350 subjects, enabling intelligent matching and retrieval",
      "Evaluated retrieval and agent performance across 200+ human-validated test cases and cut average query response time by 44%, from 18s to 10s",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Prashnottar",
    period: "Jun 2025 — Aug 2025",
    points: [
      "Applied K-Means and DBSCAN to 12 behavioral and academic features, grouping students into 6 performance-based clusters",
      "Visualized cluster patterns with Matplotlib & Seaborn to guide targeted academic interventions and curriculum changes",
    ],
  },
];

export const achievements = [
  {
    icon: "🥇",
    title: "Top 3% — JEE Mains",
    desc: "Ranked among the top 3% of candidates nationally in India's most competitive engineering entrance exam.",
    type: "ach",
  },
  {
    icon: "🥈",
    title: "Rank 5 — UPJEECUP",
    desc: "Secured Rank 5 in the UPJEECUP State-Level Diploma Exam across Uttar Pradesh.",
    type: "ach",
  },
];

export const certifications = [
  {
    icon: "🏅",
    title: "IBM Professional Data Science Certificate",
    desc: "Covers data visualization, web scraping, preprocessing, machine learning, and SQL. Industry-recognized credential from IBM.",
    type: "cert",
  },
];

export const tickerItems = [
  "Python", "LangGraph", "Generative AI", "GraphRAG", "FastAPI", "LangChain",
  "Multi-Agent Systems", "Neo4j", "Groq", "LangSmith", "Docker", "RAG Pipeline",
  "Pydantic", "TensorFlow", "Streamlit", "React.js", "ChromaDB", "FAISS",
  "Deep Learning", "NLP", "Machine Learning", "IIIT Ranchi", "Available for Hire",
];
