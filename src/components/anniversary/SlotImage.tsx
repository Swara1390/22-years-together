import type { PhotoSlot } from "@/content/site";

/** Fills its box with the slot's photograph, or a quiet numbered placeholder when none is set. */
export function SlotImage({ slot, number }: { slot: PhotoSlot; number: number }) {
  if (slot.src) {
    return (
      <img src={slot.src} alt={slot.caption} loading="lazy" className="h-full w-full object-cover" />
    );
  }
  return (
    <div className="@container flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center">
      <span className="font-script text-xl leading-none text-gold/80 @[8rem]:text-3xl">
        No. {number}
      </span>
      <span className="hidden font-display text-[0.55rem] tracking-[0.28em] text-muted-foreground uppercase @[8rem]:block">
        Photograph to come
      </span>
    </div>
  );
}
