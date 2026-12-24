import { site } from "@/content/site";
import { Curtains } from "./Curtains";
import { GoldFrame } from "./GoldFrame";
import { Ornament } from "./Ornament";

/** The stage behind the curtains: the framed photograph and the first line of the story. */
export function Hero({ revealed }: { revealed: boolean }) {
  const { couple, hero, weddingDate } = site;
  return (
    <section className="surface-velvet relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-[16vw] py-16 sm:px-[14vw]">
      <Curtains open className="is-static" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-wine-deep to-transparent" />

      <div className="hero-frame relative w-[min(62vw,50svh,480px)]" data-revealed={revealed}>
        <GoldFrame
          photo={hero.photo}
          placeholder={
            <>
              <span className="font-script text-[clamp(2rem,7vw,3.75rem)] leading-none text-gold/80">
                {couple.monogram}
              </span>
              <span className="font-display text-[0.6rem] tracking-[0.3em] text-muted-foreground uppercase">
                Your photograph here
              </span>
            </>
          }
        />
      </div>

      <div
        className="hero-reveal relative mt-8 flex flex-col items-center text-center sm:mt-10"
        data-revealed={revealed}
      >
        <p className="text-gold-foil px-2 pb-2 font-script text-[clamp(2rem,5vw,3.5rem)] leading-tight">
          {hero.revealText}
        </p>
        <Ornament className="mt-4" />
        <p className="mt-4 font-display text-[0.65rem] tracking-[0.4em] text-gold uppercase sm:text-xs">
          {weddingDate} — forever
        </p>
      </div>
    </section>
  );
}
