const BN = "০১২৩৪৫৬৭৮৯";

const N99 = [
  "",
  "এক",
  "দুই",
  "তিন",
  "চার",
  "পাঁচ",
  "ছয়",
  "সাত",
  "আট",
  "নয়",
  "দশ",
  "এগারো",
  "বারো",
  "তেরো",
  "চৌদ্দ",
  "পনেরো",
  "ষোল",
  "সতেরো",
  "আঠারো",
  "উনিশ",
  "বিশ",
  "একুশ",
  "বাইশ",
  "তেইশ",
  "চব্বিশ",
  "পঁচিশ",
  "ছাব্বিশ",
  "সাতাশ",
  "আঠাশ",
  "উনত্রিশ",
  "ত্রিশ",
  "একত্রিশ",
  "বত্রিশ",
  "তেত্রিশ",
  "চৌত্রিশ",
  "পঁয়ত্রিশ",
  "ছত্রিশ",
  "সাঁইত্রিশ",
  "আটত্রিশ",
  "উনচল্লিশ",
  "চল্লিশ",
  "একচল্লিশ",
  "বিয়াল্লিশ",
  "তেতাল্লিশ",
  "চুয়াল্লিশ",
  "পঁয়তাল্লিশ",
  "ছেচল্লিশ",
  "সাতচল্লিশ",
  "আটচল্লিশ",
  "উনপঞ্চাশ",
  "পঞ্চাশ",
  "একান্ন",
  "বাহান্ন",
  "তিপ্পান্ন",
  "চুয়ান্ন",
  "পঞ্চান্ন",
  "ছাপ্পান্ন",
  "সাতান্ন",
  "আটান্ন",
  "উনষাট",
  "ষাট",
  "একষট্টি",
  "বাষট্টি",
  "তেষট্টি",
  "চৌষট্টি",
  "পঁয়ষট্টি",
  "ছেষট্টি",
  "সাতষট্টি",
  "আটষট্টি",
  "উনসত্তর",
  "সত্তর",
  "একাত্তর",
  "বাহাত্তর",
  "তিয়াত্তর",
  "চুয়াত্তর",
  "পঁচাত্তর",
  "ছিয়াত্তর",
  "সাতাত্তর",
  "আটাত্তর",
  "উনআশি",
  "আশি",
  "একাশি",
  "বিরাশি",
  "তিরাশি",
  "চুরাশি",
  "পঁচাশি",
  "ছিয়াশি",
  "সাতাশি",
  "আটাশি",
  "উননব্বই",
  "নব্বই",
  "একানব্বই",
  "বিরানব্বই",
  "তিরানব্বই",
  "চুরানব্বই",
  "পঁচানব্বই",
  "ছিয়ানব্বই",
  "সাতানব্বই",
  "আটানব্বই",
  "নিরানব্বই",
];

const HUNDREDS = ["", "একশ", "দুইশ", "তিনশ", "চারশ", "পাঁচশ", "ছয়শ", "সাতশ", "আটশ", "নয়শ"];

function under100(n: number): string {
  return N99[n] ?? "";
}

function under1000(n: number): string {
  if (n < 100) return under100(n);
  const h = Math.floor(n / 100);
  const r = n % 100;
  return HUNDREDS[h] + (r ? under100(r) : "");
}

/** Format integer paisa as Bangla taka words. */
export function paisaToWords(paisa: number): string {
  if (!Number.isFinite(paisa)) return "";
  const sign = paisa < 0 ? "ঋণাত্মক " : "";
  let n = Math.abs(Math.round(paisa));
  if (n === 0) return sign + "শূন্য টাকা";
  const poisha = n % 100;
  n = Math.floor(n / 100);
  const parts: string[] = [];
  const crore = Math.floor(n / 1_00_00_000);
  n %= 1_00_00_000;
  const lakh = Math.floor(n / 1_00_000);
  n %= 1_00_000;
  const thousand = Math.floor(n / 1000);
  n %= 1000;
  if (crore) parts.push(under1000(crore) + " কোটি");
  if (lakh) parts.push(under1000(lakh) + " লাখ");
  if (thousand) parts.push(under1000(thousand) + " হাজার");
  if (n) parts.push(under1000(n));
  let out = sign + parts.join(" ") + " টাকা";
  if (poisha) out += " " + under100(poisha) + " পয়সা";
  return out;
}

/** Format paisa as ৳X.XX with Bangla digits. */
export function formatTaka(paisa: number): string {
  if (!Number.isFinite(paisa)) return "৳০";
  const sign = paisa < 0 ? "-" : "";
  const abs = Math.abs(Math.round(paisa));
  const taka = Math.floor(abs / 100);
  const poisha = abs % 100;
  const t = String(taka)
    .split("")
    .map((d) => BN[Number(d)] ?? d)
    .join("");
  if (poisha === 0) return `৳${sign}${t}`;
  const p = String(poisha)
    .padStart(2, "0")
    .split("")
    .map((d) => BN[Number(d)] ?? d)
    .join("");
  return `৳${sign}${t}.${p}`;
}

/** Convert a taka amount (may have decimals) to integer paisa. Keeps poisha. */
export function takaToPaisa(taka: number): number {
  return Math.round(taka * 100);
}

/*
 * Parse a numeric string that may carry Bangla or English digits, e.g.
 * "৫০০", "500", "১৫.৫০". Returns NaN for anything that isn't a number.
 * Used everywhere a user types an amount so Bangla digits never silently
 * become NaN (SSOT blocker #7).
 */
export function parseAmount(input: string): number {
  const bangla = "০১২৩৪৫৬৭৮৯";
  const english = "0123456789";
  let s = "";
  for (const ch of input.trim()) {
    const i = bangla.indexOf(ch);
    if (i >= 0) s += english[i];
    else if (english.includes(ch) || ch === "." || ch === "-") s += ch;
  }
  if (!s || s === "-" || s === ".") return NaN;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}
