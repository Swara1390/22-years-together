import { site } from "@/content/site";
import { Curtains } from "./Curtains";
import { GoldFrame } from "./GoldFrame";
import { Ornament } from "./Ornament";

/** The stage behind the curtains: the framed photograph and the first line of the story. */
export function Hero({ revealed }: { revealed: boolean }) {
  const { couple, hero, weddingDate } = site;
  return (
    <section className="surface-stage relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-[16vw] pt-[17svh] pb-12 sm:px-[14vw]">
      <Curtains open className="is-static" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-wine-deep to-transparent" />

      <img
        src={site.images.chandelier}
        alt=""
        className="pointer-events-none absolute top-0 left-1/2 h-[19svh] -translate-x-1/2 drop-shadow-[0_0_40px_oklch(0.9_0.045_88/0.35)]"
      />

      <div className="hero-frame relative w-[min(60vw,40svh,440px)]" data-revealed={revealed}>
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
        className="hero-reveal relative mt-6 flex flex-col items-center text-center sm:mt-8"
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
