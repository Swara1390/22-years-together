import { cn } from "@/lib/utils";
import type { PhotoSlot } from "@/content/site";
import { SlotImage } from "./SlotImage";

/** A zari-bordered velvet slot for one photograph, with its caption beneath. */
export function MemoryPanel({
  slot,
  number,
  aspect,
  className,
}: {
  slot: PhotoSlot;
  number: number;
  /** Tailwind aspect class for the photo, e.g. "aspect-[4/5]". */
  aspect: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className={cn("memory-panel overflow-hidden", aspect)}>
        <SlotImage slot={slot} number={number} />
      </div>
      <figcaption className="mt-5 text-center text-base text-foreground/75 italic sm:text-lg">
        {slot.caption}
      </figcaption>
    </figure>
  );
}
