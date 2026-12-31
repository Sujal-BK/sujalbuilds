import Image from "next/image";
import { ORIGINAL_IMAGE, styleOf } from "../demos/sketchapaw-data";

const PRINTS = [
  { label: "Original photo", image: ORIGINAL_IMAGE },
  styleOf("watercolor"),
  styleOf("palette"),
  styleOf("pop"),
];

export const PORTRAIT_STEPS = PRINTS.map(({ label }) => label);

/** One puppy, one pose: each step paints the next style over the last, and the final one gets a frame. */
export function PortraitPrint({ step }: { step: number }) {
  return (
    <div
      className="print-mount"
      role="img"
      aria-label={`Sample puppy portrait: ${PRINTS[step].label}`}
      data-framed={step === PRINTS.length - 1}
    >
      {PRINTS.map(({ label, image }, index) => (
        <div className="print-layer" key={label} data-shown={index <= step}>
          <Image src={image} alt="" fill sizes="(max-width: 1000px) 75vw, 36vw" />
        </div>
      ))}
    </div>
  );
}
