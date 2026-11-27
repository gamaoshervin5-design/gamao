import { motion, useReducedMotion } from "motion/react";
import { PROJECTS } from "../data/projects";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { SectionHeader } from "../components/SectionHeader";

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-t border-slate-200/80 dark:border-[#334155]/70 bg-slate-100/50 dark:bg-[#142238]/35"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader index="03" title="Photos during Cebu Educational Tour" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project, idx) => {
            const isFeatured = Boolean(project.featured || idx === 0);

            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className={`group rounded-xl overflow-hidden bg-white/80 dark:bg-[#1E293B]/75 backdrop-blur-md border border-slate-200 dark:border-[#334155] hover:border-[#3B82F6]/60 dark:hover:border-[#60A5FA]/60 transition-colors duration-200 ${
                  isFeatured
                    ? "md:col-span-2 lg:col-span-3 grid grid-cols-1 lg:grid-cols-12 items-stretch"
                    : "flex flex-col"
                }`}
              >
                <div
                  className={
                    isFeatured
                      ? "lg:col-span-6 min-h-[280px] sm:min-h-[340px] lg:min-h-[400px] overflow-hidden bg-slate-100 dark:bg-[#0B1220] border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-[#334155]"
                      : "aspect-4/3 overflow-hidden bg-slate-100 dark:bg-[#0B1220] border-b border-slate-200 dark:border-[#334155]"
                  }
                >
                  <ImageWithFallback
                    src={project.thumbnail}
                    alt={project.thumbnailAlt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    aspectClassName="w-full h-full"
                  />
                </div>

                <div
                  className={
                    isFeatured
                      ? "lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between gap-6"
                      : "p-6 flex-1 flex flex-col justify-between gap-4"
                  }
                >
                  <div className={isFeatured ? "space-y-4" : "space-y-2.5"}>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#94A3B8]">
                      <span className="font-mono tabular-nums text-[#2563EB] dark:text-[#38BDF8]">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.statusLabel}</span>
                    </div>

                    <h3
                      className={`font-display font-bold text-slate-900 dark:text-[#F8FAFC] leading-snug ${
                        isFeatured ? "text-xl sm:text-2xl text-balance" : "text-base"
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p
                      className={`text-slate-600 dark:text-[#94A3B8] leading-relaxed ${
                        isFeatured ? "text-sm sm:text-base" : "text-sm"
                      }`}
                    >
                      {project.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
