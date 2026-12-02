# PRODUCT REQUIREMENTS DOCUMENT (PRD)

# Aplikasi Web Katalog dan Pemesanan Buket Bunga

**Versi:** 1.0\
**Platform:** Web Application\
**Deployment:** GitHub Pages (`github.io`)\
**Tipe Aplikasi:** Static Web Application\
**Metode Pemesanan:** WhatsApp Integration

------------------------------------------------------------------------

## 1. Project Overview

### 1.1 Latar Belakang

Aplikasi ini merupakan platform katalog dan pemesanan buket bunga
berbasis website yang bertujuan membantu bisnis florist dalam memasarkan
produk secara online.

Website menyediakan katalog produk yang dapat dilihat oleh calon
pelanggan, lengkap dengan foto, nama produk, deskripsi, harga, kategori,
dan informasi lainnya.

Untuk proses transaksi, pelanggan tidak melakukan pembayaran langsung
melalui website. Pelanggan dapat memilih produk dan mengatur detail
pesanan melalui fitur pemesanan yang akan mengarahkan mereka ke WhatsApp
admin menggunakan pesan otomatis yang sudah terisi detail pesanan.

### 1.2 Tujuan Aplikasi

1.  Menyediakan katalog buket bunga secara online.
2.  Mempermudah pelanggan menemukan produk berdasarkan kategori.
3.  Menampilkan informasi produk secara lengkap dan menarik.
4.  Mempermudah pelanggan melakukan pemesanan melalui WhatsApp.
5.  Menjadi media promosi digital untuk bisnis florist.
6.  Menyediakan website yang ringan, responsif, dan mudah diakses.

### 1.3 Target Pengguna

-   Pelanggan yang ingin membeli buket bunga.
-   Pelanggan yang mencari hadiah untuk wisuda, ulang tahun,
    anniversary, dan acara lainnya.
-   Pemilik bisnis florist sebagai pengelola katalog produk.

------------------------------------------------------------------------

## 2. Scope Aplikasi

### 2.1 Fitur Utama

  No.   Fitur                  Deskripsi
  ----- ---------------------- --------------------------------------------
  1     Homepage               Halaman utama dan informasi bisnis
  2     Product Catalog        Menampilkan seluruh produk buket
  3     Product Category       Filter produk berdasarkan kategori
  4     Product Detail         Detail informasi produk
  5     Search Product         Pencarian produk
  6     Shopping Cart          Menampung produk pilihan sebelum pemesanan
  7     Order Form             Formulir detail pemesanan
  8     WhatsApp Integration   Mengirim detail pesanan ke WhatsApp
  9     Contact Information    Informasi kontak dan media sosial
  10    Responsive Design      Tampilan desktop, tablet, dan mobile

### 2.2 Fitur di Luar Scope

Untuk tahap pertama, aplikasi tidak mencakup:

-   Payment gateway.
-   Transaksi pembayaran online.
-   User registration dan login.
-   Dashboard admin berbasis backend.
-   Database server.
-   Tracking status pesanan otomatis.
-   Manajemen stok secara real-time.
-   Pengiriman dan integrasi kurir otomatis.

------------------------------------------------------------------------

## 3. Functional Requirements

### 3.1 Homepage

Halaman utama menjadi landing page yang memperkenalkan bisnis florist.

Komponen:

-   Navigation bar.
-   Hero section dengan banner atau foto buket unggulan.
-   Headline dan deskripsi bisnis.
-   Tombol "Lihat Katalog".
-   Featured products.
-   Product categories.
-   Keunggulan layanan.
-   Testimoni pelanggan (opsional).
-   Call to action pemesanan.
-   Footer berisi kontak dan media sosial.

### 3.2 Product Catalog

Halaman katalog menampilkan seluruh produk yang tersedia.

Informasi produk:

-   Foto produk.
-   Nama produk.
-   Harga.
-   Kategori.
-   Deskripsi singkat.
-   Label produk (Best Seller, New Arrival, dan sebagainya).

Fitur:

-   Menampilkan daftar produk dalam bentuk grid.
-   Filter berdasarkan kategori.
-   Pencarian berdasarkan nama produk.
-   Pengurutan harga termurah dan termahal.
-   Tombol melihat detail produk.
-   Tombol tambah ke keranjang.

### 3.3 Product Category

Kategori produk yang direncanakan:

  Kategori             Deskripsi
  -------------------- -------------------------
  Flower Bouquet       Buket bunga segar
  Money Bouquet        Buket uang
  Snack Bouquet        Buket makanan ringan
  Graduation Bouquet   Buket wisuda
  Artificial Flower    Buket bunga artificial
  Custom Bouquet       Buket sesuai permintaan

Kategori dapat disesuaikan dengan kebutuhan bisnis.

### 3.4 Product Detail

Halaman detail produk menampilkan:

-   Galeri foto produk.
-   Nama produk.
-   Harga produk.
-   Deskripsi lengkap.
-   Kategori.
-   Pilihan variasi (jika tersedia).
-   Informasi ketersediaan.
-   Input jumlah pesanan.
-   Tombol "Tambah ke Keranjang".
-   Tombol "Pesan Sekarang".

### 3.5 Shopping Cart

Keranjang digunakan untuk menampung produk yang ingin dipesan pelanggan.

Informasi yang ditampilkan:

-   Foto produk.
-   Nama produk.
-   Harga satuan.
-   Jumlah pesanan.
-   Subtotal.
-   Total keseluruhan.

Fitur:

-   Menambah jumlah produk.
-   Mengurangi jumlah produk.
-   Menghapus produk.
-   Mengosongkan keranjang.
-   Melanjutkan ke formulir pemesanan.

Data keranjang disimpan menggunakan LocalStorage browser sehingga tetap
tersedia ketika halaman di-refresh.

### 3.6 Order Form

Formulir pemesanan digunakan untuk mengumpulkan informasi pelanggan.

  Field                Tipe       Required
  -------------------- ---------- -------------
  Nama Pemesan         Text       Ya
  Nomor WhatsApp       Text       Tidak
  Tanggal Dibutuhkan   Date       Ya
  Waktu Pengambilan    Time       Tidak
  Metode Penerimaan    Select     Ya
  Alamat Pengiriman    Textarea   Kondisional
  Catatan Tambahan     Textarea   Tidak

Pilihan metode penerimaan:

-   Pickup / Ambil sendiri.
-   Delivery / Pengiriman.

Jika pelanggan memilih delivery, alamat pengiriman wajib diisi.

### 3.7 WhatsApp Integration

Integrasi WhatsApp menjadi bagian utama proses transaksi.

Setelah pelanggan mengisi formulir dan menekan tombol "Pesan via
WhatsApp", sistem akan:

1.  Melakukan validasi data pemesanan.
2.  Mengambil seluruh produk dari keranjang.
3.  Menghitung total pesanan.
4.  Membuat format pesan otomatis.
5.  Membuka WhatsApp dengan pesan yang sudah terisi.
6.  Pelanggan mengirimkan pesan tersebut kepada admin.

Contoh format pesan:

``` text
Halo, saya ingin melakukan pemesanan buket bunga.

*DETAIL PEMESANAN*

Nama: [Nama Pemesan]

*PRODUK*
1. Buket Mawar Premium
   Jumlah: 1
   Harga: Rp150.000

2. Buket Wisuda
   Jumlah: 2
   Harga: Rp100.000 x 2

*TOTAL: Rp350.000*

*TANGGAL PEMESANAN*
Tanggal Dibutuhkan: 10 Desember 2026
Waktu: 14.00

Metode Penerimaan: Delivery
Alamat: [Alamat Pengiriman]

Catatan:
Mohon menggunakan wrapping warna pink.

Terima kasih.
```

Integrasi menggunakan URL:

``` text
https://wa.me/628XXXXXXXXXX?text=ENCODED_MESSAGE
```

Nomor WhatsApp admin disimpan dalam konfigurasi aplikasi. Nomor harus
menggunakan format internasional tanpa tanda `+`, spasi, atau tanda
baca.

**Catatan:** Website hanya membuka WhatsApp dan menyiapkan pesan. Pesan
tetap harus dikirim oleh pelanggan secara manual. Website tidak dapat
memastikan bahwa pesan sudah dikirim atau pesanan sudah dikonfirmasi
admin.

------------------------------------------------------------------------

## 4. Non-Functional Requirements

### 4.1 Performance

-   Website memiliki waktu loading yang ringan.
-   Optimasi ukuran gambar produk.
-   Menggunakan format WebP atau format gambar modern.
-   Lazy loading untuk gambar katalog.
-   Menghindari penggunaan library yang tidak diperlukan.

### 4.2 Responsive Design

Website harus mendukung:

-   Mobile Android dan iOS.
-   Tablet.
-   Desktop.

Prioritas desain adalah mobile-first karena pelanggan kemungkinan besar
mengakses katalog melalui smartphone.

### 4.3 Security

-   Tidak menyimpan informasi sensitif pelanggan di server.
-   Validasi seluruh input formulir.
-   Nomor WhatsApp admin dikelola melalui konfigurasi.
-   Tidak menaruh API key atau credential rahasia di frontend.
-   Data LocalStorage hanya digunakan untuk kebutuhan keranjang dan
    bukan sebagai penyimpanan transaksi resmi.

### 4.4 SEO

-   Menggunakan semantic HTML.
-   Meta title dan description.
-   Open Graph untuk preview ketika website dibagikan.
-   Struktur URL yang mudah dibaca.
-   Optimasi gambar dan alt text.

------------------------------------------------------------------------

## 5. UI/UX Design Concept

### 5.1 Design Direction

Konsep desain yang diusulkan:

**Modern Floral -- Elegant -- Minimalist**

Karakteristik:

-   Dominasi warna soft pink.
-   Kombinasi putih dan cream.
-   Aksen warna sage green.
-   Tipografi elegan.
-   Foto produk berukuran besar.
-   Layout bersih dengan whitespace yang cukup.
-   Rounded corners dan elemen visual yang lembut.

### 5.2 Color Palette

  Penggunaan   Warna
  ------------ ------------------------
  Primary      Soft Pink (`#E8A8B5`)
  Secondary    Cream (`#FFF7F0`)
  Accent       Sage Green (`#A8B5A0`)
  Background   White (`#FFFFFF`)
  Text         Dark Brown (`#463B3B`)

### 5.3 Halaman Aplikasi

1.  Home
2.  Catalog
3.  Product Detail
4.  Shopping Cart
5.  Checkout
6.  About Us
7.  Contact

------------------------------------------------------------------------

## 6. Application Flow

### 6.1 Customer Flow

1.  Pelanggan membuka website.
2.  Pelanggan melihat homepage.
3.  Pelanggan membuka katalog.
4.  Pelanggan memilih kategori atau mencari produk.
5.  Pelanggan membuka detail produk.
6.  Pelanggan memilih jumlah produk.
7.  Pelanggan menambahkan produk ke keranjang.
8.  Pelanggan membuka keranjang.
9.  Pelanggan memeriksa produk dan total harga.
10. Pelanggan melanjutkan ke checkout.
11. Pelanggan mengisi informasi pemesanan.
12. Sistem melakukan validasi.
13. Sistem membuat pesan WhatsApp.
14. WhatsApp terbuka dengan detail pesanan.
15. Pelanggan mengirim pesan kepada admin.
16. Admin melakukan konfirmasi pesanan secara manual.

### 6.2 Application Flow Diagram

``` text
Customer
   |
   v
Homepage
   |
   v
Catalog
   |
   v
Product Detail
   |
   v
Shopping Cart
   |
   v
Checkout
   |
   v
WhatsApp
   |
   v
Admin Confirmation
```

------------------------------------------------------------------------

## 7. Data Structure

Karena aplikasi menggunakan GitHub Pages tanpa backend, data produk akan
dikelola melalui file JSON yang disimpan di repository.

### 7.1 Product

Contoh struktur data:

``` json
{
  "id": 1,
  "name": "Buket Mawar Premium",
  "slug": "buket-mawar-premium",
  "category": "flower-bouquet",
  "price": 150000,
  "description": "Buket bunga mawar premium dengan wrapping elegan.",
  "images": [
    "/assets/products/mawar-1.webp",
    "/assets/products/mawar-2.webp"
  ],
  "is_available": true,
  "is_featured": true,
  "badge": "Best Seller"
}
```

### 7.2 Category

``` json
{
  "id": 1,
  "name": "Flower Bouquet",
  "slug": "flower-bouquet",
  "description": "Koleksi buket bunga segar."
}
```

### 7.3 Business Configuration

``` javascript
export const appConfig = {
  businessName: "Nama Florist",
  whatsappNumber: "628XXXXXXXXXX",
  instagramUrl: "https://instagram.com/namaflorist",
  address: "Alamat toko",
  currency: "IDR"
};
```

### 7.4 Cart

Data keranjang disimpan pada LocalStorage:

``` json
[
  {
    "product_id": 1,
    "name": "Buket Mawar Premium",
    "price": 150000,
    "quantity": 2
  }
]
```

Harga dan ketersediaan harus diperiksa kembali berdasarkan katalog
terbaru saat checkout. Karena tidak ada backend, data katalog pada
website merupakan sumber informasi harga yang ditampilkan, bukan sistem
stok real-time.

------------------------------------------------------------------------

## 8. Technology Stack

Rekomendasi teknologi:

  Layer              Teknologi
  ------------------ -------------------------
  Frontend           ReactJS
  Build Tool         Vite
  Styling            Tailwind CSS
  Routing            React Router
  State Management   React Context / Zustand
  Storage            LocalStorage
  Data Source        JSON
  Icon               Lucide React
  Image              WebP
  Deployment         GitHub Pages
  Transaction        WhatsApp Click to Chat

### 8.1 Deployment Architecture

``` text
GitHub Repository
       |
       v
GitHub Actions
       |
       v
Build Process (Vite)
       |
       v
Static Files (dist)
       |
       v
GitHub Pages
       |
       v
Customer Browser
       |
       v
WhatsApp
```

Aplikasi tidak membutuhkan:

-   VPS.
-   Hosting backend.
-   Database server.
-   API server.

### 8.2 GitHub Pages Configuration

Deployment dilakukan menggunakan GitHub Actions.

Tahapan:

1.  Developer melakukan push ke branch `main`.
2.  GitHub Actions menjalankan proses build.
3.  Aplikasi menghasilkan folder `dist`.
4.  GitHub Pages melakukan deployment.
5.  Website dapat diakses melalui domain `github.io`.

Catatan teknis:

-   Konfigurasi Vite `base` harus disesuaikan dengan nama repository
    jika menggunakan project site.
-   Routing dapat menggunakan `HashRouter` agar URL halaman dapat
    diakses langsung tanpa konfigurasi rewrite server.
-   Seluruh asset harus menggunakan path yang kompatibel dengan base
    URL.
-   Repository dan workflow GitHub Actions perlu dikonfigurasi agar
    deployment berjalan otomatis.

------------------------------------------------------------------------

## 9. Project Structure

Rekomendasi struktur project:

``` text
bouquet-store/
│
├── public/
│   ├── assets/
│   │   ├── products/
│   │   ├── banners/
│   │   └── logo/
│   │
│   └── favicon.ico
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── CategoryCard.jsx
│   │   └── CartItem.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Catalog.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   │
│   ├── context/
│   │   └── CartContext.jsx
│   │
│   ├── data/
│   │   ├── products.json
│   │   └── categories.json
│   │
│   ├── config/
│   │   └── app.config.js
│   │
│   ├── utils/
│   │   ├── currency.js
│   │   └── whatsapp.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

------------------------------------------------------------------------

## 10. Acceptance Criteria

Aplikasi dianggap memenuhi kebutuhan tahap pertama apabila:

1.  Homepage dapat diakses dengan baik.
2.  Seluruh produk dapat ditampilkan dari data JSON.
3.  Kategori dapat digunakan untuk memfilter produk.
4.  Pencarian produk berfungsi.
5.  Detail produk menampilkan informasi yang benar.
6.  Pelanggan dapat menambahkan produk ke keranjang.
7.  Pelanggan dapat mengubah jumlah produk.
8.  Total harga dihitung secara otomatis.
9.  Keranjang tetap tersedia setelah halaman di-refresh.
10. Form checkout dapat divalidasi.
11. Pesan WhatsApp dibuat sesuai detail pemesanan.
12. WhatsApp dapat dibuka melalui tombol pemesanan.
13. Website responsif di perangkat mobile dan desktop.
14. Website dapat diakses melalui GitHub Pages.

------------------------------------------------------------------------

## 11. Development Roadmap

### Phase 1 -- Foundation

-   Setup ReactJS + Vite.
-   Setup Tailwind CSS.
-   Konfigurasi routing.
-   Setup struktur project.
-   Setup GitHub Repository.

### Phase 2 -- UI Development

-   Homepage.
-   Navigation bar.
-   Footer.
-   Catalog page.
-   Product card.
-   Product detail.
-   About dan Contact page.

### Phase 3 -- Functional Development

-   Product search.
-   Category filter.
-   Shopping cart.
-   LocalStorage integration.
-   Checkout form.
-   WhatsApp integration.

### Phase 4 -- Testing

-   Functional testing.
-   Responsive testing.
-   Checkout validation.
-   WhatsApp message testing.
-   Browser compatibility testing.

### Phase 5 -- Deployment

-   Setup GitHub Actions.
-   Configure Vite base path.
-   Deploy ke GitHub Pages.
-   Final testing pada production URL.

------------------------------------------------------------------------

## 12. Future Enhancement

Fitur yang dapat dikembangkan pada tahap selanjutnya:

1.  Admin dashboard untuk pengelolaan katalog.
2.  Integrasi CMS seperti Decap CMS agar admin dapat mengubah katalog
    tanpa mengedit kode.
3.  Manajemen stok produk.
4.  Custom bouquet builder untuk memilih jenis bunga, warna wrapping,
    dan aksesoris.
5.  Upload referensi gambar buket dari pelanggan.
6.  Integrasi database dan backend apabila kebutuhan transaksi semakin
    kompleks.
7.  Riwayat pemesanan pelanggan.
8.  Sistem promo dan voucher.
9.  Integrasi analytics untuk mengetahui produk paling diminati.

------------------------------------------------------------------------

## 13. Assumptions and Limitations

1.  Website merupakan katalog dan sarana pengumpulan pesanan, bukan
    sistem transaksi penuh.
2.  Konfirmasi pesanan, ketersediaan produk, biaya pengiriman, dan
    pembayaran dilakukan admin melalui WhatsApp.
3.  Data produk dan harga diperbarui melalui repository pada versi awal.
4.  LocalStorage hanya menyimpan keranjang pada browser/perangkat
    pelanggan.
5.  Keranjang tidak tersinkronisasi antarperangkat.
6.  GitHub Pages hanya menyajikan file statis sehingga tidak dapat
    menjalankan backend seperti Laravel atau menyimpan database
    server-side.
7.  Nomor WhatsApp admin akan terlihat pada source frontend karena
    integrasi dilakukan dari browser.

------------------------------------------------------------------------

## 14. Conclusion

Aplikasi ini dirancang sebagai website katalog dan pemesanan buket bunga
yang sederhana, modern, dan mudah digunakan.

Dengan menggunakan ReactJS dan GitHub Pages, aplikasi dapat berjalan
tanpa membutuhkan server backend maupun database.

Integrasi WhatsApp digunakan sebagai media komunikasi transaksi antara
pelanggan dan admin sehingga proses pemesanan tetap praktis tanpa harus
membangun sistem pembayaran dan manajemen transaksi yang kompleks.

Pendekatan ini cocok untuk tahap awal bisnis florist yang ingin memiliki
katalog produk online dengan biaya infrastruktur minimal.
