import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { site, type Track } from "@/content/site";

type MusicContextValue = {
  playing: boolean;
  repeat: boolean;
  track: Track | undefined;
  trackCount: number;
  audioRef: RefObject<HTMLAudioElement | null>;
  play: () => void;
  toggle: () => void;
  next: () => void;
  previous: () => void;
  toggleRepeat: () => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

/** Holds the single music player so any part of the page can start, stop or change the song. */
export function MusicProvider({ children }: { children: ReactNode }) {
  const tracks = site.music.tracks;
  const audioRef = useRef<HTMLAudioElement>(null);
  const resumeRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [repeat, setRepeat] = useState(true);
  const [trackIndex, setTrackIndex] = useState(0);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.55;
    // Browsers may refuse playback; the control then simply stays in its "off" state.
    audio.play().catch(() => setPlaying(false));
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) play();
    else audio.pause();
  }, [play]);

  const goTo = useCallback(
    (index: number, resume: boolean) => {
      const audio = audioRef.current;
      if (!audio) return;
      if (tracks.length <= 1) {
        audio.currentTime = 0;
        if (resume) play();
        return;
      }
      resumeRef.current = resume;
      setTrackIndex((index + tracks.length) % tracks.length);
    },
    [tracks.length, play],
  );

  const next = useCallback(() => {
    const audio = audioRef.current;
    goTo(trackIndex + 1, !!audio && !audio.paused);
  }, [goTo, trackIndex]);

  const previous = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.currentTime > 3) audio.currentTime = 0;
    else goTo(trackIndex - 1, !audio.paused);
  }, [goTo, trackIndex]);

  const handleEnded = useCallback(() => {
    const isLast = trackIndex === tracks.length - 1;
    if (repeat || !isLast) goTo(trackIndex + 1, true);
  }, [goTo, repeat, trackIndex, tracks.length]);

  // After switching songs, carry on playing if the music was already on.
  useEffect(() => {
    if (!resumeRef.current) return;
    resumeRef.current = false;
    play();
  }, [trackIndex, play]);

  const toggleRepeat = useCallback(() => setRepeat((value) => !value), []);
  const track = tracks[trackIndex];

  const value = useMemo(
    () => ({
      playing,
      repeat,
      track,
      trackCount: tracks.length,
      audioRef,
      play,
      toggle,
      next,
      previous,
      toggleRepeat,
    }),
    [playing, repeat, track, tracks.length, play, toggle, next, previous, toggleRepeat],
  );

  return (
    <MusicContext.Provider value={value}>
      {children}
      {track && (
        <audio
          ref={audioRef}
          src={track.src}
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={handleEnded}
        />
      )}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const value = useContext(MusicContext);
  if (!value) throw new Error("useMusic must be used inside MusicProvider");
  return value;
}
