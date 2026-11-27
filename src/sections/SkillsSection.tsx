import { Code2, Database, Layout, Server, Wrench } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SKILL_CATEGORIES, SkillCategoryIcon } from "../data/skills";
import { SectionHeader } from "../components/SectionHeader";

function CategoryIcon({ icon }: { icon: SkillCategoryIcon }) {
  const iconClass = "w-5 h-5 text-[#2563EB] dark:text-[#38BDF8]";
  switch (icon) {
    case "code":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "layout":
      return <Layout className={iconClass} aria-hidden="true" />;
    case "server":
      return <Server className={iconClass} aria-hidden="true" />;
    case "database":
      return <Database className={iconClass} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={iconClass} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-t border-slate-200/80 dark:border-[#334155]/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          index="02"
          title="Technical Skills"
          description="Languages, database systems, and development tools used across academic coursework and software projects."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((group, idx) => (
            <motion.article
              key={group.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-xl p-6 bg-white/80 dark:bg-[#1E293B]/75 backdrop-blur-md border border-slate-200 dark:border-[#334155] hover:border-[#3B82F6]/60 dark:hover:border-[#60A5FA]/60 transition-colors duration-200 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 dark:bg-[#3B82F6]/15 border border-[#3B82F6]/20 dark:border-[#38BDF8]/20 flex items-center justify-center shrink-0">
                  <CategoryIcon icon={group.icon} />
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                  {group.category}
                </h3>
              </div>

              <p className="text-xs text-slate-600 dark:text-[#94A3B8] leading-relaxed mb-5">
                {group.summary}
              </p>

              <ul className="mt-auto divide-y divide-slate-200/80 dark:divide-[#334155]/80">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="py-2.5 first:pt-0 last:pb-0 flex flex-col gap-0.5"
                  >
                    <span className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {item.name}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-[#94A3B8]">
                      {item.context}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
