"use client";

import { useEffect, useRef } from "react";

/** Custom cursor — desktop (fine pointer) only, disabled for reduced motion. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    document.body.classList.add("has-cursor");

    let tx = -100,
      ty = -100,
      rx = -100,
      ry = -100,
      raf = 0;
    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${tx}px,${ty}px,0)`;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      rx += (tx - rx) * 0.2;
      ry += (ty - ry) * 0.2;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = Math.abs(tx - rx) + Math.abs(ty - ry) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const over = (e: MouseEvent) => {
      const t = e.target as Element | null;
      const hot = !!t?.closest?.("a,button,[data-hot],input,summary");
      const zoom = !!t?.closest?.("[data-zoom]");
      ring.current?.classList.toggle("hot", hot);
      ring.current?.classList.toggle("zoom", zoom);
    };
    const leave = () => {
      tx = ty = -100;
      if (dot.current) dot.current.style.transform = "translate3d(-100px,-100px,0)";
    };
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => {
      document.body.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.removeEventListener("mouseleave", leave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cur-ring" aria-hidden="true">
        <span>★</span>
      </div>
      <div ref={dot} className="cur-dot" aria-hidden="true" />
    </>
  );
}
