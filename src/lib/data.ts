export type Treatment = "flash" | "dark" | "bw" | "warm" | "blown" | "clean";
export type Status = "IN STOCK" | "SOLD OUT";
export type Variant = "swap" | "tilt" | "zoom" | "slide" | "peek";

export type Img = {
  src: string;
  label: string;
  t: Treatment;
  w: number;
  h: number;
};

export type Product = {
  slug: string;
  name: string;
  price: number;
  status: Status;
  no: string;
  date: string;
  aspect: string;
  accent: string;
  variant: Variant;
  sizes: string[];
  tagline: string;
  desc: string;
  images: Img[];
};

export const DROP_DATE = "2026-12-13T20:00:00-06:00";
export const DROP_DATE_LABEL = "12.13.2026 — 8PM CST";

export const PRODUCTS: Product[] = [
  {
    slug: "glo-graphic-tee",
    name: "Glo Graphic Tee",
    price: 45,
    status: "IN STOCK",
    no: "001",
    date: "SS.13",
    aspect: "4 / 5",
    accent: "var(--yellow)",
    variant: "swap",
    sizes: ["S", "M", "L", "XL"],
    tagline: "Cracked print. Heavy cotton. Sun-faded on purpose.",
    desc: "Boxy 240gsm cotton tee with a distressed front print that looks like it survived a summer on the block. Oversized fit, drop shoulder, washed black. Demo product — concept only.",
    images: [
      { src: "/img/p/tee.jpg", label: "Front", t: "flash", w: 1100, h: 1375 },
      { src: "/img/p/tee-back.jpg", label: "Back", t: "dark", w: 1100, h: 1375 },
      { src: "/img/p/detail.jpg", label: "Print detail", t: "warm", w: 1100, h: 825 },
      { src: "/img/arch/20706220.jpg", label: "Lifestyle", t: "bw", w: 900, h: 1125 },
    ],
  },
  {
    slug: "glo-hoodie",
    name: "Glo Hoodie",
    price: 90,
    status: "IN STOCK",
    no: "002",
    date: "FW.13",
    aspect: "4 / 5",
    accent: "var(--orange)",
    variant: "tilt",
    sizes: ["S", "M", "L", "XL"],
    tagline: "Hood up. Flash on. Not from this world.",
    desc: "Heavyweight 450gsm fleece hoodie, faded black, tiny embroidered star on the chest. Double-layer hood, thick drawstrings, oversized body. Demo product — concept only.",
    images: [
      { src: "/img/p/hoodie.jpg", label: "Front", t: "flash", w: 1100, h: 1375 },
      { src: "/img/p/hoodie-detail.jpg", label: "Detail", t: "dark", w: 1100, h: 825 },
      { src: "/img/arch/5840443.jpg", label: "Lifestyle", t: "warm", w: 900, h: 1350 },
      { src: "/img/arch/7173190.jpg", label: "Street", t: "bw", w: 900, h: 1350 },
    ],
  },
  {
    slug: "glo-cap",
    name: "Glo Cap",
    price: 35,
    status: "IN STOCK",
    no: "003",
    date: "SS.12",
    aspect: "1 / 1",
    accent: "var(--red)",
    variant: "zoom",
    sizes: ["OS"],
    tagline: "Low brim. Yellow star. One size.",
    desc: "Washed black six-panel with a small yellow star stitched on the front. Adjustable strap. Demo product — concept only.",
    images: [
      { src: "/img/p/cap.jpg", label: "Front", t: "flash", w: 1100, h: 1100 },
      { src: "/img/arch/15127546.jpg", label: "Lifestyle", t: "clean", w: 900, h: 1349 },
      { src: "/img/arch/122635.jpg", label: "Studio", t: "dark", w: 900, h: 506 },
    ],
  },
  {
    slug: "glo-poster",
    name: "Glo Poster",
    price: 25,
    status: "IN STOCK",
    no: "004",
    date: "ARCH.14",
    aspect: "3 / 4",
    accent: "var(--photo)",
    variant: "slide",
    sizes: ["18×24"],
    tagline: "Photocopy grain. Wheatpaste energy.",
    desc: "18×24 inch poster printed on uncoated stock, photocopy-style grain, torn edge border. Ships rolled. Demo product — concept only.",
    images: [
      { src: "/img/p/poster.jpg", label: "Wall", t: "flash", w: 1086, h: 1448 },
      { src: "/img/arch/20057775.jpg", label: "Source photo", t: "blown", w: 900, h: 1353 },
    ],
  },
  {
    slug: "glo-accessories",
    name: "Glo Accessories",
    price: 20,
    status: "SOLD OUT",
    no: "005",
    date: "FW.12",
    aspect: "1 / 1",
    accent: "var(--yellow)",
    variant: "peek",
    sizes: ["OS"],
    tagline: "Pocket stuff. Gone fast.",
    desc: "Pocket pack: star keychain, lighter sleeve and a set of stickers. Currently sold out — check back after the next drop. Demo product — concept only.",
    images: [
      { src: "/img/p/acc.jpg", label: "Pack", t: "flash", w: 1100, h: 1100 },
      { src: "/img/arch/8197289.jpg", label: "Studio", t: "warm", w: 900, h: 600 },
    ],
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export type ArchiveItem = {
  src: string;
  w: number;
  h: number;
  cap: string;
  date: string;
  t: Treatment;
};

export const ARCHIVE: ArchiveItem[] = [
  { src: "/img/p/hero.jpg", w: 1086, h: 1448, cap: "hallway. flash on. no filter.", date: "11.04.2013", t: "flash" },
  { src: "/img/arch/15603133.jpg", w: 900, h: 1350, cap: "smoke + hoodie. whole block was up", date: "07.19.2012", t: "warm" },
  { src: "/img/arch/14072290.jpg", w: 900, h: 600, cap: "studio. 4am. still going", date: "02.08.2013", t: "dark" },
  { src: "/img/arch/29047794.jpg", w: 900, h: 1350, cap: "orange hoodie summer", date: "08.02.2013", t: "blown" },
  { src: "/img/arch/122635.jpg", w: 900, h: 506, cap: "booth session #3", date: "10.21.2012", t: "dark" },
  { src: "/img/arch/1687318.jpg", w: 900, h: 1260, cap: "city lights, bad camera", date: "03.30.2014", t: "warm" },
  { src: "/img/arch/19225024.jpg", w: 900, h: 1350, cap: "behind the bars", date: "12.09.2012", t: "bw" },
  { src: "/img/arch/8197289.jpg", w: 900, h: 600, cap: "engineer's chair", date: "05.14.2013", t: "flash" },
  { src: "/img/arch/12363275.jpg", w: 900, h: 1350, cap: "camo. no cap.", date: "09.27.2013", t: "warm" },
  { src: "/img/arch/5471014.jpg", w: 900, h: 1279, cap: "arms crossed. no talking.", date: "01.16.2014", t: "dark" },
  { src: "/img/arch/20706220.jpg", w: 900, h: 1125, cap: "hood up", date: "06.03.2013", t: "bw" },
  { src: "/img/p/drop.jpg", w: 1100, h: 619, cap: "everybody. one flash.", date: "07.04.2013", t: "flash" },
  { src: "/img/arch/10069397.jpg", w: 900, h: 1350, cap: "waiting outside", date: "04.22.2013", t: "dark" },
  { src: "/img/arch/13514941.jpg", w: 900, h: 601, cap: "green room light", date: "11.30.2013", t: "warm" },
  { src: "/img/arch/7173190.jpg", w: 900, h: 1350, cap: "parking garage", date: "02.19.2014", t: "bw" },
  { src: "/img/arch/14316416.jpg", w: 900, h: 1350, cap: "checking messages", date: "08.11.2012", t: "dark" },
  { src: "/img/arch/29047795.jpg", w: 900, h: 1350, cap: "orange x night", date: "08.02.2013", t: "flash" },
  { src: "/img/arch/20057775.jpg", w: 900, h: 1353, cap: "hood. street.", date: "10.05.2013", t: "blown" },
  { src: "/img/arch/15127546.jpg", w: 900, h: 1349, cap: "shades on. flash off.", date: "06.21.2014", t: "clean" },
  { src: "/img/arch/5840443.jpg", w: 900, h: 1350, cap: "leaning", date: "09.09.2012", t: "warm" },
];
