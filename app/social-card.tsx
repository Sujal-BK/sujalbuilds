import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { ReactElement } from "react";
import sharp from "sharp";
import { SITE_NAME } from "./site";

export const CARD_SIZE = { width: 1200, height: 630 };
export const HOME_ALT = `${SITE_NAME}, full-stack software engineer based in Ahmedabad, India.`;

export async function socialCard(content: ReactElement) {
  const data = await readFile(path.join(process.cwd(), "node_modules/@fontsource/poppins/files/poppins-latin-500-normal.woff"));
  return new ImageResponse(content, {
    ...CARD_SIZE,
    fonts: [{ name: "Poppins", data, weight: 500 }],
  });
}

export async function homeCard() {
  const portrait = await sharp(path.join(process.cwd(), "public/sujal-portrait.webp"))
    .resize({ height: 570 }).png().toBuffer();
  return socialCard(
    <div style={{ display: "flex", width: "100%", height: "100%", color: "white", background: "linear-gradient(105deg, #191a1d 12%, #44494f 55%, #a8aeb4)" }}>
      <div style={{ position: "absolute", right: -8, bottom: 0, height: 570, width: 624, backgroundImage: `url(data:image/png;base64,${portrait.toString("base64")})`, backgroundSize: "100% 100%", backgroundRepeat: "no-repeat" }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 58 }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 30 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, marginRight: 16, background: "white" }} />
          Hello
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 108, lineHeight: 1.08, letterSpacing: -7 }}>
          {SITE_NAME.split(" ").map(word => <div key={word}>{word}</div>)}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 32, letterSpacing: -1 }}>
          <div>Full-stack Software Engineer</div>
          <div style={{ fontSize: 24, color: "#d7dadf" }}>Ahmedabad, India</div>
        </div>
      </div>
    </div>
  );
}
