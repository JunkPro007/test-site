"use client";

import { useCallback, useState } from "react";
import { ARCHIVE } from "@/lib/data";
import Lightbox from "./Lightbox";
import Photo from "./Photo";
import Reveal from "./Reveal";

const STICKERS: Record<number, string> = {
  2: "REC ●",
  5: "★",
  9: "HOOD UP",
  11: "GLO GANG",
  14: "NO FILTER",
  17: "✦",
};

export default function ArchiveGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <div className="masonry">
        {ARCHIVE.map((a, i) => (
          <Reveal key={a.src} className={`mi mi-${i % 5}`} delay={(i % 4) * 60}>
            <button
              className="mi-btn"
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${a.cap}`}
              data-zoom
            >
              <Photo src={a.src} t={a.t} w={a.w} h={a.h} alt={a.cap} className="mi-ph" />
              {i % 3 === 0 && <span className="tape mi-tape" />}
              {STICKERS[i] && <span className="mi-st">{STICKERS[i]}</span>}
            </button>
            <p className="mi-cap">
              <b>IMG_{String(1200 + i * 37).padStart(4, "0")}.JPG</b>
              <span>{a.date}</span>
              <em>{a.cap}</em>
            </p>
          </Reveal>
        ))}
      </div>
      {open !== null && (
        <Lightbox
          items={ARCHIVE.map((a) => ({ src: a.src, cap: a.cap, date: a.date, t: a.t, w: a.w, h: a.h }))}
          index={open}
          onClose={close}
          onIndex={setOpen}
        />
      )}
    </>
  );
}
