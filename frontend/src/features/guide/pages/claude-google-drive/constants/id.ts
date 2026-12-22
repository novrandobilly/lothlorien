import type { GuideContent } from "../../../constants";

// Teks dalam [kurung siku] masih kosong dan diisi Envien.
export const id: GuideContent = {
  lead: "[Dua kalimat: kondisi file dan laporan sebelumnya, dan apa yang berubah setelah dipasang.]",
  meta: ["Ditulis Envien", "Diperbarui [tanggal]", "Dicoba dengan [versi dan paket]"],
  requirements: [
    { tool: "Claude", label: "Akun Claude [paket yang dipakai]" },
    { tool: "Google Drive", label: "Akun Google Drive" },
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
          intro: "Sudah biasa pakai Claude dan Google Drive? Ini versi singkatnya. Detailnya ada di bawah.",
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
        {
          type: "text",
          text: "[Proses lain di bisnis yang bisa memakai cara yang sama.]",
        },
      ],
    },
    {
      id: "coba-hari-ini",
      title: "Coba hari ini",
      blocks: [
        {
          type: "text",
          text: "[Satu percobaan kecil untuk pembaca.]",
        },
      ],
    },
  ],
  updates: ["[Tanggal. Apa yang berubah, dan bagian mana yang ditulis ulang.]"],
  related: ["claude-google-calendar", "claude-notion", "claude-zoom"],
};
