import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";
import { Curtains } from "./Curtains";
import { Ornament } from "./Ornament";

type Stage = "sealed" | "opening" | "invitation" | "curtainsClosed" | "curtainsOpening";

/** How long each automatic step lasts before the next begins (ms). */
const TIMING = { envelopeOpens: 2900, curtainsClose: 1200, curtainsOpen: 3400 };

/**
 * The opening sequence: sealed envelope → invitation → velvet curtains part.
 * `onBegin` fires on "Let the memories begin", `onReveal` as the curtains start to part,
 * `onDone` once they are fully open and this overlay can be removed.
 */
export function Opening({
  onBegin,
  onReveal,
  onDone,
}: {
  onBegin: () => void;
  onReveal: () => void;
  onDone: () => void;
}) {
  const [stage, setStage] = useState<Stage>("sealed");

  useEffect(() => {
    if (stage === "opening") {
      const t = setTimeout(() => setStage("invitation"), TIMING.envelopeOpens);
      return () => clearTimeout(t);
    }
    if (stage === "curtainsClosed") {
      const t = setTimeout(() => {
        setStage("curtainsOpening");
        onReveal();
      }, TIMING.curtainsClose);
      return () => clearTimeout(t);
    }
    if (stage === "curtainsOpening") {
      const t = setTimeout(onDone, TIMING.curtainsOpen);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [stage, onReveal, onDone]);

  const sealed = stage === "sealed";
  const envelopeGone = stage !== "sealed" && stage !== "opening";
  const curtainsVisible = stage === "curtainsClosed" || stage === "curtainsOpening";
  const { couple, opening, anniversaryDate } = site;

  return (
    <div className="opening" role="dialog" aria-label="Anniversary invitation">
      <div
        className={cn("opening-scene surface-persian", stage === "curtainsOpening" && "invisible")}
      >
        <button
          type="button"
          className={cn("envelope-wrap", envelopeGone && "is-leaving")}
          disabled={!sealed}
          onClick={() => setStage("opening")}
        >
          <div className={cn("envelope", sealed ? "is-sealed" : "is-open")}>
            <div className="envelope-back" />
            <div className="envelope-card" aria-hidden="true">
              <span className="font-script text-[clamp(1.5rem,6vw,3rem)] leading-none">
                {couple.monogram}
              </span>
            </div>
            <div className="envelope-pocket envelope-velvet">
              <svg className="envelope-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path
                  d="M0 100 L50 56 L100 100"
                  fill="none"
                  className="stroke-wine-deep/70"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M0 0 L50 56 L100 0"
                  fill="none"
                  className="stroke-gold/70"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
            <div className="envelope-flap envelope-velvet">
              <svg className="envelope-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path
                  d="M0 0 L50 100 L100 0"
                  fill="none"
                  className="stroke-gold"
                  strokeWidth="3"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
            <img
              src={site.images.seal}
              alt=""
              className="envelope-seal"
              fetchPriority="high"
              draggable={false}
            />
          </div>
          <span className="opening-hint font-display text-sm tracking-[0.35em] text-gold-bright uppercase sm:text-base">
            {opening.envelopeHint}
          </span>
        </button>

        <div
          className={cn(
            "invitation parchment-sheet",
            stage === "invitation" && "is-shown",
            curtainsVisible && "is-gone",
          )}
          aria-hidden={stage !== "invitation"}
        >
          <div className="invitation-inner">
            <h1 className="font-script text-[13.5cqw] leading-[0.95] text-ink">
              {couple.first}
              <span className="block py-[1.5cqw] font-serif text-[8cqw] text-gold-deep italic">&amp;</span>
              {couple.second}
            </h1>
            <Ornament className="h-[4cqw] w-[36cqw] text-gold-deep" />
            <p className="font-display text-[3.4cqw] font-bold tracking-[0.18em] text-ink uppercase">
              {opening.invitationLine}
            </p>
            <p className="text-[5.4cqw] leading-none text-ink italic">{anniversaryDate}</p>
            <button
              type="button"
              className="btn-royal mt-[3cqw] px-[5cqw] py-[3cqw] text-[2.7cqw]"
              tabIndex={stage === "invitation" ? 0 : -1}
              onClick={() => {
                onBegin();
                setStage("curtainsClosed");
              }}
            >
              {opening.invitationButton}
            </button>
          </div>
        </div>
      </div>

      <Curtains
        open={stage === "curtainsOpening"}
        className={cn("opening-curtains", curtainsVisible && "is-visible")}
      />
    </div>
  );
}
