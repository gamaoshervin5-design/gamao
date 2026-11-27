import { useEffect } from "react";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ProjectItem } from "../data/projects";
import { ImageWithFallback } from "./ImageWithFallback";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-white dark:bg-[#142238] border border-slate-200 dark:border-[#334155] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#142238]/95 backdrop-blur-md border-b border-slate-200 dark:border-[#334155]">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#94A3B8] font-mono tabular-nums">
                <span>Project {project.index}</span>
                <span aria-hidden="true">/</span>
                <span className="text-[#2563EB] dark:text-[#38BDF8] font-sans font-medium">
                  {project.statusLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#334155] text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] hover:border-[#3B82F6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-[#334155] aspect-4/3 bg-slate-100 dark:bg-[#0B1220]">
                <ImageWithFallback
                  src={project.thumbnail}
                  alt={project.thumbnailAlt}
                  fallbackTitle={project.title}
                  className="w-full h-full object-cover"
                  aspectClassName="w-full h-full"
                />
              </div>

              <div className="space-y-3">
                <h3
                  id="project-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F8FAFC] text-balance"
                >
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-[#334155]">
                <h4 className="text-xs font-semibold tracking-wide text-slate-900 dark:text-[#F8FAFC] mb-3">
                  Key System Features
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#94A3B8]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 mt-0.5 shrink-0 text-[#3B82F6] dark:text-[#38BDF8]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-[#334155]">
                <h4 className="text-xs font-semibold tracking-wide text-slate-900 dark:text-[#F8FAFC] mb-2">
                  Technologies Used
                </h4>
                <p className="text-sm font-mono text-slate-600 dark:text-[#60A5FA] leading-relaxed">
                  {project.technologies.join(" · ")}
                </p>
              </div>

              {project.repoUrl && (
                <div className="pt-2">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors"
                  >
                    <span>View Repository</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
