import type { Metadata } from "next";
import ArchiveGallery from "@/components/ArchiveGallery";
import Marquee from "@/components/Marquee";
import { ARCHIVE } from "@/lib/data";

export const metadata: Metadata = { title: "ARCHIVE — GLO WORLD" };

export default function ArchivePage() {
  return (
    <>
      <section className="pagehead ph-cream arch-head">
        <div className="pagehead-in">
          <small>/DCIM/100GLO — {ARCHIVE.length} FILES — LAST MODIFIED 06.21.2014</small>
          <h1>
            GLO<br />
            ARCHIVE
          </h1>
          <span className="marker">click a photo. press esc to close it.</span>
        </div>
        <div className="arch-blog" aria-hidden="true">
          <b>glo-world.tumblr.com</b>
          <span>♥ 12,431 notes</span>
          <span>reblog ⟲</span>
        </div>
      </section>
      <Marquee tone="yellow" text="FLASH ON — NO FILTER — GLO GANG — WELCOME TO THE GLO —" />
      <section className="arch-sec">
        <ArchiveGallery />
      </section>
    </>
  );
}
