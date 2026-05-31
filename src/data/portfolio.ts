/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT YOUR PORTFOLIO HERE
 * ─────────────────────────────────────────────────────────────
 *  This is the ONLY file you need to touch to fill in your info.
 *  Everything on the site is driven by the objects below.
 */

export const profile = {
  name: "Lakshay Jain",
  role: "Full Stack Developer",
  // Rotating words emphasized in the hero headline
  roles: ["Full Stack Developer", "Software Engineer", "Backend Developer"],
  tagline:
    "Full-stack developer building scalable, cloud-native applications with Golang, React, and Kubernetes.",
  about:
    "I'm a Full Stack Developer and Software Engineer Intern at Brevo, where I build scalable, cloud-native features with Golang, React, and MongoDB on Kubernetes. I enjoy modernizing legacy systems, building internal AI agents with Claude Code, and shipping production features that serve real user traffic. I've got a strong foundation in system design, RESTful APIs, and core Java — with 400+ DSA problems solved along the way.",
  location: "India",
  email: "lakshayjain312@gmail.com",
  // Drop your resume PDF in /public and set this to "/resume.pdf" to show the button.
  resumeUrl: "",
  // Drop an image in /public and set e.g. "/avatar.jpg" (leave "" to show initials).
  avatarUrl: "",
};

export const socials = {
  github: "https://github.com/lakshayyjain",
  linkedin: "https://linkedin.com/in/lakshay-jain-lj3201/",
  twitter: "",
  email: `mailto:${profile.email}`,
};

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["Go (Golang)", "Java", "JavaScript", "SQL"],
  },
  {
    category: "Backend & Frameworks",
    items: [
      "Spring Boot",
      "RESTful APIs",
      "Spring Security",
      "Hibernate / JPA",
      "Microservices",
      "System Design",
    ],
  },
  {
    category: "Frontend",
    items: [
      "React.js",
      "Microfrontends",
      "Redux",
      "HTML5",
      "CSS3",
      "Chakra UI",
    ],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Flyway"],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "AWS",
      "Docker",
      "Kubernetes",
      "ArgoCD",
      "Cloudflare Pages",
      "CI/CD",
      "GitHub Actions",
      "Git",
    ],
  },
  {
    category: "AI & Automation",
    items: ["Claude Code", "Prompt Engineering", "AI Agents & Skills"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  live?: string;
  source?: string;
  gradient?: [string, string];
};

export const projects: Project[] = [
  {
    title: "Campaign Scheduler & Status Tracker",
    description:
      "A scalable full-stack campaign scheduling system for email, WhatsApp, and SMS channels via Brevo APIs — cutting campaign setup time by 70%. Microfrontend React UI with Redux and gocron-based job scheduling, deployed via ArgoCD on Kubernetes with the frontend on Cloudflare Pages.",
    tags: ["Golang", "React", "MongoDB", "Redux", "Kubernetes"],
    live: "",
    source: "",
    gradient: ["#6366f1", "#a855f7"],
  },
  {
    title: "Client Snap — Customer Management Dashboard",
    description:
      "A full-stack customer management dashboard built with Spring Boot, PostgreSQL, and JWT-based Spring Security. Deployed on AWS EC2 with Docker and automated CI/CD via GitHub Actions — reducing manual paperwork by 80% and improving operational efficiency by 60%.",
    tags: ["Spring Boot", "PostgreSQL", "Docker", "AWS", "JWT"],
    live: "",
    source: "",
    gradient: ["#06b6d4", "#3b82f6"],
  },
  {
    title: "AI Email Reply Generator",
    description:
      "An AI-powered email response system using Spring Boot, Spring AI, and Google's Gemini API, with prompt engineering for tone-aware replies. Shipped as a Chrome Extension integrated into the Gmail UI for one-click “AI Reply”.",
    tags: ["Spring Boot", "Spring AI", "Gemini API", "Chrome Extension"],
    live: "",
    source: "",
    gradient: ["#f59e0b", "#ef4444"],
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  description: string;
  current?: boolean;
};

export const experience: Experience[] = [
  {
    company: "Brevo",
    role: "Software Engineer Intern",
    period: "Feb 2026 — Present",
    description:
      "Building and shipping scalable, cloud-native full-stack features with Golang, React, and MongoDB, deployed on Kubernetes with ArgoCD. Revamped 5+ legacy PHP/PHTML pages to Go/React with live production deployments, and built internal AI agents and skills with Claude Code adopted across cross-functional teams.",
    current: true,
  },
  {
    company: "ABES Engineering College",
    role: "B.Tech — Computer Science (AI & ML)",
    period: "Nov 2022 — Jun 2026",
    description: "CGPA: 7.84 / 10. Specialization in Artificial Intelligence & Machine Learning.",
  },
];

export type Achievement = {
  title: string;
  detail: string;
  icon: "cert" | "trophy" | "code" | "star";
};

export const achievements: Achievement[] = [
  {
    title: "Microsoft Certified: Azure Fundamentals",
    detail: "Foundational knowledge of cloud concepts and architecture.",
    icon: "cert",
  },
  {
    title: "Winner — Hack-A-Thon 2K24, IMS Ghaziabad",
    detail: "Led backend development under tight deadlines.",
    icon: "trophy",
  },
  {
    title: "400+ DSA Problems Solved",
    detail: "Across LeetCode, CodeChef, HackerRank, and Codeforces.",
    icon: "code",
  },
  {
    title: "Top 5,000 of 25,000+ — Build with India Hackathon",
    detail: "Finale hosted at the Google Office.",
    icon: "star",
  },
];

// Quick stats shown in the About section.
export const stats: { label: string; value: string }[] = [
  { label: "DSA Problems", value: "400+" },
  { label: "Projects Shipped", value: "3+" },
  { label: "CGPA", value: "7.84" },
];
