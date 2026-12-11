"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Paths that already use the redesigned look. Every other page keeps the legacy header and footer. */
const REDESIGNED = ["/", "/who-we-are", "/our-edge", "/case-studies", "/solutions"];
const REDESIGNED_PREFIXES = ["/capabilities/", "/case-studies/"];

export function isRedesigned(pathname: string) {
  const clean = pathname.replace(/\/$/, "") || "/";
  return REDESIGNED.includes(clean) || REDESIGNED_PREFIXES.some((p) => clean.startsWith(p));
}

type Props = {
  redesign: ReactNode;
  legacy: ReactNode;
};

/**
 * Picks the header or footer by route. The redesigned chrome is wrapped in `.rd`,
 * the scope class of src/styles/redesign.css.
 */
export default function ChromeSwitch({ redesign, legacy }: Props) {
  const pathname = usePathname();
  return isRedesigned(pathname) ? <div className="rd">{redesign}</div> : <>{legacy}</>;
}
