import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata = { title: "Хуудас олдсонгүй | МҮТПНХ" };

const LINKS = [
  { label: "Нүүр хуудас", href: "/" },
  { label: "Мэдээ", href: "/#mipa-news" },
  { label: "Паркууд", href: "/#mipa-parks" },
  { label: "Бидэнтэй холбогдох", href: "#contact" },
];

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="not-found">
        <div>
          <p className="not-found-code">404</p>
          <h1>Хуудас олдсонгүй</h1>
          <p>Таны хайсан хуудас устсан, нэр нь өөрчлөгдсөн эсвэл хаяг буруу бичигдсэн байж магадгүй.</p>
          <nav>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
