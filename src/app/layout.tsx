import type { Metadata } from "next";
import { Suspense } from "react";
import Notifications from "./notifications";
import "./globals.css";

export const metadata: Metadata = {
  title: "বাজার দর | Bazar Dor",
  description: "প্রয়োজনীয় পণ্যের দাম এক নজরে।",
  icons: { icon: "/logo-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="bn" data-theme="light"><body><Suspense><Notifications /></Suspense>{children}</body></html>;
}
