import type { CSSProperties } from "react";

/** Exposes an item's position to CSS so delays and scroll ranges can be derived from it. */
export function staggerIndex(index: number) {
  return { "--i": index } as CSSProperties;
}
