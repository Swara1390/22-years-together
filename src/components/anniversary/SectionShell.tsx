import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Ornament } from "./Ornament";
import { Reveal } from "./Reveal";

/** Shared layout for every chapter of the page: edge trim, chapter numeral, title, lede. */
export function SectionShell({
  id,
  surface,
  lace = false,
  chapter,
  title,
  lede,
  backdrop,
  children,
}: {
  id: string;
  surface: "velvet" | "silk" | "wine" | "oxblood" | "paper" | "none";
  /** Hang a strip of ivory lace along the top edge instead of the gold rule. */
  lace?: boolean;
  chapter: string;
  title: string;
  lede: string;
  /** Decorative artwork placed behind the section's content. */
  backdrop?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden",
        surface !== "none" && `surface-${surface}`,
      )}
    >
      {backdrop}
      <div className={cn("relative", lace ? "lace-trim" : "zari-rule")} />
      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:px-10 md:py-36">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="font-display text-xs tracking-[0.4em] text-gold uppercase">{chapter}</p>
          <h2 className="text-gold-foil mt-5 font-display text-4xl leading-tight font-bold sm:text-5xl md:text-6xl">
            {title}
          </h2>
          <Ornament className="mt-7" />
          <p className="mt-7 text-xl text-foreground/80 italic sm:text-2xl">{lede}</p>
        </Reveal>
        <div className="mt-16 md:mt-24">{children}</div>
      </div>
    </section>
  );
}
