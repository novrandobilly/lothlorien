import type { GuideContent } from "../../../constants";

// [square brackets] in a prompt are for the reader to fill in.
export const id: GuideContent = {
  lead: "Biarkan Claude membaca inbox lebih dulu. Kamu tinggal lihat mana yang perlu ditindak, mana yang bisa menunggu, dan mana yang bisa dibuang.",
  meta: [
    "Ditulis Envien",
    "Diperbarui 31 Desember 2026",
    "Dicoba dengan Claude Pro di aplikasi desktop",
  ],
  requirements: [
    { tool: "Claude", label: "Akun Claude, paket berbayar untuk laporan terjadwal" },
    { tool: "Gmail", label: "Akun Gmail" },
    { label: "Waktu pasang: sekitar 3 menit" },
  ],
  sections: [
    {
      id: "masalahnya",
      title: "Masalahnya",
      blocks: [
        {
          type: "text",
          text: "Email penting jarang benar-benar hilang. Biasanya cuma tertimbun promo, notifikasi, dan newsletter yang dulu pernah kamu daftar.",
        },
        {
          type: "text",
          text: "Untuk bisnis, yang tertimbun itu bisa jadi pertanyaan calon klien, tagihan yang hampir jatuh tempo, atau peringatan keamanan akun. Memeriksanya satu per satu makan waktu, jadi sering ditunda.",
        },
        {
          type: "text",
          text: "Di guide ini pembagian tugasnya jelas: Claude membaca dan memilah, kamu yang memutuskan.",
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
            "Di Claude, buka Plugins, cari Gmail, lalu klik Add.",
            "Di Permissions, izinkan read-only tools dan block write or delete tools.",
            "Kirim prompt ini di chat baru.",
          ],
          prompt:
            "Cek email saya 7 hari terakhir. Apa yang butuh tindakan, punya deadline, atau kelihatan mencurigakan? Abaikan promo. Jangan balas atau ubah apa pun.",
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
              title: "Buka menu Plugins",
              text: "Letaknya di sidebar kiri aplikasi Claude. Di sinilah kamu menghubungkan Claude dengan aplikasi lain.",
            },
            { title: "Cari Gmail, lalu klik Add", text: 'Pilih yang bertuliskan "By Google".' },
            {
              title: "Login dan beri izin",
              text: 'Google akan menampilkan akses yang diminta Claude. Baca dulu, lalu lanjutkan sampai muncul "Connected to Gmail".',
            },
            {
              title: "Atur batas aksesnya",
              text: "Buka Permissions di halaman plugin Gmail. Izinkan read-only tools supaya Claude bisa mencari dan membaca email. Block write or delete tools supaya Claude tidak bisa mengirim atau menghapus apa pun.",
            },
          ],
        },
        {
          type: "screenshot",
          alt: "Screenshot halaman Permissions Gmail",
          caption: "Read-only tools diizinkan, write or delete tools di-block.",
        },
        {
          type: "text",
          text: "Mulai dari akses paling kecil. Kalau nanti butuh lebih, izinnya bisa dibuka satu per satu.",
        },
      ],
    },
    {
      id: "cara-memakainya",
      title: "Cara memakainya",
      blocks: [
        { type: "heading", text: "1. Tanya apa yang perlu perhatianmu" },
        {
          type: "text",
          text: 'Pertanyaan yang jelas menghasilkan jawaban yang berguna. "Rangkum email saya" terlalu luas. Sebutkan rentang waktunya, apa yang dicari, dan apa yang boleh diabaikan, seperti prompt di bagian Langsung praktik.',
        },
        { type: "text", text: "Belum tahu mau mulai dari mana? Minta Claude memberi pilihan." },
        {
          type: "prompt",
          title: "Cari ide pemakaian",
          prompt:
            "Kamu sudah terhubung ke Gmail saya. Apa saja yang bisa kamu bantu supaya pekerjaan saya lebih efisien? Beri 5 ide, urutkan dari yang paling mudah dicoba.",
        },
        { type: "heading", text: "2. Jadikan laporan tiap Senin" },
        {
          type: "text",
          text: "Setelah satu prompt terasa berguna, jadwalkan. Tiap Senin pagi, kamu langsung membaca laporan, bukan membuka inbox dari nol.",
        },
        {
          type: "prompt",
          title: "Laporan email mingguan",
          prompt:
            "Buat jadwal setiap Senin jam 9 pagi. Baca email saya 7 hari ke belakang, lalu bagi jadi tiga: penting, biasa saja, dan bisa dibuang. Tulis yang penting paling atas, lengkap dengan pengirim, isi singkat, dan deadline-nya kalau ada. Jangan ubah atau hapus apa pun.",
        },
        {
          type: "screenshot",
          alt: "Screenshot jadwal laporan email di Claude",
          caption: "Cek hari, jam, dan instruksinya sebelum disimpan.",
        },
        { type: "heading", text: "3. Ajari kriteria kamu" },
        {
          type: "text",
          text: "Claude belum tahu siapa klien terbesarmu. Di minggu-minggu awal, akan ada email yang masuk kategori yang salah. Koreksi langsung, dan minta aturannya disimpan di jadwal.",
        },
        {
          type: "prompt",
          title: "Koreksi kategori",
          prompt:
            "Email dari [nama klien] selalu penting. Email dari [nama vendor] biasa saja. Newsletter dari [nama pengirim] bisa dibuang. Masukkan aturan ini ke instruksi jadwal tiap Senin.",
        },
        { type: "heading", text: "4. Tambah akses pelan-pelan" },
        {
          type: "text",
          text: "Kalau pilahannya sudah konsisten, ubah write or delete tools dari Blocked jadi Needs approval. Claude jadi bisa membantu membersihkan email, tapi selalu minta persetujuanmu dulu.",
        },
        {
          type: "text",
          text: "Always allow sebaiknya ditunda. Satu email penting yang terhapus lebih mahal daripada beberapa klik persetujuan.",
        },
      ],
    },
    {
      id: "peluang",
      title: "Peluang untuk bisnis kamu",
      blocks: [
        {
          type: "text",
          text: "Pola membaca, memilah, lalu melapor bisa dipakai untuk pekerjaan lain yang masuk lewat email:",
        },
        {
          type: "list",
          items: [
            "Mencari calon klien yang sudah bertanya tapi belum dibalas.",
            "Mendata tagihan yang mendekati jatuh tempo.",
            "Menemukan kesepakatan terakhir dengan vendor di email lama.",
          ],
        },
        {
          type: "text",
          text: "Kalau order kamu lebih banyak masuk lewat WhatsApp, mulai saja dari data penjualan. Caranya ada di guide Claude + Google Sheets.",
        },
      ],
    },
    {
      id: "coba-hari-ini",
      title: "Coba hari ini",
      blocks: [
        {
          type: "text",
          text: "Hubungkan Gmail, block akses write or delete, lalu kirim satu prompt dari bagian Langsung praktik. Lihat apakah ada satu email yang ternyata kamu lewatkan minggu ini.",
        },
      ],
    },
  ],
  updates: ["31 Desember 2026: versi pertama."],
  related: ["claude-google-sheets", "claude-google-slides"],
};
