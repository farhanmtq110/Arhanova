# Arhanova — Katalog & E-Commerce Lifestyle

Aplikasi web katalog interaktif untuk brand **Arhanova** yang dibangun menggunakan **React**, **TypeScript**, dan **Vite**, menampilkan koleksi parfum, baju, celana, dan sepatu dengan variasi warna/aroma, pergantian foto dinamis, *expandable description*, favorit, dan keranjang belanja.

## Fitur Utama
- **Katalog Produk 1–8**: Mencakup kategori Parfum, Baju, Celana, dan Sepatu dengan status stok, harga, diskon, dan penanda produk baru.
- **Varian & Pergantian Visual Dinamis**: Setiap produk dengan varian mendukung pemilihan warna/aroma beserta pembaruan gambar dan catatan detail terkait.
- **Detail Modal Interaktif**: Menampilkan spesifikasi produk, pemilihan ukuran/varian, tombol favorit, tambah ke keranjang, serta toggle **Lihat lebih banyak ↓** / **Lihat lebih sedikit ↑** pada deskripsi.
- **Pencarian, Filter & Keranjang Belanja**: Mendukung penyaringan kategori, pencarian produk, pengurutan, pengelolaan jumlah item di keranjang, dan penghitungan total harga (IDR).

## Struktur Proyek (Ringkas)
- `public/`: Aset gambar produk dan *cover* (`parfum*.jpeg`, `boxy*.jpeg`, `trousers*.jpeg`, `sneakers*.jpeg`, `knit*.jpeg`, `kemeja*.jpeg`, `denim*.jpeg`, `loafers*.jpeg`, dll.).
- `src/data/products.ts`: Data produk lengkap (ID 1–8), varian, stok, harga, dan spesifikasi.
- `src/components/`: Komponen UI seperti `CoverPage`, `Navbar`, `FilterBar`, `ProductList`, `ProductCard`, `DetailModal`, `Cart`, dan `CartItem`.
- `src/types/product.ts`: Definisi tipe data produk dan item keranjang.
- `src/App.css`: *Styling* utama, *design tokens*, dan tata letak responsif.

## Menjalankan Proyek Secara Lokal
1. Instal dependensi:
   ```bash
   npm install