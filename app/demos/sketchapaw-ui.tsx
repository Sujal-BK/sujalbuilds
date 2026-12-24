import Image from "next/image";
import { ArrowRight, ChevronDown, ChevronsLeftRight, PawPrint, Star, X } from "lucide-react";
import { ORIGINAL_IMAGE, STYLES, styleOf } from "./sketchapaw-data";
import type { PawState } from "./sketchapaw-script";

type Props = { state: PawState; update: (patch: Partial<PawState>) => void };

const AVATARS = ["david", "danielle", "michael", "sarah"] as const;

function Stars({ size }: { size: number }) {
  return <span className="pw-stars">{[0, 1, 2, 3, 4].map((star) => <Star key={star} size={size} fill="currentColor" />)}</span>;
}

export function PawHeader({ update }: Pick<Props, "update">) {
  const to = (view: PawState["view"]) => update({ view, ...(view === "builder" ? { builderStep: 1 as const, generation: "idle" as const } : {}) });
  return (
    <>
      <p className="pw-promo"><b>NEW</b> Enjoy <em>15%</em> Off Your First Print Order + <em>FREE SHIPPING!</em><X size={14} /></p>
      <header className="pw-head">
        <button type="button" className="pw-brand" aria-label="SketchAPaw home" onClick={() => to("landing")}>
          <Image unoptimized src="/sketchapaw/logo.svg" alt="SketchAPaw" width={176} height={31} />
        </button>
        <nav aria-label="Storefront">
          <span>Portrait types <ChevronDown size={13} /></span>
          <button type="button" data-t="nav-styles" onClick={() => to("styles")}>Styles</button>
          <span>Collections</span><span>Pricing</span><span>My portraits</span>
        </nav>
        <button type="button" className="pw-dark" onClick={() => to("builder")}>Create my pet portrait</button>
        <span className="pw-outline">Sign in</span>
      </header>
    </>
  );
}

export function Floaters() {
  return (
    <>
      <p className="pw-offer"><i>15%</i><span><strong>First order offer</strong><small>15% off + FREE SHIPPING!</small></span><ArrowRight size={16} /></p>
      <span className="pw-chat" aria-hidden="true"><Image unoptimized src="/sketchapaw/lucky.webp" alt="" width={64} height={64} /></span>
    </>
  );
}

export function LandingPage({ update }: Props) {
  return (
    <div className="pw-landing">
      <div className="pw-hero-copy">
        <p className="pw-pill"><PawPrint size={14} /> CUSTOM PET PORTRAITS FROM $29.99</p>
        <h2>Create Your Pet&apos;s<br /><em>Masterpiece in Minutes</em></h2>
        <p className="pw-sub">Upload your favorite pet photo and get a frame-worthy portrait preview</p>
        <button type="button" className="pw-cta" data-t="upload-cta" onClick={() => update({ view: "builder", builderStep: 1, generation: "idle" })}>Upload Photo - Free Preview <ArrowRight size={18} /></button>
        <p className="pw-rating">
          <span className="pw-avatars">{AVATARS.map((name) => <Image unoptimized key={name} src={`/sketchapaw/avatar-${name}.webp`} alt="" width={34} height={34} />)}</span>
          <Stars size={14} /> Rated 4.9 by 100+ happy pet parents
        </p>
      </div>
      <figure className="pw-hero-art">
        <Image unoptimized src="/sketchapaw/hero-memorial.webp" alt="Person hanging a framed watercolor memorial portrait of a golden retriever" fill sizes="480px" priority />
        <figcaption><Stars size={12} /> Loved it!</figcaption>
        <span className="pw-hero-tag">Watercolor</span>
      </figure>
      <Floaters />
    </div>
  );
}

export function StylesPage({ state, update }: Props) {
  const split = state.split;
  const current = styleOf(state.style);
  return (
    <div className="pw-styles">
      <div className="pw-compare-frame" data-t="slider">
        <div className="pw-compare">
          <Image unoptimized src={ORIGINAL_IMAGE} alt="Original puppy portrait" fill sizes="340px" />
          <div className="pw-compare-art" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
            <Image unoptimized key={current.id} src={current.image} alt={`${current.label} styled puppy portrait`} fill sizes="340px" />
          </div>
          <span className="pw-label pw-label-l">Your Photo</span>
          <span className="pw-label pw-label-r">{current.label}</span>
          <span className="pw-handle" style={{ left: `${split}%` }}><ChevronsLeftRight size={20} /></span>
          <input type="range" min={5} max={95} value={split} aria-label="Compare original photo with styled portrait" onChange={(event) => update({ split: Number(event.target.value) })} />
        </div>
      </div>
      <div className="pw-styles-copy">
        <h2>Watch your pet<br />become <em>art</em>, live</h2>
        <p className="pw-sub">Drag the slider to reveal the transformation, and tap a style to see your portrait reimagined instantly.</p>
        <div className="pw-style-grid">
          {STYLES.map(({ id, label }) => (
            <button type="button" key={id} data-t={`style-${id}`} className={state.style === id ? "is-on" : undefined} onClick={() => update({ style: id })}>
              {state.style === id && <PawPrint size={14} />}{label}
            </button>
          ))}
        </div>
        <button type="button" className="pw-cta pw-cta-small" data-t="create-cta" onClick={() => update({ view: "builder", builderStep: 1, generation: "idle" })}>Create Portrait <ArrowRight size={16} /></button>
      </div>
      <Floaters />
    </div>
  );
}
