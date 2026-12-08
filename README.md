# ReyaFlorist

Katalog buket dan pemesanan melalui WhatsApp. Aplikasi statis ini menggunakan React, Vite, Tailwind CSS, dan React Router. Pelanggan dapat memfilter katalog, memilih variasi, mengatur keranjang, dan mengirim detail pesanan ke admin melalui WhatsApp.

## Jalankan secara lokal

Gunakan Node.js 24 LTS.

```sh
npm ci
npm run dev
```

Untuk melihat hasil build produksi di browser, jalankan perintah berikut dan buka URL yang muncul di terminal.

```sh
npm run build
npm run preview
```

## Pengaturan toko dan katalog

- Ubah nama toko, nomor WhatsApp, Instagram, alamat, dan URL publik di [konfigurasi aplikasi](src/config/app.config.js). Nama toko digunakan di navigasi, footer, judul halaman, dan pesan WhatsApp. Nomor admin sudah diisi dengan `6281938159334` dalam format internasional.
- Edit produk, variasi, harga rupiah, label, dan ketersediaan di [products.json](public/data/products.json). Gunakan `id` dan `slug` yang unik serta pertahankan keduanya saat memperbarui produk yang sudah ada.
- Katalog aktif menampilkan produk berkategori `bunga-satin` dan `mini-daisy`. Produk contoh dengan kategori lama tetap tersimpan di JSON. Untuk menampilkan produk baru, isi `category` dengan salah satu slug di [categories.json](src/data/categories.json).
- Ubah daftar warna bunga per kategori dan daftar warna bungkus yang berlaku untuk semua produk di [category-colors.js](src/config/category-colors.js). Angka `price` pada produk dan variasi adalah harga mulai dari. Admin mengonfirmasi harga akhir melalui WhatsApp.
- Simpan foto WebP di [public/assets/products](public/assets/products). Isi `images` dengan path relatif seperti `assets/products/mawar-blush.webp`, dan deskripsikan fotonya di `image_alt`.
- Ganti data contoh dan foto ilustrasi dengan katalog toko sebelum publikasi. Setelah itu, atur `exampleCatalog` ke `false`. Isi `siteUrl` dengan URL publik HTTPS untuk mengaktifkan URL kanonis dan gambar Open Graph.

Checkout mengambil katalog terbaru sebelum membuka WhatsApp. Jika harga berubah, pelanggan meninjau total baru dan menekan tombol pesan lagi. Jika produk menjadi tidak tersedia, pelanggan dapat menghapusnya dari keranjang. Aplikasi menyimpan ID produk, variasi, dan kuantitas dalam LocalStorage. Detail checkout menjadi draf pesan yang dikirim sendiri oleh pelanggan dari WhatsApp.

## Publikasi

Aplikasi menghasilkan folder statis `dist/` dengan path aset relatif dan routing berbasis hash. Setelah memilih hosting yang mendukung toko aktif, sambungkan repositori GitHub ke penyedia hosting atau unggah hasil build. Gunakan `npm ci` untuk instalasi, `npm run build` sebagai perintah build, dan `dist` sebagai direktori publikasi.

GitHub Pages digunakan untuk demo nonkomersial. Di repositori GitHub, pilih **Settings → Pages → Source → GitHub Actions**. Workflow **Deploy demo to GitHub Pages** akan menjalankan `npm run build:pages` dan memublikasikan isi `dist/` saat ada push ke `main`. Workflow juga bisa dijalankan manual dari tab **Actions**.

Checkout demo adalah simulasi tanpa formulir data pelanggan atau tautan pemesanan. Untuk toko aktif dengan checkout WhatsApp, gunakan `npm run build` dan penyedia hosting yang mendukung toko online. [Batas penggunaan GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Foto ilustrasi

Banner dan foto contoh dibuat dengan alat ImageGen bawaan dan disimpan dalam format WebP di [public/assets](public/assets).

<details>
<summary>Prompt foto</summary>

**Banner**

Photorealistic premium Indonesian florist campaign image for a website hero. Portrait aspect ratio 4:5. A single large lush hand-tied bouquet of pale blush garden roses, pink peonies, cream lisianthus, white chamomile and a touch of eucalyptus, wrapped in muted rose and ivory Korean matte papers, tied with a flowing dark burgundy satin ribbon. An unobtrusive hand in a cream linen sleeve from bottom right holds stems, no face or body. Bouquet fills central frame. Warm dusty pink beige plaster-studio backdrop, soft directional late-afternoon light with gentle window shadows from upper left. A sophisticated modern floral editorial, natural flower textures, soft film grain, warm contrast. Plenty of breathing room at edges. No text, graphics, watermark or borders.

**Foto produk**

Photoreal premium small florist ecommerce product photography. Create one combined landscape contact sheet containing exactly six equally sized square photographic tiles in 3 columns x 2 rows, no borders, no gaps, no text. Each individual bouquet is centered and fully contained within its own tile with generous padding for square cropping, distinct muted monochromatic studio backdrop, diagonal soft window light, natural texture. Top left: blush garden roses with cream lisianthus in rose paper and satin ribbon on pale old rose. Top middle: cheerful pale lilac graduation bouquet with yellow sunflowers and small navy academic mortarboard on cream lavender. Top right: preserved-looking ivory artificial tulips and eucalyptus in sage wrapping on sage green. Bottom left: decorative generic folded pink banknotes with no legible text, roses and baby's breath wrapped with a wine ribbon on pale blush. Bottom middle: snack bouquet of unbranded gold and white chocolate packets and miniature biscuits, cocoa brown ribbon, oatmeal background. Bottom right: custom wildflower bouquet with peach, pink, periwinkle seasonal blooms in translucent ivory handmade paper on warm peach background. Six tiles must be separated only by hard background-color edges exactly on a 3x2 grid. Elegant, airy high-end photography.

</details>
