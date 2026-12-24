"use client";

import { useEffect } from "react";
import { DemoPlayer } from "./demo-player";
import { ORIGINAL_IMAGE, STYLES } from "./sketchapaw-data";
import { BuilderPage, CartPage } from "./sketchapaw-flow";
import { pawScript, type PawState } from "./sketchapaw-script";
import { LandingPage, PawHeader, StylesPage } from "./sketchapaw-ui";

const PAGES = { landing: LandingPage, styles: StylesPage, builder: BuilderPage, cart: CartPage };

function Stage({ state, update }: { state: PawState; update: (patch: Partial<PawState>) => void }) {
  const Page = PAGES[state.view];
  return (
    <div className="pw">
      <PawHeader update={update} />
      <Page state={state} update={update} />
    </div>
  );
}

const EXTRA_IMAGES = ["/sketchapaw/hero-memorial.webp", "/sketchapaw/upgrade-gift-card.webp", "/sketchapaw/upgrade-rush-processing.webp", "/sketchapaw/lucky.webp"];

export function SketchapawDemo() {
  // Warm the browser cache so screens never flash blank while the demo advances.
  useEffect(() => {
    [ORIGINAL_IMAGE, ...STYLES.map(({ image }) => image), ...EXTRA_IMAGES].forEach((src) => { new Image().src = src; });
  }, []);

  return (
    <DemoPlayer
      script={pawScript}
      theme="portrait"
      label="Interactive SketchApaw storefront demo"
      source="The SketchApaw storefront rebuilt with its own images. The portrait is a sample puppy, the add-on prices are samples, and nothing is uploaded or ordered."
      render={(state, update, controlling) => {
        const finishPreview = controlling && state.generation === "working";
        return <Stage state={finishPreview ? { ...state, generation: "done" } : state} update={update} />;
      }}
    />
  );
}
