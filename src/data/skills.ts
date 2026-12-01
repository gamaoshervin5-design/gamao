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
    id: "troubleshooting-networking",
    category: "Troubleshooting & Networking",
    summary: "Foundational hardware, software, and network connectivity support.",
    icon: "wrench",
    items: [
      {
        name: "Basic Troubleshooting",
        context: "Hardware, software & system issue diagnosis",
      },
      {
        name: "Networking",
        context: "Basic network configuration & connectivity",
      },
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
];
