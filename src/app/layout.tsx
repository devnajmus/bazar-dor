import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Notifications from "./notifications";
import SiteHeader from "./site-header";
import "@fontsource-variable/noto-sans-bengali";
import "./globals.css";

export const metadata: Metadata = {
  title: "বাজার দর | Bazar Dor",
  description: "প্রয়োজনীয় পণ্যের দাম এক নজরে।",
  icons: { icon: "/logo-icon.png" },
};

export const dynamic = "force-dynamic";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="bn" data-theme="light"><body>
    <Suspense><Notifications /></Suspense>
    <SiteHeader />
    {children}
    <footer><div className="wrap footer-row"><strong>বাজার দর — প্রয়োজনীয় পণ্যের দাম এক নজরে।</strong><span>সকল দাম সম্ভাব্য; বাজার অবস্থার ওপর নির্ভর করে পরিবর্তিত হয়।</span><Link href="/privacy">গোপনীয়তা</Link></div></footer>
  </body></html>;
}
