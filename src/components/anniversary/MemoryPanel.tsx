import { cn } from "@/lib/utils";
import type { Photo } from "@/content/site";

/** A zari-bordered velvet slot for one photograph. Shows a quiet placeholder until a photo is set. */
export function MemoryPanel({
  photo,
  label,
  className,
}: {
  photo: Photo | null;
  label: string;
  className?: string;
}) {
  return (
    <figure className={cn("memory-panel overflow-hidden", className)}>
      {photo ? (
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      ) : (
        <figcaption className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
          <span className="font-script text-4xl text-gold/70">{label}</span>
          <span className="font-display text-[0.65rem] tracking-[0.3em] text-muted-foreground uppercase">
            Photograph to come
          </span>
        </figcaption>
      )}
    </figure>
  );
}
