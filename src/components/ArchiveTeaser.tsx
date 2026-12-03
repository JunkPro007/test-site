import Link from "next/link";
import Photo from "./Photo";
import Reveal from "./Reveal";
import { ARCHIVE } from "@/lib/data";

const PICK = [1, 5, 8, 12, 16, 3];

export default function ArchiveTeaser() {
  return (
    <section className="teaser">
      <Reveal className="teaser-head">
        <small>/DCIM/100GLO — {ARCHIVE.length} FILES</small>
        <h2>
          GLO <span>ARCHIVE</span>
        </h2>
        <span className="marker">found these on an old memory card.</span>
      </Reveal>
      <div className="teaser-strip">
        {PICK.map((i, k) => {
          const a = ARCHIVE[i];
          return (
            <Reveal key={a.src} className={`ts ts-${k}`} delay={k * 70}>
              <Link href="/archive" aria-label="Open archive">
                <Photo src={a.src} t={a.t} w={a.w} h={a.h} alt={a.cap} className="ts-img" />
                <span className="ts-cap">
                  {a.date} — {a.cap}
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
      <Link href="/archive" className="btn btn-cream teaser-btn">
        OPEN THE ARCHIVE →
      </Link>
    </section>
  );
}
