export interface ExperienceItem {
  title: string;
  company: string;
  parentCompany?: string;
  location: string;
  duration: string;
  description: string[];
}

export const experiences: ExperienceItem[] = [
  {
    title: "AI Developer",
    company: "Grow Space Innovations",
    parentCompany: "iQue Ventures Pvt. Ltd.",
    location: "Bengaluru, India",
    duration: "June 2025 – Present",
    description: [
      "Build AI business tools for HRMS, attendance, employee analytics, and administrative dashboards.",
      "Develop real-time person detection, multi-object tracking, and facial recognition for RTSP camera streams.",
      "Create facial-recognition attendance workflows and multi-camera streaming with FastAPI, PostgreSQL, React, TypeScript, WebRTC, and machine-learning pipelines.",
    ],
  },
  {
    title: "Assistant Technical Writer",
    company: "Rpinnacle Research Solutions",
    parentCompany: "Resbee Info Technologies Pvt Ltd",
    location: "Tamil Nadu, India",
    duration: "Aug 2024 – Mar 2025",
    description: [
      "Prepared technical documentation and research reports for deep-learning and data-science projects.",
      "Analyzed datasets and documented experimental evaluations and comparative model studies.",
      "Interpreted findings, documented limitations, and supported research publications with methods and results.",
    ],
  },
  {
    title: "Python/Django Intern",
    company: "Clovion Tech Solutions Pvt. Ltd.",
    location: "Azhagiyamandapam, Tamil Nadu",
    duration: "Jan 2024 – Mar 2024",
    description: [
      "Developed web-application backend features with Python and Django.",
      "Implemented database operations, business logic, and REST API functionality.",
      "Maintained application modules and collaborated on debugging and backend improvements.",
    ],
  },
  {
    title: "Python Programming Intern",
    company: "Srishti Innovations",
    parentCompany: "Technopark",
    location: "Trivandrum, Kerala, India",
    duration: "Jul 2023",
    description: [
      "Built Python solutions for practical programming challenges.",
      "Applied core programming concepts, data structures, and file handling in assignments.",
      "Practiced debugging and problem solving through hands-on development exercises.",
    ],
  },
  {
    title: "In-Plant Training",
    company: "iTrobes Technologies Pvt. Ltd.",
    location: "Marthandam, Tamil Nadu",
    duration: "Jul 2022",
    description: [
      "Observed software development processes and industry IT workflows.",
      "Learned the software development lifecycle from planning through implementation and deployment.",
      "Gained exposure to team collaboration and project management practices.",
    ],
  },
];



