"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

type PageLinkProps = ComponentProps<typeof Link> & { href: string };

export function PageLink({ href, ...props }: PageLinkProps) {
  const router = useRouter();

  return (
    <Link {...props} href={href} onNavigate={(event) => {
      const curtain = document.getElementById("page-curtain");
      if (!curtain || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      event.preventDefault();
      if (curtain.dataset.covering) return;
      curtain.dataset.covering = "true";
      const cover = curtain.getAnimations().find((animation) =>
        animation instanceof CSSAnimation && animation.animationName === "cover-page"
      );
      const navigate = () => {
        if (curtain.isConnected) router.push(href);
      };
      if (cover) void cover.finished.then(navigate, navigate);
      else navigate();
    }} />
  );
}
