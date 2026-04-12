export const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

export const stats = [
  { label: "Products Shipped", value: "6+" },
  { label: "Solvio AI Hackathon", value: "1st Runner-Up" },
  { label: "University Innovation Hub Program", value: "1st Place" },
  { label: "Codeforces Rating", value: "1327" }
];

export const projects = [
  {
    title: "VisionGuard.ai",
    subtitle: "AI Security Surveillance System",
    category: "SOLVIO AI Hackathon 2025",
    description:
      "An AI-powered real-time security surveillance platform built in a 4-member team to monitor live feeds, detect people, and support anomaly-aware security workflows.",
    highlights: [
      "Led frontend development and UI/UX for the product experience",
      "Implemented low-latency video feed transmission with WebRTC",
      "Used client-side YOLO detection to reduce unnecessary backend processing"
    ],
    stack: ["React", "WebRTC", "OpenCV", "YOLO"],
    status: "National AI hackathon, 1st Runner-Up",
    github: "#",
    demo: "#"
  },
  {
    title: "AI Live Voice Assistant",
    subtitle: "Real-Time Desktop AI Assistant",
    category: "2025",
    description:
      "A desktop-based AI assistant with live screen sharing and voice interaction, designed for low-latency multimodal guidance.",
    highlights: [
      "Built with Electron.js for desktop-native interaction",
      "Optimized frame streaming and sampling for real-time analysis",
      "Integrated Gemini multimodal API for context-aware voice guidance"
    ],
    stack: ["Electron.js", "WebRTC", "WebSocket", "Gemini API"],
    status: "Real-time multimodal system",
    github: "https://bit.ly/4pLRMuX",
    demo: "#"
  },
  {
    title: "Bebsapati App",
    subtitle: "Business Management Mobile Product",
    category: "Startup",
    description:
      "A production-grade business management application frontend built for mobile, focused on practical workflows for business owners.",
    highlights: [
      "Built the Android app frontend using React Native and Expo",
      "Structured around modular screens and scalable state flows",
      "Product decisions were shaped around real business pain points"
    ],
    stack: ["React Native", "Expo", "Mobile UI", "Product Design"],
    status: "Startup product with pre-seed backing",
    github: "#",
    demo: "https://bit.ly/3XwZInH"
  },
  {
    title: "EduNexus",
    subtitle: "EdTech Learning Platform",
    category: "Learnathon 3.0",
    description:
      "A responsive learning platform with student and instructor portals, built to support structured course progression and clean educational workflows.",
    highlights: [
      "Built responsive portals with React and JavaScript",
      "Implemented authentication, course browsing, and lesson progression",
      "Integrated REST APIs for enrollment, quizzes, comments, and analytics"
    ],
    stack: ["React", "JavaScript", "REST APIs"],
    status: "Learnathon platform build",
    github: "https://github.com/Learnathon-By-Geeky-Solutions/react-fusion",
    demo: "#"
  }
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
      { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "Vite", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" }
    ]
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
      { name: "Gemini AI", logo: "https://www.gstatic.com/devrel-devsite/prod/v2d2c2f0920cd41ccef5c946b183b1654558ff41667b9db1d1e5cfc008e1b5b9b/google_favicon_48dp.png" },
      { name: "GraphQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg" }
    ]
  },
  {
    title: "Database & ORM",
    items: [
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
      { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
      { name: "Prisma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg" },
      { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
      { name: "Mongoose", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongoose/mongoose-original.svg" },
      { name: "Redis", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" }
    ]
  },
  {
    title: "Tools & Others",
    items: [
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
      { name: "VS Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
      { name: "Electron", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/electron/electron-original.svg" },
      { name: "WebRTC", logo: "https://webrtc.org/assets/images/webrtc-logo-vert-retro-255x305.png" },
      { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" }
    ]
  }
];

export const experiences = [
  {
    title: "Campus Coordinator",
    company: "Youth Upskill Network - YUNet",
    type: "Leadership",
    period: "Jan 2026 - Present",
    duration: "4 mos",
    location: "Bangladesh",
    description:
      "Contributing to student-focused upskilling initiatives, community coordination, and campus-level engagement efforts."
  },
  {
    title: "Founder and CEO",
    company: "DeveloFirm",
    type: "Part-time",
    period: "Dec 2023 - Present",
    duration: "2 yrs 5 mos",
    location: "Kotchandpur Upazila, Khulna, Bangladesh · Remote",
    description:
      "Leading a software services company focused on web, mobile, UI/UX, and custom software delivery for real client needs."
  },
  {
    title: "Founder and CEO",
    company: "Bebsapati",
    type: "Part-time",
    period: "Jan 2025 - Present",
    duration: "Ongoing",
    location: "Kotchandpur Upazila, Khulna, Bangladesh · Remote",
    description:
      "Building a business automation product around practical merchant pain points, product execution, and startup growth."
  },
  {
    title: "Industrial Attachment Trainee",
    company: "Brain Station 23",
    type: "Internship",
    period: "Feb 2026 - Mar 2026",
    duration: "2 mos",
    location: "Remote",
    description:
      "Gained practical exposure to professional engineering workflows, team collaboration, and software delivery practices."
  },
  {
    title: "Founder and CEO",
    company: "SES IT Solutions",
    type: "Self-employed",
    period: "Dec 2023 - Mar 2025",
    duration: "1 yr 4 mos",
    location: "Rajshahi, Bangladesh",
    description:
      "Led automation, scraping, and service work while managing delivery operations and building technical solutions for clients."
  },
  {
    title: "Doubt Solver",
    company: "UDVASH-উদ্ভাস",
    type: "Part-time",
    period: "Jul 2023 - Feb 2024",
    duration: "8 mos",
    location: "Dhaka, Bangladesh · Remote",
    description:
      "Supported students through academic problem solving, explanation, and concept clarification in a structured learning environment."
  }
];

export const achievements = [
  {
    title: "SOLVIO AI Hackathon 2025 - 1st Runner-Up",
    meta: "Sheba Platform Limited | 2025",
    description:
      "Built VisionGuard.ai, an AI-powered real-time surveillance concept, and secured national-level recognition through strong product execution, technical delivery, and business thinking."
  },
  {
    title: "University Innovation Hub Program - 1st Place",
    meta: "RUET | 2025",
    description:
      "Won first place for building Bebsapati and received pre-seed funding plus incubation support for startup development."
  }
];

export const journey = [
  "Started coding in 2016 while in Class 8.",
  "Learned C from online resources and built a strong curiosity for core programming.",
  "Moved deeper into problem solving and competitive programming.",
  "Joined RUET CSE and expanded into stronger computer science fundamentals and software engineering habits.",
  "Shifted from pure problem solving into building full-stack, mobile, and real-world business software.",
  "Now focused on startup execution, scalable backend systems, real-time apps, and AI-assisted products."
];
