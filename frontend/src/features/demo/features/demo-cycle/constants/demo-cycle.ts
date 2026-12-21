import type { CustomerStatus } from "@/components/retention/lost-value";
import type { Localized } from "@/lib/i18n";

export interface DraftInput {
  name: string;
  product: string;
  status: CustomerStatus;
}

export interface DemoCycleCopy {
  badge: string;
  title: string;
  intro: string;
  step: (number: string) => string;
  sales: {
    title: string;
    detail: (rows: string, customers: string) => string;
    head: { date: string; customer: string; product: string; total: string };
    moreRows: (rows: string) => string;
    download: string;
    downloadHint: string;
  };
  check: {
    title: string;
    summary: (customers: string) => string;
    potential: (amount: string) => string;
    counts: (active: string, late: string, lost: string) => string;
    asOf: (date: string) => string;
  };
  messages: {
    title: string;
    detail: string;
    statuses: Record<CustomerStatus, string>;
    meta: (lastBought: string, rhythm: string) => string;
    yearly: (amount: string) => string;
    editLabel: (name: string) => string;
    copy: string;
    copied: string;
    showAll: (count: string) => string;
    draft: (input: DraftInput) => string;
  };
  next: {
    title: string;
    detail: string;
    steps: string[];
    schedule: string;
    calculator: string;
    calculatorNote: string;
    contact: string;
    contactMessage: string;
  };
}

/** "Kak Rina" for most customers; a name that already starts with Pak or Bu stays as it is. */
function greeting(name: string, honorific: string): string {
  return /^(pak|bu|ibu|bapak)\s/i.test(name) ? name : `${honorific}${name.split(" ")[0]}`;
}

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

export const demoCycleCopy: Localized<DemoCycleCopy> = {
  en: {
    badge: "Sample data. Every name and number on this page is made up.",
    title: "Demo: one round of winning customers back",
    intro: "How it works from a sales record to messages ready to send, using a sample cake shop.",
    step: (number) => `Step ${number}`,
    sales: {
      title: "Your sales record",
      detail: (rows, customers) =>
        `A year of sales: ${rows} purchases from ${customers} customers. The kind of record your cashier app or spreadsheet already keeps.`,
      head: { date: "Date", customer: "Customer", product: "Product", total: "Total" },
      moreRows: (rows) => `And ${rows} more rows.`,
      download: "Download this sample file",
      downloadHint: "Try it in the calculator, or use your own file there.",
    },
    check: {
      title: "Who has not bought for a while",
      summary: (customers) => `${customers} customers have gone past their own buying rhythm.`,
      potential: (amount) => `If they come back and buy as they used to, that is about ${amount} a year.`,
      counts: (active, late, lost) => `Still buying: ${active}. Running late: ${late}. Stopped: ${lost}.`,
      asOf: (date) => `Counted up to ${date}, the newest date in the file.`,
    },
    messages: {
      title: "Messages ready to send",
      detail:
        "Each customer gets their own message, about what they usually buy. Read it, change anything, then copy it to WhatsApp. In the real service, the button opens WhatsApp to that customer directly.",
      statuses: { active: "Still buying", late: "Running late", lost: "Stopped" },
      meta: (lastBought, rhythm) => `Last bought ${lastBought} days ago, usually every ${rhythm} days`,
      yearly: (amount) => `${amount} a year if they return`,
      editLabel: (name) => `Message for ${name}`,
      copy: "Copy message",
      copied: "Copied",
      showAll: (count) => `Show all ${count}`,
      draft: ({ name, product, status }) =>
        status === "late"
          ? `Hi ${greeting(name, "")}, how are you? It has been a few weeks. If you feel like ${lowerFirst(product)} again, just reply to this message and we will set one aside for you.`
          : `Hi ${greeting(name, "")}, it has been a while. We hope you are well. We still remember your ${lowerFirst(product)}. Whenever you would like it again, let us know and we will have it ready.`,
    },
    next: {
      title: "Next: let it run on its own",
      detail:
        "You just did one round. Customers come back when it happens every week without fail. That is what we set up for you:",
      steps: [
        "We connect to where you already record sales: your cashier app, online store or Google Sheets.",
        "Every morning, the system checks who has gone past their usual time to buy.",
        "The list and the messages land in a Google Sheet in your own Drive, and you get an email.",
        "You read them, change anything, and send from your own WhatsApp.",
        "Every week, you see who came back and how much they spent.",
      ],
      schedule: "Daily, twice a week or weekly, whatever fits how your customers buy.",
      calculator: "Check my own data",
      calculatorNote: "Your file is read in your browser only.",
      contact: "Set this up for my business",
      contactMessage: "Hi Envien Studio, I tried the demo and would like this set up for my business.",
    },
  },
  id: {
    badge: "Data contoh. Semua nama dan angka di halaman ini fiktif.",
    title: "Demo: satu putaran menyapa customer lama",
    intro: "Cara kerjanya dari catatan penjualan sampai pesan siap dikirim, dengan contoh sebuah toko kue.",
    step: (number) => `Langkah ${number}`,
    sales: {
      title: "Catatan penjualan Anda",
      detail: (rows, customers) =>
        `Penjualan setahun: ${rows} transaksi dari ${customers} customer. Catatan seperti ini biasanya sudah ada di aplikasi kasir atau Excel Anda.`,
      head: { date: "Tanggal", customer: "Customer", product: "Produk", total: "Total" },
      moreRows: (rows) => `Dan ${rows} baris lainnya.`,
      download: "Unduh file contoh ini",
      downloadHint: "Coba di kalkulator, atau pakai file Anda sendiri di sana.",
    },
    check: {
      title: "Siapa yang sudah lama tidak beli",
      summary: (customers) => `${customers} customer sudah lewat dari ritme belinya sendiri.`,
      potential: (amount) => `Kalau mereka balik dan beli seperti biasa, potensinya sekitar ${amount} setahun.`,
      counts: (active, late, lost) => `Masih rutin: ${active}. Mulai telat: ${late}. Berhenti: ${lost}.`,
      asOf: (date) => `Dihitung sampai ${date}, tanggal terbaru di file.`,
    },
    messages: {
      title: "Pesan yang siap dikirim",
      detail:
        "Tiap customer dapat pesannya sendiri, sesuai yang biasa dia beli. Baca, ubah kalau perlu, lalu salin ke WhatsApp. Di layanan aslinya, tombol ini langsung membuka WhatsApp ke customer tersebut.",
      statuses: { active: "Masih rutin", late: "Mulai telat", lost: "Berhenti" },
      meta: (lastBought, rhythm) => `Terakhir beli ${lastBought} hari lalu, biasanya tiap ${rhythm} hari`,
      yearly: (amount) => `${amount} setahun kalau balik`,
      editLabel: (name) => `Pesan untuk ${name}`,
      copy: "Salin pesan",
      copied: "Tersalin",
      showAll: (count) => `Tampilkan semua ${count}`,
      draft: ({ name, product, status }) =>
        status === "late"
          ? `Halo ${greeting(name, "Kak ")}, apa kabar? Sudah beberapa minggu tidak mampir nih. Kalau lagi ingin ${lowerFirst(product)} lagi, balas saja pesan ini ya, nanti kami siapkan.`
          : `Halo ${greeting(name, "Kak ")}, lama tidak ketemu. Semoga sehat selalu. Kami masih ingat ${lowerFirst(product)} kesukaan Kakak. Kalau suatu saat ingin lagi, kabari kami ya, nanti kami siapkan.`,
    },
    next: {
      title: "Berikutnya: biar ini jalan sendiri",
      detail:
        "Barusan Anda melakukan satu putaran. Customer kembali kalau ini dilakukan tiap minggu, tanpa lupa. Itu yang kami pasang untuk Anda:",
      steps: [
        "Kami sambungkan ke tempat Anda mencatat penjualan: aplikasi kasir, toko online, atau Google Sheets.",
        "Tiap pagi, sistem mengecek siapa yang sudah lewat dari waktu belinya.",
        "Daftar dan pesannya masuk ke Google Sheets di Drive Anda sendiri, dan Anda dapat email pemberitahuan.",
        "Anda baca, ubah kalau perlu, lalu kirim dari WhatsApp Anda sendiri.",
        "Tiap minggu, Anda lihat siapa yang kembali dan berapa belanjanya.",
      ],
      schedule: "Bisa tiap hari, dua kali seminggu, atau seminggu sekali, sesuai ritme customer Anda.",
      calculator: "Cek data saya sendiri",
      calculatorNote: "File Anda hanya dibaca di browser.",
      contact: "Pasang untuk bisnis saya",
      contactMessage: "Halo Envien Studio, saya sudah coba demonya dan mau ini dipasang untuk bisnis saya.",
    },
  },
};
