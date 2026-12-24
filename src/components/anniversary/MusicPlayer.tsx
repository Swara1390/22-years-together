import { Heart, Pause, Play, Repeat, SkipBack, SkipForward } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { site } from "@/content/site";
import { formatTime } from "@/lib/format-time";
import { useMusic } from "./MusicProvider";
import { Ornament } from "./Ornament";
import { SlotImage } from "./SlotImage";

/** The "Now Playing" panel: cover, song details, transport buttons and a seek bar. */
export function MusicPlayer({ coverNumber }: { coverNumber: number }) {
  const { audioRef, playing, repeat, track, toggle, next, previous, toggleRepeat } = useMusic();
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const sync = () => {
      setTime(audio.currentTime);
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    };
    const events = ["timeupdate", "loadedmetadata", "durationchange", "emptied"] as const;
    events.forEach((event) => audio.addEventListener(event, sync));
    sync();
    return () => events.forEach((event) => audio.removeEventListener(event, sync));
  }, [audioRef, track]);

  if (!track) return null;
  const progress = duration > 0 ? (time / duration) * 100 : 0;

  return (
    <div className="player">
      <div className="relative flex flex-col items-center">
        <Ornament className="h-3 w-24" />
        <p className="mt-1 font-display text-[0.65rem] tracking-[0.35em] text-gold-bright uppercase">
          {site.music.nowPlaying}
        </p>
      </div>

      <div className="player-cover relative mt-5">
        <SlotImage slot={track.cover} number={coverNumber} />
      </div>

      <div className="relative mt-5 text-center">
        <p className="font-display text-lg leading-snug font-bold text-ivory">{track.title}</p>
        <p className="mt-1 text-base text-foreground/70 italic">{track.artist}</p>
      </div>

      <div className="relative mt-5 flex items-center justify-between border-t border-gold-deep/50 pt-5">
        <button
          type="button"
          className="player-btn"
          aria-label="Repeat"
          aria-pressed={repeat}
          onClick={toggleRepeat}
        >
          <Repeat className="h-5 w-5" />
        </button>
        <button type="button" className="player-btn" aria-label="Previous" onClick={previous}>
          <SkipBack className="h-6 w-6 fill-current" />
        </button>
        <button
          type="button"
          className="player-play"
          aria-label={playing ? "Pause" : "Play"}
          onClick={toggle}
        >
          {playing ? (
            <Pause className="h-6 w-6 fill-current" />
          ) : (
            <Play className="h-6 w-6 translate-x-0.5 fill-current" />
          )}
        </button>
        <button type="button" className="player-btn" aria-label="Next" onClick={next}>
          <SkipForward className="h-6 w-6 fill-current" />
        </button>
        <button
          type="button"
          className="player-btn"
          aria-label="Favourite"
          aria-pressed={liked}
          onClick={() => setLiked((value) => !value)}
        >
          <Heart className={liked ? "h-5 w-5 fill-current" : "h-5 w-5"} />
        </button>
      </div>

      <div className="relative mt-5">
        <input
          type="range"
          className="player-seek"
          aria-label="Seek"
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(time, duration || 0)}
          disabled={duration === 0}
          style={{ "--progress": `${progress}%` } as CSSProperties}
          onChange={(event) => {
            const audio = audioRef.current;
            if (!audio) return;
            audio.currentTime = Number(event.target.value);
            setTime(audio.currentTime);
          }}
        />
        <div className="mt-2 flex justify-between text-sm text-foreground/70 tabular-nums">
          <span>{formatTime(time)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
}
