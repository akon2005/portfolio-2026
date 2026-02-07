
import { Code, Terminal, Brain, Rocket, Plane, Gamepad2, Linkedin, Github } from "lucide-react";

export const RESUME_DATA = {
  name: "Vinayak Tripathy",
  title: "Software Developer | Full-Stack & AI Enthusiast",
  initials: "VT",
  location: "Gunupur, Odisha, India",
  locationLink: "https://www.google.com/maps/place/Gunupur",
  about:
    "Results-driven Computer Science student with hands-on experience in full-stack development and AI. Proven track record of building scalable applications and achieving high accuracy in AI models.",
  summary:
    "Results-driven Computer Science student (CGPA: 7.9) with hands-on experience in full-stack development and AI. Proven track record of building scalable applications, including an award-winning Interview Analysis System achieving 95% accuracy. Proficient in Python, Java, and React, seeking to leverage strong problem-solving skills to drive software innovation in a challenging development role.",
  avatarUrl: "/profile.jpg", // Placeholder or from Github
  personalWebsiteUrl: "https://vinayaktripathy.com",
  contact: {
    email: "Vinayaktripathy2005@gmail.com",
    tel: "+91 9938804915",
    social: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/vinayak-tripathy-7931502a3",
        icon: Linkedin,
      },
      {
        name: "GitHub",
        url: "https://github.com/akon2005", // Assumed based on naming convention
        icon: Github,
      },
    ],
  },
  education: [
    {
      school: "GIET University",
      degree: "Bachelor of Technology in Computer Science and Engineering",
      start: "2023",
      end: "2027",
      grade: "CGPA: 7.9",
      description: "Key Coursework: Data Structures, Algorithms, DBMS, AI",
      link: "https://www.giet.edu/",
    },
    {
      school: "Vikash Residential School",
      degree: "Intermediate",
      start: "2021",
      end: "2023",
      location: "Bargarh",
      link: "https://vrsbgh.krishnavikash.com/",
    },
    {
      school: "Kendriya Vidyalaya",
      degree: "Matriculation",
      start: "2019",
      end: "2021",
      location: "Badmal",
      link: "https://no1bolangir.kvs.ac.in/",
    },
  ],
  work: [
    {
      company: "National Aluminium Company Limited (NALCO)",
      link: "https://nalcoindia.com/contact-us/manufacturing-plants/",
      badges: ["Internship"],
      title: "Intern",
      start: "2025-06",
      end: "2025-07",
      description:
        "Contributed to enterprise-level software development, optimizing database queries to reduce load times by 20%. Streamlined workflow automation processes, increasing departmental efficiency by 15%. Validated software performance through rigorous testing cycles, ensuring 99.9% system uptime.",
    },
    {
      company: "Internshala",
      link: "https://internshala.com/",
      badges: ["Remote", "Internship"],
      title: "Software Developer Intern",
      start: "2024-01",
      end: "2024-02",
      description:
        "Engineered scalable software modules using Python and Java, improving code maintainability by 30%. Collaborated in a remote Agile environment to deliver 3 critical project milestones ahead of schedule. Automated data processing tasks, reducing manual workload by 15 hours per week.",
    },
  ],
  skills: [
    "Python",
    "Java",
    "HTML5/CSS3",
    "JavaScript (ES6+)",
    "Node.js",
    "React.js",
    "OpenCV",
    "Socket.IO",
    "Express.js",
    "MongoDB",
    "Google Firebase",
    "REST APIs",
    "Git/GitHub",
    "VS Code",
  ],
  projects: [
    {
      title: "Quantifying Interview Presence with Multimodal AI",
      techStack: ["Python", "OpenCV", "Machine Learning"],
      description:
        "Architected a Multimodal AI system achieving 90% accuracy in detecting candidate behavioral cues. Processed video data using Computer Vision to analyze eye contact and body language for performance evaluation.",
      link: {
        label: "GitHub",
        href: "https://github.com/akon2005/Quantifying-Interview-Presence-with-Multimodal-AI",
      },
      icon: Brain,
    },
    {
      title: "Interactive Text-Based Adventure Game",
      techStack: ["Python", "GUI Frameworks"],
      description:
        "Designed an immersive RPG utilizing OOP to manage complex game states. Created a custom GUI, resulting in a 40% increase in user engagement compared to console versions.",
      link: {
        label: "GitHub",
        href: "#",
      },
      icon: Gamepad2,
    },
    {
      title: "Airline Reservation System",
      techStack: ["Java", "MongoDB", "Backend Services"],
      description:
        "Engineered a robust Flight Booking System handling 500+ mock transactions with zero database inconsistencies. Integrated a MongoDB backend to manage passenger records, reducing data retrieval latency by 35%.",
      link: {
        label: "GitHub",
        href: "https://github.com/akon2005/Airline-Reservation-System",
      },
      icon: Plane,
    },
  ],
} as const;
