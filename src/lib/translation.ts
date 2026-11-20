// Machine translation of Mongolian text, shared by the in-page translator (components/Translate.tsx)
// and the script that pre-translates the site (scripts/build-translations.mjs).
// Plain TypeScript with no imports, so Node can run it directly.

export type Lang = "mn" | "en" | "zh-CN";
export const TARGET_LANGS: Exclude<Lang, "mn">[] = ["en", "zh-CN"];

export const HAS_CYRILLIC = /[Ѐ-ӿ]/;

const ENDPOINT = "https://translate.googleapis.com/translate_a/t?client=gtx&sl=mn&format=text&tl=";

// ---- proper names are transliterated, not translated ----
// Machine translation turns names into words ("Дархан" -> "Blacksmith"), so before a text is sent,
// its proper names are written in Latin letters, which the translator leaves alone.

const LATIN: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "ye", ё: "yo", ж: "j", з: "z", и: "i", й: "i", к: "k", л: "l",
  м: "m", н: "n", о: "o", ө: "u", п: "p", р: "r", с: "s", т: "t", у: "u", ү: "u", ф: "f", х: "kh", ц: "ts",
  ч: "ch", ш: "sh", щ: "sh", ъ: "", ы: "y", ь: "i", э: "e", ю: "yu", я: "ya",
};

export function transliterate(text: string) {
  const latin = text.replace(/[А-ЯЁӨҮа-яёөү]/g, (ch) => {
    const lower = ch.toLowerCase();
    const l = LATIN[lower] ?? ch;
    return ch === lower ? l : l.charAt(0).toUpperCase() + l.slice(1);
  });
  // A name written in capitals ("ХОВД") stays in capitals ("KHOVD", not "KhOVD")
  return /[А-ЯЁӨҮ]{2}/.test(text) && text === text.toUpperCase() ? latin.toUpperCase() : latin;
}

// Names that are transliterated wherever they appear, even at the start of a sentence
const PLACE_NAMES = [
  "Бор-Өндөр", "Багануур", "Хөтөл", "Дархан", "Тавантолгой", "Эрдэнэт", "Эмээлт", "Багахангай", "Налайх",
  "Улаанбаатар", "Хэнтий", "Завхан", "Дорноговь", "Өмнөговь", "Дундговь", "Говьсүмбэр", "Говь-Алтай", "Төв",
  "Булган", "Сэлэнгэ", "Дорнод", "Сүхбаатар", "Баян-Өлгий", "Ховд", "Увс", "Хөвсгөл", "Архангай", "Өвөрхангай",
  "Баянхонгор", "Орхон", "Дархан-Уул", "Сайншанд", "Замын-Үүд", "Чойр", "Юнион",
];
// Capitalised words that are not names: state names with an established translation (Mongolia, the
// State Great Khural…) and job titles, which Mongolian also capitalises ("Гүйцэтгэх захирал")
const TRANSLATE_ANYWAY = new Set([
  "Монгол", "Монголын", "Монголд", "Улс", "Улсын", "Улсад", "Их", "Хурал", "Хурлын", "Засгийн", "Ерөнхий",
  "Үндэсний", "Хятад", "Хятадын", "Солонгос",
  "Гүйцэтгэх", "Захирал", "Ерөнхийлөгч", "Ерөнхийлөгчийн", "Сайд", "Дарга", "Орлогч", "Гишүүн", "Зөвлөх",
  "Тэргүүн", "Профессор", "Доктор", "Менежер", "Нарийн", "Зохицуулагч",
]);

const WORD = "[А-ЯЁӨҮ][а-яёөү]+(?:-[А-ЯЁӨҮа-яёөү][а-яёөү]*)?";
// Case-insensitive so headings in capitals ("ХОВД ҮТП") are caught too
const PLACE_RE = new RegExp(`(^|[^А-ЯЁӨҮа-яёөү-])((?:${PLACE_NAMES.join("|")})[А-ЯЁӨҮа-яёөү]*)`, "gi");
const INITIAL_NAME_RE = /\b([А-ЯЁӨҮ]\.\s?[А-ЯЁӨҮ][а-яёөү]+)/g; // С.Ганбаатар
const QUOTED_RE = /([“"«])([А-ЯЁӨҮ][^“”"«»]{1,40}?)([”"»])/g; // “Эрдэнэс Монгол”
const MID_SENTENCE_RE = new RegExp(`([^.!?:;\\n(\\s]\\s+)((?:${WORD})(?:\\s+${WORD})*)`, "g");

function protectNames(text: string) {
  return text
    .replace(INITIAL_NAME_RE, (m) => transliterate(m))
    .replace(QUOTED_RE, (m, open, inner, close) => open + transliterate(inner) + close)
    .replace(PLACE_RE, (m, before, name) => before + transliterate(name))
    .replace(MID_SENTENCE_RE, (m, before, names: string) => {
      const words = names.split(/\s+/);
      if (words.every((w) => TRANSLATE_ANYWAY.has(w))) return m;
      return before + words.map((w) => (TRANSLATE_ANYWAY.has(w) ? w : transliterate(w))).join(" ");
    });
}

// What actually goes to the translator: names in Latin letters, ҮТП as its English abbreviation
function prepare(text: string) {
  return protectNames(text.replace(/МҮТПНХ/g, "MIPA")).replace(/ҮТП/g, "ITP");
}

// Fixes to recurring machine-translation mistakes in this site's vocabulary
export function finish(lang: Lang, text: string) {
  // The association's abbreviation МҮТПНХ is MIPA in every language (it was coming back as
  // "MITPNKH", or in Chinese as MIT)
  text = text
    .replace(/\s*\|?\s*(MITPNKH|麻省理工学院)\s*$/, " | MIPA")
    .replace(/MITPNKH?|MUTPNH|麻省理工学院/g, "MIPA");
  if (lang === "en") return text.replace(/\bUTP\b/g, "ITP");
  // "Парк" here is an industrial park (园区), not a public park (公园); ҮТП is 工业技术园区
  if (lang === "zh-CN") return text.replace(/公园/g, "园区").replace(/\b[UI]TP\b/g, "工业技术园区");
  return text;
}

// Translates texts in batches sent in parallel. onBatch gets each batch's results as soon as it
// arrives, so a page can show them without waiting for the slowest request.
export async function translateTexts(
  lang: Exclude<Lang, "mn">,
  texts: string[],
  { batchChars = 1500, concurrency = 8, onBatch }: { batchChars?: number; concurrency?: number; onBatch?: (r: Map<string, string>) => void } = {}
): Promise<Map<string, string>> {
  const results = new Map<string, string>();
  const prepared = new Map(texts.map((t) => [t, prepare(t)]));
  const direct = new Map<string, string>();
  for (const [src, text] of prepared) if (!HAS_CYRILLIC.test(text)) direct.set(src, text); // only names: nothing to translate
  if (direct.size) {
    direct.forEach((v, k) => results.set(k, v));
    onBatch?.(direct);
  }

  const batches: string[][] = [[]];
  let size = 0;
  for (const t of texts.filter((t) => !direct.has(t))) {
    if (size + t.length > batchChars && batches[batches.length - 1].length) {
      batches.push([]);
      size = 0;
    }
    batches[batches.length - 1].push(t);
    size += t.length;
  }

  const queue = batches.filter((b) => b.length);
  const worker = async () => {
    for (let batch = queue.shift(); batch; batch = queue.shift()) {
      const body = new URLSearchParams();
      batch.forEach((src) => body.append("q", prepared.get(src)!));
      try {
        const res = await fetch(ENDPOINT + lang, { method: "POST", body });
        const out: unknown = await res.json();
        if (!Array.isArray(out)) continue;
        const got = new Map<string, string>();
        batch.forEach((src, i) => {
          const tr = out[i];
          const text = Array.isArray(tr) ? tr[0] : tr;
          if (typeof text === "string") got.set(src, finish(lang, text));
        });
        got.forEach((v, k) => results.set(k, v));
        onBatch?.(got);
      } catch {
        // Network trouble: these texts stay untranslated this time
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, worker));
  return results;
}

// Pre-built translations live in public/i18n/<lang>/<file>.json: one per page plus "common" for
// text shared by every page (menu, footer).
export function dictionaryFile(route: string) {
  return route === "/" ? "index" : route.replace(/^\//, "").replace(/\//g, "__");
}
