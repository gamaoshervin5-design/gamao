import { PROFILE } from "../data/profile";
import { NAV_ITEMS } from "./Navbar";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-[#334155] bg-slate-100/70 dark:bg-[#0B1220]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
            {PROFILE.name}
          </p>
          <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
            {PROFILE.title} · {year}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs font-medium text-slate-600 hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-[#94A3B8]">
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors"
          >
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
