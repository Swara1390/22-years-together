/**
 * THE ONE PLACE TO EDIT THE SITE.
 * Every word, date, caption, photograph, piece of artwork and song lives in this file.
 *
 * Photographs: each slot is `{ src: null, caption: "…" }`. Put the picture's path or address
 * in `src` (for example an import from src/assets) and edit the one-line caption.
 * A slot with `src: null` shows an elegant empty frame.
 */
import bow from "@/assets/bow.webp";
import chandelier from "@/assets/chandelier.webp";
import curtain from "@/assets/curtain.webp";
import doves from "@/assets/doves.webp";
import envelope from "@/assets/envelope.webp";
import floral from "@/assets/floral.webp";
import frame from "@/assets/frame.webp";
import gildedCorner from "@/assets/gilded-corner.webp";
import lace from "@/assets/lace.webp";
import manuscript from "@/assets/manuscript.webp";
import ovalFrame from "@/assets/oval-frame.webp";
import paper from "@/assets/paper.webp";
import parchment from "@/assets/parchment.webp";
import rosesPainting from "@/assets/roses-painting.webp";
import scrollBottom from "@/assets/scroll-bottom.webp";
import scrollMid from "@/assets/scroll-mid.webp";
import scrollTop from "@/assets/scroll-top.webp";
import seal from "@/assets/seal.webp";
import silk from "@/assets/silk.webp";
import velvetDrape from "@/assets/velvet-drape.webp";
import velvet from "@/assets/velvet.webp";
import musicAsset from "@/assets/anniversary_theme.mp3.asset.json";

export type PhotoSlot = { src: string | null; caption: string };
export type Track = { title: string; artist: string; src: string; cover: PhotoSlot };

/** An empty photo slot with its caption. */
const slot = (caption: string, src: string | null = null): PhotoSlot => ({ src, caption });

export const site = {
  couple: { first: "Bhagyashree", second: "Subodh", monogram: "B & S" },
  years: 22,
  weddingDate: "25 December 2004",
  anniversaryDate: "25 December 2026",

  opening: {
    envelopeHint: "Click me to open",
    invitationLine: "Celebrating 22 years together",
    invitationButton: "Let the memories begin",
  },

  /** Decorative artwork (not photographs). */
  /** `envelope` is the closed envelope without its seal; `images.seal` sits on top of it. */
  textures: { curtain, velvet, velvetDrape, silk, paper, parchment, lace, envelope },
  images: {
    frame,
    ovalFrame,
    seal,
    floral,
    bow,
    chandelier,
    gildedCorner,
    manuscript,
    rosesPainting,
    doves,
    /** The letter scroll, in three pieces so the middle can lengthen with the letter. */
    scroll: { top: scrollTop, middle: scrollMid, bottom: scrollBottom },
  },

  /** Photo 1 — the gold frame behind the curtains. */
  hero: {
    revealText: "It all began on December 25, 2004...",
    photo: slot("Bhagyashree & Subodh"),
  },

  /** Photo 2 — the wedding portrait. */
  wedding: {
    chapter: "Chapter One",
    title: "The Wedding",
    lede: "Where it all began.",
    photo: slot("25 December 2004"),
  },

  /** Photos 3–8 — the gallery. The first sits in the large gold frame. */
  gallery: {
    chapter: "Chapter Two",
    title: "The Royal Gallery",
    lede: "Twenty-two years, countless memories.",
    photos: [
      slot("A portrait worth its gold frame"),
      slot("The early years"),
      slot("A favourite celebration"),
      slot("Dressed for the occasion"),
      slot("A smile that says it all"),
      slot("Side by side, as always"),
    ],
  },

  /** Photo 9 is the song's cover. Add more songs to `tracks` to make a playlist. */
  music: {
    chapter: "Chapter Three",
    title: "Our Song",
    lede: "The melody behind every memory.",
    nowPlaying: "Now Playing",
    tracks: [
      {
        title: "An Anniversary Theme",
        artist: "Instrumental",
        src: musicAsset.url,
        cover: slot("Song cover"),
      },
    ] as Track[],
  },

  /** Photos 10–14 — travel prints. */
  travel: {
    chapter: "Chapter Four",
    title: "Journeys",
    lede: "Different destinations. The same favourite company.",
    photos: [
      slot("Somewhere by the sea"),
      slot("A road well travelled"),
      slot("Mountains and mornings"),
      slot("A city to remember"),
      slot("The next stop"),
    ],
  },

  /** Photos 15–18 — candid family moments. */
  family: {
    chapter: "Chapter Five",
    title: "At Home",
    lede: "The days that never needed an occasion.",
    photos: [
      slot("An ordinary, perfect day"),
      slot("Laughter at the table"),
      slot("Caught unawares"),
      slot("All of us together"),
    ],
  },

  /** Photos 19 and 20 — then and now. */
  thenNow: {
    chapter: "Chapter Six",
    title: "Then & Now",
    lede: "Two portraits, twenty-two years apart.",
    between: "twenty-two years",
    then: { year: "2004", photo: slot("The beginning") },
    now: { year: "2026", photo: slot("And still, the two of you") },
  },

  /** The letter from their daughter. Each entry in `paragraphs` is one paragraph. */
  letter: {
    chapter: "Chapter Seven",
    title: "A Letter",
    lede: "From Swara, with all her heart.",
    greeting: "Dear Mom & Dad,",
    paragraphs: ["This page is waiting for Swara's words."],
    closing: "Forever grateful to be a little part of your beautiful story.",
    signature: "Love, Swara",
  },

  finale: {
    eyebrow: "Happy Anniversary",
    headline: "22 years down.",
    line: "So many beautiful days still to come.",
    dates: "25 · XII · 2004 — 25 · XII · 2026",
  },
};
