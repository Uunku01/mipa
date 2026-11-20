import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { OrganizationData } from "@/components/OrganizationData";
import { Landing } from "@/components/home/Landing";
import { OLD_VIEW_REDIRECT_SCRIPT, PENDING_TRANSLATION_SCRIPT } from "@/lib/pendingView";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: OLD_VIEW_REDIRECT_SCRIPT + ";" + PENDING_TRANSLATION_SCRIPT }} />
      <OrganizationData />
      <Header />
      <main className="home">
        <Landing />
      </main>
      <Footer />
    </>
  );
}
