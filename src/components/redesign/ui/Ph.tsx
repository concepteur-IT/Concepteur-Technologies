import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

/**
 * Image slot of the redesign. Shows /public/redesign/<id>.png when the file exists,
 * otherwise a plain tinted block. To add a picture: save it as public/redesign/<id>.png
 * and add the id to AVAILABLE below.
 */
const AVAILABLE = new Set([
  "ai-main", "cap-ai", "cap-backend", "cap-cloud", "cap-ecommerce", "cap-mobile",
  "cap-optimization", "cap-uiux", "cap-web", "contact-image", "hero-cloud", "hero-main",
  "menu-about", "menu-capabilities", "menu-case-studies", "menu-our-edge", "menu-solutions",
  "numbers-band", "process-band", "team-photo", "who-culture", "who-hero",
  "work-learning", "work-media", "work-retail", "work-travel",
  // edge page — add to this list once photos are saved to /public/redesign/
  // "edge-hero-band", "edge-foundation-band", "edge-standards-portrait",

  // case studies page — add once photos are saved to /public/redesign/
  // "case-thinkerslane", "case-suprokash", "case-video", "case-travel", "case-flipkart", "case-keysale",
]);

type PhProps = {
  id: string;
  alt: string;
  tone: string;
  /** CSS aspect-ratio, e.g. "3 / 2". Ignored when `fill` is set. */
  ratio?: string;
  /** Cover the parent element (used for tiles and menu previews). */
  fill?: boolean;
  band?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
  children?: ReactNode;
};

export default function Ph({
  id,
  alt,
  tone,
  ratio,
  fill = false,
  band = false,
  className = "",
  sizes = "(max-width: 980px) 100vw, 50vw",
  priority = false,
  children,
}: PhProps) {
  const has = AVAILABLE.has(id);
  const cls = ["ph", fill && "fill", band && "band", has && "has-img", className]
    .filter(Boolean)
    .join(" ");
  const style = {
    "--ph": tone,
    ...(!fill && ratio ? { aspectRatio: ratio } : null),
  } as CSSProperties;

  return (
    <figure className={cls} style={style}>
      {has && (
        <Image
          src={`/redesign/${id}.png`}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
        />
      )}
      {children}
    </figure>
  );
}
