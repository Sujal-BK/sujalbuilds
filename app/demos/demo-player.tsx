"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Hand, Pause, Play, RotateCcw } from "lucide-react";
import { useDemoEngine, type DemoScript } from "./engine";

export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 720;
const AUTOPLAY_VISIBILITY = 0.35;
const LOOP_DELAY_MS = 2500;

type DemoPlayerProps<S> = {
  script: DemoScript<S>;
  theme: "recruiting" | "portrait";
  label: string;
  source: string;
  render: (state: S, update: (patch: Partial<S>) => void) => ReactNode;
};

export function DemoPlayer<S>({ script, theme, label, source, render }: DemoPlayerProps<S>) {
  const engine = useDemoEngine(script);
  const frame = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const pausedByUser = useRef(false);
  const [scale, setScale] = useState(0.5);
  const { play, pause } = engine;
  const current = script.steps[engine.step];

  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    const measure = () => setScale(element.clientWidth / STAGE_WIDTH);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = frame.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return pause();
      if (!pausedByUser.current) play();
    }, { threshold: AUTOPLAY_VISIBILITY });
    observer.observe(element);
    return () => observer.disconnect();
  }, [play, pause]);

  const { finished, controlling, playFrom } = engine;
  useEffect(() => {
    if (!finished || controlling) return;
    const timer = setTimeout(() => playFrom(0), LOOP_DELAY_MS);
    return () => clearTimeout(timer);
  }, [finished, controlling, playFrom]);

  useLayoutEffect(() => {
    const pointer = cursor.current;
    const host = stage.current;
    if (!pointer || !host) return;
    const target = engine.cursor ? host.querySelector<HTMLElement>(engine.cursor) : null;
    if (!target) return;
    const box = target.getBoundingClientRect();
    const origin = host.getBoundingClientRect();
    const x = (box.left - origin.left + box.width / 2) / scale;
    const y = (box.top - origin.top + box.height / 2) / scale;
    pointer.style.transform = `translate(${x}px, ${y}px)`;
  });

  function togglePlayback() {
    pausedByUser.current = engine.playing;
    if (engine.playing) engine.pause();
    else if (engine.controlling) engine.playFrom(engine.step);
    else if (engine.finished) engine.playFrom(0);
    else engine.play();
  }

  return (
    <div className={`demo demo-${theme}`}>
      <div className="demo-bar">
        <p className="demo-tag">Sample data · {String(engine.step + 1).padStart(2, "0")}/{String(script.steps.length).padStart(2, "0")}</p>
        <div className="demo-controls">
          <button type="button" onClick={togglePlayback}>
            {engine.playing ? <Pause size={15} /> : engine.finished && !engine.controlling ? <RotateCcw size={15} /> : <Play size={15} />}
            {engine.playing ? "Pause" : engine.controlling ? "Resume demo" : engine.finished ? "Replay" : "Play"}
          </button>
          <button type="button" onClick={engine.takeControl} aria-pressed={engine.controlling}>
            <Hand size={15} /> {engine.controlling ? "You’re in control" : "Take control"}
          </button>
        </div>
      </div>

      <div className="demo-frame" ref={frame} style={{ height: STAGE_HEIGHT * scale }}>
        <div
          className="demo-stage"
          ref={stage}
          role="group"
          aria-label={label}
          style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, transform: `scale(${scale})` }}
          onPointerDownCapture={() => { if (!engine.controlling) engine.takeControl(); }}
        >
          {render(engine.state, engine.update)}
          {!engine.controlling && (
            <span className="demo-cursor" ref={cursor} aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 3l14 8-6 2 4 7-3 1.5-4-7-5 4z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
              {engine.clicks > 0 && <i key={engine.clicks} className="demo-ripple" />}
            </span>
          )}
        </div>
      </div>

      <div className="demo-caption" aria-live="polite">
        <p className="demo-tag">{current.label}</p>
        <h3>{current.title}</h3>
        <p>{current.caption}</p>
        <div className="demo-progress" aria-hidden="true">
          {script.steps.map((item, index) => (
            <span key={item.id}><i style={{ transform: `scaleX(${index < engine.step ? 1 : index === engine.step ? engine.progress : 0})` }} /></span>
          ))}
        </div>
      </div>

      <ol className="demo-steps" aria-label="Demo steps">
        {script.steps.map((item, index) => (
          <li key={item.id}>
            <button type="button" aria-current={engine.step === index ? "step" : undefined} onClick={() => engine.playFrom(index)}>
              <span className="demo-step-no">{String(index + 1).padStart(2, "0")}</span>
              <span className="demo-step-title">{item.title}</span>
              <span className="demo-step-label">{item.label}</span>
              <span className="demo-step-go"><Play size={12} /> Play from here</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="demo-source">{source}</p>
    </div>
  );
}
