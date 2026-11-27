export type SkillCategoryIcon =
  | "code"
  | "layout"
  | "server"
  | "database"
  | "wrench";

export interface SkillItem {
  name: string;
  context: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  summary: string;
  icon: SkillCategoryIcon;
  items: SkillItem[];
}

/**
 * Editable technical skills list.
 * Update, add, or reorder categories and skills here without modifying UI components.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    category: "Programming",
    summary: "Core languages used for logic, scripting, and application flow.",
    icon: "code",
    items: [
      { name: "PHP", context: "Server-side scripting & API endpoints" },
      { name: "JavaScript", context: "Client-side behavior & DOM interaction" },
    ],
  },
  {
    id: "frontend",
    category: "Frontend Development",
    summary: "Semantic structure and responsive interface styling.",
    icon: "layout",
    items: [
      { name: "HTML", context: "Accessible semantic document structure" },
      { name: "CSS", context: "Responsive layout systems & styling" },
    ],
  },
  {
    id: "backend",
    category: "Backend Development",
    summary: "Request handling, authentication logic, and data integration.",
    icon: "server",
    items: [
      { name: "PHP", context: "Form processing, sessions & CRUD services" },
    ],
  },
  {
    id: "database",
    category: "Database",
    summary: "Relational schema modeling, SQL queries, and administration.",
    icon: "database",
    items: [
      { name: "MySQL", context: "Relational schema & SQL querying" },
      { name: "phpMyAdmin", context: "Database inspection & administration" },
    ],
  },
  {
    id: "tools",
    category: "Development Tools",
    summary: "Version control, code authoring, and local server environments.",
    icon: "wrench",
    items: [
      { name: "GitHub", context: "Source control & repository hosting" },
      { name: "Visual Studio Code", context: "Primary IDE & debugging workflow" },
      { name: "XAMPP", context: "Local Apache, MariaDB & PHP stack" },
    ],
  },
];
