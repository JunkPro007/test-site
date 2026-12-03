"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useBag } from "@/context/BagContext";

const LINKS = [
  { href: "/shop", label: "SHOP" },
  { href: "/archive", label: "ARCHIVE" },
  { href: "/about", label: "ABOUT" },
];

export default function Nav() {
  const { count, openBag, menuOpen, setMenuOpen } = useBag();
  const path = usePathname();
  const close = () => setMenuOpen(false);

  return (
    <>
      <header className="nav">
        <Link href="/" className="nav-logo" onClick={close}>
          <span className="spin-slow">★</span> GLO WORLD
        </Link>
        <nav className="nav-right" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`nav-link ${path.startsWith(l.href) ? "active" : ""}`}
              onClick={close}
            >
              {l.label}
            </Link>
          ))}
          <button className="nav-bag" onClick={openBag} aria-label={`Open bag, ${count} items`}>
            BAG (<span key={count} className="bump">{count}</span>)
          </button>
          <button
            className="nav-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="menu"
          >
            {menuOpen ? "CLOSE −" : "MENU +"}
          </button>
        </nav>
      </header>

      <div id="menu" className={`menu ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <div className="menu-links">
          {[
            { href: "/", label: "HOME", n: "00" },
            { href: "/shop", label: "SHOP", n: "01" },
            { href: "/archive", label: "ARCHIVE", n: "02" },
            { href: "/about", label: "ABOUT", n: "03" },
            { href: "/#drop", label: "THE DROP", n: "04" },
          ].map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className="menu-big"
              style={{ transitionDelay: menuOpen ? `${120 + i * 45}ms` : "0ms" }}
              tabIndex={menuOpen ? 0 : -1}
            >
              <small>{l.n}</small>
              {l.label}
              <i>↗</i>
            </Link>
          ))}
        </div>
        <div className="menu-foot">
          <span className="marker">welcome to the glo.</span>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>
            INSTAGRAM ↗
          </a>
          <span>UNOFFICIAL FAN CONCEPT — 2026</span>
        </div>
      </div>
    </>
  );
}
