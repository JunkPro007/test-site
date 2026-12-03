import type { Metadata } from "next";
import Marquee from "@/components/Marquee";
import ShopGrid from "@/components/ShopGrid";
import Photo from "@/components/Photo";

export const metadata: Metadata = { title: "SHOP — GLO WORLD" };

export default function ShopPage() {
  return (
    <>
      <section className="pagehead ph-dark">
        <div className="pagehead-in">
          <small>(05) ITEMS — SS/FW 2013 — ALL PRICES DEMO</small>
          <h1>
            SHOP<span>★</span>
          </h1>
          <span className="marker">wear the glo.</span>
        </div>
        <Photo src="/img/p/tee.jpg" t="flash" w={1100} h={1375} className="pagehead-photo" alt="" />
      </section>
      <Marquee tone="yellow" />
      <section className="shop-sec shop-page">
        <ShopGrid />
      </section>
    </>
  );
}
