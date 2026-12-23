/** Styles offered by the storefront. Each one has a real rendering of the same sample puppy. */
export const STYLES = [
  { id: "palette", label: "Palette Knife", image: "/sketchapaw/puppy-palette-knife.webp" },
  { id: "watercolor", label: "Watercolor", image: "/sketchapaw/puppy-watercolor.webp" },
  { id: "bw", label: "Black & White", image: "/sketchapaw/puppy-black-white.webp" },
  { id: "illustration", label: "Illustration", image: "/sketchapaw/puppy-illustration.webp" },
  { id: "abstract", label: "Abstract", image: "/sketchapaw/puppy-abstract.webp" },
  { id: "pop", label: "Pop Art", image: "/sketchapaw/puppy-pop-art.webp" },
  { id: "brush", label: "Brushwork", image: "/sketchapaw/puppy-brushwork.webp" },
  { id: "cozy", label: "Cozy Anime", image: "/sketchapaw/puppy-cozy-anime.webp" },
] as const;

export const ORIGINAL_IMAGE = "/sketchapaw/puppy-original.webp";

export function styleOf(id: string) {
  return STYLES.find((style) => style.id === id) ?? STYLES[0];
}

export const BASE_PRICE = 29.99;
export const GIFT_PRICE = 4.99;
export const RUSH_PRICE = 9.99;
