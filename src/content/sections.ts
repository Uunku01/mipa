// The site's main sections. Each menu item is its own page (on mipa.mn they were views of the
// home page, opened with #mipa-… hashes; those old links are forwarded here, see OLD_VIEW_ROUTES).

export type Section = {
  route: string;
  title: string;
  /** Shorter name for tabs and breadcrumbs */
  label: string;
  description: string;
  /** Pages shown together under one menu item, as tabs */
  group?: keyof typeof GROUPS;
};

export const GROUPS = {
  about: { title: "Бидний тухай", route: "/about" },
  services: { title: "Үйлчилгээ", route: "/services" },
  partners: { title: "Хамтын ажиллагаа", route: "/partners" },
} as const;

export const SECTIONS: Section[] = [
  {
    route: "/about",
    title: "Бидний тухай",
    label: "Холбооны тухай",
    group: "about",
    description:
      "Монголын үйлдвэрлэл технологийн паркуудын нэгдсэн холбоо: алсын хараа, эрхэм зорилго, үнэт зүйлс, нөөц, үйлдвэрлэл, зах зээлийн стратеги.",
  },
  {
    route: "/about/management",
    title: "Удирдлага, зохион байгуулалт",
    label: "Удирдлага",
    group: "about",
    description: "Холбооны удирдлага, зохион байгуулалтын бүтэц.",
  },
  {
    route: "/about/law",
    title: "Хууль эрх зүйн орчин",
    label: "Хууль эрх зүй",
    group: "about",
    description:
      "Үйлдвэрлэл, технологийн паркийн эрх зүйн орчин: ҮТП-ийн тухай хууль, УИХ-ын 64-р тогтоол, татварын хөнгөлөлт, чөлөөлөлт.",
  },
  {
    route: "/parks",
    title: "Паркууд",
    label: "Паркууд",
    description: "Хүнд болон хөнгөн үйлдвэрийн үйлдвэрлэл, технологийн паркууд, байршлын зураглал, гадны туршлага.",
  },
  {
    route: "/services",
    title: "Үйлчилгээ",
    label: "Үйлчилгээ",
    group: "services",
    description: "Холбооны бодлогын болон зөвлөх үйлчилгээ, паркийн хөгжлийн төлөвлөлт, судалгаа.",
  },
  {
    route: "/services/systems",
    title: "Үйлдвэрлэлийн системүүд",
    label: "Үйлдвэрлэлийн системүүд",
    group: "services",
    description: "Уул уурхай, хөдөө аж ахуйн нөөцөд тулгуурласан үйлдвэрлэлийн нэгдсэн системүүд.",
  },
  {
    route: "/services/agriculture",
    title: "Хөдөө аж ахуйн систем",
    label: "ХАА-н систем",
    group: "services",
    description: "Хөдөө аж ахуйн үйлдвэрлэлийн системийг технологийн шийдэлтэй холбох хамтын ажиллагаа.",
  },
  {
    route: "/services/members",
    title: "Гишүүдийн үйлчилгээ",
    label: "Гишүүдийн үйлчилгээ",
    group: "services",
    description: "Холбооны гишүүдэд үзүүлэх үйлчилгээ, давуу тал.",
  },
  {
    route: "/membership",
    title: "Гишүүнчлэл",
    label: "Гишүүнчлэл",
    description: "Холбооны гишүүнчлэл, гишүүдийн давуу тал, гишүүн байгууллагууд.",
  },
  {
    route: "/partners",
    title: "Гадаад түншүүд",
    label: "Гадаад түншүүд",
    group: "partners",
    description: "Холбооны олон улсын хамтын ажиллагааны түнш байгууллагууд.",
  },
  {
    route: "/partners/domestic",
    title: "Дотоодын хамтын ажиллагаа",
    label: "Дотоодын түншүүд",
    group: "partners",
    description: "Төрийн байгууллага, их сургууль, хувийн хэвшилтэй хийж буй дотоодын хамтын ажиллагаа.",
  },
  {
    route: "/news",
    title: "Мэдээ, арга хэмжээ",
    label: "Мэдээ",
    description: "Холбооны үйл ажиллагаа, хамтын ажиллагаа, арга хэмжээний мэдээ, видео.",
  },
  {
    route: "/forum",
    title: "Форум",
    label: "Форум",
    description: "Үйлдвэрлэл, технологийн паркуудын үндэсний форум.",
  },
];

export const getSection = (route: string) => SECTIONS.find((s) => s.route === route);

// Old home-page views (mipa.mn/#mipa-…) and where they live now
export const OLD_VIEW_ROUTES: Record<string, string> = {
  "mipa-about": "/about",
  "mipa-management": "/about/management",
  "mipa-policy": "/about/law",
  "mipa-tax": "/about/law#tax",
  "mipa-structure": "/membership",
  "mipa-forum": "/forum",
  "mipa-news": "/news",
  "mipa-parks": "/parks",
  "mipa-services": "/services",
  "mipa-systems": "/services/systems",
  "mipa-agri-cooperation": "/services/agriculture",
  "mipa-benefits": "/services/members",
  "mipa-international-partners": "/partners",
  "mipa-domestic-partners": "/partners/domestic",
};
