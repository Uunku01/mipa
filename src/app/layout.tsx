import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Motion } from "@/components/Motion";
import { LOGO_ON_DARK } from "@/content/site";
import { SITE_URL } from "@/lib/siteUrl";
import "./globals.css";

// Inter has the Mongolian letters Ө and Ү (cyrillic-ext)
const inter = Inter({ subsets: ["latin", "cyrillic", "cyrillic-ext"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Монголын үйлдвэрлэл технологийн паркуудын нэгдсэн холбоо", template: "%s | МҮТПНХ" },
  description:
    "Монголын үйлдвэрлэл технологийн паркуудын нэгдсэн холбоо (МҮТПНХ, MIPA): үйлдвэрлэл, технологийн паркуудын хөгжил, бодлого, хамтын ажиллагаа. Нөөцийн стратеги — Үйлдвэрлэлийн стратеги — Зах зээлийн стратеги.",
  applicationName: "МҮТПНХ",
  // Browser and search-result icons come from app/icon.png and app/apple-icon.png: the white logo
  // on the dark brand colour, so it doesn't vanish on light backgrounds.
  openGraph: { type: "website", locale: "mn_MN", siteName: "МҮТПНХ", images: [LOGO_ON_DARK] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" className={inter.variable} suppressHydrationWarning>
      <body>
        {children}
        <Motion />
      </body>
    </html>
  );
}
