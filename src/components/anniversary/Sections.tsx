import { site } from "@/content/site";
import { MemoryPanel } from "./MemoryPanel";
import { useMusic } from "./MusicProvider";
import { Ornament } from "./Ornament";
import { Reveal } from "./Reveal";
import { SectionShell } from "./SectionShell";

const NUMERALS = ["i", "ii", "iii", "iv", "v", "vi"];

export function MemoriesSection() {
  return (
    <SectionShell
      id="memories"
      surface="persian"
      chapter="Chapter One"
      title="Memories"
      lede="Twenty-two years, one photograph at a time."
    >
      <div className="grid gap-12 sm:grid-cols-3 sm:gap-8 md:gap-12">
        {site.memories.map((photo, index) => (
          <Reveal key={index} delay={index * 160} className={index === 1 ? "sm:mt-16" : ""}>
            <MemoryPanel photo={photo} label={NUMERALS[index] ?? ""} className="aspect-[4/5]" />
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

export function MusicSection() {
  const { playing, toggle } = useMusic();
  return (
    <SectionShell
      id="music"
      surface="velvet"
      chapter="Chapter Two"
      title="Our Music"
      lede="The songs that have played through every season."
    >
      <Reveal className="mx-auto max-w-xl">
        <div className="memory-panel flex flex-col items-center gap-6 px-6 py-12 text-center sm:px-12">
          <p className="font-script text-4xl text-gold/80">{site.music.title}</p>
          <p className="font-display text-[0.65rem] tracking-[0.3em] text-muted-foreground uppercase">
            Songs to come
          </p>
          <button type="button" onClick={toggle} className="btn-royal px-7 py-3 text-xs">
            {playing ? "Pause the music" : "Play the music"}
          </button>
        </div>
      </Reveal>
    </SectionShell>
  );
}

export function TravelSection() {
  const [first, ...rest] = site.travels;
  return (
    <SectionShell
      id="journeys"
      surface="persian"
      chapter="Chapter Three"
      title="Journeys"
      lede="Every road was better travelled together."
    >
      <div className="grid gap-12 md:grid-cols-5 md:gap-10">
        <Reveal className="md:col-span-3">
          <MemoryPanel photo={first ?? null} label="i" className="aspect-[4/3] md:h-full md:aspect-auto" />
        </Reveal>
        <div className="grid gap-12 sm:grid-cols-2 md:col-span-2 md:grid-cols-1 md:gap-10">
          {rest.map((photo, index) => (
            <Reveal key={index} delay={(index + 1) * 160}>
              <MemoryPanel
                photo={photo}
                label={NUMERALS[index + 1] ?? ""}
                className="aspect-[4/3]"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

export function LetterSection() {
  const { couple } = site;
  return (
    <SectionShell
      id="letter"
      surface="velvet"
      chapter="Chapter Four"
      title="A Letter"
      lede="Some words are saved for last."
    >
      <Reveal className="mx-auto w-full max-w-lg">
        <div className="parchment-sheet flex aspect-[3/4] flex-col items-center justify-center gap-6 px-[17%] py-[20%] text-center">
          <p className="font-script text-5xl text-ink sm:text-6xl">My dearest…</p>
          <Ornament className="text-gold-deep" />
          <p className="text-xl text-ink/80 italic">A letter, yet to be written.</p>
          <p className="font-display text-[0.65rem] tracking-[0.3em] text-ink/70 uppercase">
            {couple.first} &amp; {couple.second}
          </p>
        </div>
      </Reveal>
    </SectionShell>
  );
}

export function Closing() {
  const { couple, years } = site;
  return (
    <footer className="surface-persian relative overflow-hidden">
      <div className="zari-rule" />
      <img
        src={site.images.floral}
        alt=""
        loading="lazy"
        className="pointer-events-none absolute top-0 right-0 w-40 opacity-90 sm:w-64"
      />
      <img
        src={site.images.floral}
        alt=""
        loading="lazy"
        className="pointer-events-none absolute bottom-0 left-0 w-40 rotate-180 opacity-90 sm:w-64"
      />
      <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center md:py-44">
        <p className="font-display text-xs tracking-[0.4em] text-gold uppercase">
          {years} years &amp; counting
        </p>
        <p className="text-gold-foil mt-6 px-2 pb-3 font-script text-6xl leading-tight sm:text-8xl">
          {couple.first} <span className="font-serif text-[0.6em] italic">&amp;</span>{" "}
          {couple.second}
        </p>
        <Ornament className="mt-6" />
        <p className="mt-6 font-display text-sm tracking-[0.3em] text-foreground/80 uppercase">
          25 · XII · 2004 — 25 · XII · 2026
        </p>
      </Reveal>
    </footer>
  );
}
