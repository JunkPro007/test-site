import type { Metadata } from "next";
import Link from "next/link";
import AboutBlock from "@/components/AboutBlock";
import Marquee from "@/components/Marquee";

export const metadata: Metadata = { title: "ABOUT — GLO WORLD" };

export default function AboutPage() {
  return (
    <>
      <div className="about-top" />
      <AboutBlock />
      <Marquee tone="yellow" text="UNOFFICIAL FAN CONCEPT — NOT AFFILIATED — ALL DEMO —" />
      <section className="about-cta">
        <h2>ENTER THE WORLD.</h2>
        <Link href="/shop" className="btn btn-cream btn-xl">
          SHOP THE COLLECTION →
        </Link>
      </section>
    </>
  );
}
