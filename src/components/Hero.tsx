"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import Photo from "./Photo";

function Word({ text, cls }: { text: string; cls: string }) {
  return (
    <span className={`ht ${cls}`} aria-hidden="true">
      {[...text].map((c, i) => (
        <span className="ch" key={i} style={{ ["--i" as string]: i } as CSSProperties}>
          {c}
        </span>
      ))}
    </span>
  );
}

const px = (p: number, d: number): CSSProperties =>
  ({ ["--p" as string]: p, ["--d" as string]: `${d}ms` }) as CSSProperties;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 768px)").matches;
    if (reduce || !wide) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = Math.min(window.scrollY, 1400);
        ref.current?.style.setProperty("--sy", String(y));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" ref={ref}>
      <div className="hero-ghost" aria-hidden="true">
        GLO GANG GLO GANG GLO GANG
      </div>

      <div className="px hp hp-c" style={px(0.1, 700)}>
        <Photo src="/img/arch/14072290.jpg" t="dark" w={900} h={600} className="hp-in" alt="Studio session, late night" eager />
        <span className="file-cap">IMG_0231.JPG</span>
      </div>

      <div className="px hp hp-main" style={px(0.04, 350)}>
        <Photo src="/img/p/hero.jpg" t="flash" w={1086} h={1448} className="hp-in" alt="Flash photo in a Chicago hallway at night" eager />
        <span className="tape hp-tape" />
        <span className="file-cap fc-r">DSC_1313.JPG — 11.04.2013</span>
      </div>

      <div className="px hp hp-b" style={px(0.14, 900)}>
        <Photo src="/img/arch/29047794.jpg" t="blown" w={900} h={1350} className="hp-in" alt="Orange hoodie portrait at night" eager />
      </div>

      <h1 className="h-title" aria-label="GLO WORLD">
        <Word text="GLO" cls="ht-glo" />
        <Word text="WORLD" cls="ht-world" />
      </h1>

      <div className="px h-st st-chi" style={px(0.2, 1100)}>
        <span className="sticker tag-label">CHICAGO, IL.</span>
      </div>
      <div className="px h-st st-wel" style={px(0.12, 1250)}>
        <span className="marker">welcome to the glo.</span>
      </div>
      <div className="px h-st st-not" style={px(0.18, 1400)}>
        <span className="stamp-box">NOT FROM THIS WORLD.</span>
      </div>
      <div className="px h-st st-star" style={px(0.3, 1000)}>
        <span className="spin-slow big-star">★</span>
      </div>
      <div className="px h-st st-star2" style={px(0.22, 1150)}>
        <span className="spin-slow rev star-sm">✦</span>
      </div>
      <div className="h-vert" aria-hidden="true">
        WORLDWIDE GLO ★ 2012—2014 ★ WORLDWIDE GLO
      </div>

      <div className="h-cta">
        <Link href="/shop" className="btn btn-cream btn-xl">
          ENTER THE WORLD <span className="arr">→</span>
        </Link>
        <span className="h-small">UNOFFICIAL FAN CONCEPT — SCROLL ↓</span>
      </div>
    </section>
  );
}
