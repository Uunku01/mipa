import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HomeViews } from "@/components/home/HomeViews";
import { PENDING_TRANSLATION_SCRIPT, PENDING_VIEW_SCRIPT } from "@/lib/pendingView";

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PENDING_VIEW_SCRIPT + ";" + PENDING_TRANSLATION_SCRIPT }} />
      <Header />
      <main className="home">
        <HomeViews />
      </main>
      <Footer />
    </>
  );
}
