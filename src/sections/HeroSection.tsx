import { ArrowRight, Github, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PROFILE } from "../data/profile";
import { ImageWithFallback } from "../components/ImageWithFallback";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-tech-grid"
    >
      {/* Subtle architectural blue ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#3B82F6]/10 dark:bg-[#3B82F6]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-[#38BDF8]/10 dark:bg-[#38BDF8]/10 blur-3xl"
      />

      {/* Subtle floating geometric line accents */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -8, 0], opacity: [0.45, 0.7, 0.45] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none hidden lg:block absolute top-36 right-12 w-24 h-24 rounded-xl border border-[#3B82F6]/20 dark:border-[#38BDF8]/20"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, 8, 0], opacity: [0.35, 0.6, 0.35] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none hidden lg:block absolute bottom-28 left-10 w-16 h-16 rounded-lg border border-[#60A5FA]/20 dark:border-[#60A5FA]/20"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Typographic Hierarchy & Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 lg:order-2 flex flex-col justify-center"
          >
            <p className="text-sm sm:text-base font-medium text-[#2563EB] dark:text-[#38BDF8] mb-3">
              {PROFILE.greeting}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC] leading-[1.08] text-balance mb-4">
              {PROFILE.name}
            </h1>

            <p className="text-lg sm:text-xl font-semibold text-slate-700 dark:text-[#60A5FA] mb-5">
              {PROFILE.title}
            </p>

            <p className="text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed max-w-xl mb-8">
              {PROFILE.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href="#projects"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-semibold shadow-sm shadow-[#3B82F6]/20 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1220]"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-[#94A3B8] hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-[#94A3B8]">
              <MapPin className="w-3.5 h-3.5 text-[#3B82F6] dark:text-[#60A5FA]" aria-hidden="true" />
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span>BS Information Technology · West Visayas State University - Lambunao Campus</span>
            </div>
          </motion.div>

          {/* Right Column: Framed Glass Portrait */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:order-1 flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[420px] rounded-xl p-3 bg-white/75 dark:bg-[#1E293B]/65 backdrop-blur-md border border-slate-200 dark:border-[#334155] shadow-lg dark:shadow-[0_20px_50px_rgba(11,18,32,0.65)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-slate-200/80 dark:border-[#334155] bg-slate-100 dark:bg-[#142238]">
                <ImageWithFallback
                  src={PROFILE.portraitImage}
                  alt={PROFILE.portraitAlt}
                  fallbackTitle={PROFILE.name}
                  className="w-full h-full object-cover object-center scale-[1.08] transition-transform duration-500 hover:scale-[1.12]"
                  aspectClassName="w-full h-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220]/45 via-transparent to-[#0B1220]/10"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
