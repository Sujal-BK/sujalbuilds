import { CARD_SIZE, projectCardParams, renderProjectCard } from "./project-card";

export const size = CARD_SIZE;
export const contentType = "image/png";
export const alt = "Case study preview card";

export const generateStaticParams = projectCardParams;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return renderProjectCard((await params).slug);
}
