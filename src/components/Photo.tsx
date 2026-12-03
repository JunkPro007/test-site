import type { CSSProperties } from "react";
import type { Treatment } from "@/lib/data";

type Props = {
  src: string;
  alt?: string;
  t?: Treatment;
  w?: number;
  h?: number;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
  pos?: string;
};

/** Photo with a baked-in "old digital camera" treatment (grain + filter). */
export default function Photo({ src, alt = "", t = "flash", w, h, className = "", style, eager, pos }: Props) {
  return (
    <span className={`ph ${className}`} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={w}
        height={h}
        className={`t-${t}`}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={pos ? { objectPosition: pos } : undefined}
        draggable={false}
      />
    </span>
  );
}
