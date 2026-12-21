import administrasi from "@/assets/city/dekat-administrasi.webp";
import ecommerce from "@/assets/city/dekat-ecommerce.webp";
import katering from "@/assets/city/dekat-katering.webp";
import klinik from "@/assets/city/dekat-klinik.webp";
import type { Guide } from "./types";

// Text in [square brackets] is a placeholder that Envien fills in.
export const claudeGmail: Guide = {
  slug: "claude-gmail",
  name: "Claude + Gmail",
  subtitle: "Memilah dan membalas email dengan AI",
  lead: "[Dua kalimat: kondisi inbox sebelumnya, dan apa yang berubah setelah dipasang.]",
  meta: ["Ditulis Envien", "Diperbarui [tanggal]", "Dicoba dengan [versi dan paket]"],
  image: { src: administrasi, alt: "Kantor kecil di kota" },
  requirements: [
    { tool: "Claude", label: "Akun Claude Pro (berbayar)" },
    { tool: "Gmail", label: "Akun Gmail" },
    { label: "Waktu pasang: [perkiraan]" },
  ],
  sections: [
    {
      id: "masalahnya",
      title: "Masalahnya",
      blocks: [
        {
          type: "text",
          text: "[Satu kejadian nyata sebelum ini dipasang. Siapa, kapan, dan apa akibatnya.]",
        },
      ],
    },
    {
      id: "langsung-praktik",
      title: "Langsung praktik",
      blocks: [
        {
          type: "quick-start",
          intro:
            "Sudah biasa pakai Claude dan Gmail? Ini versi singkatnya. Detailnya ada di bawah.",
          steps: [
            "[Langkah singkat pertama]",
            "[Langkah singkat kedua]",
            "[Langkah singkat ketiga]",
          ],
          prompt: "[Prompt siap pakai]",
        },
      ],
    },
    {
      id: "cara-memasangnya",
      title: "Cara memasangnya",
      blocks: [
        {
          type: "text",
          text: "[Langkah demi langkah. Screenshot hanya di langkah yang bisa bikin ragu.]",
        },
        {
          type: "screenshot",
          alt: "Screenshot asli",
          caption: "[Apa yang perlu dilihat di gambar ini]",
        },
      ],
    },
    {
      id: "yang-akhirnya-terpakai",
      title: "Yang akhirnya terpakai",
      blocks: [
        {
          type: "text",
          text: "[Pemakaian nyata setelah beberapa waktu. Sebelum dan sesudahnya.]",
        },
        {
          type: "prompt",
          title: "Prompt yang dipakai",
          prompt: "[Tempel prompt asli di sini]",
        },
      ],
    },
    {
      id: "yang-tidak-jalan",
      title: "Yang tidak jalan",
      blocks: [
        {
          type: "text",
          text: "[Yang gagal, yang salah, dan yang tetap dikerjakan sendiri.]",
        },
      ],
    },
    {
      id: "peluang",
      title: "Peluang untuk bisnis kamu",
      blocks: [
        { type: "text", text: "[Proses lain di bisnis yang bisa memakai cara yang sama.]" },
      ],
    },
    {
      id: "coba-hari-ini",
      title: "Coba hari ini",
      blocks: [{ type: "text", text: "[Satu percobaan kecil untuk pembaca.]" }],
    },
  ],
  updates: ["[Tanggal. Apa yang berubah, dan bagian mana yang ditulis ulang.]"],
  related: [
    {
      name: "Claude + Zoom",
      text: "Catatan rapat yang tidak hilang setelah Zoom selesai.",
      status: "Sedang dicoba",
      image: klinik,
    },
    {
      name: "Claude + Google Calendar",
      text: "Jadwal antar pesanan tercatat di satu tempat.",
      status: "Masuk antrean",
      image: katering,
    },
    {
      name: "Claude + Google Drive",
      text: "Laporan penjualan yang tersusun sendiri.",
      status: "Masuk antrean",
      image: ecommerce,
    },
  ],
};
