import type { Localized } from "@/lib/locale";

interface FormCopy {
  title: string;
  name: string;
  email: string;
  phone: string;
  story: string;
  /** Said above the capsules. */
  hint: string;
  placeholder: string;
  /** A tap on the label adds the sentence to the story. */
  suggestions: { label: string; sentence: string }[];
  submit: string;
  sent: string;
  openAgain: string;
  /** First line of the WhatsApp message. */
  greeting: string;
}

export const formCopy: Localized<FormCopy> = {
  id: {
    title: "Ceritakan bisnismu",
    name: "Nama",
    email: "Email",
    phone: "Nomor HP",
    story: "Kondisi dan harapanmu",
    hint: "Pilih yang cocok, atau tulis sendiri.",
    placeholder:
      "Contoh: usaha katering, tim 5 orang. Pesanan masih dicatat manual dari chat, dan saya ingin itu lebih rapi.",
    suggestions: [
      {
        label: "Penasaran dulu",
        sentence:
          "Saya masih penasaran dan ingin tahu dulu apa saja yang bisa dilakukan AI untuk bisnis saya.",
      },
      {
        label: "Tingkatkan bisnis",
        sentence:
          "Saya ingin meningkatkan bisnis saya dan mencari bagian mana yang paling bisa dibantu AI.",
      },
      {
        label: "Pasang AI",
        sentence:
          "Saya ingin memasang AI di pekerjaan sehari-hari dan butuh dibantu dari awal sampai jalan.",
      },
      {
        label: "Belajar AI",
        sentence: "Saya ingin belajar memakai AI sendiri untuk pekerjaan saya.",
      },
      {
        label: "Latih tim",
        sentence: "Saya ingin tim saya dilatih memakai AI untuk pekerjaan mereka.",
      },
    ],
    submit: "Kirim lewat WhatsApp",
    sent: "WhatsApp terbuka di tab baru. Tekan kirim di sana supaya pesannya sampai.",
    openAgain: "Buka WhatsApp lagi",
    greeting: "Halo Envien Studio, saya ingin konsultasi.",
  },
  en: {
    title: "Tell us about your business",
    name: "Name",
    email: "Email",
    phone: "Phone number",
    story: "Where you are and what you hope for",
    hint: "Pick what fits, or write your own.",
    placeholder:
      "Example: a catering business, team of 5. Orders are still copied from chat by hand, and I want that to be tidier.",
    suggestions: [
      {
        label: "Just curious",
        sentence: "I am curious and want to know first what AI could do for my business.",
      },
      {
        label: "Grow my business",
        sentence: "I want to grow my business and find the part where AI can help most.",
      },
      {
        label: "Set up AI",
        sentence:
          "I want to use AI in our daily work and need help from the start until it runs.",
      },
      {
        label: "Learn AI",
        sentence: "I want to learn to use AI for my own work.",
      },
      {
        label: "Train my team",
        sentence: "I want my team to be trained in using AI for their work.",
      },
    ],
    submit: "Send via WhatsApp",
    sent: "WhatsApp opened in a new tab. Press send there so the message reaches us.",
    openAgain: "Open WhatsApp again",
    greeting: "Hi Envien Studio, I would like a consultation.",
  },
};
