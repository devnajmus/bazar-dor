import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getCategories, getProducts, number, priceChange, unitLabel } from "./market";
import { AccountNav, CategoryNav } from "./site-nav";

const date = new Intl.DateTimeFormat("bn-BD", { dateStyle: "full", timeZone: "Asia/Dhaka" });

async function Categories() {
  const categories = await getCategories().catch(() => []);
  return categories.length ? <CategoryNav categories={categories} /> : null;
}

async function PriceTicker() {
  let products;
  try {
    products = (await getProducts()).slice(0, 12);
  } catch {
    return null;
  }
  if (!products.length) return null;

  return <div className="ticker" aria-label="আজকের দামের তালিকা">
    <div className="ticker-track">{[false, true].map((duplicate) => (
      <div className="ticker-group" key={String(duplicate)} aria-hidden={duplicate}>
        {products.map((item) => <span key={item.id}>{item.image} {item.nameBn} <span className="muted">{number.format(item.today)} টাকা/{unitLabel(item.unit)}</span> <b className={item.change.dir}>{priceChange(item.change)}</b></span>)}
      </div>
    ))}</div>
  </div>;
}

export default function SiteHeader() {
  return <>
    <header className="site-header">
      <div className="wrap brand-row">
        <Link className="brand" href="/"><Image src="/logo-icon.png" alt="" width={36} height={36} /><span>বাজার দর<small>{date.format(new Date())}</small></span></Link>
        <AccountNav />
      </div>
      <Suspense fallback={<div className="nav-placeholder" />}><Categories /></Suspense>
    </header>
    <Suspense fallback={<div className="ticker-placeholder" />}><PriceTicker /></Suspense>
  </>;
}
