import { cn } from "@/lib/utils";

/** Gold zari flourish used as a divider. Colour follows the current text colour. */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 24"
      aria-hidden="true"
      className={cn("h-5 w-44 text-gold", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <path d="M2 12h78" />
      <path d="M160 12h78" />
      <path d="M80 12c8 0 10-8 18-8s8 8 2 8-4-6 4-6" />
      <path d="M160 12c-8 0-10-8-18-8s-8 8-2 8 4-6-4-6" />
      <path d="M120 3l7 9-7 9-7-9z" />
      <circle cx="120" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="92" cy="17" r="1" fill="currentColor" stroke="none" />
      <circle cx="148" cy="17" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
