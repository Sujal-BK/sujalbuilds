"use client";

import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Hand, Pause, Play, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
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
  render: (state: S, update: (patch: Partial<S>) => void, controlling: boolean) => ReactNode;
};

export function DemoPlayer<S>({ script, theme, label, source, render }: DemoPlayerProps<S>) {
  const engine = useDemoEngine(script);
  const frame = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const pausedByUser = useRef(false);
  const [scale, setScale] = useState(0.5);
  const [zoom, setZoom] = useState(false);
  const zoomed = zoom && engine.controlling;
  const [visible, setVisible] = useState(false);
  const syncPlayback = useEffectEvent((inView: boolean) => {
    if (!inView) engine.pause();
    else if (!pausedByUser.current && !engine.controlling && !matchMedia("(prefers-reduced-motion: reduce)").matches) engine.play();
  });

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
    if (!element) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      const inView = entry.intersectionRatio >= AUTOPLAY_VISIBILITY;
      setVisible(inView);
      syncPlayback(inView);
    }, { threshold: AUTOPLAY_VISIBILITY });
    const onMotionChange = () => {
      if (motion.matches) syncPlayback(false);
    };
    motion.addEventListener("change", onMotionChange);
    observer.observe(element);
    return () => {
      motion.removeEventListener("change", onMotionChange);
      observer.disconnect();
    };
  }, []);

  const { finished, controlling } = engine;
  const replay = useEffectEvent(() => engine.playFrom(0));
  useEffect(() => {
    if (!visible || !finished || controlling || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(replay, LOOP_DELAY_MS);
    return () => clearTimeout(timer);
  }, [visible, finished, controlling]);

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
    setZoom(false);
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
            {engine.playing ? "Pause" : engine.controlling ? "Resume" : engine.finished ? "Replay" : "Play"}
          </button>
          <button type="button" onClick={engine.takeControl} disabled={engine.controlling} aria-pressed={engine.controlling}>
            <Hand size={15} /> {engine.controlling ? "In control" : "Take control"}
          </button>
          <button type="button" aria-pressed={zoomed} onClick={() => {
            engine.takeControl();
            setZoom(!zoomed);
          }}>
            {zoomed ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
            {zoomed ? "Fit view" : "Zoom in"}
          </button>
        </div>
      </div>

      {zoomed && <p className="demo-zoom-tip">Scroll inside the demo to explore. Choose Fit view to see the whole view.</p>}
      <div className={zoomed ? "demo-frame is-zoomed" : "demo-frame"} ref={frame}>
        <div
          className="demo-stage"
          ref={stage}
          role="group"
          aria-label={label}
          style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, transform: zoomed ? "none" : `scale(${scale})` }}
          onFocusCapture={() => { if (!engine.controlling) engine.takeControl(); }}
          onPointerDownCapture={() => { if (!engine.controlling) engine.takeControl(); }}
        >
          {render(engine.state, engine.update, engine.controlling)}
          {!engine.controlling && (
            <span className="demo-cursor" ref={cursor} aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 3l14 8-6 2 4 7-3 1.5-4-7-5 4z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
              {engine.clicks > 0 && <i key={engine.clicks} className="demo-ripple" />}
            </span>
          )}
        </div>
      </div>

      <div className="demo-caption" aria-live="polite">
        <div className="demo-caption-stack">
          {script.steps.map((step, index) => (
            <div key={step.id} aria-hidden={engine.step !== index}>
              <p className="demo-tag">{step.label}</p>
              <h3>{step.title}</h3>
              <p>{step.caption}</p>
            </div>
          ))}
        </div>
        <div className="demo-progress" aria-hidden="true">
          {script.steps.map((item, index) => (
            <span key={item.id}><i style={{ transform: `scaleX(${index < engine.step ? 1 : index === engine.step ? engine.progress : 0})` }} /></span>
          ))}
        </div>
      </div>

      <ol className="demo-steps" aria-label="Demo steps">
        {script.steps.map((item, index) => (
          <li key={item.id}>
            <button type="button" aria-current={engine.step === index ? "step" : undefined} onClick={() => {
              pausedByUser.current = false;
              setZoom(false);
              engine.playFrom(index);
              frame.current?.scrollIntoView({ block: "center" });
            }}>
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
