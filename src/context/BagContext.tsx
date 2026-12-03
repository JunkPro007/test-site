"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { getProduct } from "@/lib/data";

export type Line = { slug: string; size: string; qty: number };
type ToastState = { id: number; msg: string } | null;

type BagCtx = {
  lines: Line[];
  count: number;
  subtotal: number;
  ready: boolean;
  isOpen: boolean;
  menuOpen: boolean;
  toast: ToastState;
  add: (slug: string, size: string, qty?: number) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  remove: (slug: string, size: string) => void;
  clear: () => void;
  openBag: () => void;
  closeBag: () => void;
  setMenuOpen: (v: boolean) => void;
  dismissToast: () => void;
};

const KEY = "glo-world-bag-v1";
const Ctx = createContext<BagCtx | null>(null);

function sanitize(raw: unknown): Line[] {
  if (!Array.isArray(raw)) return [];
  const out: Line[] = [];
  for (const l of raw) {
    if (!l || typeof l !== "object") continue;
    const { slug, size, qty } = l as Line;
    const p = typeof slug === "string" ? getProduct(slug) : undefined;
    if (!p || typeof size !== "string" || typeof qty !== "number") continue;
    out.push({ slug, size, qty: Math.min(99, Math.max(1, Math.floor(qty))) });
  }
  return out;
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(sanitize(JSON.parse(raw)));
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* storage may be unavailable */
    }
  }, [lines, ready]);

  // keep tabs in sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY && e.newValue) {
        try {
          setLines(sanitize(JSON.parse(e.newValue)));
        } catch {
          /* ignore */
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = isOpen || menuOpen ? "hidden" : "";
  }, [isOpen, menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const add = useCallback((slug: string, size: string, qty = 1) => {
    const p = getProduct(slug);
    if (!p || p.status === "SOLD OUT") return;
    setLines((prev) => {
      const i = prev.findIndex((l) => l.slug === slug && l.size === size);
      if (i === -1) return [...prev, { slug, size, qty: Math.min(99, qty) }];
      const next = [...prev];
      next[i] = { ...next[i], qty: Math.min(99, next[i].qty + qty) };
      return next;
    });
    setToast({
      id: Date.now(),
      msg: `${p.name} ${size === "OS" ? "" : `(${size}) `}×${qty} — ADDED TO BAG`,
    });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const setQty = useCallback((slug: string, size: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => !(l.slug === slug && l.size === size))
        : prev.map((l) =>
            l.slug === slug && l.size === size ? { ...l, qty: Math.min(99, qty) } : l,
          ),
    );
  }, []);

  const remove = useCallback((slug: string, size: string) => {
    setLines((prev) => prev.filter((l) => !(l.slug === slug && l.size === size)));
  }, []);

  const clear = useCallback(() => setLines([]), []);
  const openBag = useCallback(() => {
    setMenuOpen(false);
    setToast(null);
    setIsOpen(true);
  }, []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const value = useMemo<BagCtx>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.qty * (getProduct(l.slug)?.price ?? 0), 0);
    return {
      lines,
      count,
      subtotal,
      ready,
      isOpen,
      menuOpen,
      toast,
      add,
      setQty,
      remove,
      clear,
      openBag,
      closeBag,
      setMenuOpen,
      dismissToast,
    };
  }, [lines, ready, isOpen, menuOpen, toast, add, setQty, remove, clear, openBag, closeBag, dismissToast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBag() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useBag must be used inside BagProvider");
  return c;
}
