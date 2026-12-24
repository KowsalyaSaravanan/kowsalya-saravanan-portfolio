import type { Project, SocialLink } from './types';

export const PERSONAL_INFO = {
  "name": "Kowsalya Saravanan",
  "role": "AI Engineer | AI Product Management",
  "title": "AI Product Management • GenAI • AI/ML • Python Backend",
  "tagline": "I build AI applications and am growing into forward-deployed AI product management. 2.5+ years across GenAI, computer vision and Python backend development.",
  "email": "kowsi143rc@gmail.com",
  "phone": "+91 9025417742",
  "location": "Chennai, India",
  "linkedin": "https://www.linkedin.com/in/kowsalya-saravanan-709a45258",
  "github": "https://github.com/KowsalyaSaravanan",
  "summary": "I'm an AI engineer with 2.5+ years of experience building AI applications, from requirements and backend development to deployment and evaluation. My work spans EdTech and FinTech, including multi-agent systems, RAG, computer vision and REST APIs."
};

export const ABOUT = {
  "heading": "Building AI products that solve real problems",
  "summary": "I'm an AI engineer with 2.5+ years of experience building AI applications, from requirements and backend development to deployment and evaluation. My work spans EdTech and FinTech, including multi-agent systems, RAG, computer vision and REST APIs.",
  "description": "I'm studying Forward Deployed AI Product Management at IITM Pravartak. I want to bring my engineering experience into product discovery, prioritization, delivery and evaluation. I share my independent product case studies alongside my technical work.",
  "stats": [
    {
      "value": "2.5+",
      "label": "Years Experience",
      "color": "accent"
    },
    {
      "value": "AI + PM",
      "label": "Career Focus",
      "color": "secondary"
    },
    {
      "value": "IITM",
      "label": "Program in Progress",
      "color": "white"
    }
  ],
  "competencies": [
    {
      "title": "AI Product Management",
      "description": "Requirements gathering, stakeholder communication, product discovery and MVP prioritization practice.",
      "icon": "Rocket"
    },
    {
      "title": "Generative AI",
      "description": "LLM orchestration, RAG, agentic workflows and evaluation.",
      "icon": "Brain"
    },
    {
      "title": "Python Backend",
      "description": "FastAPI, Flask, REST APIs, databases, testing and monitoring.",
      "icon": "Database"
    },
    {
      "title": "Computer Vision",
      "description": "Face verification, liveness checks, proctoring and OpenCV.",
      "icon": "Eye"
    }
  ]
};

export const SKILLS = [
  {
    "category": "Product & delivery",
    "name": "Product & delivery",
    "items": [
      "Requirements gathering",
      "Stakeholder communication",
      "MVP prioritization practice",
      "AI evaluation",
      "Guardrails",
      "Human-in-the-loop design",
      "Jira",
      "Notion",
      "Confluence"
    ]
  },
  {
    "category": "Generative AI",
    "name": "Generative AI",
    "items": [
      "LLMs",
      "RAG",
      "LangGraph",
      "LangChain",
      "OpenAI Agents SDK",
      "Tool calling",
      "FAISS",
      "ChromaDB",
      "Agentic AI"
    ]
  },
  {
    "category": "Backend & data",
    "name": "Backend & data",
    "items": [
      "Python",
      "FastAPI",
      "Flask",
      "REST APIs",
      "PostgreSQL",
      "Redis",
      "Neo4j",
      "Pytest",
      "Airflow"
    ]
  },
  {
    "category": "Computer vision & deployment",
    "name": "Computer vision & deployment",
    "items": [
      "OpenCV",
      "InsightFace",
      "MediaPipe",
      "Docker",
      "AWS",
      "GitHub Actions",
      "ONNX Runtime",
      "Monitoring"
    ]
  }
];

export const EXPERIENCE = [
  {
    "title": "AI Engineer",
    "role": "AI Engineer",
    "company": "Karka Kasadara EduLabs",
    "location": "Chennai, India",
    "period": "Jul 2026 – Present",
    "description": "Building AI applications and API-driven workflows for education.",
    "achievements": [
      "Develop multi-agent workflows for natural-language questions and structured data retrieval.",
      "Build dashboards and evaluation workflows; work on AI proctoring and violation reporting."
    ]
  },
  {
    "title": "Software Engineer (AI & ML)",
    "role": "Software Engineer (AI & ML)",
    "company": "Anur Cloud Technology",
    "location": "Chennai, India",
    "period": "Feb 2026 – Jun 2026",
    "description": "Developed identity verification and speech-processing backends.",
    "achievements": [
      "Worked on face matching, liveness, deepfake and lip-sync checks, from requirements to deployment.",
      "Built FastAPI services and worked with Docker, AWS and self-hosted speech processing."
    ]
  },
  {
    "title": "AI/ML Engineer",
    "role": "AI/ML Engineer",
    "company": "Data Spark AI Solution",
    "location": "Chennai, India",
    "period": "Jun 2024 – Feb 2026 (internship followed by employment)",
    "description": "Developed learning workflows and AI backend services.",
    "achievements": [
      "Designed adaptive learning logic, retry limits and human escalation rules.",
      "Worked on recommendation, proctoring, speech and evaluation workflows; added logging, monitoring and tests."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    "id": "face",
    "title": "Face Verification Playground",
    "category": "Product case study",
    "status": "Working personal demo",
    "description": "A two-photo verification experience that explains input errors before returning a similarity-based decision.",
    "problem": "A face-matching experience should tell users when an image is invalid, rather than silently returning a misleading score.",
    "approach": "Built a Streamlit flow with individual face validation, embeddings, an adjustable threshold and clear feedback. The product case study explores MVP priorities, limitations and a proposed measurement plan.",
    "evidence": "Public source and interface preview. Product success metrics are proposed; no production accuracy or adoption is claimed.",
    "tech": [
      "Product thinking",
      "Computer Vision",
      "Python",
      "Streamlit"
    ],
    "live": false,
    "caseStudy": "https://github.com/KowsalyaSaravanan/KowsalyaSaravanan/blob/main/case-studies/face-verification-product-case-study.md",
    "github": "https://github.com/KowsalyaSaravanan/face-verification-playground"
  },
  {
    "id": "knowledge",
    "title": "AI Knowledge Assistant",
    "category": "Product case study",
    "status": "Independent discovery concept",
    "description": "A product discovery exercise for a document-grounded assistant that could help education teams answer repeated questions.",
    "problem": "Manual document lookup can be slow. A fluent model response is not useful if the answer is unsupported or outdated.",
    "approach": "Proposed a scope for source-grounded answers, access boundaries, uncertainty handling and feedback. Defined discovery questions and an offline evaluation plan.",
    "evidence": "Published independent product concept. Interviews, prototypes and outcomes are not claimed.",
    "tech": [
      "Discovery",
      "MVP",
      "RAG",
      "Evaluation"
    ],
    "live": false,
    "caseStudy": "https://github.com/KowsalyaSaravanan/KowsalyaSaravanan/blob/main/case-studies/education-ai-assistant-product-discovery.md",
    "github": undefined
  },
  {
    "id": "adaptive",
    "title": "Adaptive Learning Workflow",
    "category": "Engineering · EdTech",
    "status": "Professional experience · anonymized",
    "description": "An AI-assisted study workflow with review, recap, quizzes and human escalation.",
    "problem": "Learners need a next step suited to how they are progressing, not a one-size-fits-all path.",
    "approach": "Designed agent logic, retry limits and escalation rules. Worked with Airflow, Redis and LLM integrations.",
    "evidence": "Described in my résumé. No private code, customer names or measured outcomes published.",
    "tech": [
      "Agentic AI",
      "Airflow",
      "Redis",
      "Guardrails"
    ],
    "live": false,
    "caseStudy": undefined,
    "github": undefined
  },
  {
    "id": "agent",
    "title": "Multi-Agent Platform",
    "category": "Engineering · EdTech",
    "status": "Professional experience · anonymized",
    "description": "AI agents that support natural-language questions and API-driven workflows.",
    "problem": "Users need a practical way to retrieve information and access structured data.",
    "approach": "Worked on multi-agent workflows, retrieval, tool calling, API integration and evaluation using Python and LangGraph.",
    "evidence": "Professional work summary only; no proprietary material or client data is shown.",
    "tech": [
      "GenAI",
      "LangGraph",
      "RAG",
      "FastAPI"
    ],
    "live": false,
    "caseStudy": undefined,
    "github": undefined
  },
  {
    "id": "proctor",
    "title": "AI Exam Proctoring",
    "category": "Engineering · EdTech",
    "status": "Professional experience · anonymized",
    "description": "Computer vision monitoring and violation reporting for online assessments.",
    "problem": "Assessment reviewers need a usable summary instead of continuous raw video detections.",
    "approach": "Worked on face and gaze monitoring, grouped detection events and reporting workflows using Python and computer vision.",
    "evidence": "Professional work summary only; model performance is not claimed.",
    "tech": [
      "OpenCV",
      "MediaPipe",
      "AI Evaluation",
      "Python"
    ],
    "live": false,
    "caseStudy": undefined,
    "github": undefined
  },
  {
    "id": "identity",
    "title": "Identity Verification & Speech Processing",
    "category": "Engineering · FinTech",
    "status": "Professional experience · anonymized",
    "description": "Backend services for identity validation and multilingual speech.",
    "problem": "Verification and speech workflows need dependable processing and careful handling of sensitive data.",
    "approach": "Worked on face matching, liveness, lip-sync and offline speech services with Python and FastAPI.",
    "evidence": "Professional work summary; no private code, customer names or measured outcomes are published.",
    "tech": [
      "Python",
      "FastAPI",
      "InsightFace",
      "Docker",
      "AWS"
    ],
    "live": false
  }
];

export const EDUCATION = [
  {
    "degree": "Executive Program in Forward Deployed AI Product Management",
    "school": "IITM Pravartak Technologies Foundation",
    "year": "2026 – Present · In progress"
  },
  {
    "degree": "B.Sc. Computer Science",
    "school": "Asan Memorial Arts & Science College, Chennai",
    "year": "2020 – 2023"
  },
  {
    "degree": "Data Science Certification",
    "school": "Quality Thought Institute",
    "year": "Mar 2024 · Completed"
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "LinkedIn", url: PERSONAL_INFO.linkedin, icon: "linkedin", text: "LinkedIn Profile" },
  { platform: "Email", url: `mailto:${PERSONAL_INFO.email}`, icon: "mail", text: PERSONAL_INFO.email },
  { platform: "Phone", url: `tel:${PERSONAL_INFO.phone}`, icon: "phone", text: PERSONAL_INFO.phone }
];
