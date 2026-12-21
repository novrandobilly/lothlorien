# Render ulang kota 3D

Kota di homepage adalah gambar yang di-render dari skrip Blender `kota.py`. Untuk mengubah kotanya, misalnya menambah bangunan, mengganti warna, atau menggeser posisi, ubah skripnya lalu render ulang. Hasilnya selalu sama persis tiap kali di-render.

## Yang dibutuhkan

- Python 3.11 atau lebih baru
- `pip install bpy` (Blender sebagai modul Python, versi 4.x atau 5.x)

## Perintah

```
# kota siang (hero), lalu crop seperti di bawah
python kota.py 4000 1400 32 kota-siang

# hanya posisi bubble dan jalur jalan, tanpa render (cepat)
python kota.py 4000 1400 8 kota-siang pos

# kota malam (penutup)
python kota.py 2400 1080 32 kota-malam senja
```

Argumennya berurutan: `lebar tinggi samples namaFile [mode]`.

## Setelah render kota siang

Gambar hero di-crop dari 20% sampai 98% tingginya: 1400 px menjadi 1092 px.

Koordinat y di file `.json` hasil render juga harus disesuaikan dengan crop itu:

```
y_baru = (y - 0.20) / 0.78
```

Hasilnya disalin ke `data/kota.json`.

Render di CPU makan waktu sekitar 3–4 menit.

## Di mana bangunan diatur

- Enam bangunan awal ada di bagian `# 1 toko` sampai `# 6 kantor`.
- Empat bangunan tambahan ada di fungsi `tambah(...)`.
- Posisi bangunan diatur lewat `group(x, y, rotasi)`.
