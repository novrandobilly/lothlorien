import type { Locale, Localized } from "@/lib/i18n";
import type { Purchase } from "./lost-value";

/**
 * A year of made-up sales for a small cake shop, used by the demo and the calculator's sample file.
 * Every name and number is invented. The rows are generated from a fixed seed so the server and
 * the browser always produce the same file.
 */
export interface SampleSale extends Purchase {
  product: string;
}

const LAST_DAY = Date.UTC(2026, 11, 15);
const DAY_MS = 24 * 60 * 60 * 1000;
const YEAR_DAYS = 365;

const NAMES = [
  "Rina Wijaya", "Budi Santoso", "Sari Lestari", "Dewi Anggraini", "Andi Pratama", "Maya Kusuma",
  "Hendra Gunawan", "Lina Marlina", "Agus Setiawan", "Fitri Handayani", "Rudi Hartono", "Nia Rahmawati",
  "Joko Susilo", "Ayu Puspita", "Dimas Saputra", "Wulan Sari", "Eko Prasetyo", "Indah Permata",
  "Bayu Nugroho", "Citra Dewanti", "Fajar Ramadhan", "Gita Savitri", "Hadi Purnomo", "Intan Ayu",
  "Kevin Halim", "Lusi Oktaviani", "Made Suarta", "Nadia Putri", "Oki Firmansyah", "Putri Ramadhani",
  "Rizky Maulana", "Siska Amelia", "Tono Wibowo", "Umi Kalsum", "Vina Melati", "Wahyu Hidayat",
  "Yanti Susanti", "Zaki Mubarak", "Bu Ratna", "Pak Darmawan",
];

const PRODUCTS: Localized<string[]> = {
  en: ["Pandan chiffon", "Brownies", "Layer cake", "Milk bread", "Pineapple tarts", "Birthday cake"],
  id: ["Bolu pandan", "Brownies", "Kue lapis", "Roti sobek", "Nastar", "Kue ulang tahun"],
};
const PRICES = [65000, 85000, 120000, 45000, 150000, 350000];

const HEADERS: Localized<string[]> = {
  en: ["Date", "Customer", "Product", "Qty", "Total", "Cashier"],
  id: ["Tanggal", "Nama Customer", "Produk", "Jumlah", "Total", "Kasir"],
};
const CASHIERS = ["Ani", "Dodi", "Ani", "Mira"];

/** Days between purchases, from weekly regulars to customers who come every two months. */
const RHYTHMS = [7, 10, 14, 21, 30, 45, 60];

/** Product indexes that fit a rhythm: bread every week, tarts every month, a birthday cake rarely. */
function productsFor(rhythm: number): number[] {
  if (rhythm <= 14) return [0, 1, 3];
  if (rhythm <= 30) return [0, 1, 2, 4];
  return [2, 4, 5];
}

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generate(locale: Locale): SampleSale[] {
  const random = seeded(42);
  const pick = <T,>(items: T[]) => items[Math.floor(random() * items.length)];
  const sales: SampleSale[] = [];

  NAMES.forEach((name) => {
    const rhythm = pick(RHYTHMS);
    const fitting = productsFor(rhythm);
    const favorite = pick(fitting);
    // About half still buy, a quarter are running late, a quarter have stopped.
    const roll = random();
    const quietDays = roll < 0.55 ? random() * rhythm : roll < 0.78 ? rhythm * (1.6 + random()) : rhythm * (3.5 + random() * 4);
    // Walk back from the last purchase, so how long each customer has been quiet is exactly as rolled.
    // Leave room for at least three purchases, so every customer has a rhythm of their own.
    let day = YEAR_DAYS - Math.round(Math.min(quietDays, YEAR_DAYS - rhythm * 3.6));

    while (day >= 0) {
      const product = random() < 0.75 ? favorite : pick(fitting);
      const quantity = random() < 0.85 ? 1 : 2;
      sales.push({
        customer: name,
        date: new Date(LAST_DAY - (YEAR_DAYS - day) * DAY_MS),
        amount: PRICES[product] * quantity,
        product: PRODUCTS[locale][product],
      });
      day -= Math.max(1, Math.round(rhythm * (0.8 + random() * 0.4)));
    }
  });

  return sales.sort((a, b) => a.date.getTime() - b.date.getTime());
}

const cache: Partial<Record<Locale, SampleSale[]>> = {};

export function sampleSales(locale: Locale): SampleSale[] {
  return (cache[locale] ??= generate(locale));
}

function csvDate(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(date.getUTCDate())}/${pad(date.getUTCMonth() + 1)}/${date.getUTCFullYear()}`;
}

/** The same sales as a CSV, with one extra column the calculator ignores, as a real export would have. */
export function sampleSalesCsv(locale: Locale): string {
  const random = seeded(7);
  const rows = sampleSales(locale).map((sale) => {
    const quantity = sale.amount / PRICES[PRODUCTS[locale].indexOf(sale.product)];
    return [csvDate(sale.date), sale.customer, sale.product, quantity, sale.amount, CASHIERS[Math.floor(random() * CASHIERS.length)]];
  });
  return [HEADERS[locale], ...rows].map((row) => row.join(",")).join("\n");
}
