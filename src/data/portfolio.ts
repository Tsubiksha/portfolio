export const projects = [
  {
    name: "SKCT GraphRAG Chatbot",
    category: "AI Knowledge Retrieval System",
    watermarkIcons: ["network", "brain"],
    featured: true,
    description: "GraphRAG-based chatbot that retrieves live website content, builds knowledge relationships, and generates context-aware answers using semantic retrieval and local LLM inference.",
    tech: ["FastAPI", "GraphRAG", "Ollama", "Python"],
    features: ["Website Scraping", "Knowledge Graph Construction", "Entity Extraction", "Semantic Retrieval", "Context-Aware Responses", "Graph-Based Reasoning"],
    impact: ["500+ Pages Indexed", "Graph-Based Reasoning", "Source-Aware Answers", "Local LLM Inference"],
    architecture: [
      { title: "Website", icon: "globe", description: "Source content collected from the SKCT website." },
      { title: "Crawler", icon: "spider", description: "Extracts, cleans, and prepares website content." },
      { title: "Entity Extraction", icon: "brain", description: "Identifies departments, faculty, courses, events, and relationships." },
      { title: "Knowledge Graph", icon: "network", description: "Builds graph connections between extracted entities." },
      { title: "Semantic Retrieval", icon: "search", description: "Retrieves the most relevant context using graph-aware search." },
      { title: "AI Response", icon: "bot", description: "Generates grounded answers using Ollama and GraphRAG." }
    ],
    docsUrl: "https://drive.google.com/file/d/1usu-UkFfKYodawlgjMdVuTWtNuoISah0/view?usp=drive_link",
    demoUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7463968783150497793/"
  },
  {
    name: "SmartHire",
    category: "AI Recruitment Platform",
    watermarkIcons: ["file", "users"],
    description: "AI-powered campus recruitment platform featuring ATS scoring, resume analysis, job recommendations, candidate ranking, and recruitment workflow automation.",
    tech: ["Django", "Django REST Framework", "Python", "MySQL"],
    features: ["ATS Scoring", "Resume Analysis", "Candidate Ranking", "Job Recommendation Engine", "Analytics Dashboard", "Company Verification"],
    impact: ["Automated ATS Scoring", "Candidate Ranking", "Recruitment Analytics", "Role-Based Workflow"],
    architecture: [
      { title: "Candidate Portal", icon: "user", description: "Collects candidate profiles, applications, and job preferences." },
      { title: "Resume Parser", icon: "file", description: "Extracts skills, education, projects, and experience from resumes." },
      { title: "ATS Scoring", icon: "target", description: "Scores candidate suitability against job requirements." },
      { title: "Candidate Ranking", icon: "chart", description: "Ranks applicants using profile and ATS signals." },
      { title: "Recruiter Dashboard", icon: "building", description: "Presents shortlists, analytics, and recruitment actions." }
    ],
    docsUrl: "https://drive.google.com/file/d/17P9wF2pBLutXhZluRCxo8pY65GFp1Z8i/view?usp=drive_link"
  },
  {
    name: "DocuSherlock AI",
    category: "Multi-User RAG Platform",
    watermarkIcons: ["file", "search"],
    description: "AI-powered PDF question-answering system built using Retrieval-Augmented Generation.",
    tech: ["FastAPI", "React", "ChromaDB", "SQLite", "Ollama"],
    features: ["PDF Question Answering", "Semantic Search", "Citation Retrieval", "Multi-User Support", "JWT Authentication", "Persistent Chat History"],
    impact: ["Citation-Aware Answers", "Multi-User Access", "Persistent Conversations", "Local RAG Pipeline"],
    architecture: [
      { title: "PDF Upload", icon: "upload", description: "Accepts and securely stores user documents." },
      { title: "Document Chunking", icon: "scissors", description: "Splits documents into retrieval-friendly passages." },
      { title: "Embedding Generation", icon: "brain", description: "Converts document chunks into semantic vectors." },
      { title: "ChromaDB Retrieval", icon: "search", description: "Finds the most relevant passages for each question." },
      { title: "AI Answer", icon: "bot", description: "Generates grounded answers with source citations." }
    ],
    docsUrl: "https://docs.google.com/document/d/13L1NASI9rSGpKy0bloYjT7CDbIbqq10oXlZ275JCc1I/edit?usp=drive_link"
  },
  {
    name: "Smart School Communication Portal",
    category: "Enterprise Management Platform",
    watermarkIcons: ["school", "message"],
    description: "Role-based school communication and management system for attendance, notices, parent communication, and analytics.",
    tech: ["Spring Boot", "MySQL", "JWT", "Java"],
    features: ["Attendance Management", "Notice Approval Workflow", "Parent Communication", "Analytics Dashboard", "Role-Based Access Control"],
    impact: ["Role-Based Access", "Centralized Communication", "Approval Automation", "School Analytics"],
    architecture: [
      { title: "User Roles", icon: "users", description: "Supports administrators, teachers, students, and parents." },
      { title: "JWT Security", icon: "shield", description: "Protects application routes and role permissions." },
      { title: "Workflow Engine", icon: "settings", description: "Coordinates attendance, notices, approvals, and communication." },
      { title: "MySQL Database", icon: "database", description: "Stores users, attendance, notices, and workflow records." },
      { title: "Analytics Dashboard", icon: "chart", description: "Visualizes attendance and communication insights." }
    ],
    docsUrl: "https://drive.google.com/file/d/1Gb4gUPPJASM5oLw0YE8TNrKfLZRDpKnD/view?usp=drive_link"
  },
  {
    name: "Vision AI Monitoring Platform",
    category: "Real-Time Computer Vision System",
    watermarkIcons: ["camera", "scan"],
    description: "Full-stack AI monitoring platform for live object detection, face recognition, image analysis, and intelligent camera overlays with real-time WebSocket updates.",
    tech: ["Flask", "React", "OpenCV", "YOLOv8m", "DeepFace", "Socket.IO"],
    features: ["Real-Time Object Detection", "Live Face Recognition", "Multi-Sample Face Registration", "Image-Based Detection", "MJPEG Camera Streaming", "Smart Bounding Box Overlays", "Human, Vehicle & Object Classification"],
    impact: ["Real-Time Detection", "Multi-Angle Recognition", "Live WebSocket Updates", "Smart Scene Filtering"],
    architecture: [
      { title: "Camera Stream", icon: "camera", description: "Captures live MJPEG frames for continuous analysis." },
      { title: "OpenCV Pipeline", icon: "eye", description: "Preprocesses frames and manages visual overlays." },
      { title: "YOLO Detection", icon: "target", description: "Detects and classifies people, vehicles, and objects." },
      { title: "Face Recognition", icon: "scan", description: "Matches registered faces using ArcFace embeddings." },
      { title: "AI Dashboard", icon: "chart", description: "Displays detections and live updates through React and WebSockets." }
    ],
    docsUrl: "https://docs.google.com/document/d/1Ec9YZCnk7wFHhjprr9WrHcgT28P2snJLazF65EkLITA/edit?usp=drive_link"
  },
  {
    name: "AI Audio/Video RAG Assistant",
    category: "Multimedia Retrieval-Augmented Generation",
    watermarkIcons: ["video", "waveform"],
    description: "AI assistant that transcribes long audio, video, and YouTube content, then answers questions with relevant context and precise timestamps for direct navigation.",
    tech: ["FastAPI", "React", "Ollama", "ChromaDB", "Faster-Whisper", "FFmpeg", "yt-dlp", "SQLAlchemy"],
    features: ["Audio & Video Transcription", "YouTube Video Processing", "Hybrid RAG Pipeline", "Timestamp-Based Answers", "Semantic Vector Search", "Background Processing", "Local LLM Inference"],
    impact: ["Timestamped Answers", "Long-Form Processing", "Hybrid Retrieval", "Local LLM Privacy"],
    architecture: [
      { title: "Media Upload", icon: "video", description: "Accepts audio, video, and YouTube content." },
      { title: "Whisper Transcription", icon: "mic", description: "Produces accurate timestamped transcripts." },
      { title: "Vector Embeddings", icon: "brain", description: "Transforms transcript segments into searchable vectors." },
      { title: "Semantic Retrieval", icon: "search", description: "Finds the most relevant transcript context." },
      { title: "Ollama Response", icon: "bot", description: "Generates contextual answers using a local LLM." },
      { title: "Timestamp Navigation", icon: "clock", description: "Lets users jump directly to the relevant media segment." }
    ],
    docsUrl: "https://docs.google.com/document/d/1jQcmHjIpG7WCZ3Xf3OgZPy9UmlZtJOxPSxHDDqOTcu8/edit?usp=drive_link"
  },
  {
    name: "WorkDNA AI",
    category: "Smart Task & Employee Management System",
    watermarkIcons: ["users", "workflow"],
    description: "Full-stack workflow management platform that brings teams, tasks, communication, notifications, and role-based organizational operations into one modern SaaS-style workspace.",
    tech: ["Flask", "React", "JWT", "Socket.IO", "SQLite", "REST APIs"],
    features: ["Admin, Manager & Employee Dashboards", "Team & Member Management", "Task Assignment & Progress Tracking", "Real-Time Team Chat", "Notifications System", "Department & Employee Management", "Role-Based Access Control"],
    impact: ["Three Role-Based Portals", "Real-Time Communication", "Secure API Access", "Centralized Workflows"],
    architecture: [
      { title: "Role-Based Login", icon: "shield", description: "Authenticates administrators, managers, and employees using JWT." },
      { title: "Team Management", icon: "users", description: "Creates departments, teams, and structured member relationships." },
      { title: "Task Workflow", icon: "settings", description: "Assigns work, tracks progress, and manages task status." },
      { title: "Real-Time Chat", icon: "message", description: "Connects team members through Flask-SocketIO communication." },
      { title: "Notifications", icon: "bell", description: "Delivers workflow and task updates to the relevant users." },
      { title: "Role Dashboards", icon: "chart", description: "Presents role-specific activity, teams, tasks, and progress insights." }
    ],
    docsUrl: "https://drive.google.com/file/d/1Rs__ArlmcCQ8OpEM24QLuy9F2O_HUrbv/view?usp=drive_link",
    demoUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7460940358483353600/"
  }
];

export const timeline = [
  {
    year: "2023",
    title: "Started My AI & Data Science Journey",
    marker: "Education Foundation",
    icon: "education",
    accent: "cyan",
    description: "Began my B.Tech in Artificial Intelligence & Data Science while building strong foundations in programming, logical thinking, and software development.",
    highlights: [
      "Started AI & DS Degree",
      "Learned Programming Fundamentals",
      "Developed Problem-Solving Skills",
      "Built Strong Technical Foundation"
    ]
  },
  {
    year: "2024",
    title: "Exploring Data-Driven Solutions",
    marker: "Analytics & Data Exploration",
    icon: "analytics",
    accent: "green",
    description: "Focused on analytics, data processing, and predictive systems while strengthening Python and SQL skills.",
    projects: [
      { name: "Placement Prediction & Analytics System", category: "Analytics Project", icon: "analytics" }
    ],
    skills: ["Python", "SQL", "Data Analytics", "Data Visualization"],
    highlights: ["Built Analytics Projects", "Learned Data Processing", "Strengthened Database Concepts"]
  },
  {
    year: "2025",
    title: "Industry Exposure & Enterprise Applications",
    marker: "Internship & Enterprise Development",
    icon: "internship",
    accent: "purple",
    description: "Gained practical development experience through internships and enterprise-scale application development.",
    internship: {
      role: "Web Design Intern",
      company: "Adventure Technology Solution Pvt Ltd"
    },
    projects: [
      { name: "Smart School Communication Portal", category: "Enterprise Platform", icon: "school" }
    ],
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design", "Frontend Development"],
    highlights: ["Completed Internship", "Built Enterprise Application", "Improved Development Workflow"]
  },
  {
    year: "2026",
    title: "Building Intelligent Systems",
    marker: "AI Engineering & Advanced Projects",
    icon: "ai",
    accent: "gold",
    description: "Focused on Artificial Intelligence, GraphRAG, Retrieval-Augmented Generation, Computer Vision, and modern AI application development.",
    projects: [
      { name: "SmartHire", category: "AI Recruitment", icon: "smarthire" },
      { name: "SKCT GraphRAG Chatbot", category: "Knowledge Retrieval", icon: "graphrag" },
      { name: "DocuSherlock AI", category: "Document RAG", icon: "document" },
      { name: "Vision AI Monitoring", category: "Computer Vision", icon: "vision" },
      { name: "AI Audio/Video RAG", category: "Multimedia RAG", icon: "media" },
      { name: "WorkDNA AI", category: "Workflow Platform", icon: "workflow" }
    ],
    skills: ["FastAPI", "GraphRAG", "RAG", "AI Engineering", "Backend Development", "Computer Vision", "ChromaDB", "Ollama"],
    highlights: [
      "Built Multiple AI Applications",
      "Developed RAG & GraphRAG Systems",
      "Worked on Full-Stack AI Solutions",
      "Strengthened AI Engineering Skills"
    ]
  }
];

export const skillGroups = [
  ["AI Engineering", ["RAG", "GraphRAG", "LLM Applications", "Semantic Search", "Prompt Engineering", "Ollama", "ChromaDB"]],
  ["Backend Development", ["FastAPI", "Django", "Spring Boot", "Flask", "REST APIs", "JWT Authentication"]],
  ["Frontend Development", ["React", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"]],
  ["Databases & Analytics", ["MySQL", "SQL", "Pandas", "Power BI", "Data Visualization"]],
  ["Programming Languages", ["Python", "Java", "JavaScript"]],
  ["Developer Tools", ["Git", "GitHub"]]
];

export const experiences = [
  {
    role: "Web Design Intern",
    company: "Adventure Technology Solution Pvt Ltd",
    duration: "15 Days Internship",
    year: "2025",
    type: "Frontend Development",
    accent: "cyan",
    icon: "web",
    summary: "Worked on responsive web development and frontend implementation using HTML, CSS, and JavaScript while learning modern web development practices.",
    about: "Worked on frontend web development and responsive website creation using modern web technologies.",
    contributions: [
      "Built responsive web pages for desktop, tablet, and mobile devices.",
      "Developed webpage layouts using HTML, CSS, and JavaScript.",
      "Implemented responsive design techniques.",
      "Tested websites across multiple browsers.",
      "Fixed display and responsiveness issues."
    ],
    skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Cross-Browser Testing"],
    achievements: [
      "Developed responsive web interfaces.",
      "Improved frontend development skills.",
      "Learned modern web development practices."
    ]
  },
  {
    role: "Python with AI Intern",
    company: "Dot Com Infoway",
    duration: "1 Month Internship",
    year: "2026",
    type: "AI & Backend Engineering",
    accent: "violet",
    icon: "ai",
    summary: "Worked on AI-powered applications using Python, FastAPI, RAG, GraphRAG, and backend technologies while building intelligent software solutions.",
    about: "Worked on AI-powered applications, backend systems, Retrieval-Augmented Generation, GraphRAG, FastAPI services, and intelligent software solutions.",
    contributions: [
      "Built AI applications using Python and FastAPI.",
      "Developed Retrieval-Augmented Generation systems.",
      "Implemented GraphRAG workflows and semantic retrieval.",
      "Integrated APIs and backend services.",
      "Worked on full-stack AI application development."
    ],
    skills: ["Python", "FastAPI", "RAG", "GraphRAG", "API Integration", "Backend Development", "ChromaDB", "Ollama"],
    projects: [
      "SmartHire AI Recruitment Platform",
      "SKCT GraphRAG Chatbot",
      "AI Audio/Video RAG Assistant",
      "Smart School Communication Portal",
      "Vision AI Monitoring Platform"
    ],
    achievements: [
      "Built multiple AI-powered applications.",
      "Developed production-style FastAPI APIs.",
      "Implemented RAG and GraphRAG architectures.",
      "Strengthened AI engineering and backend development skills."
    ]
  }
];

export const achievements = [
  {
    badge: "Elite + Gold",
    title: "Programming in Java",
    organization: "NPTEL",
    highlight: "Score: 90%",
    description: "Awarded Elite + Gold certification in NPTEL Programming in Java, demonstrating strong programming fundamentals and problem-solving skills.",
    accent: "gold",
    icon: "trophy"
  },
  {
    badge: "Runner-Up",
    title: "Prompt Verse",
    organization: "National Technical Symposium",
    highlight: "Second Place",
    description: "Secured Runner-Up position in Prompt Verse National Technical Symposium for technical problem-solving and innovation.",
    accent: "silver",
    icon: "medal"
  },
  {
    badge: "Industry Workshop",
    title: "Data Engineering Workshop",
    organization: "CDW STEP Participant",
    highlight: "Data Engineering",
    description: "Participated in an industry-focused workshop covering modern data engineering concepts, workflows, and practices.",
    accent: "cyan",
    icon: "data"
  }
];

export const certifications = [
  {
    title: "Introduction to AI",
    issuer: "IBM",
    year: "2024",
    description: "Learned AI fundamentals, machine learning concepts, and real-world artificial intelligence applications.",
    category: "Artificial Intelligence",
    icon: "ai"
  },
  {
    title: "Python for Data Science",
    issuer: "Professional Learning",
    year: "2024",
    description: "Developed practical skills in Python programming, data analysis, and data manipulation techniques.",
    category: "Programming & Data Science",
    icon: "python"
  },
  {
    title: "SQL for Beginners: Querying Data",
    issuer: "Professional Learning",
    year: "2024",
    description: "Gained experience with SQL queries, joins, filtering, aggregation, and core database operations.",
    category: "Programming & Data Science",
    icon: "database"
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS",
    year: "2025",
    description: "Learned cloud computing fundamentals, AWS services, security, and foundational cloud architecture concepts.",
    category: "Cloud Computing",
    icon: "cloud"
  }
];
