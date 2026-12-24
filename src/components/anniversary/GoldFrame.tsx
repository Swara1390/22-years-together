import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { site, type PhotoSlot } from "@/content/site";

/**
 * Antique gold frame. Pass `photo` to show a picture; without one it shows `placeholder`.
 * The opening percentages match the frame artwork in site.images.frame.
 */
export function GoldFrame({
  photo,
  placeholder,
  className,
}: {
  photo: PhotoSlot;
  placeholder: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("relative aspect-[4/5] drop-shadow-[0_40px_50px_oklch(0_0_0/0.7)]", className)}
    >
      <div className="frame-slot">
        {photo.src ? (
          <img src={photo.src} alt={photo.caption} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center">
            {placeholder}
          </div>
        )}
      </div>
      <img
        src={site.images.frame}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
