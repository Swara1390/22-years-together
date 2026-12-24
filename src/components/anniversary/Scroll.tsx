import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/**
 * The antique scroll used for the letter. The rolled ends keep their shape and only the
 * middle lengthens, so a letter of any length stays inside the paper.
 */
export function Scroll({ children, className }: { children: ReactNode; className?: string }) {
  const { top, middle, bottom } = site.images.scroll;
  return (
    <div className={cn("scroll-letter", className)}>
      <div className="scroll-art" aria-hidden="true">
        <img src={top} alt="" loading="lazy" />
        <img src={middle} alt="" loading="lazy" className="scroll-art-middle" />
        <img src={bottom} alt="" loading="lazy" />
      </div>
      <div className="scroll-body">{children}</div>
    </div>
  );
}
