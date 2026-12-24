import { cn } from "@/lib/utils";

/** A slender four-point gold star. */
export function Starburst({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 100"
      aria-hidden="true"
      className={cn("text-gold-bright", className)}
      fill="currentColor"
    >
      <path d="M30 0 L33 44 L60 50 L33 56 L30 100 L27 56 L0 50 L27 44 Z" />
      <path d="M30 50 L46 34 L33 50 L46 66 Z M30 50 L14 34 L27 50 L14 66 Z" opacity="0.7" />
    </svg>
  );
}
