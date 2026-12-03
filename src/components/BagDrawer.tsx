"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useBag } from "@/context/BagContext";
import { getProduct } from "@/lib/data";
import Photo from "./Photo";

type View = "bag" | "checkout" | "done";

export default function BagDrawer() {
  const { lines, count, subtotal, isOpen, closeBag, setQty, remove, clear } = useBag();
  const [view, setView] = useState<View>("bag");
  const [order, setOrder] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isOpen && view !== "bag") {
      const t = setTimeout(() => setView("bag"), 400);
      return () => clearTimeout(t);
    }
  }, [isOpen, view]);

  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 8;

  const place = (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setTimeout(() => {
      setOrder(`GLO-${Math.floor(100000 + Math.random() * 900000)}`);
      clear();
      setBusy(false);
      setView("done");
    }, 1100);
  };

  return (
    <>
      <div className={`bag-ov ${isOpen ? "open" : ""}`} onClick={closeBag} aria-hidden="true" />
      <aside className={`bag ${isOpen ? "open" : ""}`} aria-label="Shopping bag" aria-hidden={!isOpen}>
        <div className="bag-head">
          <h2>
            {view === "bag" && <>YOUR BAG <small>({count})</small></>}
            {view === "checkout" && <>CHECKOUT <small>(DEMO)</small></>}
            {view === "done" && <>ORDER IN <small>★</small></>}
          </h2>
          <button onClick={closeBag} className="bag-x" aria-label="Close bag" tabIndex={isOpen ? 0 : -1}>
            CLOSE ✕
          </button>
        </div>

        {view === "bag" && (
          <>
            {lines.length === 0 ? (
              <div className="bag-empty">
                <b>NOTHING IN YOUR BAG YET.</b>
                <span className="marker">go get something.</span>
                <Link href="/shop" className="btn btn-black" onClick={closeBag} tabIndex={isOpen ? 0 : -1}>
                  BACK TO SHOP →
                </Link>
              </div>
            ) : (
              <>
                <ul className="bag-list">
                  {lines.map((l) => {
                    const p = getProduct(l.slug);
                    if (!p) return null;
                    const im = p.images[0];
                    return (
                      <li key={l.slug + l.size} className="bag-line">
                        <Photo src={im.src} t={im.t} w={im.w} h={im.h} className="bag-img" />
                        <div className="bag-info">
                          <Link href={`/shop/${p.slug}`} onClick={closeBag} className="bag-name">
                            {p.name}
                          </Link>
                          <span className="bag-meta">SIZE: {l.size} · ${p.price} EACH</span>
                          <div className="qty qty-sm">
                            <button onClick={() => setQty(l.slug, l.size, l.qty - 1)} aria-label="Minus" tabIndex={isOpen ? 0 : -1}>
                              −
                            </button>
                            <span>{l.qty}</span>
                            <button onClick={() => setQty(l.slug, l.size, l.qty + 1)} aria-label="Plus" tabIndex={isOpen ? 0 : -1}>
                              +
                            </button>
                          </div>
                        </div>
                        <div className="bag-right">
                          <b>${p.price * l.qty}</b>
                          <button onClick={() => remove(l.slug, l.size)} className="bag-rm" tabIndex={isOpen ? 0 : -1}>
                            REMOVE
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className="bag-foot">
                  <div className="bag-row">
                    <span>SUBTOTAL</span>
                    <b>${subtotal}</b>
                  </div>
                  <p className="bag-note">Shipping + taxes calculated at checkout. Free shipping over $100.</p>
                  <button className="btn btn-orange btn-full" onClick={() => setView("checkout")} tabIndex={isOpen ? 0 : -1}>
                    CHECKOUT →
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {view === "checkout" && (
          <form className="checkout" onSubmit={place}>
            <p className="stamp">DEMO ONLY — NO REAL PAYMENT, NO DATA SENT</p>
            <label>
              EMAIL
              <input required type="email" placeholder="you@glo.world" />
            </label>
            <label>
              FULL NAME
              <input required type="text" placeholder="NAME" />
            </label>
            <label>
              ADDRESS
              <input required type="text" placeholder="STREET, CITY, ZIP" />
            </label>
            <label>
              CARD (FAKE)
              <input required inputMode="numeric" placeholder="0000 0000 0000 0000" maxLength={19} />
            </label>
            <div className="bag-sum">
              <div className="bag-row"><span>SUBTOTAL</span><b>${subtotal}</b></div>
              <div className="bag-row"><span>SHIPPING</span><b>{shipping === 0 ? "FREE" : `$${shipping}`}</b></div>
              <div className="bag-row bag-total"><span>TOTAL</span><b>${subtotal + shipping}</b></div>
            </div>
            <button type="submit" className="btn btn-orange btn-full" disabled={busy}>
              {busy ? "PROCESSING…" : "PLACE ORDER (DEMO) →"}
            </button>
            <button type="button" className="link-btn" onClick={() => setView("bag")}>
              ← BACK TO BAG
            </button>
          </form>
        )}

        {view === "done" && (
          <div className="bag-empty done">
            <span className="big-star">★</span>
            <b>ORDER CONFIRMED.</b>
            <span className="marker">thank you for entering the glo.</span>
            <span className="bag-meta">ORDER NO. {order} — DEMO ORDER, NOTHING WILL SHIP.</span>
            <Link href="/shop" className="btn btn-black" onClick={closeBag}>
              KEEP SHOPPING →
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
