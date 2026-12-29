// usePlayer.ts - moves through a list of steps: play, pause, single step and speed.

import { useEffect, useState } from 'react';

export const SPEEDS = { Slow: 1200, Normal: 500, Fast: 120 }; // milliseconds per step
export type Speed = keyof typeof SPEEDS;

export function usePlayer(stepCount: number) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<Speed>('Normal');
  const last = Math.max(0, stepCount - 1);

  useEffect(() => {
    if (!playing) return;
    if (index >= last) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setIndex(index + 1), SPEEDS[speed]);
    return () => clearTimeout(timer);
  }, [playing, index, last, speed]);

  /** Moves to one step and stops there. */
  function goTo(step: number) {
    setPlaying(false);
    setIndex(Math.min(last, Math.max(0, step)));
  }

  /** Plays from the first step. */
  function start() {
    setIndex(0);
    setPlaying(true);
  }

  function toggle() {
    if (playing) setPlaying(false);
    else if (index >= last) start();
    else setPlaying(true);
  }

  return { index: Math.min(index, last), last, playing, speed, setSpeed, goTo, start, toggle };
}

export type Player = ReturnType<typeof usePlayer>;
