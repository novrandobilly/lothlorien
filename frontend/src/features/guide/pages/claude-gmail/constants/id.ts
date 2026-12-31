import bukaPlugins from "@/assets/guides/claude-gmail/1-buka-plugins.webp";
import cariGmail from "@/assets/guides/claude-gmail/2-cari-gmail.webp";
import klikConnect from "@/assets/guides/claude-gmail/3-klik-connect.webp";
import pilihAkun from "@/assets/guides/claude-gmail/4-pilih-akun-google.webp";
import bukaPermissions from "@/assets/guides/claude-gmail/5-buka-permissions.webp";
import aturIzin from "@/assets/guides/claude-gmail/6-atur-izin.webp";
import jadwalMingguan from "@/assets/guides/claude-gmail/jadwal-mingguan.webp";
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
    { tool: "Claude", label: "Akun Claude Pro" },
    { tool: "Gmail", label: "Akun Gmail" },
    { label: "Waktu pasang: ~3 menit" },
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
      id: "quick-start",
      title: "Quick start",
      blocks: [
        {
          type: "quick-start",
          intro:
            "Sudah biasa pakai Claude dan Gmail? Ini versi singkatnya. Detailnya ada di bawah.",
          steps: [
            "Di Claude, buka Plugins, cari Gmail, lalu klik Connect.",
            "Di Permissions, izinkan Read-only tools dan block Write/delete tools.",
            "Kirim prompt ini di chat baru.",
          ],
          prompt:
            "Cek email saya 7 hari terakhir. Apa yang butuh tindakan, punya deadline, atau kelihatan mencurigakan? Abaikan promo. Jangan balas atau ubah apa pun.",
        },
      ],
    },
    {
      id: "cara-pasang",
      title: "Cara pasang",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Buka menu Plugins",
              text: "Letaknya di sidebar kiri aplikasi Claude. Di sinilah kamu menghubungkan Claude dengan aplikasi lain.",
              image: { src: bukaPlugins, alt: "Menu Plugins di sidebar kiri aplikasi Claude" },
            },
            {
              title: "Cari Gmail",
              text: 'Ketik "gmail" di kolom pencarian, lalu pilih yang bertuliskan "By Google".',
              image: {
                src: cariGmail,
                alt: "Hasil pencarian Gmail di halaman Plugins, Gmail dari Google ada di urutan pertama",
              },
            },
            {
              title: "Klik Connect",
              text: "Tombolnya ada di kanan atas. Di beberapa akun, tulisannya Add.",
              image: { src: klikConnect, alt: "Tombol Connect di kanan atas halaman plugin Gmail" },
            },
            {
              title: "Pilih akun Google dan beri izin",
              text: "Pilih akun Gmail yang mau dihubungkan. Google akan menampilkan akses yang diminta Claude. Baca dulu, baru lanjutkan.",
              image: { src: pilihAkun, alt: "Halaman pilih akun Google untuk Claude for Gmail" },
            },
            {
              title: "Buka tab Permissions",
              text: 'Kalau sudah muncul "Connected to Gmail", Gmail kamu sudah terhubung. Sebelum dipakai, atur dulu batas aksesnya.',
              image: {
                src: bukaPermissions,
                alt: "Gmail sudah terhubung, tab Permissions ada di sebelah Overview",
              },
            },
            {
              title: "Atur izin baca dan tulis",
              text: "Pilih Always allow untuk Read-only tools, supaya Claude bisa mencari dan membaca email. Pilih Blocked untuk Write/delete tools, supaya Claude tidak bisa mengirim atau menghapus apa pun.",
              image: {
                src: aturIzin,
                alt: "Tab Permissions Gmail: Read-only tools diatur ke Always allow, Write/delete tools ke Blocked, dengan menu pilihan izin terbuka",
              },
            },
          ],
        },
        {
          type: "text",
          text: "Mulai dari akses paling kecil. Kalau nanti butuh lebih, izinnya bisa dibuka satu per satu.",
        },
      ],
    },
    {
      id: "cara-pakai",
      title: "Cara pakai",
      blocks: [
        { type: "heading", text: "1. Tanya apa yang perlu perhatianmu" },
        {
          type: "text",
          text: 'Pertanyaan yang jelas menghasilkan jawaban yang berguna. "Rangkum email saya" terlalu luas. Sebutkan rentang waktunya, apa yang dicari, dan apa yang boleh diabaikan. Misalnya, minta Claude mengecek email seminggu terakhir, mencari yang butuh tindakan atau punya deadline, dan mengabaikan promo.',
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
          image: jadwalMingguan,
          alt: "Jadwal Rangkuman email mingguan di Claude, berulang setiap Senin",
          caption:
            "Cek hari, jam, dan instruksinya. Di contoh ini jadwalnya mulai jam 8.37, supaya laporannya siap sekitar jam 9.",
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
          text: "Kalau pilahannya sudah konsisten, buka Permissions lagi. Di Write/delete tools, pilih tool yang kamu butuhkan, lalu ganti dari Blocked jadi Always ask. Claude jadi bisa membantu membersihkan email, tapi selalu bertanya dulu. Pilihan Needs approval hanya berlaku di mode Manual. Di mode Auto, Claude tetap bisa jalan tanpa bertanya.",
        },
        {
          type: "text",
          text: "Always allow untuk Write/delete tools sebaiknya ditunda. Satu email penting yang terhapus lebih mahal daripada beberapa klik persetujuan.",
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
          text: "Hubungkan Gmail, block Write/delete tools, lalu tanya Claude email mana yang butuh tindakan minggu ini. Lihat apakah ada satu yang ternyata kamu lewatkan.",
        },
      ],
    },
  ],
  updates: ["31 Desember 2026: versi pertama."],
  related: ["claude-google-sheets", "claude-google-slides"],
};
