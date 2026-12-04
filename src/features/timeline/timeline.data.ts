import { Briefcase, GraduationCap, TrendingUp, Wrench, type LucideIcon } from "lucide-react";

export interface TimelineItem {
  icon: LucideIcon;
  title: string;
  image: string;
  imageAlt: string;
  content: string[];
}

export const timelineData: TimelineItem[] = [
  {
    icon: GraduationCap,
    title: "Education",
    image: "/images/timeline/education-journey.png",
    imageAlt: "Study desk with graduation cap, engineering notebook, books, and AI coursework on a laptop",
    content: [
      "HSE - Child Jesus Matriculation Higher Secondary School, Unnamalaikadai [2018 - 2020]",
      "BE (CSE) - Bethlahem Institute of Engineering, Karungal [2020 - 2024]",
    ],
  },
  {
    icon: Briefcase,
    title: "Career",
    image: "/images/timeline/career-journey.png",
    imageAlt: "AI developer workstation with computer vision dashboards and a collaborative technology office",
    content: [
      "2023 - Academic Project using Deep Learning",
      "2024 - Python/Django Intern",
      "2024 - Assistant Technical Writer",
      "2025 - AI Developer",
    ],
  },
  {
    icon: TrendingUp,
    title: "Personal Journey",
    image: "/images/timeline/personal-journey.png",
    imageAlt: "Illuminated path showing milestones of learning, collaboration, and professional growth toward a city skyline",
    content: [
      "2020 - Transitioned from school to engineering, building core technical foundations",
      "2023 - Achieved significant research milestones and actively explored career opportunities",
      "2024 - Placed in an Assistant Technical Writer role, documenting AI research",
      "2025 - Joined Grow Space Innovations as an AI Developer, building AI systems",
      "2026 - Focused on AI-powered HRMS, computer vision, and full-stack business applications",
    ],
  },
  {
    icon: Wrench,
    title: "Skills",
    image: "/images/timeline/technical-skills.png",
    imageAlt: "Developer workspace surrounded by AI, coding, database, cloud, computer vision, and streaming icons",
    content: [
      "- Frontend Development",
      "- Backend Development",
      "- Databases & Cloud Services",
      "- Full-Stack Business Applications",
      "- Artificial Intelligence",
      "- Computer Vision Models",
      "- Optimization & Performance Tuning",
      "- Real-Time Video Streaming",
      "- DevOps & Version Control",
    ],
  },
];
