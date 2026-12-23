import Link from "next/link";
import type { ComponentProps } from "react";

export function NewTabLink(props: ComponentProps<typeof Link>) {
  return <Link target="_blank" rel="noopener noreferrer" {...props} />;
}
