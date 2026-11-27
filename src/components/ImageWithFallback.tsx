import { useState } from "react";
import { ImageOff } from "lucide-react";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  aspectClassName?: string;
}

export function ImageWithFallback({
  src,
  alt,
  fallbackTitle,
  className = "",
  aspectClassName = "",
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-slate-100 dark:bg-[#142238] text-slate-500 dark:text-[#94A3B8] border border-slate-200 dark:border-[#334155] p-6 text-center ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 text-[#3B82F6] dark:text-[#60A5FA]" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-700 dark:text-[#F8FAFC] max-w-[220px] leading-snug">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
