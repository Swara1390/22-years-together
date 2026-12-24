/**
 * Everything a visitor reads or sees lives here: names, dates, words, images and music.
 * To swap a picture, replace the file in src/assets (or point the import at a new one).
 */
import curtain from "@/assets/curtain.webp";
import floral from "@/assets/floral.webp";
import frame from "@/assets/frame.webp";
import parchment from "@/assets/parchment.webp";
import persian from "@/assets/persian.webp";
import seal from "@/assets/seal.webp";
import velvet from "@/assets/velvet.webp";
import musicAsset from "@/assets/anniversary_theme.mp3.asset.json";

export type Photo = { src: string; alt: string };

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

  hero: {
    revealText: "It all began on December 25, 2004...",
    /** Set to { src, alt } to show the couple's photograph inside the gold frame. */
    photo: null as Photo | null,
  },

  textures: { curtain, velvet, persian, parchment },
  images: { frame, seal, floral },

  music: {
    src: musicAsset.url,
    title: "An anniversary theme",
  },

  /** Placeholder slots: replace null with { src, alt } as photographs arrive. */
  memories: [null, null, null] as (Photo | null)[],
  travels: [null, null, null] as (Photo | null)[],
};
