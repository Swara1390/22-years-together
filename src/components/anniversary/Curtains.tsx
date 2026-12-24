import { cn } from "@/lib/utils";

/** A pair of velvet curtains. `open` gathers them to the sides. */
export function Curtains({ open, className }: { open: boolean; className?: string }) {
  return (
    <div className={cn("curtains", open && "is-open", className)} aria-hidden="true">
      <div className="curtain curtain-left">
        <div className="curtain-cloth" />
      </div>
      <div className="curtain curtain-right">
        <div className="curtain-cloth" />
      </div>
    </div>
  );
}
