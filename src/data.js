export const profileData = {
  name: "Ayush Raj",
  role: "Software Engineer",
  tagline: "Building AI-powered products, scalable backends, and intelligent systems.",
  currentRole: "IBM · HDM-Db2",
  education: "B.Tech CSE · School of Engineering, CUSAT",
  cgpa: "9.6+",
  graduation: "2022 – 2026",
  location: "India",
  email: "ayushrajj30@gmail.com",
  github: "https://github.com/ar1701",
  linkedin: "https://www.linkedin.com/in/ayush-raj-b5145b252/",
  instagram: "https://www.instagram.com/ayushraj_17/",
  resume: "/assets/docs/Ayush_Raj_Resume.pdf",
  avatar: "/assets/images/Ayush_Raj_CodeCrew.png",
  stats: [
    { value: "9.6+", label: "CGPA", sub: "CSE, CUSAT", accent: "#6366f1" },
    { value: "#18", label: "World Rank", sub: "ERC 2024 Poland", accent: "#f59e0b" },
    { value: "5", label: "Internships", sub: "IBM, Smartcard & more", accent: "#10b981" },
    { value: "250+", label: "DSA Solved", sub: "7 Projects Shipped", accent: "#3b82f6" }
  ]
};

export const glimpsesData = [
  {
    src: "/assets/glimpses/one.jpeg",
    title: "Make-a-Ton Hackathon Winner",
    subtitle: "3rd Place Overall & Hack-for-CUSAT Track Winner",
    tag: "Hackathon",
    orientation: "portrait"
  },
  {
    src: "/assets/glimpses/two.jpeg",
    title: "Accenture Jury Choice Award",
    subtitle: "Winner for Preventive AI · Innovation Challenge",
    tag: "Award",
    orientation: "square"
  },
  {
    src: "/assets/glimpses/three.jpeg",
    title: "Accenture Appreciation Certificate",
    subtitle: "Recognition for Preventive AI Innovation",
    tag: "Certificate",
    orientation: "portrait"
  },
  {
    src: "/assets/glimpses/four.jpeg",
    title: "Novathon — Thrissur Hackathon",
    subtitle: "First Place Winner",
    tag: "1st Place",
    orientation: "square"
  },
  {
    src: "/assets/glimpses/five.jpeg",
    title: "Build with AI — GDG Hackathon",
    subtitle: "First Hackathon · First Place Winner",
    tag: "1st Place",
    orientation: "square"
  },
  {
    src: "/assets/glimpses/six.jpeg",
    title: "Team HORIZON · ERC 2024 Poland",
    subtitle: "Represented India · 18th Rank Worldwide",
    tag: "Global · #18",
    orientation: "landscape"
  }
];

export const aboutData = {
  text1: "I'm a Software Engineer focused on building practical software products, AI-powered applications, and intelligent systems. A CSE graduate from School of Engineering, CUSAT with a 9.6+ CGPA, I've worked across full-stack development, machine learning, embedded systems, and robotics.",
  text2: "From shipping VectorAI — an end-to-end WhatsApp AI assistant for documents, translation, summarization, and voice notes — to leading an international Mars Rover competition team at the European Rover Challenge in Poland, I enjoy solving complex engineering problems and turning ideas into working systems.",
  beyondTech: "Outside of programming, I enjoy solving Rubik's Cube (3x3 and 2x2), reading books, playing cricket, and exploring new places."
};

export const skillsData = [
  { category: "Programming", icon: "fas fa-code", items: ["C", "C++", "Java", "Python", "JavaScript", "Data Structures", "Algorithms", "OOP"] },
  { category: "Backend & Frontend", icon: "fas fa-layer-group", items: ["React", "Node.js", "Express.js", "REST APIs"] },
  { category: "Databases & Cloud", icon: "fas fa-database", items: ["PostgreSQL", "MongoDB", "SQL", "AWS", "Google Cloud", "Supabase", "Cloudinary"] },
  { category: "AI/ML", icon: "fas fa-brain", items: ["Supervised ML", "Pandas", "Gemini API", "Groq AI", "Sarvam AI", "TensorFlow"] },
  { category: "Robotics & Embedded", icon: "fas fa-robot", items: ["ROS2", "SLAM", "Nav2", "RVIZ / Gazebo", "STM32 / ESP32", "I2C / I2S / UART"] },
  { category: "DevOps", icon: "fas fa-server", items: ["Docker", "CI/CD", "Nginx"] }
];

export const experienceData = [
  {
    title: "Software Engineering Intern (HDM-Db2)",
    company: "IBM India Private Limited",
    locationType: "On-site",
    period: "Jan 2026 – July 2026",
    image: "/assets/images/ibm_logo.png",
    cert: "https://drive.google.com/file/d/1PZWgOFnvpgH6g8Jg8Gbd3OpTXUbpaNsl/view?usp=sharing",
    bullets: [
      "Worked on the <strong>HYBRID DATA MANAGEMENT (HDM-Db2)</strong> project, IBM's unified data platform for managing and accessing data across multiple environments",
      "Contributed to integrating, virtualizing, and governing data across on-premises, private cloud, and public cloud infrastructure",
      "Collaborated with cross-functional engineering teams to optimize data access performance and ensure platform reliability"
    ]
  },
  {
    title: "Full Stack Python Intern",
    company: "Smartcard AI",
    locationType: "Remote",
    period: "July 2025 – Oct 2025",
    image: "/assets/images/smartcard.png",
    cert: "https://drive.google.com/file/d/1RzZZDVjBK3KUibb4xDH1tE76nR7_MUxK/view?usp=sharing",
    bullets: [
      "Built a RESTful API backend to integrate 5+ different data sources (PostgreSQL, MySQL, Spreadsheet, etc.) into the Smartcard AI dashboard",
      "Designed dynamic visualizations for selected data & generated AI-driven insights with the Gemini API from user prompts",
      "Enhanced the backend by implementing token-based authentication and developed a demo trial booking system"
    ]
  },
  {
    title: "Embedded System Intern",
    company: "Brainspired Labs Pvt. Ltd.",
    locationType: "On-site",
    period: "Jan 2025 – June 2025",
    image: "/assets/images/brainspired_logo.jpeg",
    cert: "https://drive.google.com/file/d/1RD_n-M_o6cSed2HXY_8mkSnFpU5AQPfN/view?usp=sharing",
    bullets: [
      "Successfully integrated a dual 16-bit DAC with STM32H753ZI via I2C, ensuring accurate conversion and analyzing waveforms",
      "Established UART communication in ESP32, enabling real-time frequency and voltage control through an Android app",
      "Implemented the CJMCU-1334 audio DAC with ESP32-S3 using the I2S protocol"
    ]
  },
  {
    title: "Software Developer Intern",
    company: "Horizon Mars Rover Team, CUSAT",
    locationType: "On-site",
    period: "Nov 2023 – June 2025",
    image: "/assets/images/horizon.jpeg",
    cert: "https://drive.google.com/file/d/16Qo8G9USD8xwp6tUDGBWDm3CAUTAhRdB/view?usp=sharing",
    bullets: [
      "Developed a Unified Robotics Description Format (URDF) file to define the visual, geometric, and kinematic properties of a robotic arm",
      "Utilized URDF and XML to design and structure the robotic arm's software framework",
      "Achieved successful control and operation of the robotic arm using Arduino Due and servo motors, integrated with ROS2"
    ]
  },
  {
    title: "AI - ML Intern",
    company: "IBM Skillsbuild",
    locationType: "Remote",
    period: "June 2024 – July 2024",
    image: "/assets/images/ibms.png",
    cert: "https://drive.google.com/file/d/1aK0EbJBm1C5vrsDfGfAef-HeZIFYubfa/view?usp=sharing",
    bullets: [
      "Gained a strong foundation in Neural Networks, NLP, LLMs, and GenAI",
      "Developed a fine-tuned chatbot using IBM Watson Studio",
      "Created a machine learning model for kidney stone detection"
    ]
  }
];

export const projectsData = [
  {
    title: "VectorAI",
    featured: true,
    problem: "People working across dense PDFs, scanned/handwritten docs, voice notes, and multiple languages have to juggle separate apps just to summarize, translate, transcribe, or condense information.",
    solution: "Zero-install WhatsApp AI assistant for professionals, researchers, multilingual users, and students — offering customizable short-notes PDFs, smart summarization (with PDF export), universal text/voice/PDF translation, audio transcription, and vision OCR in one chat.",
    engineering: "Engineered a multi-handler Node.js/Express 5 pipeline with Meta WhatsApp interactive menus, MarkItDown + vision OCR fallback chains, Groq/OpenRouter/Sarvam AI inference, Puppeteer PDF rendering, Upstash Redis session queues, dynamic credit billing (OCR/page/audio/text) via Razorpay, Supabase storage, a React portal, and an admin console for payments, broadcasts & support.",
    demo: "https://vectorai.fun",
    image: "/assets/images/vectorai_logo.png",
    tags: ["Node.js", "Express.js", "React", "Meta WhatsApp API", "Groq AI", "OpenRouter AI", "Sarvam AI", "Supabase", "Upstash Redis", "Razorpay"],
    architecture: {
      layers: [
        {
          label: "Clients",
          nodes: [
            { title: "WhatsApp Bot", subtitle: "PDFs, text & voice notes", accent: "#22c55e" },
            { title: "Web Portal", subtitle: "React + Vite + Sim", accent: "#6366f1" },
            { title: "Admin Console", subtitle: "Payments, issues & broadcasts", accent: "#6366f1" }
          ]
        },
        {
          label: "API & Handlers",
          nodes: [
            { title: "Meta WhatsApp API", subtitle: "Interactive menus & media", accent: "#3b82f6" },
            { title: "Express 5 Server", subtitle: "PDF, Summary, Audio & Translate", accent: "#3b82f6" }
          ]
        },
        {
          label: "AI Pipelines",
          nodes: [
            { title: "MarkItDown + OCR", subtitle: "Scanned & handwritten PDFs", accent: "#f59e0b" },
            { title: "LLM & Voice Matrix", subtitle: "Groq, OpenRouter & Sarvam AI", accent: "#f59e0b" },
            { title: "PDF Renderer", subtitle: "md-to-pdf + Puppeteer", accent: "#f59e0b" }
          ]
        },
        {
          label: "Data & Billing",
          nodes: [
            { title: "Supabase", subtitle: "Postgres + 4 Storage buckets", accent: "#10b981" },
            { title: "Upstash Redis", subtitle: "Async queue & session state", accent: "#10b981" },
            { title: "Razorpay", subtitle: "Dynamic OCR/page/audio credits", accent: "#10b981" }
          ]
        }
      ]
    }
  },
  {
    title: "Saarthi",
    featured: true,
    problem: "Teachers and students lack a single free platform for NEP-aligned study workflows and multilingual support.",
    solution: "Full-stack AI educational platform with problem-solving tools, an NEP syllabus generator, AI chatbot, grading system, and language translator.",
    engineering: "Architected the Node.js/Express REST backend, MongoDB Atlas persistence, and Gemini/Vertex AI prompt workflows for multi-tool generation.",
    demo: "https://saarthi-edu-ai.vercel.app/",
    repo: "https://github.com/ar1701/Saarthi",
    image: "/assets/images/saarthi_logo.svg",
    tags: ["React", "Node.js", "Express.js", "MongoDB Atlas", "OpenRouter AI", "Tailwind CSS"],
    architecture: {
      layers: [
        {
          label: "Client",
          nodes: [
            { title: "React + Vite App", subtitle: "Tailwind + KaTeX + i18n", accent: "#6366f1" },
            { title: "Study Workspace", subtitle: "SSE stream & flashcards", accent: "#6366f1" }
          ]
        },
        {
          label: "Serverless",
          nodes: [
            { title: "Vercel API Route", subtitle: "api/index.js → Express", accent: "#3b82f6" },
            { title: "Auth & Security", subtitle: "JWT HttpOnly + Helmet", accent: "#3b82f6" }
          ]
        },
        {
          label: "AI & Tools",
          nodes: [
            { title: "In-Memory Parser", subtitle: "Multer + pdf-parse", accent: "#f59e0b" },
            { title: "OpenRouter LLM", subtitle: "Text, SSE & Vision", accent: "#f59e0b" },
            { title: "Gamification", subtitle: "XP, streaks & SM-2", accent: "#f59e0b" }
          ]
        },
        {
          label: "Database",
          nodes: [
            { title: "MongoDB Atlas", subtitle: "Users, chats & decks", accent: "#10b981" }
          ]
        }
      ]
    }
  },
  {
    title: "WasteBuddy",
    featured: true,
    problem: "Domestic waste segregation and responsible recycling lack accessible incentives and real-time matching.",
    solution: "AI-powered waste management platform combining image-based waste recognition, smart recycling guidance, and a peer waste marketplace.",
    engineering: "Integrated Gemini Vision classification with a Node.js/Express API, MongoDB Atlas, Socket.io real-time updates, and Cloudinary media storage.",
    demo: "https://wastebuddy.vercel.app/",
    repo: "https://github.com/ar1701/WasteBuddy",
    image: "/assets/images/wastebuddy_logo.svg",
    tags: ["React", "Node.js", "Express.js", "Socket.io", "OpenRouter AI", "MongoDB Atlas", "Cloudinary"],
    architecture: {
      layers: [
        {
          label: "Client",
          nodes: [
            { title: "React + Vite PWA", subtitle: "Tailwind + i18n + offline", accent: "#6366f1" },
            { title: "Recycling Map", subtitle: "Leaflet + OpenStreetMap", accent: "#6366f1" }
          ]
        },
        {
          label: "Backend",
          nodes: [
            { title: "Express REST API", subtitle: "JWT + RBAC + Zod", accent: "#3b82f6" },
            { title: "Socket.IO Server", subtitle: "Real-time updates", accent: "#3b82f6" }
          ]
        },
        {
          label: "AI & Media",
          nodes: [
            { title: "OpenRouter Vision", subtitle: "Scan → auto-list", accent: "#f59e0b" },
            { title: "Eco Chatbot", subtitle: "Recycling guidance", accent: "#f59e0b" },
            { title: "Cloudinary", subtitle: "Image uploads", accent: "#f59e0b" }
          ]
        },
        {
          label: "Database",
          nodes: [
            { title: "MongoDB Atlas", subtitle: "Listings, pickups & XP", accent: "#10b981" }
          ]
        }
      ]
    }
  },
  {
    title: "Preventive AI",
    featured: true,
    problem: "Early cancer risk screening requires synthesizing fragmented signals across imaging, genomics, and clinical records.",
    solution: "Prototype AI platform combining medical imaging, genomic data, and EHR inputs to surface early risk indicators and personalized insights.",
    engineering: "Built supervised ML and TensorFlow pipelines behind a Node.js/Express and MongoDB Atlas web interface (research prototype, not clinically validated).",
    demo: "https://genai-ai-cancer-detection.onrender.com/",
    repo: "https://github.com/ar1701/Preventive-AI",
    image: "/assets/images/preventive ai.png",
    tags: ["Python", "ViT / ML", "Node.js", "Express.js", "Groq OCR", "MongoDB Atlas", "Cloudinary"],
    architecture: {
      layers: [
        {
          label: "Client",
          nodes: [
            { title: "EJS Web Portal", subtitle: "Images, PDFs & reports", accent: "#6366f1" }
          ]
        },
        {
          label: "Server",
          nodes: [
            { title: "Express App", subtitle: "Passport auth + Multer", accent: "#3b82f6" },
            { title: "Cloudinary", subtitle: "Report & image storage", accent: "#3b82f6" }
          ]
        },
        {
          label: "Extraction & AI",
          nodes: [
            { title: "Pdf.co API", subtitle: "PDF → image pages", accent: "#f59e0b" },
            { title: "Groq OCR", subtitle: "Scanned report text", accent: "#f59e0b" },
            { title: "Python ML / ViT", subtitle: "Histology inference API", accent: "#f59e0b" }
          ]
        },
        {
          label: "Output",
          nodes: [
            { title: "MongoDB Atlas", subtitle: "Uploads & risk results", accent: "#10b981" }
          ]
        }
      ]
    }
  },
  {
    title: "Mobile Robot Simulation",
    featured: true,
    problem: "Testing autonomous rover navigation directly on hardware is slow and risks damage during iteration.",
    solution: "Virtual autonomous navigation stack demonstrating path planning, obstacle avoidance, and SLAM mapping prior to hardware deployment.",
    engineering: "Configured ROS2, Gazebo, Nav2, and SLAM alongside URDF modeling workflows developed during Horizon Mars Rover Team engineering.",
    image: "/assets/images/demo.gif",
    tags: ["ROS2", "Gazebo", "Nav2", "SLAM"],
    architecture: {
      layers: [
        {
          label: "Model",
          nodes: [
            { title: "URDF / XML Model", subtitle: "Geometry & kinematics", accent: "#6366f1" },
            { title: "Gazebo Sim", subtitle: "LiDAR, Camera & IMU", accent: "#6366f1" }
          ]
        },
        {
          label: "Middleware",
          nodes: [
            { title: "ROS2 Nodes", subtitle: "Topics, TF & control", accent: "#3b82f6" }
          ]
        },
        {
          label: "Autonomy",
          nodes: [
            { title: "SLAM", subtitle: "Mapping & localization", accent: "#f59e0b" },
            { title: "Nav2 Stack", subtitle: "Path planning & avoidance", accent: "#f59e0b" }
          ]
        },
        {
          label: "Actuation",
          nodes: [
            { title: "RViz Visualization", subtitle: "Telemetry & paths", accent: "#10b981" },
            { title: "Hardware Bridge", subtitle: "Arduino Due / Servos", accent: "#10b981" }
          ]
        }
      ]
    }
  },
  {
    title: "Food - Match",
    featured: false,
    desc: "Full-stack recipe app enabling users to log in, add, search, review, and modify recipes using the Ninja Food API with full CRUD support.",
    demo: "https://food-match-ugwh.onrender.com/listings",
    repo: "https://github.com/ar1701/Food-Match",
    image: "/assets/images/foodmatch.png",
    tags: ["Node.js", "Express.js", "MongoDB Atlas", "Bootstrap", "Ninja API"]
  },
  {
    title: "Placement Management System",
    featured: false,
    desc: "Portal for CUSAT students providing company visit updates, placement shortlists, and tailored preparation timelines.",
    demo: "https://placement-management-system-1-rdwj.onrender.com/",
    repo: "https://github.com/ar1701/Placement-Management-System",
    image: "/assets/images/pms.png",
    tags: ["Node.js", "MongoDB Atlas", "Gemini API", "Cloudinary", "Bootstrap"]
  }
];

export const achievementsData = [
  {
    title: "Competition & Recognition",
    icon: "fa-trophy",
    color: "#f59e0b",
    details: [
      "<strong>European Rover Challenge 2024</strong> — Represented India in Poland with Team Horizon (<strong>World Rank 18th</strong>)",
      "<strong>Accenture Innovation Challenge</strong> — Jury Choice Award Winner",
      "<strong>12 Hackathons</strong> — 2x Winner, 1x Runner Up, 2x 3rd Position (5 podium finishes)"
    ]
  },
  {
    title: "Leadership",
    icon: "fa-users",
    color: "#3b82f6",
    details: [
      "<strong>TEAM LEAD</strong>, Horizon Mars Rover Team (CUSAT) — Oversaw and coordinated all subsystems for building a Mars Rover",
      "<strong>SIG AI LEAD</strong>, IEEE Execom'24 — Organized campus AI events and led hands-on sessions for junior students"
    ]
  },
  {
    title: "Academic & Milestones",
    icon: "fa-graduation-cap",
    color: "#10b981",
    details: [
      "School of Engineering, CUSAT — B.Tech CSE (2022–2026), <strong>9.6+ CGPA</strong>",
      "Completed <strong>5 Internships</strong> across data platforms, full-stack, AI/ML, embedded systems, and robotics",
      "Built and deployed <strong>7 Projects</strong> and solved <strong>250+ DSA Problems</strong>"
    ]
  }
];
