# Render ulang kota 3D

Kota di homepage adalah gambar yang di-render dari skrip Blender `kota.py`. Untuk mengubah kotanya, misalnya menambah bangunan, mengganti warna, atau menggeser posisi, ubah skripnya lalu render ulang. Hasilnya selalu sama persis tiap kali di-render.

## Yang dibutuhkan

Di Mac Envien sudah terpasang: `bpy` 5.2 di `~/.venvs/blender` (Python 3.13 dari Homebrew).

Di komputer lain: Python 3.13, lalu `pip install bpy==5.2.6`. Versi Python harus persis cocok dengan versi `bpy`.

## Perintah

```
PY=~/.venvs/blender/bin/python

# lihat cepat (10 detik)
$PY kota.py 1600 560 8 /tmp/kota.png

# hanya posisi bubble dan jalur jalan, tanpa render
$PY kota.py 4000 1400 8 /tmp/kota.png pos

# kota siang (hero), lalu crop seperti di bawah
$PY kota.py 4000 1400 32 /tmp/kota-siang.png

# kota malam (penutup), tidak perlu di-crop
$PY kota.py 2000 900 32 /tmp/kota-malam.png senja
```

Argumennya berurutan: `lebar tinggi samples namaFile [mode]`.

## Setelah render kota siang

Gambar hero di-crop dari 20% sampai 98% tingginya: 1400 px menjadi 1092 px. Dari folder `frontend/`:

```
node -e "const s=require('sharp');s('/tmp/kota-siang.png').extract({left:0,top:280,width:4000,height:1092}).webp({quality:82}).toFile('src/assets/city/kota-siang.webp');s('/tmp/kota-malam.png').webp({quality:82}).toFile('src/assets/city/kota-malam.webp')"
```

Koordinat y di file `.json` hasil render juga harus disesuaikan dengan crop itu:

```
y_baru = (y - 0.20) / 0.78
```

Hasilnya disalin ke `frontend/src/features/home/features/city/constants/kota.json`: `_path` menjadi `roadPath.points`, `_t` menjadi `roadIndex`, sisanya menjadi `pin`. Beberapa `pin` lalu digeser sedikit supaya bubble tidak menutupi atap.

`data/kota.json` dan gambar di `assets/` adalah versi awal dengan sepuluh bisnis.

Gambar saat link dibagikan (`public/og-kota.jpg`, 1200x630) diambil dari ujung kiri kota siang: crop 2080x1092, lalu dikecilkan.

## Di mana bangunan diatur

- Tiap bangunan punya fungsi sendiri: `b_gmail`, `b_slides`, `b_sheets`, `b_canva`, `b_notion`, `b_zoom`. Bangunan Slides dan Sheets masih meminjam gudang Google Drive dan gedung Google Calendar.
- Posisi, rotasi, dan skalanya diatur di baris `taruh(kunci, fungsi, x, y, rotasi, skala, titikBubble)`.
- Pohon, lampu, bangku, dan orang ada di bagian `# jalan & isi`.
