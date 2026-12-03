import Link from "next/link";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ShopGrid from "@/components/ShopGrid";
import DropBanner from "@/components/DropBanner";
import ArchiveTeaser from "@/components/ArchiveTeaser";
import AboutBlock from "@/components/AboutBlock";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <section className="shop-sec">
        <Reveal className="sec-head">
          <small>(05) ITEMS — SS/FW 2013 — ALL DEMO</small>
          <h2>
            <span>THE</span> SHOP
          </h2>
        </Reveal>
        <ShopGrid />
        <div className="sec-more">
          <Link href="/shop" className="btn btn-black">
            ALL PRODUCTS →
          </Link>
        </div>
      </section>
      <Marquee tone="black" reverse text="GLO FOREVER — NOT HERE TO FIT IN — LIMITED DROP —" />
      <DropBanner />
      <ArchiveTeaser />
      <Marquee tone="orange" text="NOT MADE FOR EVERYBODY — MUSIC — CULTURE — STREET — INTERNET —" />
      <AboutBlock />
    </>
  );
}
