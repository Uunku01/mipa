// Parks as listed on mipa.mn: the heavy- and light-industry park directories and the
// foreign-experience (AMATA) page. Shown on /mnhuinpark, /mnlightindustrialpark, /mnamatautp
// and in the home page's "Паркууд" view.

export type Park = {
  name: string;
  place: string;
  text: string;
  image?: string;
  /** This site's page about the park, when there is one */
  page?: string;
  /** The operator's own site */
  link?: { label: string; href: string };
};

const OPERATOR = "Хэрэгжүүлэгчийн танилцуулга ↗";
const OFFICIAL = "Албан ёсны вебсайт ↗";
const PENDING_TEXT = "Холбооны хүнд үйлдвэрийн байршлын зураглалд туссан ҮТП.";

export const PENDING = "Дэлгэрэнгүй мэдээллийг шинэчилж байна.";

export const HEAVY_PARKS = {
  crumb: "Нүүр хуудас / Паркууд",
  eyebrow: "ҮЙЛДВЭРЛЭЛ · ТЕХНОЛОГИ · ХАМТЫН АЖИЛЛАГАА",
  title: "Хүнд үйлдвэрийн паркууд",
  lead: "Хүнд үйлдвэрийн байршлын зураглалд туссан 19 үйлдвэрлэл, технологийн парк.",
  source: "Эх сурвалж: ҮТП-ийн байршлын зураглал, УИХ-ын 2024 оны 64 дүгээр тогтоолын холбогдох баримт бичиг.",
  parks: [
    { name: "Бор-Өндөр ҮТП", place: "Хэнтий · Бор-Өндөр", text: "Жонш баяжуулах, боловсруулах болон химийн үйлдвэрлэлийн чиглэл.", image: "/images/6138-6432-4739-b235-366261656462-65eee4e55ef4a1436915.jpg", page: "/mnborondorutp", link: { label: OPERATOR, href: "https://erdenesitp.mn/?p=26183" } },
    { name: "Багануур ҮТП", place: "Улаанбаатар · Багануур", text: "Багануурын хүрэн нүүрсний ордод түшиглэсэн нүүрс-химийн үйлдвэрлэлийн төсөл.", image: "/images/3636-3638-4834-a261-303732323765-65eee205e0ef73792049.jpg", page: "/mnbaganuurutp", link: { label: OPERATOR, href: "https://erdenesitp.mn/?p=26166" } },
    { name: "Хөтөл ҮТП", place: "Сэлэнгэ · Сайхан, Орхон", text: "Кальцийн карбонат, барилгын материалын үйлдвэрлэлийн чиглэл.", image: "/images/6630-3630-4366-b362-316134333830-65eee6a353b0a0132497.jpg", page: "/mnkhotolutp", link: { label: OPERATOR, href: "https://erdenesitp.mn/?p=26182" } },
    { name: "Дархан ҮТП", place: "Дархан-Уул · Дархан, Хонгор", text: "Металлурги, цутгуур, ган бүтээгдэхүүний үйлдвэрлэлийн чиглэл.", image: "/images/6238-6337-4638-a461-623533363761-65eee01bdbfdb0017268.jpg", page: "/mndarhanutp", link: { label: OPERATOR, href: "https://erdenesitp.mn/?p=26158" } },
    { name: "Эрдэнэс Тавантолгой ҮТП", place: "Өмнөговь · Цогтцэций", text: "Кокс-хими, эрчим хүчний үйлдвэрлэлийн чиглэл.", image: "/images/3138-6133-4335-a165-333466396631-65eede4a694573547936.jpg", page: "/mntavantolgoiutp", link: { label: OPERATOR, href: "https://erdenesitp.mn/?p=26174" } },
    { name: "Эрдэнэт ҮТП", place: "Орхон · Баян-Өндөр, Жаргалант", text: "Металлурги, хими, эрчим хүчний үйлдвэрлэлийн чиглэл.", image: "/images/3166-3932-4564-a234-633166383837-65eee2c6402310919662.jpg", page: "/mnerdenetutp", link: { label: OPERATOR, href: "https://erdenesitp.mn/?p=26148" } },
    { name: "Бөхмөрөн ҮТП", place: "Увс", text: PENDING_TEXT },
    { name: "Могойн гол ҮТП", place: "Хөвсгөл", text: PENDING_TEXT },
    { name: "Налайх ҮТП", place: "Улаанбаатар", text: PENDING_TEXT, image: "/images/6263-3239-4361-b232-306166303338-nalaih_utp.jpg", page: "/nalaihutp", link: { label: OFFICIAL, href: "https://nalaikhpark.mn/" } },
    { name: "Багахангай ҮТП", place: "Улаанбаатар", text: PENDING_TEXT, image: "/images/3235-6163-4635-a337-366439373430-Bagahangai_UTP.jpg", page: "/mnbagahangaiutp", link: { label: OFFICIAL, href: "https://www.bagakhangai-itp.ub.gov.mn/" } },
    { name: "Адуунчулуун ҮТП", place: "Дорнод", text: PENDING_TEXT },
    { name: "Дорнын баялаг ҮТП", place: "Сүхбаатар", text: PENDING_TEXT },
    { name: "Шивээ Овоо ҮТП", place: "Говьсүмбэр", text: PENDING_TEXT },
    { name: "Алтанширээт ҮТП", place: "Дорноговь", text: PENDING_TEXT },
    { name: "Гэрэлт говь ҮТП", place: "Дорноговь", text: PENDING_TEXT },
    { name: "Ханбогд ҮТП", place: "Өмнөговь", text: PENDING_TEXT },
    { name: "Гурвантэс ҮТП", place: "Өмнөговь", text: PENDING_TEXT },
    { name: "Шинэжинст ҮТП", place: "Баянхонгор", text: PENDING_TEXT },
    { name: "Хөшөөт ҮТП", place: "Ховд", text: PENDING_TEXT },
  ] as Park[],
};

export const LIGHT_PARKS = {
  crumb: "Нүүр хуудас / Паркууд",
  eyebrow: "ҮЙЛДВЭРЛЭЛ · ТЕХНОЛОГИ · ХАМТЫН АЖИЛЛАГАА",
  title: "Хөнгөн үйлдвэрийн паркууд",
  lead: "Паркуудын үйл ажиллагаа, бүтээн байгуулалт болон хамтын ажиллагааны мэдээлэлтэй танилцана уу.",
  parks: [
    { name: "Ховд ҮТП", place: "Ховд аймаг", text: "«Шинэ Ховд» корпорацийн паркийн мэдээлэл, бүс нутгийн хөгжлийн төслүүд.", image: "/images/6663-3865-4139-a232-633066663739-Hovd_utp.png", page: "/mnkhovdutp", link: { label: "Корпорацийн вебсайт ↗", href: "https://www.shinekhovd.com/" } },
    { name: "Эмээлт эко аж үйлдвэрийн парк", place: "Улаанбаатар · Хан-Уул", text: "Паркийн үйл ажиллагаа, мэдээ, төслийн явц болон холбоо барих мэдээлэл.", image: "/images/3039-3337-4730-b865-613631363461-Emeelt_eco_park.jpg", page: "/mnemeeltpark", link: { label: OFFICIAL, href: "https://emeeltpark.mn/" } },
  ] as Park[],
};

export const AMATA = {
  crumb: "Нүүр хуудас / Паркууд / Гадны туршлага",
  eyebrow: "ОЛОН УЛСЫН ТУРШЛАГА",
  title: "AMATA Industrial Cities",
  lead: "Үйлдвэрлэлийн хотын нэгдсэн төлөвлөлт, дэд бүтэц ба хөрөнгө оруулагчдад үзүүлэх үйлчилгээний туршлага.",
  image: "/images/3166-6137-4431-b265-313631336539-header-3f5c190a.jpeg",
  intro: "AMATA нь үйлдвэрлэлийн талбайг дэд бүтэц, үйлчилгээ, байгаль орчны менежмент болон хот төлөвлөлттэй уялдуулдаг жишээг харуулдаг.",
  modelTitle: "Нэгдсэн хөгжлийн загвар",
  model: "Үйлдвэрлэлийн паркын төлөвлөлтөд дэд бүтэц, эрчим хүч, усны менежмент, ложистик, хөрөнгө оруулагчийн үйлчилгээ зэрэг бүрэлдэхүүнийг цогцоор нь авч үздэг.",
  link: { label: "AMATA-ийн албан ёсны вебсайт ↗", href: "https://amata.com/" },
  highlights: [
    { tag: "ТАЙЛАНД", title: "Chonburi ба Rayong", text: "Үйлдвэрлэл, үйлчилгээ, ложистикийг уялдуулсан паркын байршлууд." },
    { tag: "ВЬЕТНАМ", title: "Bien Hoa, Long Thanh, Ha Long", text: "Бүс нутгийн үйлдвэрлэлийн төвүүд болон хөрөнгө оруулалтын орчин." },
    { tag: "ҮЙЛЧИЛГЭЭНИЙ ЗАГВАР", title: "Тогтвортой дэд бүтэц", text: "Эрчим хүч, ус, байгаль орчны менежмент, үйлдвэрийн хотын үйлчилгээг нэгтгэсэн шийдэл." },
  ],
  locationsEyebrow: "БАЙРШЛЫН СҮЛЖЭЭ",
  locationsTitle: "4 улсын паркын туршлага",
  locations: [
    { tag: "ТАЙЛАНД", title: "Chonburi ба Rayong", text: "Аж үйлдвэр, ложистик, дэд бүтцийг уялдуулсан үйлдвэрлэлийн хотууд.", link: { label: "Байршлуудыг үзэх ↗", href: "https://amata.com/our-location/thailand" } },
    { tag: "ВЬЕТНАМ", title: "Bien Hoa, Long Thanh, Ha Long", text: "Экспортын чиглэлийн үйлдвэр ба хөрөнгө оруулагчийн цогц орчин.", link: { label: "Байршлуудыг үзэх ↗", href: "https://amata.com/our-location/vietnam" } },
    { tag: "ЛАОС", title: "Nateuy ба Namor", text: "Бүс нутгийн холболт, аж үйлдвэрийн суурь дэд бүтцийн жишээ.", link: { label: "Байршлуудыг үзэх ↗", href: "https://amata.com/our-location/laos" } },
    { tag: "МЬЯНМАР", title: "Yangon", text: "Үйлдвэрлэл, боомт болон хотын зах зээлтэй холбогдох байршлын давуу тал.", link: { label: "Байршлыг үзэх ↗", href: "https://amata.com/our-location/myanmar" } },
  ],
  ideasEyebrow: "МОНГОЛД ХЭРЭГЖҮҮЛЭХ САНАА",
  ideasTitle: "Паркын хөгжилд авч хэрэгжүүлэх чиглэл",
  ideas: [
    { title: "Нэгдсэн оператор", text: "Газрын менежмент, дэд бүтэц, үйлчилгээний нэгдсэн удирдлага." },
    { title: "Бэлэн дэд бүтэц", text: "Эрчим хүч, ус, бохир ус, ложистикийн суурь шийдэл." },
    { title: "Ногоон үйлдвэрлэл", text: "Усны дахин ашиглалт, цэвэр эрчим хүч, байгаль орчны хяналт." },
    { title: "Орон нутгийн уялдаа", text: "Ажлын байр, сургалт, ханган нийлүүлэлт, хот төлөвлөлтийг хамтад нь хөгжүүлэх." },
  ],
};

// Which directory each park page belongs to, for its back link
export function parkDirectoryOf(route: string): { route: string; title: string } | undefined {
  if (HEAVY_PARKS.parks.some((p) => p.page === route)) return { route: "/mnhuinpark", title: HEAVY_PARKS.title };
  if (LIGHT_PARKS.parks.some((p) => p.page === route)) return { route: "/mnlightindustrialpark", title: LIGHT_PARKS.title };
  return undefined;
}
