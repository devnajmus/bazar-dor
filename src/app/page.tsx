import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ProductGrid, ProductSkeleton } from "./product-grid";
import { getProducts, number, priceChange, unitLabel, type Product } from "./market";

export const dynamic = "force-dynamic";

const date = new Intl.DateTimeFormat("bn-BD", { dateStyle: "full", timeZone: "Asia/Dhaka" });

async function MarketData() {
  let products: Product[];
  try {
    products = await getProducts();
  } catch {
    return <section id="সব-পণ্য" className="wrap market-section"><h2>সব পণ্য</h2><p role="alert">বাজারের দাম এখন পাওয়া যাচ্ছে না। কিছুক্ষণ পর পেজটি আবার খুলুন।</p></section>;
  }

  const risers = products.filter(({ change }) => change.dir === "up").sort((a, b) => b.change.pct - a.change.pct).slice(0, 6);
  const fallers = products.filter(({ change }) => change.dir === "down").sort((a, b) => Math.abs(b.change.pct) - Math.abs(a.change.pct)).slice(0, 6);
  const ticker = products.slice(0, 12);

  return (
    <>
      {ticker.length > 0 && <div className="ticker" aria-label="আজকের দামের তালিকা">
        <div className="ticker-track">{[false, true].map((duplicate) => (
          <div className="ticker-group" key={String(duplicate)} aria-hidden={duplicate}>
            {ticker.map((item) => <span key={item.id}>{item.image} {item.nameBn} · {number.format(item.today)} টাকা/{unitLabel(item.unit)} <b className={item.change.dir}>{priceChange(item.change)}</b></span>)}
          </div>
        ))}</div>
      </div>}
      <div className="wrap">
        <ProductGrid title="আজ দাম বেড়েছে ▲" products={risers} />
        <ProductGrid title="আজ দাম কমেছে ▼" products={fallers} />
        <ProductGrid id="সব-পণ্য" title="সব পণ্য" subtitle="নিত্যপ্রয়োজনীয় পণ্যের আজকের বাজারদর" products={products} />
      </div>
    </>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="wrap brand-row">
          <Link className="brand" href="/"><Image src="/logo-icon.png" alt="" width={40} height={40} /><span>বাজার দর</span></Link>
          <p className="muted">{date.format(new Date())}</p>
        </div>
      </header>
      <main>
        <section className="wrap hero">
          <div>
            <p className="eyebrow">বাংলাদেশের বাজারদর</p>
            <h1>আজকের বাজার দর<br />এক নজরে</h1>
            <p>চাল, ডাল, সবজি থেকে মাছ–মাংস। বাজারে যাওয়ার আগেই দেখে নিন নিত্যপ্রয়োজনীয় পণ্যের দাম।</p>
            <a className="primary" href="#সব-পণ্য">সব পণ্যের দাম দেখুন <span aria-hidden="true">↓</span></a>
          </div>
          <Image className="hero-image" src="/bazar-hero.png" width={480} height={320} alt="নিত্যপ্রয়োজনীয় বাজারের পণ্য" preload />
        </section>
        <Suspense fallback={<ProductSkeleton />}>
          <MarketData />
        </Suspense>
      </main>
      <footer><div className="wrap footer-row"><strong>বাজার দর — প্রয়োজনীয় পণ্যের দাম এক নজরে।</strong><span>সকল দাম সম্ভাব্য; বাজার অবস্থার ওপর নির্ভর করে পরিবর্তিত হয়।</span></div></footer>
    </>
  );
}

