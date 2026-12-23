import type { DemoScript } from "./engine";

export type PawView = "landing" | "styles" | "builder" | "cart";

export type PawState = {
  view: PawView;
  style: string;
  split: number;
  kind: string;
  builderStep: 1 | 2 | 3;
  uploaded: boolean;
  generation: "idle" | "working" | "done";
  gift: boolean;
  rush: boolean;
};

const initial: PawState = {
  view: "landing",
  style: "palette",
  split: 50,
  kind: "one",
  builderStep: 1,
  uploaded: false,
  generation: "idle",
  gift: false,
  rush: false,
};

export const pawScript: DemoScript<PawState> = {
  initial,
  steps: [
    {
      id: "landing",
      title: "From the first screen",
      label: "Hydrogen storefront · React",
      caption: "The storefront leads with a finished portrait and a single call to action: upload a photo and get a free preview.",
      duration: 5500,
      beats: [
        { t: 0.12, cursor: "[data-t=upload-cta]" },
        { t: 0.5, cursor: "[data-t=nav-styles]" },
        { t: 0.8, click: true, set: { view: "styles" } },
      ],
    },
    {
      id: "styles",
      title: "See it before you buy",
      label: "Style compare slider",
      caption: "Drag the slider to compare the original photo with the finished style, then tap a style to see the portrait reimagined.",
      duration: 10000,
      beats: [
        { t: 0.05, cursor: "[data-t=slider]" },
        { t: 0.15, set: { split: 20 } },
        { t: 0.38, set: { split: 80 } },
        { t: 0.55, set: { split: 50 } },
        { t: 0.62, cursor: "[data-t=style-cozy]" },
        { t: 0.7, click: true, set: { style: "cozy" } },
        { t: 0.8, cursor: "[data-t=style-watercolor]" },
        { t: 0.86, click: true, set: { style: "watercolor" } },
        { t: 0.94, cursor: "[data-t=create-cta]" },
      ],
    },
    {
      id: "builder",
      title: "Start a portrait",
      label: "Builder · five steps",
      caption: "The builder starts with a photo, then a style, then a preview. Choose one pet, several pets, or people with a pet, and upload a clear photo.",
      duration: 11000,
      beats: [
        { t: 0, click: true, set: { view: "builder", builderStep: 1, style: "palette" } },
        { t: 0.12, cursor: "[data-t=kind-many]" },
        { t: 0.18, click: true, set: { kind: "many" } },
        { t: 0.26, cursor: "[data-t=kind-one]" },
        { t: 0.32, click: true, set: { kind: "one" } },
        { t: 0.45, cursor: "[data-t=dropzone]" },
        { t: 0.52, click: true, set: { uploaded: true } },
        { t: 0.64, cursor: "[data-t=next]" },
        { t: 0.7, click: true, set: { builderStep: 2 } },
        { t: 0.8, cursor: "[data-t=style-watercolor]" },
        { t: 0.86, click: true, set: { style: "watercolor" } },
        { t: 0.93, cursor: "[data-t=next]" },
        { t: 0.98, click: true, set: { builderStep: 3 } },
      ],
    },
    {
      id: "preview",
      title: "Preview first, pay second",
      label: "OpenAI image generation · watermark",
      caption: "The portrait is generated before any payment. The preview is watermarked, each generation is metered, and the clean file unlocks only after the order is paid.",
      duration: 9500,
      beats: [
        { t: 0.05, cursor: "[data-t=generate]" },
        { t: 0.15, click: true, set: { generation: "working" } },
        { t: 0.5, set: { generation: "done" } },
        { t: 0.62, cursor: "[data-t=watermark]" },
        { t: 0.85, cursor: "[data-t=add-to-cart]" },
        { t: 0.97, click: true, set: { view: "cart" } },
      ],
    },
    {
      id: "cart",
      title: "Add-ons in the cart",
      label: "Shopify cart · add-on pricing",
      caption: "Gift message cards and rush processing are priced up front and carried into the cart, so the total you review is the total checkout charges.",
      duration: 9000,
      beats: [
        { t: 0.1, cursor: "[data-t=gift]" },
        { t: 0.2, click: true, set: { gift: true } },
        { t: 0.45, cursor: "[data-t=rush]" },
        { t: 0.55, click: true, set: { rush: true } },
        { t: 0.8, cursor: "[data-t=total]" },
      ],
    },
  ],
};
