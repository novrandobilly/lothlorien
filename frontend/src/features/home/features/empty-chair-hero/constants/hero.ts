import type { Localized } from "@/lib/i18n";

export interface HeroCopy {
  /** Line breaks are set by hand so the words stay clear of the faces and the chair. */
  headline: string[];
  body: string;
  imageAlt: string;
}

export const heroCopy: Localized<HeroCopy> = {
  en: {
    headline: ["We bring", "them back."],
    body: "Customers who used to buy from you, then quietly stopped. We help you find them and win them back.",
    imageAlt:
      "A small café at sunset. An empty chair waits at a table with a fresh cup of coffee while the owner, behind the counter, smiles at a regular walking back in.",
  },
  id: {
    headline: ["Yang hilang,", "kami bawa balik."],
    body: "Customer yang dulu rutin beli, lalu diam‑diam berhenti. Kami bantu temukan dan ajak mereka kembali.",
    imageAlt:
      "Kafe kecil saat matahari terbenam. Satu kursi kosong menunggu di meja dengan secangkir kopi, sementara pemiliknya di balik counter tersenyum melihat pelanggan lama melangkah masuk.",
  },
};
