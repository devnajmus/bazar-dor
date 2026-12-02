import Link from "next/link";
import { number, priceChange, unitLabel, type Product } from "./market";

export function ProductGrid({ title, products, id, subtitle }: {
  title?: string;
  products: Product[];
  id?: string;
  subtitle?: string;
}) {
  return (
    <section className="market-section" id={id}>
      {title && <h2>{title}</h2>}
      {subtitle && <p className="muted">{subtitle}</p>}
      <div className="products">
        {products.map((product) => (
          <Link className="product" key={product.id} href={`/product/${product.slug}`}>
            <span className="product-icon" aria-hidden="true">{product.image}</span>
            <h3>{product.nameBn}</h3>
            <p className="muted">প্রতি {unitLabel(product.unit)}</p>
            <div className="price">
              <div><small>আজকের দাম</small><strong>{number.format(product.today)} টাকা</strong></div>
              <span className={`change ${product.change.dir}`}>{priceChange(product.change)}</span>
            </div>
          </Link>
        ))}
      </div>
      {!products.length && <p className="muted">এই তালিকায় কোনো পণ্য নেই।</p>}
    </section>
  );
}

export function ProductSkeleton() {
  return <section className="wrap market-section" aria-busy="true"><h2>বাজারের দাম লোড হচ্ছে…</h2><div className="products">{Array.from({ length: 6 }, (_, index) => <div key={index} className="skeleton" />)}</div></section>;
}
