"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main className="wrap inner-page centered"><h1>তথ্য লোড করা যায়নি</h1><button className="primary" onClick={reset}>আবার চেষ্টা করুন</button></main>;
}
