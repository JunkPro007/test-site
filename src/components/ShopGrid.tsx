import { PRODUCTS } from "@/lib/data";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

export default function ShopGrid() {
  return (
    <div className="shop-grid">
      {PRODUCTS.map((p, i) => (
        <Reveal key={p.slug} className={`cell cell-${p.slug}`} delay={(i % 2) * 90}>
          <ProductCard p={p} />
        </Reveal>
      ))}
    </div>
  );
}
