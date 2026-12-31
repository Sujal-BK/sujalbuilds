"use client";

import { useEffect, useRef, type CSSProperties, type RefObject } from "react";

export type VoiceMode = "idle" | "listening" | "speaking";

const BAR_COUNT = 72;
const FFT_SIZE = 256;
const PEAK = 255;
const QUIETEST_BAR = 0.06;
/** Speech carries little energy in the top bins, so only the lower part of the spectrum is drawn. */
const VOICED_SHARE = 0.6;

const RESTING_SHAPE = Array.from({ length: BAR_COUNT }, (_, index) =>
  (0.16 + 0.6 * Math.abs(Math.sin(index * 0.47) * Math.sin(index * 0.11 + 0.6))).toFixed(2)
);

type AudioGraph = { context: AudioContext; analyser: AnalyserNode };

type WaveformProps = {
  audio: RefObject<HTMLAudioElement | null>;
  mode: VoiceMode;
  progress: number;
};

export function Waveform({ audio, mode, progress }: WaveformProps) {
  const bars = useRef<HTMLDivElement>(null);
  const graph = useRef<AudioGraph | null>(null);

  useEffect(() => () => {
    void graph.current?.context.close();
    graph.current = null;
  }, []);

  useEffect(() => {
    const player = audio.current;
    const row = bars.current;
    if (mode !== "speaking" || !player || !row) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let stopped = false;

    async function connect(element: HTMLAudioElement) {
      if (graph.current) return graph.current;
      const context = new AudioContext();
      await context.resume();
      // Routing the player through a context that is not running would mute it, so
      // the element is only connected once the browser has confirmed playback.
      if (stopped || context.state !== "running") {
        void context.close();
        return null;
      }
      const analyser = context.createAnalyser();
      analyser.fftSize = FFT_SIZE;
      context.createMediaElementSource(element).connect(analyser);
      analyser.connect(context.destination);
      graph.current = { context, analyser };
      return graph.current;
    }

    void connect(player).then((connected) => {
      if (!connected || stopped) return;
      const { analyser, context } = connected;
      void context.resume();
      const levels = new Uint8Array(analyser.frequencyBinCount);
      const items = Array.from(row.children) as HTMLElement[];
      const centre = (items.length - 1) / 2;

      const draw = () => {
        analyser.getByteFrequencyData(levels);
        items.forEach((bar, index) => {
          const distance = Math.abs(index - centre) / centre;
          const bin = Math.floor(distance * (levels.length - 1) * VOICED_SHARE);
          bar.style.setProperty("--level", String(Math.max(QUIETEST_BAR, levels[bin] / PEAK)));
        });
        frame = requestAnimationFrame(draw);
      };
      row.dataset.live = "true";
      draw();
    });

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      delete row.dataset.live;
      for (const bar of row.children) (bar as HTMLElement).style.removeProperty("--level");
    };
  }, [audio, mode]);

  return (
    <div ref={bars} className="waveform" data-mode={mode} aria-hidden="true">
      {RESTING_SHAPE.map((height, index) => (
        <i key={index} data-played={index / BAR_COUNT < progress} style={{ "--rest": height, "--i": index } as CSSProperties} />
      ))}
    </div>
  );
}
