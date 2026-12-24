import { socialCard } from "../../social-card";
import path from "node:path";
import sharp from "sharp";
import { projects } from "../../portfolio";
import { SITE_NAME } from "../../site";

export { CARD_SIZE } from "../../social-card";
const PHOTO_WIDTH = 380;

export function projectCardParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function petPhoto(style: "original" | "watercolor") {
  const file = path.join(process.cwd(), "public", "sketchapaw", `puppy-${style}.webp`);
  const photo = await sharp(file).resize(PHOTO_WIDTH).png().toBuffer();
  return `url(data:image/png;base64,${photo.toString("base64")})`;
}

async function portraitPreview() {
  const [photo, art] = await Promise.all([petPhoto("original"), petPhoto("watercolor")]);
  return (
    <div style={{ display: "flex", width: 470, height: 470 }}>
      <div style={{ position: "absolute", right: 30, top: 18, width: 345, height: 414, backgroundImage: art, backgroundSize: "100% 100%", backgroundRepeat: "no-repeat", border: "14px solid white", transform: "rotate(7deg)", boxShadow: "0 15px 35px #35193740" }} />
      <div style={{ position: "absolute", left: 0, bottom: 6, width: 184, height: 204, backgroundImage: photo, backgroundSize: "100% 100%", backgroundRepeat: "no-repeat", border: "9px solid white", transform: "rotate(-9deg)", boxShadow: "0 12px 25px #35193740" }} />
    </div>
  );
}

function hiringPreview() {
  return (
    <div style={{ display: "flex", flexDirection: "column", width: 462, background: "white", color: "#132e37", padding: 30, borderRadius: 24, transform: "rotate(-4deg)", boxShadow: "0 20px 44px #09272a55" }}>
      <div style={{ fontSize: 28, fontWeight: 700 }}>Compliance Center</div>
      {["Decision history", "Candidate notices", "Appeals"].map((label, index) => (
        <div key={label} style={{ display: "flex", alignItems: "center", background: "#ecf6f5", borderRadius: 14, padding: 18, marginTop: 16, fontSize: 23 }}>
          <span style={{ color: "#10726e", marginRight: 20 }}>{String(index + 1).padStart(2, "0")}</span>
          {label}
          <div style={{ marginLeft: "auto", width: 14, height: 14, borderRadius: 20, background: index === 2 ? "#ffb64a" : "#19ad97" }} />
        </div>
      ))}
    </div>
  );
}

export async function renderProjectCard(slug: string) {
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return new Response("Not found", { status: 404 });
  const hiring = project.slug === "urecruits";
  return socialCard(
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", height: "100%", padding: 60, color: "white", background: "#191a1d" }}>
      <div style={{ position: "absolute", width: 630, height: 630, borderRadius: 315, right: -90, top: 0, background: hiring ? "#236c69" : "#a184ad" }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", width: 580 }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 26, letterSpacing: -1 }}><div style={{ width: 13, height: 13, borderRadius: 7, marginRight: 15, background: hiring ? "#7ddcd4" : "#e8bcf7" }} />{project.category}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 94, letterSpacing: -6 }}>{project.name}</div>
          <div style={{ fontSize: 30, letterSpacing: -1, color: "#d7dadf", width: 445 }}>{project.headline}</div>
        </div>
        <div style={{ fontSize: 23 }}>{`${SITE_NAME} · Case study`}</div>
      </div>
      {hiring ? hiringPreview() : await portraitPreview()}
    </div>,
  );
}
