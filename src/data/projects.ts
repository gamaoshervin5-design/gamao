export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: "Academic Thesis" | "Editable Placeholder";
  statusLabel: string;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  technologies: string[];
  features: string[];
  featured?: boolean;
  isPlaceholder?: boolean;
  repoUrl?: string;
}

/**
 * Editable portfolio projects list.
 * Replace placeholder entries (02-06) with completed or upcoming repositories as they are built.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "trash-to-cash",
    index: "01",
    title: "Figma Designing and UI/UX Interface",
    category: "Academic Thesis",
    statusLabel: "First Seminar Topic",
    description:
      "A seminar session during the Cebu educational tour featuring a presentation on the Design Process Using Figma, where participants learned about the process of designing user interfaces and creating digital prototypes.",
    thumbnail: "/assets/aistudio/image_6eeba11a.png",
    thumbnailAlt: "Design Process Using Figma seminar presentation slide",
    technologies: [
      "Flutter",
      "PHP",
      "MySQL",
      "ESP8266",
      "ESP32-CAM",
      "Google Gemini AI",
      "QR Code",
      "IoT",
    ],
    features: [
      "Mobile account registration and login",
      "QR-based machine connection",
      "Recyclable material classification",
      "Automatic points allocation",
      "Rewards redemption",
      "MENRO management dashboard",
    ],
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "placeholder-web-app",
    index: "02",
    title: "AI-Augmented Development: How Developers Actually Work in 2026",
    category: "Editable Placeholder",
    statusLabel: "Second Seminar Topic",
    description:
      "A seminar presentation about AI-Augmented Development during the Cebu educational tour, highlighting how artificial intelligence can support software development and improve the way IT professionals create digital solutions.",
    thumbnail: "/assets/aistudio/image_4813a7be.png",
    thumbnailAlt: "AI-Augmented Development presentation slide by Ace Cerio",
    technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    features: [
      "Editable feature highlight 01 — Replace in src/data/projects.ts",
      "Editable feature highlight 02 — Authentication or role workflow",
      "Editable feature highlight 03 — Database-backed CRUD operations",
    ],
    isPlaceholder: true,
  },
  {
    id: "placeholder-database-system",
    index: "03",
    title: "NG KHAI DEVELOPMENT CORPORATION",
    category: "Editable Placeholder",
    statusLabel: "First Company Visit",
    description:
      "During the visit, we attended a presentation about NG Khai Development Corporation and its technology-related products and services. We observed different technology brands and solutions presented on the screen, including computer hardware, networking equipment, and other IT products. The presentation helped us understand how technology companies provide hardware and IT solutions to support the needs of different businesses and organizations.",
    thumbnail: "/assets/aistudio/image_eb80c4ed.png",
    thumbnailAlt: "NG Khai Development Corporation company overview presentation",
    technologies: ["PHP", "MariaDB", "phpMyAdmin", "XAMPP"],
    features: [
      "Normalized relational table structure (placeholder)",
      "Structured search and reporting views (placeholder)",
      "Role-aware data management interface (placeholder)",
    ],
    isPlaceholder: true,
  },
  {
    id: "placeholder-frontend-interface",
    index: "04",
    title: "Smart Network Telecom",
    category: "Editable Placeholder",
    statusLabel: "Second Company Visit",
    description:
      "During this activity, we learned about cybersecurity awareness, particularly how to protect ourselves against online scams. The presentation discussed the importance of being careful when using digital platforms and recognizing possible online threats. One important detail we learned was to avoid suspicious links, verify unfamiliar messages, and never share personal or sensitive information with untrusted sources. This activity helped us understand the importance of online safety and responsible use of technology.",
    thumbnail: "/assets/aistudio/image_6da5cb6e.png",
    thumbnailAlt: "PLDT Smart 3GPP The 5G Standard presentation talk",
    technologies: ["HTML", "CSS", "JavaScript", "Visual Studio Code"],
    features: [
      "Mobile-first responsive layout grid (placeholder)",
      "Interactive client-side state handling (placeholder)",
      "Clean semantic HTML structure (placeholder)",
    ],
    isPlaceholder: true,
  },
  {
    id: "placeholder-api-backend",
    index: "05",
    title: "Emottoons Animation Studio",
    category: "Editable Placeholder",
    statusLabel: "Fourth Company Visit",
    description:
      "During this activity, we observed how digital animation and illustration are created using specialized equipment and software. I saw an artist working with a digital drawing tablet and stylus to create digital artwork. I learned specific skills such as digital drawing, creativity, attention to detail, patience, and proper use of digital tools for designing. One important detail I noticed was how artists use technology and artistic skills together to bring their ideas to life. This activity helped me appreciate the effort and technical knowledge involved in animation production and inspired me to explore digital creativity further.",
    thumbnail: "/assets/aistudio/image_42408db3.png",
    thumbnailAlt: "Emot Toons Animation Studio, Hliion, and DigiDraw studio certificate wall",
    technologies: ["PHP", "MySQL", "GitHub", "XAMPP"],
    features: [
      "Structured JSON request and response handling (placeholder)",
      "Parameterized SQL queries for data safety (placeholder)",
      "Version-controlled API documentation (placeholder)",
    ],
    isPlaceholder: true,
  },
  {
    id: "placeholder-iot-utility",
    index: "06",
    title: "UP Cebu Business Incubator for IT",
    category: "Editable Placeholder",
    statusLabel: "Fifth Company Visit",
    description:
      "During this activity, we learned about the role of the UP Cebu Business Incubator in supporting innovation, entrepreneurship, and technology-based business ideas. I gained knowledge about how business concepts are developed into potential products and services through creativity, research, and technological skills. I also learned the importance of critical thinking, problem-solving, teamwork, and entrepreneurial skills in developing innovative solutions. One important detail I noticed was how technology and business ideas can work together to create opportunities for future IT professionals. This activity inspired me to become more creative and explore how my IT knowledge can be used to develop useful projects and business solutions",
    thumbnail: "/assets/aistudio/image_54333ade.png",
    thumbnailAlt: "University of the Philippines Cebu auditorium presentation screen",
    technologies: ["JavaScript", "PHP", "MySQL", "GitHub"],
    features: [
      "Problem statement & solution scope (placeholder)",
      "Core user workflow summary (placeholder)",
      "Key technical learnings (placeholder)",
    ],
    isPlaceholder: true,
  },
  {
    id: "placeholder-upcoming-build",
    index: "07",
    title: "FizzBuzz Inc.",
    category: "Editable Placeholder",
    statusLabel: "Last Company Visit",
    description:
      "During this activity, we learned about FizzBuzz, Inc. and its work in the technology industry. The presentation gave us an overview of how technology is applied in developing solutions and supporting business operations. I gained a better understanding of the importance of technical skills, critical thinking, problem-solving, teamwork, and effective communication in a professional IT environment. One important detail I noticed was how the presenters shared their knowledge and experiences, giving us a better idea of the actual work and responsibilities of IT professionals. This activity inspired me to continue improving my technical abilities and prepare myself for future opportunities in the IT industry.",
    thumbnail: "/assets/aistudio/image_4720e559.png",
    thumbnailAlt: "FizzBuzz Inc team presentation and workshop session",
    technologies: ["PHP", "JavaScript", "MySQL", "GitHub"],
    features: [
      "Editable feature highlight 01 — Replace in src/data/projects.ts",
      "Editable feature highlight 02 — Core architecture & data flow",
      "Editable feature highlight 03 — Testing & deployment notes",
    ],
    isPlaceholder: true,
  },
];
