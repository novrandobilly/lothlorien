import type { Purchase } from "@/components/retention/lost-value";

/** Everything here runs in the owner's browser. The file is never sent anywhere. */

export type Cell = string | number | boolean | Date | null;

export interface SheetTable {
  headers: string[];
  rows: Cell[][];
}

export interface ColumnChoice {
  customer: number;
  date: number;
  amount: number;
}

export type ColumnId = keyof ColumnChoice;

const DAY_MS = 24 * 60 * 60 * 1000;

export class UnreadableFileError extends Error {}

/** Reads the first sheet of an .xlsx file or a .csv file into a header row and data rows. */
export async function readTable(file: File): Promise<SheetTable> {
  const name = file.name.toLowerCase();
  let rows: Cell[][];

  if (name.endsWith(".csv") || name.endsWith(".txt") || file.type === "text/csv") {
    const { default: Papa } = await import("papaparse");
    const text = await file.text();
    rows = Papa.parse<string[]>(text, { skipEmptyLines: "greedy" }).data;
  } else if (name.endsWith(".xlsx")) {
    const { readSheet } = await import("read-excel-file/browser");
    rows = (await readSheet(file)) as Cell[][];
  } else {
    throw new UnreadableFileError(file.name);
  }

  // The header is the first row with at least two filled cells; titles above it are skipped.
  const headerIndex = rows.findIndex((row) => row.filter((cell) => cellText(cell) !== "").length >= 2);
  if (headerIndex === -1) throw new UnreadableFileError(file.name);

  const width = Math.max(...rows.slice(headerIndex, headerIndex + 50).map((row) => row.length));
  const headers = Array.from({ length: width }, (_, index) => cellText(rows[headerIndex][index] ?? null));
  return { headers, rows: rows.slice(headerIndex + 1) };
}

function cellText(cell: Cell | undefined): string {
  if (cell === null || cell === undefined) return "";
  if (cell instanceof Date) return cell.toISOString();
  return String(cell).trim();
}

const COLUMN_WORDS: Record<ColumnId, string[]> = {
  customer: ["nama", "name", "customer", "pelanggan", "konsumen", "klien", "client", "member", "pembeli", "buyer", "pasien", "murid", "siswa", "peserta", "toko"],
  date: ["tanggal", "tgl", "date", "waktu", "time", "hari", "periode"],
  amount: ["nominal", "total", "jumlah", "amount", "harga", "bayar", "pembayaran", "omzet", "omset", "rupiah", "price", "nilai", "grand", "subtotal", "rp"],
};

/** Any one of these can tell customers apart, in this order of preference. */
/** Headers that count items, not money, even when they also say "jumlah" or "total". */
const QUANTITY_WORDS = ["qty", "quantity", "kuantitas", "pcs", "unit", "item", "barang", "porsi"];

/** Headers that name something other than the buyer, such as "Nama Produk" or "Nama Kasir". */
const NOT_BUYER_WORDS = ["produk", "product", "barang", "item", "menu", "kasir", "cashier", "staff", "karyawan", "sales"];

const IDENTIFIER_WORDS = [
  COLUMN_WORDS.customer,
  ["hp", "phone", "telp", "telepon", "wa", "whatsapp", "nomor", "no. hp", "mobile"],
  ["email", "e-mail", "surel"],
];

const SAMPLE_ROWS = 50;
const MIN_FIT = 0.6;
/**
 * A column found only by its contents must name many different people. A handful of values
 * repeated over many rows, such as ATM or Transfer in a bank statement, are kinds of transaction.
 */
const MIN_DISTINCT_SHARE = 0.02;
const MIN_DISTINCT = 10;

/** Share of the first rows whose cell in this column reads as a value. */
function fit(table: SheetTable, column: number, reads: (cell: Cell) => unknown): number {
  const sample = table.rows.slice(0, SAMPLE_ROWS).filter((row) => cellText(row[column] ?? null) !== "");
  if (!sample.length) return 0;
  return sample.filter((row) => reads(row[column] ?? null) !== null).length / sample.length;
}

function looksLikeIdentifier(cell: Cell): string | null {
  const text = cellText(cell);
  return text && !/^[\d\s.,-]+$/.test(text) ? text : null;
}

/**
 * Finds the identifier, date and amount columns: first from the header words,
 * then from what the cells hold, so a file with odd headers still reads. -1 when nothing fits.
 */
export function guessColumns(table: SheetTable): ColumnChoice {
  const lower = table.headers.map((header) => header.toLowerCase());
  const columns = lower.map((_, index) => index);
  // Words are tried in order, so "Total" wins over an earlier "Jumlah" column.
  const byWords = (words: string[], taken: number[], skip: string[] = []) => {
    for (const word of words) {
      const found = columns.find(
        (index) =>
          !taken.includes(index) && lower[index].includes(word) && !skip.some((other) => lower[index].includes(other)),
      );
      if (found !== undefined) return found;
    }
    return -1;
  };
  const byContent = (reads: (cell: Cell) => unknown, taken: number[]) => {
    const scored = columns
      .filter((index) => !taken.includes(index))
      .map((index) => ({ index, score: fit(table, index, reads) }))
      .sort((a, b) => b.score - a.score);
    return scored[0] && scored[0].score >= MIN_FIT ? scored[0].index : -1;
  };

  let date = byWords(COLUMN_WORDS.date, []);
  if (date === -1 || fit(table, date, parseDate) < MIN_FIT) date = byContent(parseDate, []);

  let amount = byWords(COLUMN_WORDS.amount, [date], QUANTITY_WORDS);
  if (amount === -1 || fit(table, amount, parseAmount) < MIN_FIT) amount = byContent(parseAmount, [date]);

  let customer = -1;
  for (const words of IDENTIFIER_WORDS) {
    customer = byWords(words, [date, amount], NOT_BUYER_WORDS);
    if (customer !== -1) break;
  }
  if (customer === -1) {
    const candidate = byContent(looksLikeIdentifier, [date, amount]);
    if (candidate !== -1 && namesManyPeople(table, candidate)) customer = candidate;
  }

  return { customer, date, amount };
}

function namesManyPeople(table: SheetTable, column: number): boolean {
  const values = table.rows.map((row) => cellText(row[column] ?? null).toLowerCase()).filter(Boolean);
  const distinct = new Set(values).size;
  return distinct >= MIN_DISTINCT && distinct / values.length >= MIN_DISTINCT_SHARE;
}

/** The first filled value in a column, shown to the owner as an example. */
export function exampleValue(table: SheetTable, column: number): string {
  const row = table.rows.find((candidate) => cellText(candidate[column] ?? null) !== "");
  if (!row) return "";
  const cell = row[column] ?? null;
  return cell instanceof Date ? cell.toISOString().slice(0, 10) : cellText(cell);
}

const MONTHS: Record<string, number> = {
  jan: 0, januari: 0, january: 0,
  feb: 1, februari: 1, february: 1, peb: 1,
  mar: 2, maret: 2, march: 2,
  apr: 3, april: 3,
  mei: 4, may: 4,
  jun: 5, juni: 5, june: 5,
  jul: 6, juli: 6, july: 6,
  agu: 7, agt: 7, ags: 7, agustus: 7, aug: 7, august: 7,
  sep: 8, sept: 8, september: 8,
  okt: 9, oktober: 9, oct: 9, october: 9,
  nov: 10, november: 10, nop: 10,
  des: 11, desember: 11, dec: 11, december: 11,
};

function makeDate(year: number, month: number, day: number): Date | null {
  const fullYear = year < 100 ? 2000 + year : year;
  const date = new Date(Date.UTC(fullYear, month, day));
  const isReal = date.getUTCMonth() === month && date.getUTCDate() === day;
  return isReal && fullYear > 1990 && fullYear < 2100 ? date : null;
}

/** Reads the date formats owners use: real dates, Excel day numbers, 31/12/2026, 2026-12-31, 31 Des 2026. */
export function parseDate(cell: Cell): Date | null {
  if (cell instanceof Date) return Number.isNaN(cell.getTime()) ? null : cell;
  if (typeof cell === "number") {
    // An Excel day number, counted from 30 December 1899.
    return cell > 20000 && cell < 80000 ? new Date(Date.UTC(1899, 11, 30) + Math.floor(cell) * DAY_MS) : null;
  }
  if (typeof cell !== "string") return null;
  const text = cell.trim().toLowerCase();

  const iso = text.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
  if (iso) return makeDate(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));

  const numeric = text.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/);
  if (numeric) {
    const [first, second, year] = [Number(numeric[1]), Number(numeric[2]), Number(numeric[3])];
    // Day first, as in Indonesia, unless that cannot be a month.
    return second > 12 ? makeDate(year, first - 1, second) : makeDate(year, second - 1, first);
  }

  const dayMonth = text.match(/^(\d{1,2})[\s-]+([a-z]+)\.?[\s-,]+(\d{2,4})/);
  if (dayMonth && dayMonth[2] in MONTHS) return makeDate(Number(dayMonth[3]), MONTHS[dayMonth[2]], Number(dayMonth[1]));

  const monthDay = text.match(/^([a-z]+)\.?\s+(\d{1,2}),?\s+(\d{2,4})/);
  if (monthDay && monthDay[1] in MONTHS) return makeDate(Number(monthDay[3]), MONTHS[monthDay[1]], Number(monthDay[2]));

  return null;
}

/** Reads amounts such as 150000, "Rp 150.000", "150,000.00" or "1.250.000,50". */
export function parseAmount(cell: Cell): number | null {
  if (typeof cell === "number") return cell > 0 ? Math.round(cell) : null;
  if (typeof cell !== "string") return null;
  const text = cell.replace(/[^\d.,]/g, "");
  if (!/\d/.test(text)) return null;

  const lastDot = text.lastIndexOf(".");
  const lastComma = text.lastIndexOf(",");
  let normalized: string;
  if (lastDot !== -1 && lastComma !== -1) {
    // Both appear: the later one is the decimal mark.
    normalized = lastDot > lastComma ? text.replace(/,/g, "") : text.replace(/\./g, "").replace(",", ".");
  } else {
    const mark = lastDot !== -1 ? "." : lastComma !== -1 ? "," : null;
    const groups = mark ? text.split(mark) : [text];
    // A single mark followed by three digits groups thousands; otherwise it marks decimals.
    const isThousands = mark !== null && (groups.length > 2 || groups[groups.length - 1].length === 3);
    normalized = mark === null ? text : isThousands ? groups.join("") : groups.join(".");
  }

  const amount = Math.round(Number(normalized));
  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

/** Turns the rows into purchases. Rows without a name, date or amount are skipped, not fatal. */
export function toPurchases(table: SheetTable, columns: ColumnChoice): { purchases: Purchase[]; skipped: number } {
  const purchases: Purchase[] = [];
  let skipped = 0;
  for (const row of table.rows) {
    const customer = cellText(row[columns.customer] ?? null);
    const date = parseDate(row[columns.date] ?? null);
    const amount = parseAmount(row[columns.amount] ?? null);
    if (customer && date && amount) purchases.push({ customer, date, amount });
    else skipped += 1;
  }
  return { purchases, skipped };
}
