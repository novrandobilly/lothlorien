import cariGoogleSheets from "@/assets/guides/claude-google-sheets/1-cari-google-sheets.webp";
import klikAdd from "@/assets/guides/claude-google-sheets/2-klik-add.webp";
import klikConnectAll from "@/assets/guides/claude-google-sheets/3-klik-connect-all.webp";
import draftPesan from "@/assets/guides/claude-google-sheets/draft-pesan.webp";
import pelangganBerhentiBeli from "@/assets/guides/claude-google-sheets/pelanggan-berhenti-beli.webp";
import sheetSebelum from "@/assets/guides/claude-google-sheets/sheet-sebelum.webp";
import sheetSesudah from "@/assets/guides/claude-google-sheets/sheet-sesudah.webp";
import modeManual from "@/assets/guides/google-workspace/mode-manual.webp";
import workspaceTerhubung from "@/assets/guides/google-workspace/workspace-terhubung.webp";
import type { GuideContent } from "../../../constants";

// [square brackets] in a prompt are for the reader to fill in.
export const id: GuideContent = {
  lead: "Ubah catatan penjualan yang berantakan jadi data yang bisa ditanya. Dari situ kamu bisa tahu pelanggan mana yang diam-diam sudah berhenti beli.",
  meta: [
    "Ditulis Envien",
    "Diperbarui 31 Desember 2026",
    "Dicoba dengan Claude Pro di aplikasi desktop",
  ],
  requirements: [
    { tool: "Claude", label: "Akun Claude Pro" },
    { tool: "Google Sheets", label: "Google Sheets dan Google Drive" },
    { label: "Satu file data penjualan" },
  ],
  sections: [
    {
      id: "masalahnya",
      title: "Masalahnya",
      blocks: [
        {
          type: "text",
          text: 'Banyak bisnis sebenarnya sudah punya data. Masalahnya, data itu dicatat oleh beberapa orang dengan cara yang berbeda: tanggal "1/7/2026" dan "1 Jul 2026", harga "22rb" dan "Rp 22.000", nomor WhatsApp dengan dan tanpa kode negara.',
        },
        {
          type: "text",
          text: 'Akibatnya, satu pelanggan bisa tercatat sebagai dua orang, dan pertanyaan sederhana seperti "siapa yang sudah lama tidak beli?" jadi susah dijawab.',
        },
        {
          type: "text",
          text: "Contoh di guide ini memakai data buatan dari Warung Kumis, toko perlengkapan kucing dengan 169 transaksi dan 30 pelanggan.",
        },
        {
          type: "screenshot",
          image: sheetSebelum,
          alt: "Data penjualan sebelum dirapikan",
          caption: "Format tanggal, nomor WhatsApp, dan total masih campur aduk.",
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
            "Sudah biasa pakai Claude dan Google Sheets? Ini versi singkatnya. Detailnya ada di bawah.",
          steps: [
            "Di Claude, buka Plugins, lalu hubungkan Google Sheets dan Google Drive.",
            "Ganti mode chat ke Manual, supaya Claude minta izin sebelum membuat atau mengubah file.",
            "Kirim prompt ini. Sesuaikan nama file dan kolomnya.",
          ],
          prompt:
            'Buka file "[nama file]" di Google Drive saya dan pelajari isinya. Buat file baru berisi versi yang rapi, dan jangan ubah file aslinya.\n\nSamakan format kolom tanggal, harga, dan nomor WhatsApp. Tandai pelanggan yang nomor WhatsApp-nya sama tapi namanya berbeda. Di akhir, tulis daftar data yang meragukan supaya bisa saya cek.',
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
              title: "Buka menu Plugins, cari Google Sheets",
              text: 'Pilih yang bertuliskan "By Google".',
              image: {
                src: cariGoogleSheets,
                alt: "Hasil pencarian Google Sheets di menu Plugins",
              },
            },
            {
              title: "Klik Add",
              text: "Tombolnya ada di kanan atas halaman Google Sheets.",
              image: {
                src: klikAdd,
                alt: "Halaman Google Sheets di Plugins dengan tombol Add",
              },
            },
            {
              title: "Klik Connect all",
              text: "Google Drive, Docs, Sheets, dan Slides akan terhubung sekaligus. Setelah itu, pilih akun Google kamu.",
              image: {
                src: klikConnectAll,
                alt: "Jendela Connect Google Workspace dengan tombol Connect all",
              },
            },
            {
              title: "Biarkan Google Drive tetap terhubung",
              text: "Lewat Google Drive, Claude mencari file dan membuat file baru.",
              image: {
                src: workspaceTerhubung,
                alt: "Google Drive, Docs, Sheets, dan Slides sudah tercentang",
              },
            },
            {
              title: "Pakai mode Manual",
              text: "Pilihannya ada di kanan bawah kolom chat. Di mode Auto, Claude bisa langsung bekerja. Di mode Manual, Claude minta izin sebelum membuat atau mengubah file.",
              image: {
                src: modeManual,
                alt: "Pilihan Permission mode di kolom chat, dengan mode Manual ditandai",
              },
            },
          ],
        },
      ],
    },
    {
      id: "cara-pakai",
      title: "Cara pakai",
      blocks: [
        { type: "heading", text: "1. Rapikan datanya" },
        {
          type: "text",
          text: "Minta Claude membuat versi rapi dari file penjualan kamu. Pakai kata-katamu sendiri, yang penting maksudnya tersampaikan:",
        },
        {
          type: "list",
          items: [
            "Hasilnya dibuat di file baru, dan file aslinya tidak diubah.",
            "Format tanggal, harga, dan nomor WhatsApp disamakan.",
            "Pelanggan yang nomor WhatsApp-nya sama tapi namanya berbeda ditandai.",
            "Data yang meragukan ditulis di daftar terpisah, bukan ditebak diam-diam.",
          ],
        },
        {
          type: "text",
          text: 'Di data Warung Kumis, Claude menemukan bahwa "Bu Ratna" dan "Ratna Wulandari" memakai nomor WhatsApp yang sama. Ada juga satu order yang kemungkinan tercatat dua kali.',
        },
        {
          type: "screenshot",
          image: sheetSesudah,
          alt: "Data penjualan sesudah dirapikan",
          caption: "Semua kolom sudah satu format. Nama yang diberi warna perlu dicek lagi.",
        },
        {
          type: "text",
          text: "Cek daftar yang meragukan sebelum lanjut. Claude bisa menemukan kejanggalan, tapi kamu yang tahu kejadian sebenarnya.",
        },
        { type: "heading", text: "2. Tanya siapa yang berhenti beli" },
        {
          type: "text",
          text: "Setelah rapi, datanya bisa ditanya dengan bahasa sehari-hari.",
        },
        {
          type: "prompt",
          title: "Cari pelanggan yang berhenti beli",
          prompt:
            "Dari data penjualan yang sudah rapi, cari pelanggan yang tadinya rutin beli tapi sudah lebih dari sebulan tidak kembali. Tampilkan biasanya beli tiap berapa hari, kapan terakhir beli, total belanjanya, dan produk yang paling sering dibeli. Urutkan dari total belanja terbesar.",
        },
        {
          type: "text",
          text: "Hasilnya di Warung Kumis: 8 dari 30 pelanggan ternyata sudah berhenti beli. Salah satunya biasa belanja tiap 3 minggu, tapi sudah 88 hari tidak kembali. Total belanjanya Rp4,1 juta, hampir setengah dari total belanja 8 orang itu.",
        },
        {
          type: "screenshot",
          image: pelangganBerhentiBeli,
          alt: "Tabel pelanggan yang berhenti beli, diurutkan dari total belanja terbesar",
          caption:
            "Mulai dari baris teratas: total belanja terbesar, dan sudah lama tidak kembali.",
        },
        {
          type: "text",
          text: "Daftar seperti ini langsung bisa dipakai. Kamu tahu siapa yang perlu disapa lebih dulu, dan produk apa yang layak ditawarkan.",
        },
        { type: "heading", text: "3. Jadwalkan tiap minggu" },
        {
          type: "text",
          text: "Pelanggan yang berhenti beli tidak akan memberi tahu kamu. Jadi biarkan Claude yang mengecek secara rutin, sekaligus menyiapkan draft pesannya.",
        },
        {
          type: "prompt",
          title: "Laporan pelanggan mingguan",
          prompt:
            "Buat jadwal setiap Selasa jam 9 pagi. Baca file penjualan yang sudah rapi, lalu cari pelanggan yang sudah lebih dari sebulan tidak beli.\n\nTampilkan nama, nomor WhatsApp, produk yang biasa dibeli, dan draft pesan untuk masing-masing. Tulis [ISI PROMO] di bagian penawaran, nanti saya isi sendiri. Jangan kirim pesan ke siapa pun.",
        },
        {
          type: "screenshot",
          image: draftPesan,
          alt: "Draft pesan WhatsApp untuk tiap pelanggan",
          caption: "Bagian promo sengaja dikosongkan supaya kamu yang mengisi.",
        },
        {
          type: "text",
          text: "File rapi ini adalah salinan, jadi catat transaksi baru di file itu juga. Kalau tidak, laporannya akan membaca data lama.",
        },
        {
          type: "text",
          text: "Baca ulang tiap pesan sebelum dikirim, dan hubungi pelanggan hanya kalau penawarannya memang berguna buat mereka.",
        },
      ],
    },
    {
      id: "peluang",
      title: "Peluang untuk bisnis kamu",
      blocks: [
        {
          type: "text",
          text: "Rapikan, tanya, lalu jadwalkan. Urutan yang sama bisa dipakai untuk data lain:",
        },
        {
          type: "list",
          items: [
            "Stok yang hampir habis atau sudah lama tidak bergerak.",
            "Tagihan pelanggan yang belum dibayar.",
            "Jadwal servis atau kunjungan ulang.",
          ],
        },
      ],
    },
    {
      id: "coba-hari-ini",
      title: "Coba hari ini",
      blocks: [
        {
          type: "text",
          text: "Pilih satu file penjualan yang paling berantakan. Minta Claude membuat versi rapinya, lalu tanya siapa yang sudah sebulan tidak beli. Kemungkinan ada nama yang kamu kenal.",
        },
      ],
    },
  ],
  updates: ["31 Desember 2026: versi pertama."],
  related: ["claude-google-slides", "claude-gmail"],
};
