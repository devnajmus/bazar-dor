import Link from "next/link";

export default function NotFound() {
  return <main className="wrap inner-page centered"><p className="eyebrow">৪০৪</p><h1>এই পেজটি খুঁজে পাওয়া যায়নি</h1><p>আপনার খোঁজা পণ্য বা ক্যাটাগরিটি পাওয়া যাচ্ছে না।</p><Link className="primary" href="/">হোম পেজে ফিরে যান</Link></main>;
}
