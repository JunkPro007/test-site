"use client";

import type { ReactNode } from "react";
import { BagProvider } from "@/context/BagContext";
import Nav from "./Nav";
import BagDrawer from "./BagDrawer";
import Toast from "./Toast";
import Cursor from "./Cursor";
import Footer from "./Footer";

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <BagProvider>
      <Nav />
      <main id="top">{children}</main>
      <Footer />
      <BagDrawer />
      <Toast />
      <Cursor />
    </BagProvider>
  );
}
