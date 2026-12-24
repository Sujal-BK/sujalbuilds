"use client";

import { useEffect, useState } from "react";
import { Code2, Database, Server } from "lucide-react";
import { toolkit } from "./portfolio";

const icons = [Code2, Database, Server];
const examples = [
  "I use React and TypeScript for responsive product flows, including the SketchApaw storefront and the uRecruits portals.",
  "At Bitontree, I build REST APIs and tune database queries for the uRecruits compliance system.",
  "I work with Docker, GitHub Actions, and AWS ECR and ECS to build and deploy backend services.",
];

export function ToolkitExplorer() {
  const [selected, setSelected] = useState(0);
  const active = toolkit[selected];
  const ActiveIcon = icons[selected];

  return (
    <div className="stack-explorer">
      <fieldset className="stack-options">
        <legend>Choose a layer</legend>
        {toolkit.map(({ title }, index) => {
          const Icon = icons[index];
          return (
            <label key={title}>
              <input type="radio" name="stack-layer" checked={selected === index} onChange={() => setSelected(index)} />
              <span><Icon size={19} />{title}</span>
            </label>
          );
        })}
      </fieldset>
      <article key={active.title} className="stack-panel" aria-live="polite">
        <ActiveIcon size={30} />
        <h3>{active.title}</h3>
        <p>{examples[selected]}</p>
        <ul className="tags">{active.items.map((item) => <li key={item}>{item}</li>)}</ul>
      </article>
    </div>
  );
}

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    function update() {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0);
    }
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div className="reading-progress" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />;
}
