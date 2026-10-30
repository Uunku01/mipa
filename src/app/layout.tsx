import type { Metadata } from "next";
import { LOGO } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mipa.mn"),
  title: "Монголын үйлдвэрлэл технологийн паркуудын нэгдсэн холбоо",
  description: "Монголын үйлдвэрлэл технологийн паркуудын нэгдсэн холбоо (МҮТПНХ). Нөөцийн стратеги — Үйлдвэрлэлийн стратеги — Зах зээлийн стратеги.",
  icons: { icon: LOGO },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
