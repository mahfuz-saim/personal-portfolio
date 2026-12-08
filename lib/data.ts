export const site = {
  name: "Mahfuz Saim",
  handle: "mahfuz-saim",
  email: "mahfuzsaim9@gmail.com",
  location: "Rajshahi, Bangladesh",
  github: "https://github.com/mahfuz-saim",
  linkedin: "https://www.linkedin.com/in/mahfuz-saim/",
  facebook: "https://www.facebook.com/mahfuzsaim9/",
  x: "https://x.com/mahfuz_saim",
  instagram: "https://instagram.com/mahfuz_saim"
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

export const roles = ["Full-Stack Engineer", "Startup Founder", "AI Product Builder", "Real-Time Systems Dev"];

export const stats = [
  { value: 10, suffix: "+", label: "Products shipped to production" },
  { value: 2016, suffix: "", label: "Writing code since", plain: true },
  { value: 1327, suffix: "", label: "Codeforces rating" },
  { value: 2, suffix: "×", label: "Hackathon & innovation podiums" }
];

export type ProjectVisual = "vision" | "finance" | "learning" | "map" | "voice" | "mobile" | "flow" | "edu";

export type Project = {
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  description: string;
  highlights: string[];
  stack: string[];
  status: string;
  visual: ProjectVisual;
  github?: string;
  demo?: string;
  stars?: number;
  featured?: boolean;
};

export const projectFilters = ["All", "AI", "Full-Stack", "Real-Time", "Fintech", "Mobile"];

export const projects: Project[] = [
  {
    title: "VisionGuard.ai",
    subtitle: "AI security surveillance",
    category: "SOLVIO AI Hackathon 2025",
    tags: ["AI", "Real-Time"],
    description:
      "Real-time surveillance platform that monitors live camera feeds, detects people on-device and powers anomaly-aware security workflows. Built in a 4-person team.",
    highlights: [
      "Led frontend engineering and UI/UX for the product",
      "Low-latency video transport over WebRTC",
      "Client-side YOLO inference to cut backend load"
    ],
    stack: ["React", "TypeScript", "WebRTC", "OpenCV", "YOLO"],
    status: "🏆 1st Runner-Up · national AI hackathon",
    visual: "vision",
    featured: true
  },
  {
    title: "BizWizard",
    subtitle: "SME finance copilot",
    category: "FinTechathon",
    tags: ["AI", "Fintech", "Full-Stack"],
    description:
      "Helps small businesses run stock, sales, cash flow and financing decisions. Deterministic code does the money maths; AI only explains and ranks options, never bypassing checks.",
    highlights: [
      "Cash-flow forecasting, alerts and what-if scenarios",
      "Loan offer comparison with affordability checks",
      "AI-vs-rules benchmark harness with rule-based fallback"
    ],
    stack: ["Next.js", "Express", "PostgreSQL", "OpenAI", "TypeScript"],
    status: "Live · full-stack",
    visual: "finance",
    github: "https://github.com/mahfuz-saim/bizwizard",
    demo: "https://bizwizard-lake.vercel.app",
    featured: true
  },
  {
    title: "Ki Shikhle?",
    subtitle: "AI learning tracker for families",
    category: "EdTech · 2026",
    tags: ["AI", "Full-Stack"],
    description:
      "Turns classroom notebook photos into editable AI study notes and lesson-based quizzes, so parents can actually see what their child learned today.",
    highlights: [
      "Image-to-notes pipeline with KaTeX math rendering",
      "Separate student and parent portals with JWT + Argon2id",
      "Edge-ready Hono API on Cloudflare Workers or Node"
    ],
    stack: ["Next.js", "Hono", "Prisma", "PostgreSQL", "Claude API"],
    status: "Live · AI-assisted",
    visual: "learning",
    github: "https://github.com/mahfuz-saim/ki-shikhle",
    demo: "https://ki-shikhle.vercel.app",
    featured: true
  },
  {
    title: "We Help Us",
    subtitle: "Community emergency coordination",
    category: "Civic Tech",
    tags: ["Full-Stack", "Real-Time"],
    description:
      "Community resource intelligence platform to map, share and request rescue gear, transport, medical supplies and skilled people when disaster strikes.",
    highlights: [
      "Live resource map with Leaflet + OpenStreetMap",
      "Real-time requests and updates over Socket.io",
      "Hardened API: Zod, Helmet, rate limiting, JWT"
    ],
    stack: ["React", "Socket.io", "Express", "MongoDB", "Leaflet"],
    status: "Live · most-starred repo",
    visual: "map",
    github: "https://github.com/mahfuz-saim/we-help-us",
    demo: "https://we-help-us.vercel.app",
    stars: 24
  },
  {
    title: "AI Live Voice Assistant",
    subtitle: "Real-time multimodal desktop AI",
    category: "Desktop · 2025",
    tags: ["AI", "Real-Time"],
    description:
      "Electron desktop assistant that watches your shared screen at 1–2 FPS, reasons over frames with Gemini and talks you through technical tasks.",
    highlights: [
      "WebRTC screen capture with adaptive frame sampling",
      "WebSocket streaming with exponential-backoff reconnects",
      "Session history persisted in PostgreSQL"
    ],
    stack: ["Electron", "WebRTC", "WebSocket", "Gemini API", "Node.js"],
    status: "Multimodal · low-latency",
    visual: "voice",
    github: "https://github.com/mahfuz-saim/ai-live-voice-assistant"
  },
  {
    title: "Bebsapati App",
    subtitle: "Business management for merchants",
    category: "Startup",
    tags: ["Mobile", "Fintech"],
    description:
      "Production business-management app for small merchants, shaped around real pain points discovered in the field. Backed by pre-seed funding and incubation.",
    highlights: [
      "Android frontend in React Native + Expo",
      "Modular screens and scalable state flows",
      "Product decisions driven by merchant interviews"
    ],
    stack: ["React Native", "Expo", "TypeScript", "Product Design"],
    status: "🚀 Pre-seed backed startup",
    visual: "mobile",
    demo: "https://bit.ly/3XwZInH"
  },
  {
    title: "PartFlow",
    subtitle: "Parts-to-invoice for field service",
    category: "B2B SaaS demo",
    tags: ["Full-Stack"],
    description:
      "Tracks the chain part used → work order → invoice → van for a commercial kitchen service company, so van stock and billing finally agree.",
    highlights: [
      "Typed Express + Prisma API with one-click reset",
      "12 Vitest/Supertest tests + Playwright E2E script",
      "Tech-friendly mobile flow: log a part in three taps"
    ],
    stack: ["React", "Vite", "Express", "Prisma", "Playwright"],
    status: "Tested · demo-ready",
    visual: "flow",
    github: "https://github.com/mahfuz-saim/partflow"
  },
  {
    title: "EduNexus",
    subtitle: "EdTech learning platform",
    category: "Learnathon 3.0",
    tags: ["Full-Stack"],
    description:
      "Responsive learning platform with student and instructor portals for structured course progression, quizzes and analytics.",
    highlights: [
      "Auth, course browsing and lesson progression",
      "REST integration for enrollment, quizzes and comments",
      "Team build under the Learnathon programme"
    ],
    stack: ["React", "JavaScript", "REST APIs"],
    status: "Team build · Learnathon",
    visual: "edu",
    github: "https://github.com/Learnathon-By-Geeky-Solutions/react-fusion"
  }
];

export const moreRepos = [
  {
    name: "url-shortner-backend",
    description: "JWT-secured URL shortener API with Drizzle ORM, Zod validation and Dockerised PostgreSQL.",
    language: "JavaScript",
    href: "https://github.com/mahfuz-saim/url-shortner-backend"
  },
  {
    name: "biz-wizard",
    description: "Mudi-shop cash-flow guard prototype for Aethermind 2026: baki tracking, restock hints, 14-day forecast.",
    language: "TypeScript",
    href: "https://github.com/mahfuz-saim/biz-wizard"
  },
  {
    name: "kobotoolbox-form-saver",
    description: "Chrome extension that snapshots and restores KoBoToolbox / Enketo form state in one click.",
    language: "JavaScript",
    href: "https://github.com/mahfuz-saim/kobotoolbox-form-saver"
  },
  {
    name: "image-segmentation-comparison",
    description: "Benchmarks Canny, Sobel, Prewitt, watershed and region-growing segmentation with OpenCV.",
    language: "Python",
    href: "https://github.com/mahfuz-saim/image-segmentation-comparison"
  },
  {
    name: "my_cash",
    description: "bKash-style mobile financial service simulation: auth, transactions, history and persistence.",
    language: "C++",
    href: "https://github.com/mahfuz-saim/my_cash"
  },
  {
    name: "student-dashboard",
    description: "Tkinter desktop companion for routines, upcoming sessionals and assignments.",
    language: "Python",
    href: "https://github.com/mahfuz-saim/student-dashboard"
  }
];

export const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  "C++": "#f34b7d"
};

const devicon = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

export type Skill = { name: string; logo: string; invertOnDark?: boolean };

export const skillGroups: { title: string; command: string; items: Skill[] }[] = [
  {
    title: "Frontend",
    command: "ui",
    items: [
      { name: "React", logo: devicon("react/react-original.svg") },
      { name: "Next.js", logo: devicon("nextjs/nextjs-original.svg"), invertOnDark: true },
      { name: "React Native", logo: devicon("react/react-original.svg") },
      { name: "TypeScript", logo: devicon("typescript/typescript-original.svg") },
      { name: "Tailwind CSS", logo: devicon("tailwindcss/tailwindcss-original.svg") },
      { name: "Vite", logo: devicon("vitejs/vitejs-original.svg") }
    ]
  },
  {
    title: "Backend & AI",
    command: "api",
    items: [
      { name: "Node.js", logo: devicon("nodejs/nodejs-original.svg") },
      { name: "Express", logo: devicon("express/express-original.svg"), invertOnDark: true },
      { name: "Python", logo: devicon("python/python-original.svg") },
      { name: "GraphQL", logo: devicon("graphql/graphql-plain.svg") },
      { name: "Socket.io", logo: devicon("socketio/socketio-original.svg"), invertOnDark: true },
      { name: "OpenCV", logo: devicon("opencv/opencv-original.svg") }
    ]
  },
  {
    title: "Data & ORM",
    command: "db",
    items: [
      { name: "PostgreSQL", logo: devicon("postgresql/postgresql-original.svg") },
      { name: "MongoDB", logo: devicon("mongodb/mongodb-original.svg") },
      { name: "Prisma", logo: devicon("prisma/prisma-original.svg"), invertOnDark: true },
      { name: "Redis", logo: devicon("redis/redis-original.svg") },
      { name: "Firebase", logo: devicon("firebase/firebase-original.svg") },
      { name: "Mongoose", logo: devicon("mongoose/mongoose-original.svg") }
    ]
  },
  {
    title: "Tooling & Platform",
    command: "ops",
    items: [
      { name: "Docker", logo: devicon("docker/docker-original.svg") },
      { name: "Git", logo: devicon("git/git-original.svg") },
      { name: "GitHub", logo: devicon("github/github-original.svg"), invertOnDark: true },
      { name: "Electron", logo: devicon("electron/electron-original.svg") },
      { name: "Vercel", logo: devicon("vercel/vercel-original.svg"), invertOnDark: true },
      { name: "Playwright", logo: devicon("playwright/playwright-original.svg") }
    ]
  }
];

export const marqueeTech = [
  "TypeScript",
  "Next.js",
  "React Native",
  "Node.js",
  "Express",
  "Hono",
  "PostgreSQL",
  "Prisma",
  "MongoDB",
  "WebRTC",
  "WebSocket",
  "Socket.io",
  "Gemini API",
  "Claude API",
  "OpenAI",
  "YOLO",
  "OpenCV",
  "Electron",
  "Docker",
  "Playwright"
];

export const experiences = [
  {
    title: "Founder & CEO",
    company: "Bebsapati",
    type: "Startup",
    period: "Jan 2025 — Present",
    location: "Remote · Bangladesh",
    current: true,
    description:
      "Building a business-automation product around real merchant pain points — owning product, engineering and growth from zero to pre-seed.",
    tags: ["Product", "React Native", "Fundraising"]
  },
  {
    title: "Founder & CEO",
    company: "DeveloFirm",
    type: "Part-time",
    period: "Dec 2023 — Present",
    location: "Remote · Khulna, Bangladesh",
    current: true,
    description:
      "Running a software studio that ships web, mobile, UI/UX and custom software for real clients, from scoping to deployment.",
    tags: ["Client delivery", "Full-stack", "UI/UX"]
  },
  {
    title: "Campus Coordinator",
    company: "Youth Upskill Network — YUNet",
    type: "Leadership",
    period: "Jan 2026 — Present",
    location: "Bangladesh",
    current: true,
    description: "Driving student-focused upskilling initiatives, community coordination and campus-level engagement.",
    tags: ["Community", "Leadership"]
  },
  {
    title: "Industrial Attachment Trainee",
    company: "Brain Station 23",
    type: "Internship",
    period: "Feb 2026 — Mar 2026",
    location: "Remote",
    description:
      "Worked inside professional engineering workflows — code review, team collaboration and production delivery practices.",
    tags: ["Industry", "Team workflows"]
  },
  {
    title: "Founder & CEO",
    company: "SES IT Solutions",
    type: "Self-employed",
    period: "Dec 2023 — Mar 2025",
    location: "Rajshahi, Bangladesh",
    description:
      "Led automation, web-scraping and service projects while managing delivery operations and client relationships.",
    tags: ["Automation", "Scraping", "Ops"]
  },
  {
    title: "Doubt Solver",
    company: "UDVASH — উদ্ভাস",
    type: "Part-time",
    period: "Jul 2023 — Feb 2024",
    location: "Remote · Dhaka, Bangladesh",
    description: "Helped students break down hard problems with clear explanations and concept-first reasoning.",
    tags: ["Teaching", "Problem solving"]
  }
];

export const achievements = [
  {
    title: "SOLVIO AI Hackathon 2025",
    place: "1st Runner-Up",
    meta: "Sheba Platform Limited · 2025",
    description:
      "Built VisionGuard.ai, a real-time AI surveillance platform, and earned national recognition for product execution, technical delivery and business thinking."
  },
  {
    title: "University Innovation Hub Program",
    place: "1st Place",
    meta: "RUET · 2025",
    description:
      "Won first place with Bebsapati, securing pre-seed funding and incubation support to grow the startup."
  }
];

export const journey = [
  { tag: "2016", hash: "a1f9c03", message: "init: wrote my first program in Class 8" },
  { tag: "", hash: "b7e21d4", message: "feat: taught myself C from online resources" },
  { tag: "", hash: "c0d4e88", message: "feat: deep-dived into competitive programming" },
  { tag: "RUET", hash: "d93a6f1", message: "chore: joined RUET CSE, sharpened CS fundamentals" },
  { tag: "", hash: "e45b2c7", message: "refactor: from solving problems to shipping full-stack products" },
  { tag: "HEAD", hash: "f8c1a90", message: "feat: startups, real-time systems & AI-assisted products" }
];
