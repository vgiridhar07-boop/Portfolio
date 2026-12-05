export type ProjectVisualKind =
  | "study-buddy"
  | "logistics"
  | "id-card"
  | "civic-helpline"
  | "bus-tracking";

export interface Project {
  id: string;
  index: string;
  repoName: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  stack: string[];
  githubUrl: string;
  visualKind: ProjectVisualKind;
  primaryLanguage?: string;
  languages?: string[];
  updatedAt?: string;
}

export interface SkillMetric {
  label: string;
  evidence: string;
  category: "Verified" | "Coursework";
}

export interface EngineeringPillar {
  title: string;
  description: string;
  icon: "bot" | "layers" | "radio" | "compass";
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export const NAV_ITEMS = [
  { href: "#home", id: "home", label: "Home" },
  { href: "#about", id: "about", label: "About" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#education", id: "education", label: "Education" },
  { href: "#contact", id: "contact", label: "Contact" },
] as const;

export const PERSONAL_INFO = {
  name: "Giridhar Sri Anand Sai Vanama",
  firstName: "Giridhar",
  lastName: "Vanama",
  shortName: "Giridhar Vanama",
  initials: "GV",
  headline: "AI & ML Engineering Student | Aspiring Agentic AI Engineer",
  roleShort: "AI & ML STUDENT",
  focusBadge: "ASPIRING AGENTIC AI ENGINEER",
  statusLabel: "B.TECH AI & ML · CLASS OF 2029",
  profileImage: "/images/profile.jpg",
  heroIntro:
    "Second-year B.Tech Artificial Intelligence and Machine Learning student currently studying at VVITU College, building practical full-stack software, LLM-powered tools, and exploring agentic AI systems.",
  aboutQuote:
    "I focus on learning through real builds — connecting artificial intelligence, structured tool workflows, and full-stack engineering to solve practical problems.",
  aboutParagraphs: [
    "I am a second-year undergraduate currently studying at VVITU College (Vasireddy Venkatadri Institute of Technology), pursuing a B.Tech in Artificial Intelligence and Machine Learning with an expected graduation in 2029. My primary interest lies in how modern large language models move beyond single-turn chat into reliable, tool-using agentic AI systems.",
    "Outside coursework, I learn by shipping end-to-end projects across domains that matter locally and practically: AI-assisted education for school students, logistics marketplaces, automated student identity design, offline-first civic grievance routing, and real-time campus bus tracking.",
    "Each repository reflects hands-on experimentation with LLM integrations, API design, databases, real-time messaging protocols, and clean user interfaces — steadily bridging software engineering fundamentals with my long-term goal of engineering dependable agentic AI applications.",
  ],
  github: "https://github.com/vgiridhar07-boop",
  githubHandle: "vgiridhar07-boop",
  linkedin:
    "https://www.linkedin.com/in/giridhar-sri-anand-sai-vanama-806193395/",
  // Configurable contact fields — never fabricated. Set via .env.local or Vercel Environment Variables.
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "Vgiridhar07@gmail.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "",
    location: process.env.NEXT_PUBLIC_LOCATION?.trim() || "",
  },
  education: {
    degree: "B.Tech in Artificial Intelligence and Machine Learning",
    institution: "Vasireddy Venkatadri Institute of Technology (VVITU)",
    collegeShort: "VVITU College",
    status: "Second-year undergraduate student",
    expectedGraduation: "2029",
    courseworkFocus: [
      "Artificial Intelligence & Machine Learning Foundations",
      "Programming Fundamentals (Python, C, Java)",
      "Database Systems & Structured Query Language",
      "Full-Stack Web Systems & LLM API Integration",
    ],
  },
} as const;

export const PROJECTS: Project[] = [
  {
    id: "study-buddy",
    index: "01",
    repoName: "Study-Buddy",
    name: "Study Buddy",
    category: "AI Educational Workspace",
    description:
      "An AI-powered learning workspace for Classes 1–12 across Indian boards, pairing a Gemini voice tutor and textbook gateway with structured mastery paths and an interactive 3D stage.",
    features: [
      "AI voice tutor, document chat, live notes, and question-bank APIs via Google Gemini",
      "5-level mastery progression with diagnostic quizzes and 7-day study planner",
      "Official textbook PDF vault with streaming, Supabase auth, and Three.js 3D stage",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Google Gemini",
      "Supabase",
      "Three.js",
      "Tailwind CSS",
      "Zustand",
    ],
    githubUrl: "https://github.com/vgiridhar07-boop/Study-Buddy",
    visualKind: "study-buddy",
  },
  {
    id: "logistic-delivery-app",
    index: "02",
    repoName: "Logistic-Delivery-App",
    name: "Logistics Delivery Application",
    category: "Marketplace & Live Tracking",
    description:
      "SwiftLoad: a dual-role goods transportation marketplace uniting a customer booking portal, driver partner hub, and admin telemetry dashboard with server-verified ledger accounting.",
    features: [
      "Room-scoped /ws/tracking WebSocket telemetry with 150m geofence arrival completion",
      "Integer-paise commission split ledger and driver earnings settlement views",
      "Provider-abstracted checkout supporting Demo simulation and Cashfree PG HMAC webhooks",
    ],
    stack: [
      "React",
      "Vite",
      "Express.js",
      "SQLite",
      "WebSockets",
      "TypeScript",
      "Leaflet",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/vgiridhar07-boop/Logistic-Delivery-App",
    visualKind: "logistics",
  },
  {
    id: "id-card-generator",
    index: "03",
    repoName: "ID-card-generator",
    name: "ID Card Generator",
    category: "AI Identity Design Studio",
    description:
      "A student ID card generator and AI design studio that translates natural-language prompts into structured CR-80 identity card layouts with multi-format institutional export.",
    features: [
      "Prompt-to-design specification pipeline using Google Gemini with offline preset fallback",
      "Interactive CR-80 front/back previews supporting photos, QR codes, and barcodes",
      "SQLite college vault and draft storage with high-resolution PNG and print PDF export",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Google Gemini",
      "SQLite",
      "Zod",
      "SVG",
    ],
    githubUrl: "https://github.com/vgiridhar07-boop/ID-card-generator",
    visualKind: "id-card",
  },
  {
    id: "civil-issue-complaint-register",
    index: "04",
    repoName: "Civil-issue-complaint-register",
    name: "Civil Issue Complaint Register",
    category: "Civic Grievance Platform",
    description:
      "Civic Helpline India: an offline-first civic grievance portal and pan-India directory covering 36 States/UTs and 170 districts with urgency triage and spatial duplicate checks.",
    features: [
      "Directory across 36 States/UTs, 170 districts, and national helplines (112, 1902, 181)",
      "5-stage complaint lifecycle with 50m spatial duplicate detection and Leaflet maps",
      "Offline IndexedDB ticket queue, PII blurring pre-check, and Flutter mobile module",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Express.js",
      "IndexedDB",
      "Leaflet",
      "Tailwind CSS",
      "Dart",
    ],
    githubUrl:
      "https://github.com/vgiridhar07-boop/Civil-issue-complaint-register",
    visualKind: "civic-helpline",
  },
  {
    id: "bus-tracking-app",
    index: "05",
    repoName: "Bus-Tracking-App",
    name: "Bus Tracking Application",
    category: "Real-Time Fleet Telemetry",
    description:
      "A real-time live fleet and college bus tracker connecting a driver GPS broadcast console to a live student map with MQTT telemetry, ETA calculation, and 3D proximity rendering.",
    features: [
      "Role-based Driver Console for live GPS sharing and Student Map with live filtering",
      "Real-time telemetry transport via MQTT and rate-limited Express/Node API services",
      "Haversine ETA/distance engine paired with Three.js 3D bus proximity visualization",
    ],
    stack: [
      "React",
      "Vite",
      "JavaScript",
      "MQTT",
      "Leaflet",
      "Three.js",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/vgiridhar07-boop/Bus-Tracking-App",
    visualKind: "bus-tracking",
  },
];

export const SKILL_METRICS: SkillMetric[] = [
  {
    label: "TypeScript & JavaScript",
    evidence: "5 / 5 Repositories",
    category: "Verified",
  },
  {
    label: "React & Next.js",
    evidence: "Next.js · React · Vite",
    category: "Verified",
  },
  {
    label: "LLM & Gemini Integration",
    evidence: "Study Buddy · ID Studio",
    category: "Verified",
  },
  {
    label: "Node.js, Express & Databases",
    evidence: "SQL · SQLite · Supabase · IDB",
    category: "Verified",
  },
  {
    label: "Real-Time & Geo Systems",
    evidence: "WebSockets · MQTT · Leaflet",
    category: "Verified",
  },
  {
    label: "AI, ML & Agentic Systems",
    evidence: "B.Tech AI & ML · Active Study",
    category: "Coursework",
  },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    title: "Agentic AI & LLM Workflows",
    description:
      "Experimenting with prompt-to-spec pipelines, structured outputs with Zod, and Google Gemini tool integrations.",
    icon: "bot",
  },
  {
    title: "Full-Stack Web Engineering",
    description:
      "Building complete applications from Next.js and React interfaces down to Express APIs, SQLite, and Supabase schemas.",
    icon: "layers",
  },
  {
    title: "Real-Time & Offline-First",
    description:
      "Implementing WebSockets, MQTT fleet streams, and IndexedDB persistence for unreliable network environments.",
    icon: "radio",
  },
  {
    title: "Learning Through Real Problems",
    description:
      "Focusing on practical domains — education, logistics, civic infrastructure, identity systems, and campus transit.",
    icon: "compass",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Verified in Repositories",
    subtitle:
      "Technologies directly implemented and inspected across my five GitHub projects.",
    items: [
      "TypeScript",
      "JavaScript",
      "SQL / PLpgSQL",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "Google Gemini API",
      "Generative AI",
      "LLM Integration",
      "Prompt Engineering",
      "Supabase",
      "SQLite",
      "IndexedDB",
      "WebSockets",
      "MQTT",
      "Leaflet",
      "Three.js",
      "Zod",
      "Git",
      "GitHub",
    ],
  },
  {
    title: "Academic & Agentic AI Focus",
    subtitle:
      "Core B.Tech AI & ML degree foundations and active engineering exploration areas.",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "AI Agents & Tool Use",
      "Python (Coursework)",
      "C (Coursework)",
      "Java (Coursework)",
    ],
  },
];
