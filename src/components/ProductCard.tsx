"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useBag } from "@/context/BagContext";
import type { Product } from "@/lib/data";
import Photo from "./Photo";

export default function ProductCard({ p }: { p: Product }) {
  const { add } = useBag();
  const [added, setAdded] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sold = p.status === "SOLD OUT";
  const a = p.images[0];
  const b = p.images[1] ?? p.images[0];
  const size = p.sizes.includes("M") ? "M" : p.sizes[0];

  useEffect(() => () => {
    if (t.current) clearTimeout(t.current);
  }, []);

  const quick = () => {
    if (sold) return;
    add(p.slug, size, 1);
    setAdded(true);
    if (t.current) clearTimeout(t.current);
    t.current = setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article
      className={`card c-${p.slug} v-${p.variant} ${sold ? "is-sold" : ""}`}
      style={{ ["--accent" as string]: p.accent, ["--ar" as string]: p.aspect }}
    >
      <Link href={`/shop/${p.slug}`} className="card-media" aria-label={`${p.name} — view product`}>
        <span className="card-frame">
          <Photo src={a.src} t={a.t} w={a.w} h={a.h} alt={p.name} className="card-img main" />
          <Photo src={b.src} t={b.t} w={b.w} h={b.h} alt="" className="card-img alt" />
        </span>
        <span className="card-no">
          NO.{p.no} / {p.date}
        </span>
        {sold && <span className="card-sold">SOLD OUT</span>}
      </Link>
      <div className="card-info">
        <Link href={`/shop/${p.slug}`} className="card-name">
          {p.name}
        </Link>
        <span className="card-price">${p.price}</span>
        <span className={`status ${sold ? "out" : "in"}`}>
          <i /> {p.status}
        </span>
        <button className={`quick ${added ? "done" : ""}`} onClick={quick} disabled={sold}>
          {sold ? "SOLD OUT" : added ? "ADDED ✓" : "QUICK ADD +"}
        </button>
      </div>
    </article>
  );
}
