import { useState } from "react";
import { Expand } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { CERTIFICATES } from "../data/certificates";
import { CertificateModal } from "../components/CertificateModal";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { SectionHeader } from "../components/SectionHeader";

export function CertificatesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="certificates"
      className="py-20 sm:py-24 border-t border-slate-200/80 dark:border-[#334155]/70 bg-slate-100/50 dark:bg-[#142238]/35"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          index="05"
          title="Certificates & Achievements"
          description="Placeholder certificate slots ready for verified credentials, seminar completions, and technical recognitions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATES.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-xl overflow-hidden bg-white/80 dark:bg-[#1E293B]/75 backdrop-blur-md border border-slate-200 dark:border-[#334155] hover:border-[#3B82F6]/60 dark:hover:border-[#60A5FA]/60 transition-colors duration-200 flex flex-col"
            >
              <div className="aspect-4/3 overflow-hidden bg-slate-100 dark:bg-[#0B1220] border-b border-slate-200 dark:border-[#334155]">
                <ImageWithFallback
                  src={cert.image}
                  alt={cert.imageAlt}
                  fallbackTitle={cert.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  aspectClassName="w-full h-full"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-[#94A3B8]">
                    <span>{cert.issuingOrganization}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cert.dateIssued}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-[#F8FAFC] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                    {cert.notes}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="min-h-[42px] w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-[#334155] bg-slate-50/80 dark:bg-[#142238]/70 hover:border-[#3B82F6] dark:hover:border-[#60A5FA] text-xs sm:text-sm font-semibold text-slate-800 dark:text-[#F8FAFC] hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <Expand className="w-4 h-4" aria-hidden="true" />
                  <span>View Certificate</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <CertificateModal
        certificates={CERTIFICATES}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelectIndex={(index) => setActiveIndex(index)}
      />
    </section>
  );
}
