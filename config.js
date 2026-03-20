/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║              PORTFOLIO CONFIGURATION FILE                    ║
 * ║                                                              ║
 * ║  Edit this file to personalize your entire portfolio.        ║
 * ║  No need to touch HTML, CSS, or JS — everything is          ║
 * ║  driven from this single config.                             ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

const CONFIG = {

  // ─── Personal Info ───────────────────────────────────────────
  name: "Het Patel",
  title: "AI & Data Science Engineer",
  tagline: "Engineering intelligent systems and delivering real-world impact through AI and data.",
  roles: ["AI Engineer", "Data Science Expert", "Machine Learning Developer", "Agentic AI Enthusiast"],

  about: {
    description: [
      "I am an engineer and an expert in AI and Data Science, focused on building intelligent, scalable, and impactful solutions.",
      "I specialize in machine learning, data analysis, and modern AI systems, with strong hands-on experience in Python, statistics, and real-world problem solving.",
      "My goal is to design and deploy smart AI-driven systems that solve complex problems and create meaningful value in the real world."
    ],
    resumeUrl: "docs/resume.pdf",
    avatarUrl: ""
  },

  // ─── Social Links ───────────────────────────────────────────
  social: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/in/",
    twitter: "",
    email: ""
  },

  // ─── Skills ─────────────────────────────────────────────────
  skills: [
    { name: "Python",                     level: 90, icon: "🐍" },
    { name: "Data Science",               level: 90, icon: "📊" },
    { name: "Machine Learning",           level: 85, icon: "🤖" },
    { name: "Statistics & Probability",  level: 85, icon: "📈" },
    { name: "SQL",                        level: 85, icon: "🗄️" },
    { name: "Agentic AI / LLMs",         level: 80, icon: "🧠" },
    { name: "Data Visualization",         level: 80, icon: "📉" },
    { name: "Web Development",            level: 70, icon: "🌐" }
  ],

  // ─── Projects ───────────────────────────────────────────────
  projects: [
    {
      title: "AI-Based Student Analyzer",
      description: "An intelligent system that analyzes student performance using machine learning and statistical insights.",
      tech: ["Python", "Pandas", "Machine Learning"],
      liveUrl: "#",
      githubUrl: "#",
      image: "",
      featured: true,
      category: "ai"
    },
    {
      title: "AI Chatbot System",
      description: "A conversational AI system built using LLMs to provide intelligent responses and automate interactions.",
      tech: ["Python", "LLMs", "APIs"],
      liveUrl: "#",
      githubUrl: "#",
      image: "",
      featured: true,
      category: "ai"
    },
    {
      title: "Data Insights Dashboard",
      description: "A data-driven dashboard that extracts meaningful insights using SQL and visualization tools.",
      tech: ["SQL", "Data Visualization"],
      liveUrl: "#",
      githubUrl: "#",
      image: "",
      featured: false,
      category: "data"
    },
    {
      title: "Portfolio Website",
      description: "A modern personal portfolio showcasing projects, skills, and expertise in AI and Data Science.",
      tech: ["HTML", "CSS", "JavaScript"],
      liveUrl: "#",
      githubUrl: "#",
      image: "",
      featured: false,
      category: "web"
    }
  ],

  // ─── Experience / Timeline ──────────────────────────────────
  experience: [
    {
      role: "AI & Data Science Engineer",
      company: "IIT Gandhinagar",
      period: "2024 — Present",
      description: "Applying advanced expertise in AI, machine learning, and data science through real-world projects and engineering solutions.",
      tech: ["Python", "Machine Learning", "Statistics", "SQL"]
    },
    {
      role: "AI & Data Science Practitioner",
      company: "Independent",
      period: "2023 — Present",
      description: "Building AI systems, solving data-driven problems, and continuously advancing skills in modern AI technologies.",
      tech: ["Python", "Pandas", "LLMs", "Data Science"]
    }
  ],

  // ─── Theme Configuration ────────────────────────────────────
  theme: {
    primaryColor: "#6366F1",
    secondaryColor: "#8B5CF6",
    accentColor: "#EC4899",
    bgPrimary: "#0B0D17",
    bgSecondary: "#111427",
    bgCard: "rgba(17, 20, 39, 0.7)",
    textPrimary: "#E2E8F0",
    textSecondary: "#94A3B8",
    textMuted: "#475569",
    glassBg: "rgba(255, 255, 255, 0.03)",
    glassBorder: "rgba(255, 255, 255, 0.08)",
    borderRadius: "16px",
    fontFamily: "'Inter', sans-serif"
  },

  // ─── EmailJS (for contact form) ─────────────────────────────
  emailjs: {
    publicKey: "PROD_EMAILJS_PUBLIC_KEY",
    serviceId: "PROD_EMAILJS_SERVICE_ID",
    templateId: "PROD_EMAILJS_TEMPLATE_ID"
  },

  // ─── Advanced Settings ──────────────────────────────────────
  settings: {
    enableParticles: true,
    enableCursorGlow: true,
    enableSmoothScroll: true,
    enablePreloader: true,
    enableSoundEffects: false,
    particleCount: 50,
    animationSpeed: 1,
  }
};
