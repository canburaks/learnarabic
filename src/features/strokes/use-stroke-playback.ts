import { useCallback, useEffect, useRef, useState } from "react";

export interface StrokePlayback {
  time: number;
  isPlaying: boolean;
  /** Stops automatically at this time (end of a stepped stroke), or at the total. */
  play: (until?: number) => void;
  pause: () => void;
  seek: (time: number) => void;
}

/** A requestAnimationFrame clock over [0, total], scaled by speed. */
export const useStrokePlayback = (total: number, speed: number, shouldAutoPlay: boolean): StrokePlayback => {
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(shouldAutoPlay);
  const timeRef = useRef(0);
  const untilRef = useRef<number | null>(null);
  const speedRef = useRef(speed);
  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  // Start once auto-play becomes allowed (after hydration). Parents remount the
  // player (key) for another letter or form, so time needs no reset here.
  const [wasAutoPlay, setWasAutoPlay] = useState(shouldAutoPlay);
  if (wasAutoPlay !== shouldAutoPlay) {
    setWasAutoPlay(shouldAutoPlay);
    setIsPlaying(shouldAutoPlay);
  }

  const seek = useCallback(
    (next: number) => {
      const clamped = Math.min(Math.max(next, 0), total);
      timeRef.current = clamped;
      setTime(clamped);
    },
    [total],
  );

  const play = useCallback(
    (until?: number) => {
      untilRef.current = until ?? null;
      if (timeRef.current >= (until ?? total) - 1e-3) seek(0);
      setIsPlaying(true);
    },
    [seek, total],
  );

  const pause = useCallback(() => setIsPlaying(false), []);

  useEffect(() => {
    if (!isPlaying) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = ((now - last) / 1000) * speedRef.current;
      last = now;
      const stop = untilRef.current ?? total;
      const next = Math.min(timeRef.current + dt, stop);
      timeRef.current = next;
      setTime(next);
      if (next >= stop) {
        untilRef.current = null;
        setIsPlaying(false);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isPlaying, total]);

  return { time, isPlaying, play, pause, seek };
};
