import Image from "next/image";
import { Check, Loader2, PawPrint, RefreshCw, ShieldCheck } from "lucide-react";
import { BASE_PRICE, GIFT_PRICE, ORIGINAL_IMAGE, RUSH_PRICE, STYLES, styleOf } from "./sketchapaw-data";
import type { PawState } from "./sketchapaw-script";

type Props = { state: PawState; update: (patch: Partial<PawState>) => void };

const KINDS = [
  { id: "one", label: "One pet photo" },
  { id: "many", label: "Multiple Pets" },
  { id: "people", label: "People + Pet" },
] as const;

const HEADINGS = [
  { before: "Let's start with your ", accent: "pet's photo", text: "Tell us who we're celebrating, then upload a clear, well-lit photo. One pet or the whole crew - we've got you." },
  { before: "Choose your ", accent: "style", text: "Pick the look for your portrait. You can compare styles on the same photo before you decide." },
  { before: "Meet your ", accent: "preview", text: "We paint a preview first, so you can see the portrait before you pay." },
] as const;

export function BuilderPage({ state, update }: Props) {
  const step = state.builderStep;
  const heading = HEADINGS[step - 1];
  const ready = step === 1 ? state.uploaded : true;
  return (
    <div className="pw-builder">
      <p className="pw-eyebrow">STEP {step} OF 5</p>
      <h2>{heading.before}<em>{heading.accent}</em></h2>
      <p className="pw-sub">{heading.text}</p>

      {step === 1 && (
        <>
          <div className="pw-kinds" role="tablist" aria-label="Photo type">
            {KINDS.map(({ id, label }) => (
              <button type="button" role="tab" aria-selected={state.kind === id} key={id} data-t={`kind-${id}`} className={state.kind === id ? "is-on" : undefined} onClick={() => update({ kind: id })}>{label}</button>
            ))}
          </div>
          <button type="button" className={`pw-drop${state.uploaded ? " is-filled" : ""}`} data-t="dropzone" onClick={() => update({ uploaded: true })}>
            {state.uploaded ? (
              <><Image unoptimized src={ORIGINAL_IMAGE} alt="Sample photo of a puppy" fill sizes="240px" /><span><Check size={14} /> Photo added</span></>
            ) : (
              <><i><PawPrint size={30} /></i><strong>Upload your pet’s photo</strong><small>drag &amp; drop your photo here or <u>browse to upload</u></small><small>JPG, JPEG or PNG · max 10MB</small></>
            )}
          </button>
        </>
      )}

      {step === 2 && (
        <div className="pw-style-cards">
          {STYLES.map(({ id, label, image }) => (
            <button type="button" key={id} data-t={`style-${id}`} className={state.style === id ? "is-on" : undefined} onClick={() => update({ style: id })}>
              <span><Image unoptimized src={image} alt={`${label} sample`} fill sizes="150px" /></span>{label}
            </button>
          ))}
        </div>
      )}

      {step === 3 && <PreviewPanel state={state} update={update} />}
      {step < 3 && <button type="button" className="pw-cta pw-cta-small" data-t="next" disabled={!ready} onClick={() => update({ builderStep: (step + 1) as PawState["builderStep"] })}>Continue</button>}
    </div>
  );
}

function PreviewPanel({ state, update }: Props) {
  const style = styleOf(state.style);
  return (
    <div className="pw-preview">
      <div className="pw-preview-art">
        {state.generation === "done" ? (
          <>
            <Image unoptimized src={style.image} alt={`${style.label} preview of the puppy`} fill sizes="260px" />
            <span className="pw-watermark" data-t="watermark" aria-hidden="true" />
          </>
        ) : (
          <div className="pw-wait">{state.generation === "working" ? <><Loader2 size={30} className="pw-spin" /><strong>Painting your portrait…</strong></> : <><PawPrint size={30} /><strong>Your preview appears here</strong></>}</div>
        )}
      </div>
      <div className="pw-preview-copy">
        <h3>{state.generation === "done" ? "Your preview is ready" : "Generate your preview"}</h3>
        <p className="pw-sub">Previews are watermarked. The clean, full-resolution file unlocks after your order is paid.</p>
        <ul className="pw-facts">
          <li><RefreshCw size={15} /> One free revision included</li>
          <li><ShieldCheck size={15} /> Generations are counted against a daily quota</li>
        </ul>
        {state.generation === "done" ? (
          <button type="button" className="pw-cta pw-cta-small" data-t="add-to-cart" onClick={() => update({ view: "cart" })}>Add to cart</button>
        ) : (
          <button type="button" className="pw-cta pw-cta-small" data-t="generate" disabled={state.generation === "working"} onClick={() => update({ generation: "working" })}>Generate preview</button>
        )}
      </div>
    </div>
  );
}

export function CartPage({ state, update }: Props) {
  const total = BASE_PRICE + (state.gift ? GIFT_PRICE : 0) + (state.rush ? RUSH_PRICE : 0);
  const money = (value: number) => `$${value.toFixed(2)}`;
  const style = styleOf(state.style);
  const addOns = [
    { id: "gift", label: "Gift message card", text: "A printed note, sent with the portrait", price: GIFT_PRICE, image: "/sketchapaw/upgrade-gift-card.webp", on: state.gift },
    { id: "rush", label: "Rush processing", text: "Move your order to the front of the queue", price: RUSH_PRICE, image: "/sketchapaw/upgrade-rush-processing.webp", on: state.rush },
  ] as const;
  return (
    <div className="pw-cart">
      <p className="pw-eyebrow">YOUR CART</p>
      <div className="pw-cart-grid">
        <section className="pw-cart-card">
          <div className="pw-line">
            <span className="pw-thumb"><Image unoptimized src={style.image} alt={`${style.label} portrait thumbnail`} fill sizes="84px" /></span>
            <div><strong>{style.label} pet portrait</strong><small>Custom portrait · from $29.99</small></div>
            <b>{money(BASE_PRICE)}</b>
          </div>
          <p className="pw-eyebrow">ADD-ONS</p>
          {addOns.map(({ id, label, text, price, image, on }) => (
            <button type="button" key={id} data-t={id} className={`pw-addon${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => update({ [id]: !on } as Partial<PawState>)}>
              <span className="pw-addon-img"><Image unoptimized src={image} alt="" fill sizes="52px" /></span>
              <span><strong>{label}</strong><small>{text}</small></span><b>+{money(price)}</b><i>{on && <Check size={13} />}</i>
            </button>
          ))}
        </section>
        <aside className="pw-cart-card pw-summary">
          <h3>Order summary</h3>
          <p><span>Portrait</span><b>{money(BASE_PRICE)}</b></p>
          {state.gift && <p><span>Gift message card</span><b>{money(GIFT_PRICE)}</b></p>}
          {state.rush && <p><span>Rush processing</span><b>{money(RUSH_PRICE)}</b></p>}
          <p className="pw-total" data-t="total"><span>Total</span><b>{money(total)}</b></p>
          <small>Shipping is calculated at checkout. Prices shown are sample prices for this demo.</small>
          <span className="pw-cta pw-cta-small pw-cta-static">Checkout</span>
        </aside>
      </div>
    </div>
  );
}
