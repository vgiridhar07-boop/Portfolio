export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  verifiedHighlights: string[];
  stack: string[];
  githubUrl: string;
  liveDemoUrl?: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export const PERSONAL_INFO = {
  name: "Giridhar Sri Anand Sai Vanama",
  shortName: "Giridhar Vanama",
  initials: "GV",
  title: "AI & Machine Learning Engineering Student",
  subtitle: "Aspiring Agentic AI Engineer",
  heroDescription:
    "I build practical applications that combine artificial intelligence, full-stack development, and automation. I'm particularly interested in Agentic AI and intelligent systems that solve real-world problems.",
  location: "Guntur, Andhra Pradesh, India",
  email: "vgiridhar07@gmail.com",
  linkedin:
    "https://www.linkedin.com/in/giridhar-sri-anand-sai-vanama-806193395/",
  github: "https://github.com/vgiridhar07-boop",
  githubHandle: "vgiridhar07-boop",
  education: {
    degree: "B.Tech — Artificial Intelligence and Machine Learning",
    institution:
      "Vasireddy Venkatadri International Technological University (VVITU)",
    location: "Guntur, Andhra Pradesh, India",
    expectedGraduation: "2029",
  },
  aboutParagraphs: [
    "I'm an Artificial Intelligence and Machine Learning engineering student interested in building intelligent applications and practical software solutions. My projects explore AI-powered education, logistics, civic technology, identity design, and transportation systems.",
    "I'm continuously developing my skills in machine learning, full-stack engineering, and Agentic AI, with an interest in creating useful products that address real-world problems.",
  ],
} as const;

export const PROJECTS: Project[] = [
  {
    id: "study-buddy",
    name: "Study Buddy",
    category: "AI Educational Platform",
    description:
      "An AI-powered educational platform for school students (Classes 1–12 across CBSE, ICSE, and State Boards) pairing personalized study paths with interactive learning tools.",
    verifiedHighlights: [
      "5-level mastery path, 7-day weekly study scheduler, and diagnostic quizzes",
      "AI study companion, translation, and voice tutor API routes using Google Gemini",
      "Categorized resource vault for notes, uploaded documents, and textbook PDFs",
      "Interactive 3D learning stage built with React Three Fiber and Three.js",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Google Gemini",
      "Supabase",
      "Tailwind CSS",
      "Three.js",
      "Zustand",
    ],
    githubUrl: "https://github.com/vgiridhar07-boop/Study-Buddy",
  },
  {
    id: "swiftload",
    name: "SwiftLoad",
    category: "Logistics Marketplace",
    description:
      "A logistics marketplace connecting customers, drivers, and administrators for digital goods transportation with real-time tracking and server-authoritative settlement ledgers.",
    verifiedHighlights: [
      "Customer booking portal, driver partner hub, and admin telemetry routes",
      "Real-time WebSocket tracking (/ws/tracking) and Leaflet geospatial routing",
      "Integer-paise commission split ledger and driver earnings dashboard",
      "Provider-abstracted payments with active Demo adapter and Cashfree PG live adapter",
    ],
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Express.js",
      "SQLite",
      "WebSockets",
      "TypeScript",
      "Leaflet",
    ],
    githubUrl: "https://github.com/vgiridhar07-boop/Logistic-Delivery-App",
  },
  {
    id: "id-card-generator",
    name: "AI ID Card Generator & Design Studio",
    category: "AI Identity Design Tool",
    description:
      "An intelligent student ID card platform combining institutional card generation with AI-assisted visual design driven by natural-language prompts.",
    verifiedHighlights: [
      "Prompt-to-design specification pipeline via Gemini with offline preset fallback",
      "Interactive front and back CR-80 previews in portrait and landscape layouts",
      "Supports student photos, college logos, signatures, QR codes, and barcodes",
      "SQLite college profile and draft storage with PNG and print-ready PDF export",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Google Gemini",
      "SQLite",
      "SVG",
      "Zod",
    ],
    githubUrl: "https://github.com/vgiridhar07-boop/ID-card-generator",
  },
  {
    id: "civic-helpline-india",
    name: "Civic Helpline India",
    category: "Civic Grievance Platform",
    description:
      "An offline-first civic grievance portal and helpline directory built to help citizens report roads, sanitation, water, and drainage issues across India.",
    verifiedHighlights: [
      "Directory spanning 36 States/UTs, 170 districts, and national emergency helplines",
      "5-stage complaint tracker backed by IndexedDB offline storage and Express API",
      "Rule-based urgency scoring, 50m Haversine duplicate detection, and Leaflet maps",
      "Includes PostgreSQL/PostGIS schema DDL and a Flutter/Dart mobile module",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Express.js",
      "IndexedDB",
      "Leaflet",
      "Tailwind CSS",
      "Flutter / Dart",
    ],
    githubUrl:
      "https://github.com/vgiridhar07-boop/Civil-issue-complaint-register",
  },
  {
    id: "campus-bus",
    name: "CampusBus",
    category: "College Transit Tracker",
    description:
      "A college bus tracking application providing role-based driver GPS broadcasting and a live student map to monitor campus transit locations and seat availability.",
    verifiedHighlights: [
      "Driver Console for continuous GPS sharing, speed/bearing, and occupancy toggles",
      "Student and guest Leaflet map with bus search, filters, and 20s heartbeat TTL",
      "Real-time telemetry over MQTT and REST APIs with Haversine distance and ETA",
      "Proximity Three.js 3D bus rendering paired with live map markers",
    ],
    stack: [
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "Leaflet",
      "MQTT",
      "Three.js",
    ],
    githubUrl: "https://github.com/vgiridhar07-boop/Bus-Tracking-App",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Core Focus & Foundations",
    subtitle:
      "Areas I actively study, practice, and demonstrate independently.",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "Agentic AI",
      "Python",
      "Java",
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Full-Stack Development",
      "API Integration",
      "Git & GitHub",
    ],
  },
  {
    title: "Technologies Applied in Projects",
    subtitle:
      "Frameworks, databases, and protocols used across my five repositories.",
    items: [
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "Google Gemini API",
      "Supabase",
      "SQLite",
      "IndexedDB",
      "WebSockets",
      "MQTT",
      "Leaflet",
      "Three.js",
      "Zod",
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Participated in two hackathons",
    detail:
      "Collaborated under time constraints on rapid prototyping, system design, and full-stack software implementation.",
  },
] as const;
