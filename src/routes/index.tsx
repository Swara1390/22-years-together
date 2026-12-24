import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { Hero } from "@/components/anniversary/Hero";
import { MusicControl } from "@/components/anniversary/MusicControl";
import { MusicProvider, useMusic } from "@/components/anniversary/MusicProvider";
import { Opening } from "@/components/anniversary/Opening";
import {
  FamilySection,
  Finale,
  GallerySection,
  LetterSection,
  MusicSection,
  ThenNowSection,
  TravelSection,
  WeddingSection,
} from "@/components/anniversary/Sections";
import { site } from "@/content/site";

const TITLE = "Bhagyashree & Subodh — 22 Years Together";
const DESCRIPTION =
  "An invitation to celebrate 22 years of Bhagyashree & Subodh Bangale, 25 December 2004 – 2026.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/** Textures are exposed as CSS variables so every surface in styles.css can use them. */
const textureVars = {
  "--img-velvet": `url(${site.textures.velvet})`,
  "--img-velvet-drape": `url(${site.textures.velvetDrape})`,
  "--img-silk": `url(${site.textures.silk})`,
  "--img-paper": `url(${site.textures.paper})`,
  "--img-lace": `url(${site.textures.lace})`,
  "--img-envelope": `url(${site.textures.envelope})`,
  "--img-curtain": `url(${site.textures.curtain})`,
  "--img-parchment": `url(${site.textures.parchment})`,
} as CSSProperties;

type Phase = "opening" | "revealing" | "open";

function Index() {
  return (
    <MusicProvider>
      <Page />
    </MusicProvider>
  );
}

function Page() {
  const [phase, setPhase] = useState<Phase>("opening");
  const { play } = useMusic();

  const handleReveal = useCallback(() => setPhase("revealing"), []);
  const handleDone = useCallback(() => setPhase("open"), []);

  // The page stays still behind the envelope and curtains until they have opened.
  useEffect(() => {
    if (phase === "open") return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    window.scrollTo(0, 0);
    return () => {
      root.style.overflow = previous;
    };
  }, [phase]);

  return (
    <div style={textureVars}>
      <main>
        <Hero revealed={phase !== "opening"} />
        <WeddingSection />
        <GallerySection />
        <MusicSection />
        <TravelSection />
        <FamilySection />
        <ThenNowSection />
        <LetterSection />
      </main>
      <Finale />
      {phase !== "opening" && <MusicControl />}
      {phase !== "open" && <Opening onBegin={play} onReveal={handleReveal} onDone={handleDone} />}
    </div>
  );
}
