import { useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PROFILE, SOCIAL_LINKS } from "../data/profile";
import { SectionHeader } from "../components/SectionHeader";

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 border-t border-slate-200/80 dark:border-[#334155]/70 overflow-hidden"
    >
      {/* Subtle architectural blue gradient tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#3B82F6]/[0.03] to-[#3B82F6]/[0.06] dark:via-[#142238]/30 dark:to-[#142238]/60"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          index="05"
          title="Contact"
          description="Reach out regarding internship opportunities or software development collaborations."
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-xl p-6 sm:p-8 bg-white/80 dark:bg-[#1E293B]/75 backdrop-blur-md border border-slate-200 dark:border-[#334155] space-y-6"
        >
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-[#F8FAFC] mb-1">
              Direct Channels
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pt-5 border-t border-slate-200/80 dark:border-[#334155]/80">
            {SOCIAL_LINKS.map((link, idx) => (
              <div
                key={link.id}
                className={`flex items-center justify-between gap-4 ${
                  idx > 0
                    ? "pt-4 border-t border-slate-200/80 dark:border-[#334155]/80 md:pt-0 md:border-t-0 md:pl-8 md:border-l"
                    : ""
                }`}
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8] mb-0.5">
                    {link.label}
                  </p>
                  <a
                    href={link.url}
                    target={link.url.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.url.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC] hover:text-[#2563EB] dark:hover:text-[#38BDF8] truncate block transition-colors"
                  >
                    {link.handle}
                  </a>
                </div>

                {link.id === "email" ? (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#334155] text-xs font-medium text-slate-700 dark:text-[#94A3B8] hover:text-[#2563EB] dark:hover:text-[#38BDF8] hover:border-[#3B82F6] transition-colors inline-flex items-center gap-1.5 shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                ) : (
                  <a
                    href={link.url}
                    target={link.url.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.url.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={`Open ${link.label}`}
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#334155] text-slate-600 dark:text-[#94A3B8] hover:text-[#2563EB] dark:hover:text-[#38BDF8] hover:border-[#3B82F6] transition-colors shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
