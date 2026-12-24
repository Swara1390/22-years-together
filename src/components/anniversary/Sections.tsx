import { cn } from "@/lib/utils";
import { site, type PhotoSlot } from "@/content/site";
import { GoldFrame } from "./GoldFrame";
import { MemoryPanel } from "./MemoryPanel";
import { MusicPlayer } from "./MusicPlayer";
import { Ornament } from "./Ornament";
import { OvalFrame } from "./OvalFrame";
import { Print } from "./Print";
import { Reveal } from "./Reveal";
import { Scroll } from "./Scroll";
import { SectionShell } from "./SectionShell";
import { Starburst } from "./Starburst";

/**
 * Slot numbers shown on empty frames, so each one is easy to point at.
 * 1 is the hero frame; the rest follow the page from top to bottom.
 */
const FIRST = { wedding: 2, gallery: 3, cover: 9, travel: 10, family: 15, then: 19, now: 20 };

const EMPTY: PhotoSlot = { src: null, caption: "" };
const pick = (slots: PhotoSlot[], index: number) => slots[index] ?? EMPTY;

const cornerBase = "pointer-events-none absolute w-28 opacity-90 sm:w-44 md:w-56";

/** Four gilded corners hugging the edges of a section. */
function GildedCorners() {
  const src = site.images.gildedCorner;
  return (
    <>
      <img src={src} alt="" loading="lazy" className={cn(cornerBase, "top-2 left-2")} />
      <img src={src} alt="" loading="lazy" className={cn(cornerBase, "top-2 right-2 -scale-x-100")} />
      <img src={src} alt="" loading="lazy" className={cn(cornerBase, "bottom-2 left-2 -scale-y-100")} />
      <img src={src} alt="" loading="lazy" className={cn(cornerBase, "right-2 bottom-2 -scale-100")} />
    </>
  );
}

export function WeddingSection() {
  const { wedding, images } = site;
  return (
    <SectionShell
      id="wedding"
      surface="silk"
      chapter={wedding.chapter}
      title={wedding.title}
      lede={wedding.lede}
      backdrop={
        <img
          src={images.manuscript}
          alt=""
          loading="lazy"
          className="pointer-events-none absolute top-0 left-0 w-[46vw] max-w-md opacity-85"
        />
      }
    >
      <Reveal variant="scale" className="relative mx-auto w-[min(74vw,400px)]">
        <OvalFrame slot={wedding.photo} number={FIRST.wedding} />
        <img
          src={images.bow}
          alt=""
          loading="lazy"
          className="pointer-events-none absolute top-[1%] left-1/2 w-[30%] -translate-x-1/2 -rotate-3 drop-shadow-[0_10px_12px_oklch(0_0_0/0.6)]"
        />
        <img
          src={images.floral}
          alt=""
          loading="lazy"
          className="pointer-events-none absolute -right-[22%] -bottom-[6%] w-[52%] rotate-90"
        />
      </Reveal>
      <Reveal delay={200} className="mt-10 flex flex-col items-center text-center">
        <p className="text-gold-foil px-2 pb-1 font-script text-4xl sm:text-5xl">
          {wedding.photo.caption}
        </p>
      </Reveal>
    </SectionShell>
  );
}

export function GallerySection() {
  const { gallery } = site;
  const photos = gallery.photos;
  const n = FIRST.gallery;
  return (
    <SectionShell
      id="gallery"
      surface="wine"
      lace
      chapter={gallery.chapter}
      title={gallery.title}
      lede={gallery.lede}
    >
      <div className="grid gap-14 md:grid-cols-3 md:items-center md:gap-12">
        <div className="order-2 grid grid-cols-2 gap-8 md:order-1 md:grid-cols-1 md:gap-14">
          <Reveal variant="left">
            <MemoryPanel slot={pick(photos, 1)} number={n + 1} aspect="aspect-[4/5]" />
          </Reveal>
          <Reveal variant="left" delay={160}>
            <MemoryPanel slot={pick(photos, 2)} number={n + 2} aspect="aspect-[4/3]" />
          </Reveal>
        </div>

        <div className="order-1 flex flex-col gap-14 md:order-2">
          <Reveal variant="scale">
            <figure>
              <GoldFrame
                photo={pick(photos, 0)}
                placeholder={
                  <>
                    <span className="font-script text-3xl leading-none text-gold/80">No. {n}</span>
                    <span className="font-display text-[0.55rem] tracking-[0.28em] text-muted-foreground uppercase">
                      Photograph to come
                    </span>
                  </>
                }
              />
              <figcaption className="mt-4 text-center text-base text-foreground/75 italic sm:text-lg">
                {pick(photos, 0).caption}
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={160} className="mx-auto w-4/5">
            <MemoryPanel slot={pick(photos, 3)} number={n + 3} aspect="aspect-[3/2]" />
          </Reveal>
        </div>

        <div className="order-3 grid grid-cols-2 gap-8 md:grid-cols-1 md:gap-14">
          <Reveal variant="right">
            <MemoryPanel slot={pick(photos, 4)} number={n + 4} aspect="aspect-[4/3]" />
          </Reveal>
          <Reveal variant="right" delay={160}>
            <MemoryPanel slot={pick(photos, 5)} number={n + 5} aspect="aspect-[4/5]" />
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}

export function MusicSection() {
  const { music, images } = site;
  return (
    <SectionShell
      id="music"
      surface="none"
      chapter={music.chapter}
      title={music.title}
      lede={music.lede}
      backdrop={
        <>
          <img
            src={images.rosesPainting}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-wine-deep/85 via-wine-deep/45 to-wine-deep/85" />
        </>
      }
    >
      <Reveal variant="scale" className="mx-auto w-full max-w-sm">
        <MusicPlayer coverNumber={FIRST.cover} />
      </Reveal>
    </SectionShell>
  );
}

const TRAVEL_LAYOUT = [
  { cell: "md:col-span-2", aspect: "aspect-[4/5]", tilt: -4 },
  { cell: "md:col-span-2 md:mt-20", aspect: "aspect-[4/3]", tilt: 3 },
  { cell: "md:col-span-2", aspect: "aspect-[4/5]", tilt: -2 },
  { cell: "md:col-span-2 md:col-start-2 md:-mt-10", aspect: "aspect-[4/3]", tilt: 4 },
  { cell: "col-span-2 mx-auto w-2/3 md:mx-0 md:w-auto md:mt-6", aspect: "aspect-square", tilt: -3 },
];

export function TravelSection() {
  const { travel } = site;
  return (
    <SectionShell
      id="journeys"
      surface="velvet"
      chapter={travel.chapter}
      title={travel.title}
      lede={travel.lede}
    >
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-6 md:gap-x-10">
        {travel.photos.map((photo, index) => {
          const layout = TRAVEL_LAYOUT[index % TRAVEL_LAYOUT.length];
          if (!layout) return null;
          return (
            <Reveal
              key={index}
              delay={(index % 3) * 140}
              variant={index % 2 === 0 ? "left" : "right"}
              className={layout.cell}
            >
              <Print
                slot={photo}
                number={FIRST.travel + index}
                aspect={layout.aspect}
                tilt={layout.tilt}
              />
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}

const FAMILY_LAYOUT = [
  { cell: "md:col-span-7", aspect: "aspect-[4/3]" },
  { cell: "md:col-span-5 md:mt-16", aspect: "aspect-[4/5]" },
  { cell: "md:col-span-5", aspect: "aspect-[4/5]" },
  { cell: "md:col-span-7 md:mt-16", aspect: "aspect-[4/3]" },
];

export function FamilySection() {
  const { family, images } = site;
  return (
    <SectionShell
      id="family"
      surface="paper"
      chapter={family.chapter}
      title={family.title}
      lede={family.lede}
      backdrop={
        <>
          <img
            src={images.floral}
            alt=""
            loading="lazy"
            className="pointer-events-none absolute top-0 right-0 w-[44vw] max-w-sm"
          />
          <img
            src={images.floral}
            alt=""
            loading="lazy"
            className="pointer-events-none absolute bottom-0 left-0 w-[38vw] max-w-xs rotate-180"
          />
        </>
      }
    >
      <div className="grid gap-14 md:grid-cols-12 md:gap-x-14 md:gap-y-16">
        {family.photos.map((photo, index) => {
          const layout = FAMILY_LAYOUT[index % FAMILY_LAYOUT.length];
          if (!layout) return null;
          return (
            <Reveal
              key={index}
              variant={index % 2 === 0 ? "left" : "right"}
              className={layout.cell}
            >
              <MemoryPanel slot={photo} number={FIRST.family + index} aspect={layout.aspect} />
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}

function Portrait({
  year,
  slot,
  number,
  variant,
}: {
  year: string;
  slot: PhotoSlot;
  number: number;
  variant: "left" | "right";
}) {
  return (
    <Reveal variant={variant} className="flex flex-col items-center text-center">
      <OvalFrame slot={slot} number={number} className="w-full max-w-[300px]" />
      <p className="text-gold-foil mt-4 font-display text-4xl font-bold sm:text-6xl">{year}</p>
      <p className="mt-2 text-base text-foreground/75 italic sm:text-lg">{slot.caption}</p>
    </Reveal>
  );
}

export function ThenNowSection() {
  const { thenNow } = site;
  return (
    <SectionShell
      id="then-and-now"
      surface="oxblood"
      lace
      chapter={thenNow.chapter}
      title={thenNow.title}
      lede={thenNow.lede}
    >
      <div className="mx-auto grid max-w-3xl grid-cols-2 items-center gap-x-4 sm:grid-cols-[1fr_auto_1fr] sm:gap-x-8">
        <Portrait year={thenNow.then.year} slot={thenNow.then.photo} number={FIRST.then} variant="left" />
        <Reveal delay={300} className="hidden flex-col items-center gap-4 sm:flex">
          <img src={site.images.bow} alt="" loading="lazy" className="w-20" />
          <span className="font-script text-3xl whitespace-nowrap text-gold">{thenNow.between}</span>
          <span className="h-16 w-px bg-linear-to-t from-transparent to-gold" />
        </Reveal>
        <Portrait year={thenNow.now.year} slot={thenNow.now.photo} number={FIRST.now} variant="right" />
      </div>
    </SectionShell>
  );
}

export function LetterSection() {
  const { letter } = site;
  return (
    <SectionShell
      id="letter"
      surface="silk"
      chapter={letter.chapter}
      title={letter.title}
      lede={letter.lede}
    >
      <Reveal className="-mx-6 sm:mx-auto sm:w-full sm:max-w-2xl">
        <Scroll>
          <p className="font-script text-3xl leading-tight sm:text-5xl">{letter.greeting}</p>
          <div className="flex flex-col gap-3 text-[1.05rem] leading-snug font-medium italic sm:gap-4 sm:text-xl sm:leading-relaxed">
            {letter.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <Ornament className="mx-auto mt-auto h-4 w-32 text-ink/70 sm:h-5 sm:w-44" />
          <div className="text-right">
            <p className="text-[1.05rem] leading-snug font-medium italic sm:text-xl">{letter.closing}</p>
            <p className="mt-1 font-script text-3xl sm:text-5xl">{letter.signature}</p>
          </div>
        </Scroll>
      </Reveal>
    </SectionShell>
  );
}

export function Finale() {
  const { couple, finale, images } = site;
  return (
    <footer className="surface-velvet relative overflow-hidden">
      <div className="zari-rule" />
      <GildedCorners />
      <img
        src={images.chandelier}
        alt=""
        loading="lazy"
        className="pointer-events-none absolute top-0 left-1/2 w-40 -translate-x-1/2 drop-shadow-[0_0_40px_oklch(0.9_0.045_88/0.35)] sm:w-60"
      />
      <img
        src={images.doves}
        alt=""
        loading="lazy"
        className="dove-drift pointer-events-none absolute top-[9%] right-[12%] w-24 sm:w-40"
      />
      <Starburst className="twinkle pointer-events-none absolute bottom-[14%] left-[14%] h-20 sm:h-32" />
      <Starburst className="twinkle pointer-events-none absolute bottom-[10%] left-[9%] h-10 [animation-delay:1.2s] sm:h-14" />

      <Reveal
        variant="scale"
        className="relative mx-auto flex max-w-3xl flex-col items-center px-8 pt-60 pb-40 text-center sm:pt-80 md:pb-56"
      >
        <p className="font-display text-xs tracking-[0.4em] text-gold uppercase">{finale.eyebrow}</p>
        <h2 className="text-gold-foil mt-6 font-display text-5xl leading-tight font-bold sm:text-7xl">
          {finale.headline}
        </h2>
        <p className="text-gold-foil mt-4 px-2 pb-2 font-script text-4xl leading-tight sm:text-6xl">
          {finale.line}
        </p>
        <Ornament className="mt-8" />
        <p className="mt-8 font-script text-4xl text-ivory sm:text-5xl">
          {couple.first} <span className="font-serif text-[0.6em] italic">&amp;</span> {couple.second}
        </p>
        <p className="mt-5 font-display text-xs tracking-[0.3em] text-foreground/80 uppercase sm:text-sm">
          {finale.dates}
        </p>
      </Reveal>
    </footer>
  );
}
