import { motion, useReducedMotion } from "motion/react";
import { ABOUT_BLOCKS } from "../data/profile";
import { SectionHeader } from "../components/SectionHeader";

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="py-20 sm:py-24 border-t border-slate-200/80 dark:border-[#334155]/70 bg-slate-100/50 dark:bg-[#142238]/35"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          index="01"
          title="About Me"
          description="Academic background, technical skills, and key takeaways from industry seminars and company visits as a BSIT student."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Narrative Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-xl p-6 sm:p-8 bg-white/80 dark:bg-[#1E293B]/75 backdrop-blur-md border border-slate-200 dark:border-[#334155]"
          >
            <p className="text-xs font-mono text-[#2563EB] dark:text-[#38BDF8] mb-3">
              Student &amp; Developer Overview
            </p>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC] mb-4 text-balance">
              Connecting web fundamentals, database systems, and real-world IT perspectives.
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed mb-6">
              {ABOUT_BLOCKS[0].content}
            </p>
            <div className="pt-5 border-t border-slate-200 dark:border-[#334155] space-y-2 text-xs text-slate-600 dark:text-[#94A3B8]">
              <p>
                <span className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  Institution:
                </span>{" "}
                West Visayas State University - Lambunao Campus
              </p>
              <p>
                <span className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  Program:
                </span>{" "}
                Bachelor of Science in Information Technology (2023 - Present)
              </p>
              <p>
                <span className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  Primary Stack:
                </span>{" "}
                HTML · CSS · JavaScript · PHP · MySQL
              </p>
            </div>
          </motion.div>

          {/* Right Structured Blocks */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_BLOCKS.slice(1).map((block, idx) => (
              <motion.article
                key={block.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-xl p-6 bg-white/80 dark:bg-[#1E293B]/75 backdrop-blur-md border border-slate-200 dark:border-[#334155] hover:border-[#3B82F6]/60 dark:hover:border-[#60A5FA]/60 transition-colors duration-200"
              >
                <p className="text-xs font-medium text-[#2563EB] dark:text-[#38BDF8] mb-1.5">
                  {block.label}
                </p>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-[#F8FAFC] mb-2">
                  {block.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                  {block.content}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
