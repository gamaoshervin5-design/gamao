import { GraduationCap } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { EDUCATION_TIMELINE } from "../data/education";
import { SectionHeader } from "../components/SectionHeader";

export function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="py-20 sm:py-24 border-t border-slate-200/80 dark:border-[#334155]/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader index="04" title="Education" />

        <div className="relative pl-6 sm:pl-8 border-l border-slate-300 dark:border-[#334155] space-y-6">
          {EDUCATION_TIMELINE.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.38,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative rounded-xl p-6 sm:p-8 bg-white/80 dark:bg-[#1E293B]/75 backdrop-blur-md border border-slate-200 dark:border-[#334155]"
            >
              {/* Timeline Indicator Node */}
              <div
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[41px] top-7 w-4 h-4 rounded-full bg-[#3B82F6] dark:bg-[#38BDF8] ring-4 ring-slate-50 dark:ring-[#0B1220]"
              />

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#2563EB] dark:text-[#38BDF8]">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    <span>Education</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {edu.schoolName}
                  </h3>
                  {edu.degreeOrProgram && (
                    <p className="text-sm sm:text-base font-medium text-slate-700 dark:text-[#F8FAFC]/90">
                      {edu.degreeOrProgram}
                    </p>
                  )}
                </div>

                <div className="font-mono text-xs sm:text-sm tabular-nums text-slate-600 dark:text-[#94A3B8] shrink-0">
                  {edu.academicYear}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
