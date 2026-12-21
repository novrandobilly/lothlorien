# Revamp envienstudio.com: Kota Bisnis

Brief ini untuk Claude Code di repo **lothlorien**. Desainnya sudah final dan sudah disetujui Envien. Tugasmu mengeksekusi, bukan mendesain ulang atau brainstorming.

## 0. Ini revamp total, bukan penambahan

- **Situs lama diganti seluruhnya.** Jangan pakai ulang komponen, style, warna, font, copy, atau gambar dari desain lama. Jangan jadikan halaman lama sebagai referensi.
- **Satu-satunya yang dipertahankan:** landing page webinar "Kerja Bareng AI, Siapa Takut?" yang sudah live (route-nya plus semua yang dibutuhkannya, termasuk tautan ke produk Mayar). Jangan ubah tampilan maupun isinya. Hanya boleh ikut berubah kalau sebuah file benar-benar dipakai bersama, dan itu harus dilaporkan dulu.
- **Semua yang lain dihapus:** halaman, route, komponen, style global, gambar, dan copy lama yang tidak dipakai landing webinar.
- **Urutan kerja:**
  1. Buat branch `revamp-kota-bisnis`.
  2. Inventaris repo: tulis daftar file yang **dipertahankan** (landing webinar dan dependensinya) dan yang **akan dihapus**. Tunjukkan daftar itu ke Envien dan tunggu persetujuannya sebelum menghapus.
  3. Hapus yang lama, lalu bangun yang baru sesuai brief ini.
  4. Jalankan build dan cek di ukuran 1280 dan 390 px.
- Pakai stack dan framework yang sudah ada di repo. Jangan ganti framework.

## 1. Halaman yang dibuat

| Route | Isi |
|---|---|
| `/` | Homepage "Kota Bisnis" |
| `/guide/claude-gmail` | Halaman guide pertama. Ini template untuk semua guide berikutnya. |

- **Bahasa:** Indonesia saja dulu. Siapkan struktur supaya English (`/en/...`) bisa ditambah nanti, tapi jangan menulis teks English sekarang. Tombol "English" di navbar boleh mengarah ke `#` dulu.
- **Kata yang dipakai:** "guide", bukan "artikel". Pembaca selalu disapa "kamu".
- **Teks dalam `[kurung siku]`** adalah placeholder yang nanti diisi Envien. Biarkan apa adanya. Jangan mengarang isi guide, testimoni, angka, atau klien.

## 2. Design tokens

**Warna**

| Nama | Hex | Dipakai di |
|---|---|---|
| ink | `#1F4249` | semua teks dan tombol utama |
| mint (latar hero) | `#B4E2D2` | |
| mint bawah | `#B4E2D0` | sama dengan latar kota di gambar |
| oranye brand | `#E95E28` | bubble terpilih, aksen; sama dengan oranye logo |
| kuning | `#F8C763` | section jasa, tombol di section malam |
| garis | `#D5E7E1` | |
| mint lembut | `#E4F3EE` | kotak di halaman guide |
| peach | `#FCE3D6` | kotak "Langsung praktik" |
| putih | `#FFFFFF` | |

**Font** (self-host, file ada di `assets/fonts/`)
- **Baloo 2** variable: judul. Weight 700, `letter-spacing: -0.02em`.
- **Nunito** variable: teks. Weight 500, bold 700–800.

**Ukuran**
- Teks isi 20–22 px. Line-height guide 1.7.
- Judul H1 `clamp(46px, 6vw, 77px)`, line-height 0.98.

**Bentuk dan jarak**
- Radius kartu 28–32 px. Tombol bentuk pill.
- Padding samping halaman `clamp(20px, 5vw, 64px)`.

**Logo** (`assets/logo/`)
- Versi berwarna: header (tinggi 48 px) dan footer (tinggi 30 px).
- Versi putih: disiapkan untuk latar gelap.

**Ikon tool** (`assets/icons/`): Claude, Gmail, Zoom, Google Calendar, Google Drive. Pakai apa adanya, jangan digambar ulang.

**Format nama guide** di mana pun muncul: `[ikon Claude] Claude + [ikon tool] Nama tool`. Kalau tool-nya belum punya ikon (spreadsheet, invoice), cukup tanpa ikon tool.

## 3. Homepage `/`

Referensi visual yang bisa dibuka di browser: `reference/homepage.html`.

### 3.1 Header
- Logo berwarna di kiri.
- Menu di kanan: Guide, Jasa, Tentang, English.

### 3.2 Hero
- **H1:** "Pilih bisnis kamu, temukan guide AI-nya."
- **Sub:** "Guide gratis untuk memasang AI di bisnis. Envien mencobanya dulu, baru menuliskannya."
- Jarak dari header ke H1 harus lega: `padding-top: clamp(36px, 5vw, 64px)`.

### 3.3 Kota interaktif (bagian terpenting)
Datanya ada di `data/kota.json`. Gambarnya `assets/img/kota-siang.webp` (4000×1092), satu panorama kota dengan jalan melengkung dan 10 bisnis.

**Panggung**
- Tinggi `clamp(300px, 36vw, 500px)`, `overflow: hidden`, lebar penuh layar.
- Di dalamnya ada *track* selebar `tinggi × 3.663` (rasio gambar). Gambar, bubble, dan mobil semuanya ada di dalam track, dengan posisi dalam persen dari ukuran gambar.

**Bubble bisnis**
- Ada 10 bubble. Posisinya dari `businesses[].pin` ([x, y] dalam fraksi), dengan `transform: translate(-50%, -100%)` supaya ekornya menunjuk ke bangunan.
- Bentuk: pill putih, border 2 px warna ink, bayangan keras `0 4px 0 ink` (kesan tombol), label bisnis, lalu lingkaran oranye kecil berisi "›" di kanan.
- Bubble terpilih: latar oranye, teks putih, lingkaran putih berisi "›" oranye.
- Hover: naik 3 px. Klik: turun 3 px, bayangannya mengecil.
- Bubble adalah `<button>` dengan `aria-pressed`.

**Klik satu bisnis**
1. **Kota bergeser** supaya bisnis itu ada di tengah layar:
   `transform: translateX(clamp(100% - lebarTrack, 50% - lebarTrack × pin.x, 0))`.
   Artinya di ujung kiri dan kanan kota berhenti di tepi, nggak menyisakan ruang kosong. Pakai `transition: transform` dengan `cubic-bezier(.45, 0, .25, 1)`.
2. **Mobil nyetir** mengikuti `roadPath.points`, dari `roadIndex` posisi sekarang ke `roadIndex` tujuan:
   - Animasikan dengan `requestAnimationFrame`, easing in-out quad.
   - Posisi mobil = interpolasi linear antara dua titik path. Mobil di-rotate `sudut × 0.55`.
   - Saat bergerak ke kiri, tambahkan `scaleX(-1)` supaya mobil menghadap arah jalan.
   - Lebar mobil `car.widthFractionOfImage` (7,56% lebar gambar).
   - Titik jangkar mobil: `translate(-50%, -54.05%)`.
3. **Durasi:** `min(2200, 500 + jarakIndex × 14)` ms. Pakai durasi yang sama untuk geser kota dan gerak mobil supaya sinkron.
4. **`prefers-reduced-motion`:** tanpa animasi. Kota dan mobil langsung pindah.

**Tombol panah ‹ ›**
- Bulat, 48 px, di kiri bawah dan kanan bawah panggung.
- Pindah ke bisnis sebelah. Urutannya kiri ke kanan sesuai urutan di `businesses`.
- Di ujung, tombolnya pudar (opacity 0.35) dan `aria-disabled`.

**Bisnis awal:** Administrasi (`defaultBusiness`).

**HP:** perilakunya sama. Bubble lebih kecil (14 px), panah 44 px. Nggak ada scroll ke samping.

### 3.4 Kartu guide di bawah kota
- Masih di dalam latar mint (latar `#B4E2D0`).
- Kartu putih radius 32 px, isinya dua kolom:
  - **Kiri:** keluhan bisnis yang dipilih sebagai H2 besar, misalnya "Email klien penting tenggelam di antara promosi."
  - **Kanan:** dipisah garis vertikal. Nama guide dengan ikon, status, lalu tombol.
- Isinya ikut berganti sesuai bisnis yang dipilih (`complaint`, `guide`, `status` dari data).
- **Tombol:**
  - Kalau guide sudah terbit (Claude + Gmail): tombol pill ink "Baca guide ini".
  - Selain itu: link "Minta yang ini didahulukan".
- Jangan tampilkan nama bisnis sebagai label kecil di atas keluhan.
- **HP:** satu kolom. Garis pemisahnya pindah jadi garis atas.

### 3.5 Semua guide (latar putih)
- **Kiri:**
  - H2 "Semua guide"
  - Teks: "Kalau belum dipakai Envien sendiri, guide-nya tidak terbit. Bagian yang gagal ikut ditulis."
- **Kanan:** daftar berbaris dengan garis pemisah:
  - Claude + Gmail: Guide pertama
  - Claude + Zoom: Sedang dicoba
  - Claude + Google Calendar: Masuk antrean
  - Claude + Google Drive: Masuk antrean

### 3.6 Jasa (latar kuning `#F8C763`)
- **H2:** "Tidak sempat pasang sendiri? Kami yang kerjakan."
- **Tiga kolom:**
  - **Kami mampir dulu:** "Melihat cara kerja bisnis kamu hari ini dan bagian yang paling menyita waktu."
  - **Pasang yang perlu:** "Alat yang sudah kamu punya dipakai duluan. Bikin baru kalau memang harus."
  - **Tim kamu yang pegang:** "Kami ajari sampai bisa, dengan batas jelas apa yang boleh jalan sendiri."

### 3.7 Penutup malam
- Gambar `assets/img/kota-malam.webp` full width, rasio 20:9. Di HP tinggi 560 px dengan `object-fit: cover`.
- **H2 putih:** "Lampu dimatikan, kerjaannya tetap jalan."
- **Tombol kuning:** "Ceritakan bisnis kamu". Tujuannya WhatsApp atau kontak Envien; tanyakan link-nya ke Envien.

### 3.8 Footer (putih)
- Logo berwarna, lalu "Bekasi. Ditulis Envien, front-end developer tahun ketujuh."
- Di kanan: "@envienstudio".

## 4. Halaman guide `/guide/claude-gmail`

Referensi: `reference/guide-claude-gmail.html`. Ini template untuk semua guide, jadi buat sebagai komponen atau layout yang isinya dari konten (MDX atau data), bukan halaman sekali pakai.

### 4.1 Kepala (latar mint)
- **Kolom kiri:**
  - **H1:** `[ikon Claude] Claude + [ikon Gmail] Gmail` dengan ikon besar (sekitar 58 px). Tanpa label di atas judul.
  - **Subjudul** (Baloo, 26–34 px): "Memilah dan membalas email dengan AI". Ini usulan; isinya dari konten.
  - **Lead:** "[Dua kalimat: kondisi inbox sebelumnya, dan apa yang berubah setelah dipasang.]"
  - **Meta:** Ditulis Envien · Diperbarui [tanggal] · Dicoba dengan [versi dan paket]
- **Kolom kanan:**
  - Gambar 3D `dekat-administrasi.webp`, menyatu dengan latar.
  - Nggak ada kotak atau radius. Menempel ke tepi kanan layar dan ke batas bawah kepala.
  - Tepi kirinya memudar dengan `mask-image: linear-gradient(90deg, transparent, #000 22%)`.
- **HP:** gambar ditaruh di bawah teks, full width, tanpa mask.

### 4.2 Badan (latar putih, dua kolom)
**Kolom kiri** (260 px, sticky di desktop):
- Kotak **"Yang diperlukan"** (latar mint):
  - [ikon Claude] Akun Claude Pro (berbayar)
  - [ikon Gmail] Akun Gmail
  - Waktu pasang: [perkiraan]
- Di bawahnya, **"Isi guide"** (daftar link ke tiap bagian).

**Kolom kanan** (maksimal 680 px): langkah-langkah yang tersambung **garis vertikal dan titik** (titik ink 23 px di garis mint). Urutannya:
1. **Masalahnya:** [Satu kejadian nyata sebelum ini dipasang. Siapa, kapan, dan apa akibatnya.]
2. **Langsung praktik:** kotak peach untuk pembaca yang sudah melek teknologi. Isinya:
   - "Sudah biasa pakai Claude dan Gmail? Ini versi singkatnya. Detailnya ada di bawah."
   - Tiga langkah singkat bernomor.
   - Kotak putih berisi [Prompt siap pakai] dan tombol "Salin prompt".
3. **Cara memasangnya:** [Langkah demi langkah…] plus slot screenshot (16:10) dan keterangannya.
4. **Yang akhirnya terpakai:** [Pemakaian nyata…] plus kotak "Prompt yang dipakai" dan tombol "Salin prompt".
5. **Yang tidak jalan**
6. **Peluang untuk bisnis kamu**
7. **Coba hari ini**

**Setelah garis berakhir** (di luar step): kotak abu muda **"Riwayat update"** berisi [Tanggal. Apa yang berubah…].

**Tombol "Salin prompt"** benar-benar menyalin teks prompt ke clipboard, lalu labelnya berubah jadi "Tersalin" selama 2 detik.

### 4.3 "Mungkin kamu juga perlu" (latar mint)
- Tiga kartu guide lain, maksimal tiga.
- Isi tiap kartu: gambar 3D (4:3), nama guide dengan ikon, satu kalimat, dan status.
  - Claude + Zoom: "Catatan rapat yang tidak hilang setelah Zoom selesai." (Sedang dicoba)
  - Claude + Google Calendar: "Jadwal antar pesanan tercatat di satu tempat." (Masuk antrean)
  - Claude + Google Drive: "Laporan penjualan yang tersusun sendiri." (Masuk antrean)
- Kartu naik 2 px saat hover.
- **HP:** satu kolom.

### 4.4 Footer
Sama dengan homepage.

## 5. Kualitas

- **Responsive:** dicek di 1280, 1024, 768, dan 390 px. Nggak boleh ada scroll ke samping.
- **Aksesibilitas:**
  - Semua tombol bisa dipakai dengan keyboard.
  - `:focus-visible` dengan outline 4 px warna ink.
  - `alt` di gambar kota dan gambar dekat. Mobil `alt=""`.
  - `prefers-reduced-motion` dihormati.
- **Performa:**
  - Pakai `.webp` (cadangan `.jpg` disediakan).
  - Gambar penutup dan kartu di-lazy-load. Gambar kota jangan di-lazy-load karena ada di layar pertama.
  - Animasi hanya `transform` dan `opacity`, tanpa library 3D.
- **SEO:**
  - Title: "Envien Studio: guide AI untuk pemilik bisnis"
  - Meta description dari sub hero.
  - `lang="id"`.

## 6. Aset

| File | Keterangan |
|---|---|
| `assets/img/kota-siang.webp` | panorama kota (hero) |
| `assets/img/kota-malam.webp` | kota malam (penutup) |
| `assets/img/mobil.webp` | mobil, latar transparan, menghadap kanan |
| `assets/img/dekat-*.webp` | gambar dekat tiap bisnis (kepala guide dan kartu) |
| `assets/logo/*.svg` | logo Envien Studio |
| `assets/icons/*.svg` | ikon tool |
| `assets/fonts/*.woff2` | Baloo 2 dan Nunito (SIL OFL) |
| `data/kota.json` | posisi bubble, jalur jalan, teks per bisnis |
| `3d/kota.py` | skrip Blender untuk render ulang kota (lihat `3d/README.md`) |

Folder `assets/_ref/` hanya dipakai file di `reference/`. Jangan disalin ke situs.

## 7. Cek sebelum selesai

- [ ] Hanya landing webinar yang tersisa dari situs lama, dan masih berfungsi.
- [ ] Klik tiap bubble: kota bergeser, mobil nyetir ke depan bisnis itu, kartu berganti.
- [ ] Panah kiri dan kanan jalan, dan nonaktif di ujung.
- [ ] Di 390 px, nggak ada scroll ke samping dan semua bubble bisa di-tap.
- [ ] Halaman guide: garis step benar, "Salin prompt" menyalin, kolom kiri sticky di desktop.
- [ ] Semua placeholder `[ … ]` masih ada, nggak diganti isi karangan.
- [ ] Build lulus tanpa error.
