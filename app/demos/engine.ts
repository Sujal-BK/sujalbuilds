import { useEffect, useState } from "react";

/** One scripted moment inside a step. `t` is the step progress (0 to 1) at which it fires. */
export type Beat<S> = { t: number; cursor?: string | null; set?: Partial<S>; click?: boolean };

export type DemoStep<S> = {
  id: string;
  title: string;
  label: string;
  caption: string;
  duration: number;
  beats: readonly Beat<S>[];
};

export type DemoScript<S> = { initial: S; steps: readonly DemoStep<S>[] };

export type Snapshot<S> = { state: S; cursor: string | null; clicks: number };

const TICK_MS = 100;

/** Replays every beat up to the given point, so any step can start from a consistent state. */
export function snapshotAt<S>(script: DemoScript<S>, stepIndex: number, progress: number): Snapshot<S> {
  let state = script.initial;
  let cursor: string | null = null;
  let clicks = 0;
  script.steps.forEach((step, index) => {
    if (index > stepIndex) return;
    for (const beat of step.beats) {
      if (index === stepIndex && beat.t > progress) break;
      if (beat.set) state = { ...state, ...beat.set };
      if (beat.cursor !== undefined) cursor = beat.cursor;
      if (beat.click) clicks += 1;
    }
  });
  return { state, cursor, clicks };
}

/** Builds beats that reveal `text` one character at a time into `key`. */
export function typeInto<S>(key: keyof S & string, text: string, from: number, to: number): Beat<S>[] {
  return Array.from({ length: text.length }, (_, index) => ({
    t: from + ((to - from) * (index + 1)) / text.length,
    set: { [key]: text.slice(0, index + 1) } as Partial<S>,
  }));
}

type Position = { step: number; elapsed: number };

export function useDemoEngine<S>(script: DemoScript<S>) {
  const last = script.steps.length - 1;
  const [position, setPosition] = useState<Position>({ step: 0, elapsed: 0 });
  const [playing, setPlaying] = useState(false);
  const [manual, setManual] = useState<S | null>(null);

  const { step, elapsed } = position;
  const duration = script.steps[step].duration;
  const finished = step === last && elapsed >= duration;
  const running = playing && !finished && manual === null;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setPosition((current) => {
        const length = script.steps[current.step].duration;
        const next = current.elapsed + TICK_MS;
        if (next < length) return { ...current, elapsed: next };
        if (current.step < last) return { step: current.step + 1, elapsed: 0 };
        return { ...current, elapsed: length };
      });
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [running, script, last]);

  const auto = snapshotAt(script, step, Math.min(1, elapsed / duration));
  const state = manual ?? auto.state;

  return {
    state,
    step,
    progress: Math.min(1, elapsed / duration),
    cursor: manual === null ? auto.cursor : null,
    clicks: auto.clicks,
    playing: running,
    controlling: manual !== null,
    finished,
    play: () => setPlaying(true),
    pause: () => setPlaying(false),
    /** Freezes the scripted playback so the visitor can use the interface themselves. */
    takeControl: () => {
      setManual(current => current ?? auto.state);
      setPlaying(false);
    },
    update: (patch: Partial<S>) => {
      setManual({ ...state, ...patch });
      setPlaying(false);
    },
    playFrom: (index: number) => {
      setManual(null);
      setPosition({ step: index, elapsed: 0 });
      setPlaying(true);
    },
  };
}
