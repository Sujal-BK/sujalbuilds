"use client";

import { Code2, Database, Server } from "lucide-react";
import { useState } from "react";
import { toolkit } from "../portfolio";
import { Headline } from "./headline";
import { staggerIndex } from "./stagger";
import "./toolkit.css";

const icons = [Code2, Database, Server];
const examples = [
  "I use React and TypeScript for responsive product flows, including the SketchApaw storefront and the uRecruits portals.",
  "At Bitontree, I build REST APIs and tune database queries for the uRecruits compliance system.",
  "I work with Docker, GitHub Actions, and AWS ECR and ECS to build and deploy backend services.",
];

export function Toolkit() {
  const [selected, setSelected] = useState(0);

  return (
    <section id="stack" className="stack-section">
      <div className="shell">
        <Headline text="My toolkit" />
        <fieldset className="layers" data-reveal="rise">
          <legend className="sr-only">Choose a layer</legend>
          {toolkit.map(({ title, items }, index) => {
            const Icon = icons[index];
            const open = selected === index;
            return (
              <div className="layer" key={title} data-open={open}>
                <label>
                  <input type="radio" name="stack-layer" checked={open} onChange={() => setSelected(index)} />
                  <span>{title}</span>
                  <Icon strokeWidth={1.2} aria-hidden="true" />
                </label>
                <div className="layer-panel" inert={!open}>
                  <div>
                    <p>{examples[index]}</p>
                    <ul>{items.map((item, position) => <li key={item} style={staggerIndex(position)}>{item}</li>)}</ul>
                  </div>
                </div>
              </div>
            );
          })}
        </fieldset>
      </div>
    </section>
  );
}
