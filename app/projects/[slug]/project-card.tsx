import { ImageResponse } from "next/og";
import { projects } from "../../portfolio";
import { SITE_NAME } from "../../site";

export const CARD_SIZE = { width: 1200, height: 630 };

const THEMES = {
  urecruits: { background: "linear-gradient(135deg, #0a3d40 0%, #0f6f73 100%)", accent: "#8fe0e0" },
  sketchapaw: { background: "linear-gradient(135deg, #2a1745 0%, #7d4aae 100%)", accent: "#e3c6f7" },
} as const;

export function projectCardParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export function renderProjectCard(slug: string) {
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return new Response("Not found", { status: 404 });
  const theme = THEMES[project.slug];
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 72, color: "#fff", background: theme.background }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, textTransform: "uppercase", color: theme.accent }}>{project.category} · Case study</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 128, fontWeight: 700, lineHeight: 1.05 }}>{project.name}</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 40, color: "#ffffffd9" }}>{project.headline}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: "#ffffffbf" }}>
          <div style={{ display: "flex" }}>{project.stack.slice(0, 5).join(" · ")}</div>
          <div style={{ display: "flex", color: "#fff" }}>{SITE_NAME}</div>
        </div>
      </div>
    ),
    CARD_SIZE,
  );
}
