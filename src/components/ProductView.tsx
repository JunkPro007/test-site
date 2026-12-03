"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { useBag } from "@/context/BagContext";
import type { Product } from "@/lib/data";
import Lightbox from "./Lightbox";
import Photo from "./Photo";
import Reveal from "./Reveal";

export default function ProductView({ product: p, related }: { product: Product; related: Product[] }) {
  const { add, openBag } = useBag();
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [size, setSize] = useState(p.sizes.length === 1 ? p.sizes[0] : "");
  const [qty, setQty] = useState(1);
  const [err, setErr] = useState(false);
  const [added, setAdded] = useState(false);
  const sold = p.status === "SOLD OUT";
  const img = p.images[active];
  const closeZoom = useCallback(() => setZoom(false), []);

  const submit = () => {
    if (sold) return;
    if (!size) {
      setErr(true);
      return;
    }
    add(p.slug, size, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <>
      <section className="pv">
        <div className="pv-crumbs">
          <Link href="/shop">← SHOP</Link>
          <span>
            NO.{p.no} / {p.date}
          </span>
        </div>

        <div className="pv-grid">
          <div className="pv-gallery">
            <button
              className="pv-main"
              onClick={() => setZoom(true)}
              data-zoom
              aria-label="Zoom image"
              style={{ aspectRatio: `${p.images[0].w} / ${p.images[0].h}` }}
            >
              <Photo
                key={img.src}
                src={img.src}
                t={img.t}
                w={img.w}
                h={img.h}
                alt={`${p.name} — ${img.label}`}
                className="pv-main-ph swap-in"
                eager
              />
              <span className="pv-label">
                {String(active + 1).padStart(2, "0")}/{String(p.images.length).padStart(2, "0")} — {img.label.toUpperCase()}
              </span>
              <span className="pv-zoomhint">ZOOM +</span>
            </button>
            <div className="pv-thumbs">
              {p.images.map((im, i) => (
                <button
                  key={im.src}
                  className={`pv-thumb ${i === active ? "on" : ""}`}
                  onClick={() => setActive(i)}
                  aria-label={`Show ${im.label}`}
                  aria-pressed={i === active}
                  style={{ ["--r" as string]: `${(i % 2 ? 1 : -1) * (1 + i)}deg` }}
                >
                  <Photo src={im.src} t={im.t} w={im.w} h={im.h} />
                  <small>{im.label}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="pv-info">
            <span className={`status ${sold ? "out" : "in"}`}>
              <i /> {p.status}
            </span>
            <h1>{p.name}</h1>
            <div className="pv-price">${p.price}</div>
            <p className="marker pv-tag">{p.tagline}</p>
            <p className="pv-desc">{p.desc}</p>

            <div className={`pv-field ${err ? "err" : ""}`}>
              <div className="pv-flabel">
                <span>SIZE</span>
                <span>{err ? "SELECT A SIZE ↓" : size ? `SELECTED: ${size}` : "—"}</span>
              </div>
              <div className="sizes" role="radiogroup" aria-label="Size">
                {p.sizes.map((s) => (
                  <button
                    key={s}
                    role="radio"
                    aria-checked={size === s}
                    className={`size ${size === s ? "on" : ""}`}
                    onClick={() => {
                      setSize(s);
                      setErr(false);
                    }}
                    disabled={sold}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="pv-field">
              <div className="pv-flabel">
                <span>QUANTITY</span>
              </div>
              <div className="qty">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" disabled={sold}>
                  −
                </button>
                <span aria-live="polite">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity" disabled={sold}>
                  +
                </button>
              </div>
            </div>

            <button
              className={`btn btn-orange btn-full btn-xl add ${added ? "added" : ""} ${err ? "shake" : ""}`}
              onClick={submit}
              disabled={sold}
            >
              {sold ? "SOLD OUT" : added ? "ADDED ✓" : `ADD TO BAG — $${p.price * qty}`}
            </button>
            <button className="link-btn" onClick={openBag}>
              OPEN BAG →
            </button>

            <details className="pv-ship" open>
              <summary>SHIPPING + RETURNS</summary>
              <ul>
                <li>Free shipping over $100 — otherwise $8 flat.</li>
                <li>Ships worldwide in 3–5 business days.</li>
                <li>30-day returns on unworn pieces.</li>
                <li>
                  <b>DEMO STORE:</b> nothing is actually sold or shipped.
                </li>
              </ul>
            </details>
          </div>
        </div>
      </section>

      <section className="related">
        <Reveal>
          <h2>
            MORE <span>GLO</span>
          </h2>
        </Reveal>
        <div className="related-grid">
          {related.map((r, i) => (
            <Reveal key={r.slug} delay={i * 80} className={`rel rel-${i}`}>
              <Link href={`/shop/${r.slug}`}>
                <Photo src={r.images[0].src} t={r.images[0].t} w={r.images[0].w} h={r.images[0].h} alt={r.name} />
                <span className="rel-row">
                  <b>{r.name}</b>
                  <span>${r.price}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {zoom && (
        <Lightbox
          zoomable
          items={p.images.map((im) => ({ src: im.src, cap: `${p.name} — ${im.label}`, t: im.t, w: im.w, h: im.h }))}
          index={active}
          onClose={closeZoom}
          onIndex={setActive}
        />
      )}
    </>
  );
}
