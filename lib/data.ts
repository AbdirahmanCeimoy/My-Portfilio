export const technologies = [
  "TypeScript",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "PHP",
  "Java Spring Boot",
  "Node.js",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Python",
  "Git",
]

export type Project = {
  title: string
  category: string
  overview: string
  challenge: string
  solution: string
  impact: string
  tech: string[]
  githubUrl: string
  liveUrl?: string
  featured: boolean
  image?: string
}

export const projects: Project[] = [
  {
    title: "WasteVision AI — Waste Detection & Management Platform",
    category: "AI / Computer Vision Platform",
    overview:
      "Full-stack computer-vision platform integrating a YOLOv8m ensemble for real-time urban waste detection across five classes — Plastic, Paper, Glass, Electric, and Person — with a web admin dashboard, Flutter mobile app, and role-based field operations.",
    challenge:
      "Urban waste monitoring relied on manual reporting, causing delays in identifying hotspots and dispatching field teams to act on them.",
    solution:
      "Built the AI inference service in Python (FastAPI + PyTorch + Ultralytics), a Node.js/Express + MongoDB backend, a React admin dashboard, and a Flutter mobile app — with real-time Socket.io alerts, role-based access (Admin, Authority, Staff), and vehicle-linked task-dispatch workflows.",
    impact:
      "Achieved 90.5% mAP@50 on validation; deployed to a production Contabo VPS with an installable Android release, and prepared as a research paper for academic publication.",
    tech: ["Python", "FastAPI", "PyTorch", "YOLOv8", "Node.js", "React", "Flutter", "MongoDB", "Socket.io"],
    githubUrl: "https://github.com/AbdirahmanCeimoy/garbage-detect",
    featured: true,
    image: "/waste-home-page.png",
  },
  {
    title: "IES Membership Management System",
    category: "Enterprise Management Platform",
    overview:
      "Designed and developed the official membership management platform for the Institution of Engineers Somalia (IES). The platform streamlines member registration, membership tracking, policy management, and administrative workflows.",
    challenge:
      "Manual membership processes created significant inefficiencies in member tracking and administration across the organization.",
    solution:
      "Developed a scalable web-based system with role-based access control, member registration workflows, and centralized administrative tooling.",
    impact:
      "Improved operational efficiency and supports real-world organizational activities currently in active use by IES.",
    tech: ["Node.js", "Express.js", "MongoDB", "REST API"],
    githubUrl: "https://github.com/AbdirahmanCeimoy/IES_MEMBERSHIP_SYSTEM",
    featured: true,
    image: "/ies-home-page.png",
  },
  {
    title: "SBI — AI Business Intelligence SaaS Platform",
    category: "AI-Powered Business SaaS",
    overview:
      "A MERN-stack multi-tenant business management platform built for Somali SMEs — covering sales, inventory, customers, financial reports, and a rule-based AI assistant that surfaces business insights.",
    challenge:
      "Somali SMEs lacked an integrated platform to unify sales, inventory, customers, and financial reporting with real-time, AI-driven insight.",
    solution:
      "Built a multi-tenant MERN-stack SaaS with modules for sales, inventory, customers, and financial reports, plus a rule-based AI assistant that answers business questions and surfaces analytics.",
    impact:
      "Gives Somali SMEs an end-to-end business management and BI solution on a single multi-tenant platform, with AI-assisted insights out of the box.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JavaScript", "Rule-based AI"],
    githubUrl: "https://github.com/AbdirahmanCeimoy/SBI-AI-Business-Intelligence-SaaS-Platform",
    featured: true,
    image: "/SBI-PLATFORM.png",
  },
  {
    title: "Student Dropout Prediction System",
    category: "Machine Learning System",
    overview:
      "A machine learning system that predicts student academic outcomes — dropout, enrolled, or graduate — to enable early intervention for at-risk students.",
    challenge:
      "Educational institutions often cannot identify at-risk students early enough to deploy effective interventions.",
    solution:
      "Applied preprocessing pipelines and classification models on real datasets, and integrated the trained model into backend APIs for real-time predictions.",
    impact:
      "Supports early intervention strategies and data-driven academic decision-making at the institutional level.",
    tech: ["Python", "Machine Learning", "Classification", "Data Preprocessing", "REST API"],
    githubUrl: "https://github.com/AbdirahmanCeimoy/student-dropout-prediction-system",
    featured: false,
    image: "/student-droupot.png",
  },
  {
    title: "EduConnect — Academic Task Management",
    category: "Education Technology",
    overview:
      "A web-based academic platform where lecturers assign tasks and students track submissions, with unified workflows for assignment management and status visibility.",
    challenge:
      "Academic task management was fragmented across disconnected tools, causing friction for both lecturers and students.",
    solution:
      "Designed backend workflows for task assignment, submission tracking, and status management inside a single collaborative platform.",
    impact:
      "Improved task organization and submission tracking for lecturers and students across academic institutions.",
    tech: ["Node.js", "React", "MongoDB"],
    githubUrl: "https://github.com/AbdirahmanCeimoy/EduConnect-A-Web-Based-Academic-Task-Management-System",
    featured: false,
    image: "/Edu-connect-web.png",
  },
  {
    title: "Doctor Appointment Application",
    category: "Healthcare Platform",
    overview:
      "An online doctor appointment booking system enabling patients to pre-schedule medical consultations and manage their healthcare interactions.",
    challenge:
      "Traditional appointment booking was time-consuming, error-prone, and forced long in-clinic waiting times.",
    solution:
      "Built backend services for scheduling, user management, and data handling, with doctor availability tracking and booking workflows.",
    impact:
      "Reduced patient waiting time by enabling pre-scheduling of visits for both patients and healthcare providers.",
    tech: ["React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/AbdirahmanCeimoy/Doctor-Apointments-System",
    featured: false,
    image: "/invoc-web.png",
  },
  {
    title: "E-Commerce Platform",
    category: "Commerce System",
    overview:
      "A modern e-commerce platform with product listing, order handling, and full end-to-end backend business logic — built during the HamiSkills internship with a focus on clean structure.",
    challenge:
      "Required a scalable, maintainable architecture for core commerce operations including inventory and orders.",
    solution:
      "Implemented backend logic for managing products, orders, and customers with a Laravel + MySQL stack.",
    impact:
      "Demonstrates scalable commerce architecture and production-quality backend business logic.",
    tech: ["Laravel", "PHP", "MySQL"],
    githubUrl: "https://github.com/AbdirahmanCeimoy/hamiskills-internship-Web-dev-projects-week-Four",
    liveUrl: "https://hamiskills-internship-web-dev-proje.vercel.app/",
    featured: false,
    image: "/E-Commerce Website.jpg",
  },
]

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

export const socialLinks = [
  { href: "https://github.com/AbdirahmanCeimoy", label: "GitHub", icon: "Github" },
  {
    href: "https://www.linkedin.com/in/abdirahman-bashiir-abdullahi-18800838b",
    label: "LinkedIn",
    icon: "Linkedin",
  },
  { href: "https://www.facebook.com/share/17p5U3ufSg/", label: "Facebook", icon: "Facebook" },
]

export const contactInfo = {
  whatsapp: "+252612074218",
  email: "Apdirahmanbashirapdullahi@gmail.com",
}

export type Experience = {
  id: string
  title: string
  badge: string
  badgeType: "gold" | "silver" | "blue" | "green"
  role: string
  achievement: string
  description: string
  images: string[]
}

export const experiences: Experience[] = [
  {
    id: "ai-somalia",
    title: "AI Somalia — 7-Day AI Bootcamp",
    badge: "1st Place",
    badgeType: "gold",
    role: "First Place Winner & Organizer",
    achievement:
      "Won first place by delivering practical AI solutions while co-organizing a multi-university innovation program.",
    description:
      "Successfully completed the 7-Day AI Bootcamp organized by the AI Somalia Community, bringing together students and professionals from over 10 universities in Mogadishu. Delivered a top-ranked project while contributing to program organization and participant mentorship — reflecting Somalia's growing technology ecosystem.",
    images: ["/ai-somalia.jpg", "/ai-somalia-brand.jpg", "/ai-me.jpg"],
  },
  {
    id: "hami-skills",
    title: "HamiSkills Internship Program",
    badge: "Internship",
    badgeType: "blue",
    role: "Web Development Intern",
    achievement:
      "Developed real-world applications and strengthened professional software development practices.",
    description:
      "Selected for the HamiSkills 4-week remote web development internship. Completed structured weekly projects, participated in mentor-led sessions, and built a verified portfolio of work. The program emphasized professional workflows, industry standards, and the practical application of full-stack skills.",
    images: ["/aqbalitan-hemis.jpg", "/certifiate-hemis.jpg", "/recomendation-hemis.jpg"],
  },
  {
    id: "somnog-8",
    title: "SOMNOG 8",
    badge: "Participant",
    badgeType: "silver",
    role: "Software Development Track Participant",
    achievement:
      "Participated in intensive hands-on workshops and real-world software development challenges.",
    description:
      "Selected from a competitive process as one of 110 participants at the SomNOG 8 training program, Jazeera University. Joined the Software Development track, focusing on practical skill-building, collaborative learning, and solving real-world ICT challenges in Somalia's digital ecosystem.",
    images: ["/somnog-8-shahaado-3.jpg", "/somnog-8-brand.jpg", "/somnog-8-shahaado-2.jpg"],
  },
  {
    id: "ieee-competition",
    title: "International Coding Competition — IEEE",
    badge: "Participant",
    badgeType: "blue",
    role: "24-Hour Coding Challenge Participant",
    achievement:
      "Solved algorithmic and software engineering problems under competitive international time constraints.",
    description:
      "Competed in an international 24-hour coding challenge organized by IEEE, facing developers from around the world. The competition tested problem-solving depth, coding proficiency, and performance under pressure — strengthening algorithm optimization and competitive programming skills.",
    images: ["/ieee-face.jpg", "/ieee-brand.jpg", "/ieee-maan.jpg"],
  },
]
