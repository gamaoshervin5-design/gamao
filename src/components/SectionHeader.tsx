interface SectionHeaderProps {
  index: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl mb-12">
      <div className="flex items-baseline gap-3 mb-2">
        <span className="font-mono text-sm font-medium tabular-nums text-[#3B82F6] dark:text-[#38BDF8]">
          {index}.
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] text-balance">
          {title}
        </h2>
      </div>
      {description && (
        <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
