import { Music, VolumeX } from "lucide-react";
import { useMusic } from "./MusicProvider";

/** Small floating seal-like button to turn the background music on or off. */
export function MusicControl() {
  const { playing, toggle } = useMusic();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "Pause music" : "Play music"}
      className="btn-royal fixed right-4 bottom-4 z-40 h-12 w-12 rounded-full sm:right-6 sm:bottom-6"
    >
      {playing ? <Music className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
    </button>
  );
}
