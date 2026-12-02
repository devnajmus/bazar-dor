import Image from "next/image";
import { Suspense } from "react";
import { getProducts, type Product } from "./market";
import { ProductGrid, ProductSkeleton } from "./product-grid";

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

  return <div className="wrap">
    <ProductGrid title="▲ আজ দাম বেড়েছে" products={risers} />
    <ProductGrid title="▼ আজ দাম কমেছে" products={fallers} />
    <ProductGrid id="সব-পণ্য" title="সব পণ্য" subtitle="নিত্যপ্রয়োজনীয় পণ্যের আজকের বাজারদর" products={products} />
  </div>;
}

export default function Home() {
  return <main>
    <section className="wrap hero">
      <div>
        <p className="eyebrow">{date.format(new Date())}</p>
        <h1>আজকের বাজারের দাম এক নজরে</h1>
        <p className="muted">চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক বিস্তারিত, গড়, সর্বনিম্ন ও সর্বোচ্চ দাম দেখুন।</p>
        <a className="primary" href="#সব-পণ্য">সব পণ্য দেখুন</a>
      </div>
      <Image className="hero-image" src="/bazar-hero.png" width={315} height={263} alt="নিত্যপ্রয়োজনীয় বাজারের পণ্য" preload />
    </section>
    <Suspense fallback={<ProductSkeleton />}><MarketData /></Suspense>
  </main>;
}
