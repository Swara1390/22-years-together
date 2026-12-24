import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { PhotoSlot } from "@/content/site";
import { SlotImage } from "./SlotImage";

/** An ivory photographic print, slightly tilted, with a handwritten caption. */
export function Print({
  slot,
  number,
  aspect,
  tilt = 0,
}: {
  slot: PhotoSlot;
  number: number;
  aspect: string;
  /** Degrees of tilt; straightens on hover. */
  tilt?: number;
}) {
  return (
    <figure className="print" style={{ "--tilt": `${tilt}deg` } as CSSProperties}>
      <div className={cn("print-photo", aspect)}>
        <SlotImage slot={slot} number={number} />
      </div>
      <figcaption className="px-1 py-3 text-center font-script text-xl leading-tight sm:text-2xl">
        {slot.caption}
      </figcaption>
    </figure>
  );
}
