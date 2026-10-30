import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HomeViews } from "@/components/home/HomeViews";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HomeViews />
      </main>
      <Footer />
    </>
  );
}
