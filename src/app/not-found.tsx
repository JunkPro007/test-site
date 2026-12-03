import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pagehead ph-dark nf">
      <div className="pagehead-in">
        <small>ERROR 404 — FILE NOT FOUND</small>
        <h1>
          LOST<span>★</span>
        </h1>
        <span className="marker">not from this world.</span>
        <Link href="/shop" className="btn btn-cream" style={{ marginTop: 24 }}>
          BACK TO SHOP →
        </Link>
      </div>
    </section>
  );
}
