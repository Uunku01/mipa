// Shared site data: navigation, contact details and logo.

export const LOGO = "/images/3564-6261-4230-b462-623734323431-f17848a2-a564-4f44-a.png";
// The same white logo on the dark brand colour, for places with a light background (search results, shares)
export const LOGO_ON_DARK = "/logo-dark.png";

export const CONTACT = {
  phone: "+976 9900 1718",
  phoneHref: "tel:+97699001718",
  email: "info@mipa.mn",
  facebook: "https://www.facebook.com/mongolia.techpark.association",
  mapLink: "https://www.google.com/maps?q=47.9093456,106.9300317",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1253.6346528700415!2d106.930286!3d47.9088988!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d96923174c0fe0f%3A0x706fdd24e878373c!2sShimiin%20ohi%20brand!5e1!3m2!1smn!2smn!4v1790850182558!5m2!1smn!2smn",
};

export const NAV = [
  { label: "Бидний тухай", href: "/about" },
  { label: "Паркууд", href: "/parks" },
  { label: "Үйлчилгээ", href: "/services" },
  { label: "Гишүүнчлэл", href: "/membership" },
  { label: "Хамтын ажиллагаа", href: "/partners" },
  { label: "Мэдээ", href: "/news" },
  { label: "Форум", href: "/forum" },
];

export const ADDRESS = ["Сүхбаатар дүүрэг, 1-р хороо", "Юнион бюлдинг оффис, В блок 401 тоот"];

// Mongolian pages are translated in place (see components/Translate.tsx)
export const LANGS = [
  { label: "MN", lang: "mn" },
  { label: "EN", lang: "en" },
  { label: "中文", lang: "zh-CN" },
] as const;
