import Link from "next/link";
import Photo from "./Photo";
import Marquee from "./Marquee";

export default function Footer() {
  return (
    <footer className="footer">
      <Marquee tone="black" reverse text="UNOFFICIAL FAN CONCEPT — WORLDWIDE GLO — CHICAGO, IL. —" />
      <div className="foot-body">
        <div className="foot-photos" aria-hidden="true">
          <Photo src="/img/arch/14072290.jpg" t="dark" w={900} h={600} className="fp fp1" />
          <Photo src="/img/arch/29047794.jpg" t="blown" w={900} h={1350} className="fp fp2" />
          <Photo src="/img/arch/19225024.jpg" t="bw" w={900} h={1350} className="fp fp3" />
          <span className="tape fp-tape" />
        </div>
        <nav className="foot-links" aria-label="Footer">
          <Link href="/">GLO WORLD <i>↗</i></Link>
          <Link href="/shop">SHOP <i>↗</i></Link>
          <Link href="/archive">ARCHIVE <i>↗</i></Link>
          <Link href="/about">ABOUT <i>↗</i></Link>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer">INSTAGRAM <i>↗</i></a>
        </nav>
        <div className="foot-note">
          <span className="marker">not from this world.</span>
          <p>
            UNOFFICIAL FAN CONCEPT. NOT AFFILIATED WITH, ENDORSED BY OR SOLD BY CHIEF KEEF OR GLO GANG. ALL PRODUCTS,
            PRICES AND ORDERS ARE DEMO ONLY. PORTFOLIO PROJECT.
          </p>
          <span>2026 ★ CHICAGO, IL.</span>
        </div>
      </div>
      <div className="foot-logo" aria-hidden="true">
        <span>GLO WORLD</span>
      </div>
    </footer>
  );
}
