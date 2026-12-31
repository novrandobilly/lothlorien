import type { GuideContent } from "../../../constants";

// [square brackets] in a prompt are for the reader to fill in.
export const id: GuideContent = {
  lead: "Claude bisa mengubah ide atau data jadi slide di Google Slides. Guide ini membahas cara membuatnya, lalu cara memastikan kamu siap menyampaikannya.",
  meta: [
    "Ditulis Envien",
    "Diperbarui 31 Desember 2026",
    "Dicoba dengan Claude Pro di aplikasi desktop",
  ],
  requirements: [
    { tool: "Claude", label: "Akun Claude" },
    { tool: "Google Slides", label: "Google Slides dan Google Drive" },
    { label: "Ide presentasi atau file data" },
  ],
  sections: [
    {
      id: "masalahnya",
      title: "Masalahnya",
      blocks: [
        {
          type: "text",
          text: "Menyusun slide dari nol makan waktu. Idenya sudah ada, datanya sudah ada, tapi berjam-jam habis untuk menata halaman.",
        },
        {
          type: "text",
          text: "AI menyelesaikan bagian itu, lalu muncul risiko baru: slide-nya kelihatan rapi, padahal angkanya belum dicek dan penyajinya belum siap ditanya.",
        },
        {
          type: "text",
          text: "Karena itu guide ini punya dua bagian: membuat slide-nya, dan menyiapkan orang yang akan menyampaikannya.",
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
            "Sudah biasa pakai Claude dan Google Slides? Ini versi singkatnya. Detailnya ada di bawah.",
          steps: [
            "Di Claude, buka Plugins, lalu hubungkan Google Slides dan Google Drive.",
            "Lampirkan file datanya di chat, lalu kirim prompt ini.",
            "Cek semua angka di slide, lalu minta Claude menguji kamu dengan 5 pertanyaan.",
          ],
          prompt:
            "Buat presentasi di Google Slides dari data yang saya lampirkan. Penontonnya [partner bisnis saya], dan tujuannya supaya mereka [paham kondisi penjualan 3 bulan terakhir].\n\nMaksimal 10 slide, satu poin per slide, dan jadikan kesimpulannya sebagai judul slide. Pakai hanya angka yang ada di data. Kalau ada yang kurang, tanya saya dulu.",
        },
      ],
    },
    {
      id: "cara-memasangnya",
      title: "Cara memasangnya",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Buka menu Plugins, cari Google Slides",
              text: 'Pilih yang bertuliskan "By Google", lalu klik Add.',
            },
            {
              title: "Klik Connect all",
              text: "Google Drive, Docs, Sheets, dan Slides akan terhubung sekaligus.",
            },
            {
              title: "Biarkan Google Drive tetap terhubung",
              text: "Claude membutuhkannya untuk membuat file baru. Waktu saya coba tanpa Google Drive, Claude cuma bisa mengedit presentasi yang sudah ada.",
            },
            {
              title: "Atur izinnya",
              text: "Di Permissions, pilih Needs approval untuk write or delete tools. Pakai mode Manual di kolom chat kalau kamu mau selalu ditanya sebelum ada file yang diubah.",
            },
          ],
        },
        {
          type: "screenshot",
          alt: "Screenshot jendela Connect Google Workspace",
          caption: "Pastikan Google Drive dan Google Slides sudah tercentang.",
        },
      ],
    },
    {
      id: "cara-memakainya",
      title: "Cara memakainya",
      blocks: [
        { type: "heading", text: "1. Tentukan penonton dan tujuannya" },
        {
          type: "text",
          text: "Sebelum minta slide, jawab dua hal: siapa yang menonton, dan apa yang harus mereka pahami atau putuskan setelahnya. Data yang sama butuh cerita yang berbeda untuk partner bisnis dan untuk karyawan baru.",
        },
        { type: "heading", text: "2. Buat draft pertama" },
        {
          type: "text",
          text: "Kalau bahannya data, lampirkan file aslinya dan pakai prompt di bagian Langsung praktik. Kalau baru berupa ide, minta outline dulu supaya arahnya bisa dikoreksi sebelum jadi slide.",
        },
        {
          type: "prompt",
          title: "Mulai dari ide",
          prompt:
            "Saya mau presentasi tentang [topik] untuk [penonton]. Tujuannya supaya mereka [hasil yang diinginkan]. Buat outline maksimal 10 slide dulu, satu poin per slide. Setelah saya setuju, baru buat di Google Slides.",
        },
        {
          type: "screenshot",
          alt: "Screenshot hasil slide pertama",
          caption: "Anggap ini draft. Perbaiki alurnya dulu, baru tampilannya.",
        },
        { type: "heading", text: "3. Cek isinya" },
        {
          type: "text",
          text: "Slide yang rapi belum tentu benar. Buka data aslinya, lalu cocokkan satu per satu:",
        },
        {
          type: "list",
          items: [
            "Semua angka, persentase, dan tanggal sama dengan sumbernya.",
            "Nama orang, produk, dan perusahaan ditulis dengan benar.",
            "Setiap kesimpulan memang didukung datanya.",
          ],
        },
        {
          type: "text",
          text: "Bagian ini tetap tanggung jawab kamu, karena kamu yang akan ditanya.",
        },
        { type: "heading", text: "4. Latihan menjawab pertanyaan" },
        {
          type: "text",
          text: "Minta Claude jadi penonton yang paling skeptis. Jawab dengan kata-katamu sendiri, tanpa membaca slide.",
        },
        {
          type: "prompt",
          title: "Uji pemahaman kamu",
          prompt:
            "Saya akan menyampaikan slide ini ke [partner bisnis saya]. Jadilah penonton yang skeptis dan beri saya 5 pertanyaan tersulit. Ajukan satu per satu, tunggu jawaban saya, lalu beri tahu bagian mana yang masih lemah.",
        },
        {
          type: "text",
          text: "Pertanyaan yang belum bisa kamu jawab adalah hal yang perlu dicari tahu dulu. Tujuannya memahami isinya, bukan menghafal jawaban.",
        },
        { type: "heading", text: "5. Bayangkan presentasinya gagal" },
        {
          type: "text",
          text: "Teknik ini namanya premortem analysis. Anggap presentasinya sudah selesai dan gagal, lalu cari penyebabnya sebelum benar-benar terjadi.",
        },
        {
          type: "prompt",
          title: "Lakukan premortem",
          prompt:
            "Lakukan premortem analysis untuk presentasi ini. Bayangkan presentasinya sudah selesai dan gagal: [penonton bingung dan tidak mengambil keputusan]. Apa 5 penyebab yang paling mungkin, di slide mana masalahnya, dan apa yang perlu saya perbaiki?",
        },
        {
          type: "text",
          text: "Pilih satu atau dua penyebab yang paling mungkin, lalu perbaiki. Tidak semuanya harus dikerjakan.",
        },
      ],
    },
    {
      id: "peluang",
      title: "Peluang untuk bisnis kamu",
      blocks: [
        { type: "text", text: "Cara yang sama bisa dipakai untuk presentasi lain di bisnis kamu:" },
        {
          type: "list",
          items: [
            "Laporan bulanan untuk partner atau investor.",
            "Penawaran untuk calon klien.",
            "Materi training untuk karyawan baru.",
          ],
        },
        {
          type: "text",
          text: "Latihan pertanyaan dan premortem juga berguna di luar presentasi, misalnya sebelum membuka cabang, menaikkan harga, atau menjalankan promo besar.",
        },
      ],
    },
    {
      id: "coba-hari-ini",
      title: "Coba hari ini",
      blocks: [
        {
          type: "text",
          text: "Ambil presentasi yang sudah pernah kamu buat, lampirkan ke Claude, lalu minta 5 pertanyaan tersulit. Hitung berapa yang bisa langsung kamu jawab.",
        },
      ],
    },
  ],
  updates: ["31 Desember 2026: versi pertama."],
  related: ["claude-google-sheets", "claude-gmail"],
};
