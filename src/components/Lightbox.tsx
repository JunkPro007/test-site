"use client";

import { useCallback, useEffect, useState } from "react";
import type { Treatment } from "@/lib/data";

export type LightboxItem = {
  src: string;
  cap?: string;
  date?: string;
  t?: Treatment;
  w?: number;
  h?: number;
};

type Props = {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
  zoomable?: boolean;
};

export default function Lightbox({ items, index, onClose, onIndex, zoomable }: Props) {
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const item = items[index];
  const many = items.length > 1;

  const go = useCallback(
    (d: number) => {
      setZoom(null);
      onIndex((index + d + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (many && e.key === "ArrowRight") go(1);
      if (many && e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [onClose, go, many]);

  if (!item) return null;

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={onClose}>
      <button className="lb-close" onClick={onClose} aria-label="Close">
        CLOSE ✕
      </button>
      {many && (
        <>
          <button
            className="lb-nav lb-prev"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Previous"
          >
            ←
          </button>
          <button
            className="lb-nav lb-next"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Next"
          >
            →
          </button>
        </>
      )}
      <figure className="lb-fig" onClick={(e) => e.stopPropagation()}>
        <div
          className={`lb-img ph ${zoom ? "zoomed" : ""} ${zoomable ? "can-zoom" : ""}`}
          data-zoom={zoomable ? "" : undefined}
          onClick={(e) => {
            if (!zoomable) return;
            if (zoom) return setZoom(null);
            const r = e.currentTarget.getBoundingClientRect();
            setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
          }}
          onMouseMove={(e) => {
            if (!zoom) return;
            const r = e.currentTarget.getBoundingClientRect();
            setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={item.src}
            src={item.src}
            alt={item.cap ?? ""}
            className={`t-${item.t ?? "clean"}`}
            style={zoom ? { transform: "scale(2.2)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
            draggable={false}
          />
        </div>
        <figcaption>
          <span>{item.cap}</span>
          <span>
            {item.date} {many && `· ${String(index + 1).padStart(2, "0")}/${String(items.length).padStart(2, "0")}`}
            {zoomable && " · CLICK TO ZOOM"}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
