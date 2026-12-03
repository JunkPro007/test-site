import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/anton/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/700.css";
import "@fontsource/permanent-marker/400.css";
import "./globals.css";
import Shell from "@/components/Shell";

export const metadata: Metadata = {
  title: "GLO WORLD — Unofficial Fan Concept Merch",
  description:
    "GLO WORLD: a conceptual merch store inspired by Chicago drill, Glo Gang and 2012–2014 internet culture. Unofficial fan concept — all products demo only.",
};

export const viewport: Viewport = {
  themeColor: "#171513",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
