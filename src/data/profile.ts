export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  isPlaceholder?: boolean;
}

export interface AboutBlock {
  id: string;
  label: string;
  title: string;
  content: string;
  isPlaceholder?: boolean;
}

export const PROFILE = {
  greeting: "Hello, I'm",
  name: "Shervin Gamao",
  initials: "SG",
  title: "IT Student | Aspiring Software Developer",
  heroIntro:
    "Bachelor of Science in Information Technology student at West Visayas State University - Lambunao Campus, focused on building dependable web applications with HTML, CSS, JavaScript, PHP, and MySQL. Dedicated to writing clean, structured code and growing continuously as an aspiring software developer.",
  portraitImage: "/assets/aistudio/image_dfccc9b8.png",
  portraitAlt: "Portrait of Shervin Gamao, Information Technology student and aspiring software developer",
  resumePath: "/resume.pdf",
  resumeFileName: "Shervin_Gamao_Resume.pdf",
  email: "gamaoshervin5@gmail.com",
  location: "Lambunao, Iloilo, Philippines",
  githubUrl: "https://github.com/gamaoshervin5-design",
  githubHandle: "github.com/gamaoshervin5-design",
  linkedinUrl: "https://linkedin.com/in/your-linkedin-profile",
  linkedinHandle: "linkedin.com/in/your-linkedin-profile",
};

export const ABOUT_BLOCKS: AboutBlock[] = [
  {
    id: "introduction",
    label: "Personal Introduction",
    title: "Builder Mindset & Industry Curiosity",
    content:
      "I am a Bachelor of Science in Information Technology student at West Visayas State University - Lambunao Campus (2023 - Present). Building on my Senior High School ICT-TVL background, I focus on turning practical needs into structured software while applying lessons from seminars and company visits on UI/UX design, AI-augmented workflows, online safety, and IT operations.",
  },
  {
    id: "education",
    label: "Educational Background",
    title: "WVSU - Lambunao & ICT-TVL Track",
    content:
      "Currently pursuing a Bachelor of Science in Information Technology at West Visayas State University - Lambunao Campus (2023 - Present), following the Information and Communications Technology - TVL Track at Lambunao National High School - SHS (2021 - 2023).",
  },
  {
    id: "interests",
    label: "Technical & Creative Interests",
    title: "Web Systems, UI/UX & Digital Innovation",
    content:
      "My technical interests center on PHP backend logic, JavaScript interactivity, MySQL database design, and Figma UI/UX prototyping—alongside growing appreciation for AI-augmented development, cybersecurity awareness, and digital creative tools.",
  },
  {
    id: "goals",
    label: "Industry Exposure & Goals",
    title: "Cebu Educational Tour & Career Readiness",
    content:
      "Inspired by visits to NG Khai Development Corporation, Smart Network Telecom, Emottoons Animation Studio, UP Cebu Business Incubator for IT, and FizzBuzz Inc., I aim to keep strengthening my technical skills, critical thinking, teamwork, and communication for future opportunities in the IT industry.",
  },
  {
    id: "specialization",
    label: "Areas of Focus",
    title: "Web Fundamentals, Relational Data & Tooling",
    content:
      "Web application fundamentals (HTML, CSS, JavaScript, PHP), relational database schema design and administration (MySQL, phpMyAdmin), and everyday development workflows using GitHub, Visual Studio Code, and XAMPP.",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    handle: "gamaoshervin5@gmail.com",
    url: "mailto:gamaoshervin5@gmail.com",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "github.com/gamaoshervin5-design",
    url: "https://github.com/gamaoshervin5-design",
  },
];
