import type { CustomerStatus } from "@/components/retention/lost-value";
import type { Localized } from "@/lib/i18n";
import type { ColumnId } from "../read-file";

export interface LostCustomerCheckCopy {
  title: string;
  intro: string;
  needsTitle: string;
  needs: Record<ColumnId, { label: string; detail: string }>;
  ignored: string;
  privacy: string;
  choose: string;
  chooseHint: string;
  reading: string;
  sample: string;
  unreadable: string;
  reset: string;
  usedRows: (used: string, total: string, asOf: string) => string;
  missing: (columns: string) => string;
  missingHint: string;
  missingCustomer: string;
  noRows: string;
  columnsTitle: string;
  columnsHead: { need: string; column: string; example: string };
  notFound: string;
  statuses: Record<CustomerStatus, string>;
  summary: (count: number, customers: string) => string;
  potential: (amount: string) => string;
  lostSoFar: (amount: string) => string;
  allActive: string;
  tableTitle: string;
  tableHead: { customer: string; status: string; lastBought: string; rhythm: string; potential: string };
  daysAgo: (days: string) => string;
  everyDays: (days: string) => string;
  activeNote: (count: number, customers: string) => string;
  moreRows: (shown: string, total: string) => string;
  growthNote: string;
  estimateNote: string;
  ctaTitle: string;
  /** Carries the totals only. Customer names never leave the browser. */
  auditMessage: (late: string, lost: string, gone: string) => string;
}

export const lostCustomerCheckCopy: Localized<LostCustomerCheckCopy> = {
  en: {
    title: "Lost customer calculator",
    intro: "Upload a sales file. See who stopped buying and what they could bring back.",
    needsTitle: "Your file needs only three things",
    needs: {
      customer: { label: "Who bought", detail: "A name, phone number or email. Any one is enough." },
      date: { label: "When", detail: "The date of each purchase." },
      amount: { label: "How much", detail: "The amount of each purchase." },
    },
    ignored: "Every other column is ignored.",
    privacy: "The file is read in this browser only. Nothing is sent to Envien Studio.",
    choose: "Choose an Excel or CSV file",
    chooseHint: "Or drop it here. Messy or partial is fine.",
    reading: "Reading your file",
    sample: "Download a sample file",
    unreadable: "We could not read this file yet. Try an .xlsx or .csv file.",
    reset: "Reset",
    usedRows: (used, total, asOf) => `${used} of ${total} rows read, up to ${asOf}.`,
    missing: (columns) => `We could not find the ${columns} column yet.`,
    missingHint: "Give it a plain heading, such as Name, Date or Total, and upload again.",
    missingCustomer:
      "This file looks like a list of transactions without customer names. Add a column with a name, phone number or email for each purchase, then upload again.",
    noRows: "No row has who, when and how much together yet. Check the file and upload again.",
    columnsTitle: "What we used from your file",
    columnsHead: { need: "We need", column: "Your column", example: "First value" },
    notFound: "Not found",
    statuses: { active: "Still buying", late: "Running late", lost: "Stopped" },
    summary: (count, customers) =>
      count === 1
        ? "1 customer has not bought for a while and is worth a greeting."
        : `${customers} customers have not bought for a while and are worth a greeting.`,
    potential: (amount) => `If they come back and buy as they used to, that is about ${amount} a year.`,
    lostSoFar: (amount) => `While they were away, about ${amount} did not come in.`,
    allActive: "Every customer in this file is still buying at their usual rhythm. Good news.",
    tableTitle: "Customers to greet again",
    tableHead: {
      customer: "Customer",
      status: "Status",
      lastBought: "Last bought",
      rhythm: "Usually buys every",
      potential: "A year, if they return",
    },
    daysAgo: (days) => `${days} days ago`,
    everyDays: (days) => `${days} days`,
    activeNote: (count, customers) =>
      count === 1
        ? "1 other customer is still buying, so they are not on this list."
        : `${customers} other customers are still buying, so they are not on this list.`,
    moreRows: (shown, total) => `Showing the top ${shown} of ${total}.`,
    growthNote:
      "This is from one file. With your full records and a greeting every week, the list grows, and so does what comes back.",
    estimateNote: "An estimate from your own data, not a promise.",
    ctaTitle: "Want help bringing them back? We prepare the messages, you approve.",
    auditMessage: (late, lost, gone) =>
      `Hi Envien Studio, I used the lost customer calculator: ${late} customers running late, ${lost} stopped, about ${gone} gone so far. I would like help bringing them back.`,
  },
  id: {
    title: "Kalkulator customer hilang",
    intro: "Upload file penjualan. Lihat siapa yang berhenti beli dan berapa yang bisa balik.",
    needsTitle: "File Anda cukup berisi tiga hal",
    needs: {
      customer: { label: "Siapa yang beli", detail: "Nama, nomor HP, atau email. Salah satu saja cukup." },
      date: { label: "Kapan", detail: "Tanggal tiap transaksi." },
      amount: { label: "Berapa", detail: "Nominal tiap transaksi." },
    },
    ignored: "Kolom lain tidak kami pakai.",
    privacy: "File hanya dibaca di browser ini. Tidak ada yang dikirim ke Envien Studio.",
    choose: "Pilih file Excel atau CSV",
    chooseHint: "Atau tarik ke sini. Berantakan atau sebagian saja tidak apa-apa.",
    reading: "Membaca file Anda",
    sample: "Unduh contoh file",
    unreadable: "File ini belum bisa dibaca. Coba file .xlsx atau .csv.",
    reset: "Reset",
    usedRows: (used, total, asOf) => `${used} dari ${total} baris terbaca, sampai ${asOf}.`,
    missing: (columns) => `Kolom ${columns} belum ketemu.`,
    missingHint: "Beri judul kolom yang jelas, misalnya Nama, Tanggal, atau Total, lalu upload lagi.",
    missingCustomer:
      "File ini sepertinya catatan transaksi tanpa nama customer. Tambahkan kolom nama, nomor HP, atau email untuk tiap transaksi, lalu upload lagi.",
    noRows: "Belum ada baris yang berisi siapa, kapan, dan berapa sekaligus. Cek filenya, lalu upload lagi.",
    columnsTitle: "Yang kami pakai dari file Anda",
    columnsHead: { need: "Yang dibutuhkan", column: "Kolom Anda", example: "Isi pertama" },
    notFound: "Belum ketemu",
    statuses: { active: "Masih rutin", late: "Mulai telat", lost: "Berhenti" },
    summary: (_count, customers) => `${customers} customer sudah lama tidak beli dan perlu disapa lagi.`,
    potential: (amount) => `Kalau mereka balik dan beli seperti biasa, potensinya sekitar ${amount} setahun.`,
    lostSoFar: (amount) => `Selama mereka tidak beli, sekitar ${amount} tidak masuk.`,
    allActive: "Semua customer di file ini masih beli sesuai ritmenya. Kabar baik.",
    tableTitle: "Customer yang perlu disapa lagi",
    tableHead: {
      customer: "Customer",
      status: "Status",
      lastBought: "Terakhir beli",
      rhythm: "Biasanya beli tiap",
      potential: "Setahun, kalau balik",
    },
    daysAgo: (days) => `${days} hari lalu`,
    everyDays: (days) => `${days} hari`,
    activeNote: (_count, customers) => `${customers} customer lain masih rutin, jadi tidak masuk daftar.`,
    moreRows: (shown, total) => `Ditampilkan ${shown} teratas dari ${total}.`,
    growthNote:
      "Ini baru dari satu file. Dengan data lengkap dan sapaan rutin tiap minggu, daftarnya makin panjang dan yang balik makin banyak.",
    estimateNote: "Perkiraan dari data Anda sendiri, bukan janji hasil.",
    ctaTitle: "Mau dibantu membawa mereka balik? Kami siapkan pesannya, Anda tinggal setujui.",
    auditMessage: (late, lost, gone) =>
      `Halo Envien Studio, saya sudah pakai kalkulator customer hilang: ${late} customer mulai telat, ${lost} berhenti, kira-kira ${gone} yang hilang. Saya mau dibantu membawa mereka balik.`,
  },
};

export const SAMPLE_FILE_NAME: Localized = {
  en: "sample-sales.csv",
  id: "contoh-penjualan.csv",
};
