import { cn } from "@/lib/utils";
import { site, type PhotoSlot } from "@/content/site";
import { SlotImage } from "./SlotImage";

/** Antique oval frame. The oval opening in styles.css (.oval-slot) matches site.images.ovalFrame. */
export function OvalFrame({
  slot,
  number,
  className,
}: {
  slot: PhotoSlot;
  number: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[1068/1456] drop-shadow-[0_30px_40px_oklch(0_0_0/0.7)]",
        className,
      )}
    >
      <div className="oval-slot">
        <SlotImage slot={slot} number={number} />
      </div>
      <img
        src={site.images.ovalFrame}
        alt=""
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
