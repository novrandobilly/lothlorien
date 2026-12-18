import type { CustomerStatus } from "@/components/retention/lost-value";
import type { Localized } from "@/lib/i18n";
import type { ColumnId } from "../read-file";

export interface LostCustomerCheckCopy {
  eyebrow: string;
  title: string;
  privacyTitle: string;
  privacyBody: string;
  choose: string;
  chooseHint: string;
  reading: string;
  sample: string;
  unreadable: string;
  columnsTitle: string;
  columns: Record<ColumnId, string>;
  pickColumn: string;
  needColumns: string;
  noRows: string;
  usedRows: (used: string, total: string, file: string) => string;
  asOf: (date: string) => string;
  statusHint: string;
  statuses: Record<CustomerStatus, string>;
  lostTitle: string;
  lostExplain: (customers: string) => string;
  returnTitle: string;
  returnExplain: (customers: string) => string;
  topTitle: string;
  topHint: string;
  perYear: string;
  daysGone: (days: string) => string;
  growthNote: string;
  estimateNote: string;
  ctaTitle: string;
  /** Carries the totals only. Customer names never leave the browser. */
  auditMessage: (late: string, lost: string, gone: string) => string;
  another: string;
}

export const lostCustomerCheckCopy: Localized<LostCustomerCheckCopy> = {
  en: {
    eyebrow: "Lost Customer Check",
    title: "See who stopped buying, straight from your sales file.",
    privacyTitle: "Your file stays on your device.",
    privacyBody:
      "This browser reads it, and nothing else. Nothing is uploaded to Envien Studio, and we never ask for your business data.",
    choose: "Choose an Excel or CSV file",
    chooseHint: "Messy or partial is fine. Each row needs a customer, a date and an amount.",
    reading: "Reading your file",
    sample: "Download a sample file",
    unreadable: "We could not read this file yet. Try an .xlsx or .csv file.",
    columnsTitle: "Columns we used",
    columns: { customer: "Customer name or number", date: "Date", amount: "Amount" },
    pickColumn: "Choose a column",
    needColumns: "Pick the three columns above and the result appears.",
    noRows: "No row has a customer, a date and an amount together yet. Check the columns above.",
    usedRows: (used, total, file) => `Read ${used} of ${total} rows in ${file}.`,
    asOf: (date) => `Counted up to the last date in the file, ${date}.`,
    statusHint: "Each customer is measured against their own buying rhythm.",
    statuses: { active: "Still buying", late: "Running late", lost: "Stopped" },
    lostTitle: "Gone so far",
    lostExplain: (customers) => `What ${customers} late and stopped customers would have spent by now, at their usual rhythm.`,
    returnTitle: "In a year, if some come back",
    returnExplain: (customers) => `${customers} of them back, buying the way they used to.`,
    topTitle: "Start with these",
    topHint: "Biggest yearly value first.",
    perYear: "a year",
    daysGone: (days) => `last bought ${days} days ago`,
    growthNote:
      "This is from this one file. With your full records and a greeting every week, the list grows, and so does what comes back.",
    estimateNote: "An estimate from your own data, not a promise.",
    ctaTitle: "Want help bringing them back? We prepare the messages, you approve.",
    auditMessage: (late, lost, gone) =>
      `Hi Envien Studio, I ran the lost customer check: ${late} customers running late, ${lost} stopped, about ${gone} gone so far. I would like help bringing them back.`,
    another: "Check another file",
  },
  id: {
    eyebrow: "Cek Customer Hilang",
    title: "Lihat siapa yang berhenti beli, langsung dari file penjualan Anda.",
    privacyTitle: "File Anda tetap di perangkat Anda.",
    privacyBody:
      "File hanya dibaca oleh browser ini. Tidak ada yang dikirim ke Envien Studio, dan kami tidak meminta data bisnis Anda.",
    choose: "Pilih file Excel atau CSV",
    chooseHint: "Berantakan atau sebagian saja tidak apa-apa. Tiap baris cukup berisi customer, tanggal, dan nominal.",
    reading: "Membaca file Anda",
    sample: "Unduh contoh file",
    unreadable: "File ini belum bisa dibaca. Coba file .xlsx atau .csv.",
    columnsTitle: "Kolom yang dipakai",
    columns: { customer: "Nama atau nomor customer", date: "Tanggal", amount: "Nominal" },
    pickColumn: "Pilih kolom",
    needColumns: "Pilih tiga kolom di atas, lalu hasilnya muncul.",
    noRows: "Belum ada baris yang berisi customer, tanggal, dan nominal sekaligus. Cek pilihan kolom di atas.",
    usedRows: (used, total, file) => `${used} dari ${total} baris di ${file} terbaca.`,
    asOf: (date) => `Dihitung sampai tanggal terakhir di file, ${date}.`,
    statusHint: "Tiap customer diukur dari ritme belinya sendiri.",
    statuses: { active: "Masih rutin", late: "Mulai telat", lost: "Berhenti" },
    lostTitle: "Yang hilang selama ini",
    lostExplain: (customers) => `Belanja ${customers} customer yang telat dan berhenti, kalau mereka tetap beli seperti biasa.`,
    returnTitle: "Setahun, kalau sebagian balik",
    returnExplain: (customers) => `${customers} dari mereka balik dan belanja seperti dulu.`,
    topTitle: "Mulai dari mereka",
    topHint: "Urut dari nilai setahun terbesar.",
    perYear: "setahun",
    daysGone: (days) => `terakhir beli ${days} hari lalu`,
    growthNote:
      "Ini baru dari satu file. Dengan data lengkap dan sapaan rutin tiap minggu, daftarnya makin panjang dan yang balik makin banyak.",
    estimateNote: "Perkiraan dari data Anda sendiri, bukan janji hasil.",
    ctaTitle: "Mau dibantu membawa mereka balik? Kami siapkan pesannya, Anda tinggal setujui.",
    auditMessage: (late, lost, gone) =>
      `Halo Envien Studio, saya sudah coba Cek Customer Hilang: ${late} customer mulai telat, ${lost} berhenti, kira-kira ${gone} yang hilang. Saya mau dibantu membawa mereka balik.`,
    another: "Cek file lain",
  },
};

/** Sample rows for the downloadable file. Every name and number is made up. */
export const SAMPLE_CSV: Localized = {
  en: [
    "Date,Customer,Product,Total",
    "05/01/2026,Rina,Class A,500000",
    "02/04/2026,Rina,Class B,500000",
    "01/07/2026,Rina,Class C,550000",
    "10/01/2026,Budi,Class A,500000",
    "12/02/2026,Budi,Class A,500000",
    "15/03/2026,Budi,Class B,500000",
    "14/04/2026,Budi,Class B,500000",
    "20/01/2026,Sari,Private,750000",
    "18/02/2026,Sari,Private,750000",
    "20/03/2026,Sari,Private,750000",
    "22/04/2026,Sari,Private,750000",
    "21/05/2026,Sari,Private,750000",
    "19/06/2026,Sari,Private,750000",
    "18/07/2026,Sari,Private,750000",
    "18/08/2026,Sari,Private,750000",
    "17/09/2026,Sari,Private,750000",
    "16/10/2026,Sari,Private,750000",
    "15/11/2026,Sari,Private,750000",
    "15/12/2026,Sari,Private,750000",
    "03/06/2026,Dewi,Class A,500000",
    "01/09/2026,Dewi,Class B,500000",
    "01/12/2026,Dewi,Class C,550000",
  ].join("\n"),
  id: [
    "Tanggal,Nama Customer,Produk,Total",
    "05/01/2026,Rina,Kelas A,500000",
    "02/04/2026,Rina,Kelas B,500000",
    "01/07/2026,Rina,Kelas C,550000",
    "10/01/2026,Budi,Kelas A,500000",
    "12/02/2026,Budi,Kelas A,500000",
    "15/03/2026,Budi,Kelas B,500000",
    "14/04/2026,Budi,Kelas B,500000",
    "20/01/2026,Sari,Privat,750000",
    "18/02/2026,Sari,Privat,750000",
    "20/03/2026,Sari,Privat,750000",
    "22/04/2026,Sari,Privat,750000",
    "21/05/2026,Sari,Privat,750000",
    "19/06/2026,Sari,Privat,750000",
    "18/07/2026,Sari,Privat,750000",
    "18/08/2026,Sari,Privat,750000",
    "17/09/2026,Sari,Privat,750000",
    "16/10/2026,Sari,Privat,750000",
    "15/11/2026,Sari,Privat,750000",
    "15/12/2026,Sari,Privat,750000",
    "03/06/2026,Dewi,Kelas A,500000",
    "01/09/2026,Dewi,Kelas B,500000",
    "01/12/2026,Dewi,Kelas C,550000",
  ].join("\n"),
};

export const SAMPLE_FILE_NAME: Localized = {
  en: "sample-sales.csv",
  id: "contoh-penjualan.csv",
};
