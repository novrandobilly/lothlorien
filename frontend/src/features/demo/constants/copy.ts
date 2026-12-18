import type { DataScrap } from "@/components/retention/types";
import type { Localized } from "@/lib/i18n";

export type SceneId = "lost" | "history" | "greetings" | "returned";

export const SCENES: SceneId[] = ["lost", "history", "greetings", "returned"];

/** The room gets lighter with every scene. */
export const SCENE_LIGHT: Record<SceneId, "night" | "dusk" | "dawn" | "day"> = {
  lost: "night",
  history: "dusk",
  greetings: "dawn",
  returned: "day",
};

/** Oldest to newest, matching the `monthly` arrays of the sample customers. */
export const MONTHS: Localized<string[]> = {
  en: ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  id: ["Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
};

export interface DemoCopy {
  pageTitle: string;
  homeLabel: string;
  businessLabel: string;
  languageLabel: string;
  scenesLabel: string;
  tabs: Record<SceneId, string>;
  back: string;
  history: {
    messyTitle: (name: string) => string;
    tidyTitle: (name: string) => string;
    messyBody: string;
    source: Record<DataScrap["source"], string>;
    open: string;
    rhythm: string;
    gap: string;
    perMonth: string;
    months: (count: number) => string;
    lost: string;
    noPurchase: string;
    next: string;
  };
  greetings: {
    title: string;
    body: string;
    approve: string;
    approved: string;
    undo: string;
    approveAll: string;
    next: string;
    notSent: string;
  };
  returned: {
    title: string;
    oneTitle: (name: string) => string;
    definition: string;
    noReply: string;
    stillEmpty: (count: number) => string;
    planLabel: (returned: number, empty: number) => string;
    honest: string;
    auditNote: string;
    restart: string;
  };
  nothingApproved: { title: string; body: string; action: string };
  offlineReady: string;
}

export const demoCopy: Localized<DemoCopy> = {
  en: {
    pageTitle: "How we bring customers back",
    homeLabel: "Envien Studio home",
    businessLabel: "Type of business",
    languageLabel: "Language",
    scenesLabel: "Scenes",
    tabs: { lost: "Gone", history: "Story", greetings: "Greet", returned: "Returned" },
    back: "Back",
    history: {
      messyTitle: (name) => `Your notes on ${name}`,
      tidyTitle: (name) => `${name}, in one place`,
      messyBody: "One customer, notes in three places. No wonder nobody noticed.",
      source: { whatsapp: "WhatsApp", receipt: "Receipt", excel: "Excel" },
      open: "See the history",
      rhythm: "Usual rhythm",
      gap: "Gone for",
      perMonth: "per month",
      months: (count) => `${count} months`,
      lost: "Lost value",
      noPurchase: "no purchase",
      next: "See today's messages",
    },
    greetings: {
      title: "Three people to greet today",
      body: "The drafts are ready. You read them, then approve.",
      approve: "Approve message",
      approved: "Approved",
      undo: "Undo",
      approveAll: "Approve all three",
      next: "See who comes back",
      notSent: "This is a demo. No message is sent.",
    },
    returned: {
      title: "They came back",
      oneTitle: (name) => `${name} came back`,
      definition: "Spent in the first month after your message.",
      noReply: "No reply yet",
      stillEmpty: (count) => `${count} chairs are still empty. Tomorrow there is a new list.`,
      planLabel: (returned, empty) => `${returned} chairs taken again, ${empty} chairs still empty.`,
      honest: "Every business is different, and not every customer will return.",
      auditNote: "Free. Send your Excel file or transaction notes, and get one page with who left and what they were worth.",
      restart: "Start again",
    },
    nothingApproved: {
      title: "No message approved yet",
      body: "Nothing goes out without your approval, so these chairs stay empty.",
      action: "Read today's messages",
    },
    offlineReady: "Saved on this device. This demo also opens without internet.",
  },
  id: {
    pageTitle: "Cara kami membawa customer balik",
    homeLabel: "Beranda Envien Studio",
    businessLabel: "Jenis bisnis",
    languageLabel: "Bahasa",
    scenesLabel: "Adegan",
    tabs: { lost: "Hilang", history: "Cerita", greetings: "Sapa", returned: "Balik" },
    back: "Sebelumnya",
    history: {
      messyTitle: (name) => `Catatan tentang ${name}`,
      tidyTitle: (name) => `${name}, di satu tempat`,
      messyBody: "Satu customer, catatannya di tiga tempat. Wajar kalau tidak ada yang sadar.",
      source: { whatsapp: "WhatsApp", receipt: "Nota", excel: "Excel" },
      open: "Lihat riwayatnya",
      rhythm: "Biasanya",
      gap: "Berhenti",
      perMonth: "per bulan",
      months: (count) => `${count} bulan`,
      lost: "Nilai yang hilang",
      noPurchase: "tidak beli",
      next: "Lihat pesan hari ini",
    },
    greetings: {
      title: "Tiga orang untuk disapa hari ini",
      body: "Draft pesannya sudah siap. Anda baca, lalu setujui.",
      approve: "Setujui pesan",
      approved: "Disetujui",
      undo: "Batalkan",
      approveAll: "Setujui ketiganya",
      next: "Lihat siapa yang balik",
      notSent: "Ini demo. Tidak ada pesan yang dikirim.",
    },
    returned: {
      title: "Mereka balik",
      oneTitle: (name) => `${name} balik`,
      definition: "Belanja di bulan pertama setelah disapa.",
      noReply: "Belum membalas",
      stillEmpty: (count) => `${count} kursi masih kosong. Besok ada daftar baru.`,
      planLabel: (returned, empty) => `${returned} kursi terisi lagi, ${empty} kursi masih kosong.`,
      honest: "Setiap bisnis berbeda, dan tidak semua customer akan balik.",
      auditNote: "Gratis. Kirim Excel atau catatan transaksi Anda, dan terima satu halaman berisi siapa yang hilang dan berapa nilainya.",
      restart: "Ulangi demo",
    },
    nothingApproved: {
      title: "Belum ada pesan yang disetujui",
      body: "Tidak ada yang dikirim tanpa persetujuan Anda, jadi kursinya masih kosong.",
      action: "Baca pesan hari ini",
    },
    offlineReady: "Tersimpan di perangkat ini. Demo bisa dibuka tanpa internet.",
  },
};
