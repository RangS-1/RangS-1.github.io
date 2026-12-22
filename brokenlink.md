# Laporan Broken Link Artikel

Pemeriksaan dilakukan terhadap semua `index.html` di `articles/` (33 halaman). Pemeriksaan mencakup atribut tautan/resource HTML serta metadata `og:image`/`twitter:image` dan membandingkan tautan internal dengan file/folder lokal. Tautan eksternal juga diperiksa; tautan yang awalnya timeout diperiksa ulang, dan tidak ditemukan respons 404/410 eksternal dari URL yang digunakan di artikel.

## Harus diperbaiki

| Halaman | Lokasi | Broken link | Masalah |
|---|---|---|---|
| `articles/bootloader-hilang-setelah-update-windows/index.html` | Teks "Baca Juga" | `../searchbootloader-hilang-setelah-update-windows` | Target relatif salah dan tidak ada. Kemungkinan target yang dimaksud adalah `../search-engine-optimization/`. |
| `articles/search-engine-optimization/index.html` | Metadata `og:image` dan `twitter:image` | `https://rangs.blog/articles/search-engine-optimization/keyboard.png` | File `keyboard.png` tidak ada di folder artikel. Gambar SEO yang tersedia di folder adalah `image.png`; pertimbangkan mengubah URL metadata menjadi `https://rangs.blog/articles/search-engine-optimization/image.png` atau menambahkan file yang dimaksud. |

## Catatan pemeriksaan eksternal

- URL eksternal yang digunakan oleh artikel umumnya dapat diakses saat pemeriksaan ulang.
- Beberapa pemeriksaan awal gagal/timeout karena kendala jaringan atau respons server; URL tersebut diperiksa ulang dengan permintaan normal.
- Tidak ada broken link eksternal yang dikonfirmasi sebagai 404/410 pada URL sumber artikel.
