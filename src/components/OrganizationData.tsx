import { CONTACT, LOGO_ON_DARK } from "@/content/site";
import { SITE_URL } from "@/lib/siteUrl";

// schema.org data telling search engines who runs this site, where it is and how to reach it,
// so results show this association's details rather than a similarly named organisation.
const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": `${SITE_URL}/#organization`,
  name: "Монголын үйлдвэрлэл технологийн паркуудын нэгдсэн холбоо",
  alternateName: ["МҮТПНХ", "MIPA", "Mongolian Industrial Technology Parks Association"],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}${LOGO_ON_DARK}`,
  foundingDate: "2016",
  email: CONTACT.email,
  telephone: CONTACT.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Юнион бюлдинг оффис, В блок 401 тоот, 1-р хороо",
    addressLocality: "Сүхбаатар дүүрэг, Улаанбаатар",
    addressCountry: "MN",
  },
  location: {
    "@type": "Place",
    geo: { "@type": "GeoCoordinates", latitude: 47.9093456, longitude: 106.9300317 },
    hasMap: CONTACT.mapLink,
  },
  sameAs: [CONTACT.facebook],
};

const WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "МҮТПНХ",
  url: `${SITE_URL}/`,
  inLanguage: "mn",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export function OrganizationData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ORGANIZATION, WEBSITE]) }} />;
}
