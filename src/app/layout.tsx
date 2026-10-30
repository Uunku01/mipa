import type { Metadata } from "next";
import { LOGO } from "@/content/site";
import "./globals.css";

// Absolute URLs for social preview images: NEXT_PUBLIC_SITE_URL if set, else the Vercel production domain
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Монголын үйлдвэрлэл технологийн паркуудын нэгдсэн холбоо",
  description: "Монголын үйлдвэрлэл технологийн паркуудын нэгдсэн холбоо (МҮТПНХ). Нөөцийн стратеги — Үйлдвэрлэлийн стратеги — Зах зээлийн стратеги.",
  icons: { icon: LOGO },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
