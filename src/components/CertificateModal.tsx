import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { CertificateItem } from "../data/certificates";
import { ImageWithFallback } from "./ImageWithFallback";

interface CertificateModalProps {
  certificates: CertificateItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function CertificateModal({
  certificates,
  activeIndex,
  onClose,
  onSelectIndex,
}: CertificateModalProps) {
  const certificate =
    activeIndex !== null && certificates[activeIndex]
      ? certificates[activeIndex]
      : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onSelectIndex((activeIndex + 1) % certificates.length);
      } else if (e.key === "ArrowLeft") {
        onSelectIndex(
          (activeIndex - 1 + certificates.length) % certificates.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, certificates.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {certificate && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-xl bg-white dark:bg-[#142238] border border-slate-200 dark:border-[#334155] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-[#334155]">
              <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-[#94A3B8]">
                Certificate {String(activeIndex + 1).padStart(2, "0")} of{" "}
                {String(certificates.length).padStart(2, "0")}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onSelectIndex(
                      (activeIndex - 1 + certificates.length) %
                        certificates.length
                    )
                  }
                  aria-label="Previous certificate"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#334155] text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] hover:border-[#3B82F6] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSelectIndex((activeIndex + 1) % certificates.length)
                  }
                  aria-label="Next certificate"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#334155] text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] hover:border-[#3B82F6] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate lightbox"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#334155] text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] hover:border-[#3B82F6] transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-[#334155] aspect-4/3 bg-slate-100 dark:bg-[#0B1220]">
                <ImageWithFallback
                  src={certificate.image}
                  alt={certificate.imageAlt}
                  fallbackTitle={certificate.title}
                  className="w-full h-full object-cover"
                  aspectClassName="w-full h-full"
                />
              </div>
              <div className="space-y-1.5">
                <h3
                  id="certificate-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-[#F8FAFC]"
                >
                  {certificate.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
                  <span>{certificate.issuingOrganization}</span>
                  <span aria-hidden="true">·</span>
                  <span>{certificate.dateIssued}</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-[#94A3B8] pt-1">
                  {certificate.notes}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
