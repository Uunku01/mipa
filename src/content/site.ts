// Shared site data: navigation, contact details and logo.

export const LOGO = "/images/3564-6261-4230-b462-623734323431-f17848a2-a564-4f44-a.png";

export const CONTACT = {
  phone: "+976 9900 1718",
  phoneHref: "tel:+97699001718",
  email: "info@mipa.mn",
  facebook: "https://www.facebook.com/mongolia.techpark.association",
  mapLink: "https://www.google.com/maps?q=47.9093456,106.9300317",
  mapShort: "https://maps.app.goo.gl/B634a3o35ijUJt2QA",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1253.6346528700415!2d106.930286!3d47.9088988!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d96923174c0fe0f%3A0x706fdd24e878373c!2sShimiin%20ohi%20brand!5e1!3m2!1smn!2smn!4v1790850182558!5m2!1smn!2smn",
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const NAV_MN: NavItem[] = [
  { label: "Бидний тухай", href: "#mipa-about" },
  { label: "Гишүүнчлэл", href: "#mipa-structure" },
  { label: "Форум", href: "#mipa-forum" },
  { label: "Мэдээ", href: "#mipa-news" },
  { label: "Паркууд", href: "#mipa-parks" },
  { label: "Үйлчилгээ", href: "#mipa-services" },
  { label: "Хамтын ажиллагаа", href: "#mipa-international-partners" },
];

// Which top menu item is highlighted for each home page view
export const VIEW_MENU: Record<string, string> = {
  "mipa-about": "#mipa-about",
  "mipa-management": "#mipa-about",
  "mipa-policy": "#mipa-about",
  "mipa-tax": "#mipa-about",
  "mipa-structure": "#mipa-structure",
  "mipa-forum": "#mipa-forum",
  "mipa-news": "#mipa-news",
  "mipa-parks": "#mipa-parks",
  "mipa-services": "#mipa-services",
  "mipa-systems": "#mipa-services",
  "mipa-agri-cooperation": "#mipa-services",
  "mipa-benefits": "#mipa-services",
  "mipa-international-partners": "#mipa-international-partners",
  "mipa-domestic-partners": "#mipa-international-partners",
};

export const LANG_MN = [
  { label: "MN", href: "/" },
  { label: "EN", href: "https://translate.google.com/translate?sl=mn&tl=en&u=https%3A%2F%2Fmipa.mn%2F" },
  { label: "中文", href: "https://translate.google.com/translate?sl=mn&tl=zh-CN&u=https%3A%2F%2Fmipa.mn%2F" },
];

export const NAV_EN: NavItem[] = [
  { label: "About us", href: "/enabout" },
  { label: "Forum", href: "/enforum" },
  {
    label: "News",
    href: "/enmainblog",
    children: [
      { label: "Featured news", href: "/enmainblog" },
      { label: "Information", href: "/enmainblog" },
      { label: "Industrial and Technological Park Law", href: "/enutplaw" },
      {
        label: "ON APPROVAL OF PROCEDURES (Extension of tax payment period, payment in installments, tax exemption)",
        href: "/onapprovalofproceduresextensionoftaxpaymentperiod",
      },
    ],
  },
  {
    label: "Parks",
    href: "/enhuinpark",
    children: [
      { label: "Resolution No. 64 of the Parliament /Location of the National Police Headquarters/", href: "/enuih64togtool" },
      { label: "Heavy Industrial Park", href: "/enhuinpark" },
      { label: "Light Industrial Park", href: "/enlightindustrialpark" },
      { label: "Foreign Experience", href: "/mnamatautp" },
    ],
  },
  {
    label: "Service",
    href: "/enbodlozovlohservice",
    children: [
      { label: "Policy consulting services", href: "/enbodlozovlohservice" },
      { label: "UTP Consulting Services", href: "/enzovlohservice" },
    ],
  },
  { label: "Contact", href: "#contact" },
];
