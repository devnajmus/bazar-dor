import Link from "next/link";
import { notFound } from "next/navigation";
import { requireSession } from "@/lib/session";
import { getProducts, number, priceChange, unitLabel } from "../../market";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = (await getProducts()).find((item) => item.slug === slug);
  if (!product) notFound();

  await requireSession(`/product/${product.slug}`);
  const markets = product.markets ?? [];
  const stats = markets.length ? [
    ["সর্বনিম্ন দাম", Math.min(...markets.map(({ min }) => min))],
    ["সর্বোচ্চ দাম", Math.max(...markets.map(({ max }) => max))],
    ["গড় দাম", markets.reduce((sum, { min, max }) => sum + (min + max) / 2, 0) / markets.length],
  ] as const : [];

  return (
    <main className="wrap inner-page">
      <Link className="back-link" href="/">← সব পণ্যে ফিরে যান</Link>
      <section className="detail-summary">
        <div className="detail-title">
          <span className="product-icon" aria-hidden="true">{product.image}</span>
          <div><h1>{product.nameBn}</h1><p className="muted">আজকের বাজারদর ও বাজারভেদে দামের তুলনা</p>
            <div className="detail-tags"><Link className="category-chip" href={`/category/${product.category}`}>{product.categoryIcon} {product.categoryNameBn}</Link><span>প্রতি {unitLabel(product.unit)}</span></div>
          </div>
        </div>
        <div className="detail-price"><small>আজকের দাম</small><strong>{number.format(product.today)} টাকা</strong><span className={`change ${product.change.dir}`}>{priceChange(product.change)}</span></div>
      </section>
      {stats.length > 0 && <dl className="price-stats">{stats.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{number.format(Math.round(value * 10) / 10)} টাকা</dd></div>)}</dl>}
      <section className="market-section">
        <h2>বাজারভিত্তিক আজকের দাম</h2>
        {markets.length ? <div className="market-table"><table>
          <thead><tr><th scope="col">বাজার</th><th scope="col">বিভাগ</th><th scope="col">সর্বনিম্ন</th><th scope="col">সর্বোচ্চ</th></tr></thead>
          <tbody>{markets.map(({ market, division, min, max }) => <tr key={`${division}-${market}`}><th scope="row">{market}</th><td>{division}</td><td>{number.format(min)} টাকা</td><td>{number.format(max)} টাকা</td></tr>)}</tbody>
        </table></div> : <p className="muted">এই পণ্যের বাজারভিত্তিক দাম পাওয়া যায়নি।</p>}
      </section>
    </main>
  );
}
