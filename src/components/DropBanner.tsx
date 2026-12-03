import Link from "next/link";
import Countdown from "./Countdown";
import Photo from "./Photo";
import Reveal from "./Reveal";
import { DROP_DATE, DROP_DATE_LABEL } from "@/lib/data";

export default function DropBanner() {
  return (
    <section className="drop" id="drop">
      <Photo src="/img/p/drop.jpg" t="dark" w={1100} h={619} className="drop-bg" alt="" />
      <div className="drop-film" aria-hidden="true" />
      <div className="drop-inner">
        <Reveal className="drop-top">
          <span className="tag-red">LIMITED COLLECTION</span>
          <span>NO. 006 — 300 PIECES — NO RESTOCK</span>
        </Reveal>

        <Reveal className="drop-head" kind="wipe">
          <h2 className="drop-title">
            <span>GLO</span>
            <span className="o">FOREVER</span>
          </h2>
          <p className="marker drop-sub">NOT HERE TO FIT IN.</p>
        </Reveal>

        <div className="drop-collage" aria-hidden="true">
          <Photo src="/img/p/hoodie.jpg" t="flash" w={1100} h={1375} className="dc dc1" />
          <Photo src="/img/arch/15603133.jpg" t="warm" w={900} h={1350} className="dc dc2" />
          <Photo src="/img/p/tee-back.jpg" t="dark" w={1100} h={1375} className="dc dc3" />
          <span className="tape dc-tape" />
          <span className="spin-slow big-star dc-star">★</span>
        </div>

        <Reveal className="drop-panel" delay={100}>
          <div className="drop-date">
            <small>RELEASE DATE</small>
            <b>{DROP_DATE_LABEL}</b>
          </div>
          <Countdown target={DROP_DATE} />
          <Link href="/shop/glo-hoodie" className="btn btn-orange btn-xl">
            VIEW DROP <span className="arr">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
