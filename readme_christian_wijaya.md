# Christian Wijaya — Luxury Fashion & Atelier Web Project

**Christian Wijaya** adalah proyek pengembangan situs web front-end bertema merek fesyen dan *luxury wear* yang menampilkan identitas rumah mode (*atelier*, *boutique*, dan *showroom*), koleksi busana dan aksesori eksklusif, serta informasi acara (*events*). Proyek ini mencakup perancangan antarmuka di Figma, implementasi halaman web multi-halaman dengan **HTML5, CSS3, dan JavaScript**, serta kurasi aset visual dan dokumentasi proyek.

---

## Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Struktur Direktori & Berkas](#struktur-direktori--berkas)
- [Halaman & Fitur Utama](#halaman--fitur-utama)
- [Desain UI/UX & Aset Multimedia](#desain-uiux--aset-multimedia)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Cara Menjalankan Proyek](#cara-menjalankan-proyek)
- [Catatan Struktur Aset](#catatan-struktur-aset)

---

## Tentang Proyek

Proyek ini dirancang untuk merepresentasikan pengalaman digital sebuah merek fesyen mewah (*luxury fashion house*). Melalui perpaduan tata letak editorial, katalog produk lengkap, halaman detail item, dan profil butik/atelier internasional (seperti Paris Boutique dan Tokyo Showroom), situs ini bertujuan menonjolkan estetika merek **Christian Wijaya** secara menyeluruh.

---

## Struktur Direktori & Berkas

```text
Web Project/
├── index.html                          # Halaman utama (Beranda & showcase koleksi)
├── product.html                        # Halaman katalog produk busana & aksesori
├── details.html                        # Halaman detail spesifikasi & tampilan produk
├── event.html                          # Halaman acara, peluncuran koleksi, & eksibisi
├── aboutus.html                        # Halaman profil merek, atelier, & butik
├── styles.css                          # Stylesheet utama untuk tata letak, tipografi, & responsivitas
├── script.js                           # Logika interaktif front-end
├── Christian Wijaya.fig                # Berkas desain prototipe UI/UX (Figma)
└── Aset dan Dokumentasi/               # Folder aset gambar, video, & dokumentasi
    ├── CWlogo.png                      # Logo resmi merek Christian Wijaya
    ├── Dokumentasi Lab Project.docx    # Dokumen laporan/dokumentasi proyek lab
    ├── LIMÉ SUMMER'25 STUDIO COLLECTION.mp4  # Video kampanye koleksi
    └── [Berkas Gambar Produk, Atelier, & Showroom]
```

---

## Halaman & Fitur Utama

1. **Beranda (`index.html`)**
   - Menampilkan *hero header*, identitas visual merek (`CWlogo.png`), sorotan koleksi terbaru, serta navigasi menuju seluruh bagian situs.
2. **Katalog Produk (`product.html`)**
   - Menyajikan daftar koleksi busana formal, gaun malam, dan aksesori mewah, antara lain:
     - *Charcoal Business Suit* & *Executive Suit*
     - *Royal Blue Tuxedo*
     - *Golden Hour Maxi Dress*, *Crimson Rose Cocktail*, & *Midnight Elegance Gown*
     - *Ivory Wedding Dress*
     - *Heritage Leather Bag*, *Diamond Silk Scarf*, & *Plain Platinum Men's Cufflink*
3. **Detail Produk (`details.html`)**
   - Menampilkan informasi mendalam untuk produk terpilih beserta tampilan visual dan interaktivitas yang dikelola melalui `script.js`.
4. **Acara (`event.html`)**
   - Memuat informasi seputar peragaan busana, peluncuran koleksi (*studio collection*), dan agenda eksklusif merek.
5. **Tentang Kami (`aboutus.html`)**
   - Menceritakan latar belakang merek **Christian Wijaya**, keahlian kerajinan (*savoir-faire*), *atelier workshop*, serta kehadiran global seperti *Paris Boutique* dan *Tokyo Showroom*.

---

## Desain UI/UX & Aset Multimedia

- **Prototipe Desain (`Christian Wijaya.fig`):** Berkas sumber Figma yang memuat rancangan antarmuka, sistem grid, palet warna, dan alur pengguna sebelum tahap implementasi kode.
- **Aset Visual & Video (`Aset dan Dokumentasi/`):**
  - **Identitas & Brand:** `CWlogo.png`, `christian wijaya.jpg`, `Home header`
  - **Lokasi & Craftsmanship:** `atelier workshop`, `paris boutiqiue`, `Tokyo showroom.jpg`, `Loro-Piana_Savoir-Faire-7.jpg`
  - **Katalog Busana & Aksesori:** Koleksi foto beresolusi tinggi untuk kategori *menswear*, *womenswear*, *bridal*, dan *accessories*
  - **Multimedia:** Video kampanye `LIMÉ SUMMER'25 STUDIO COLLECTION.mp4`
- **Dokumentasi (`Dokumentasi Lab Project.docx`):** Dokumen pendukung yang merangkum proses perancangan dan pengembangan proyek.

---

## Teknologi yang Digunakan

- **HTML5** — Struktur semantik untuk lima halaman utama situs web.
- **CSS3 (`styles.css`)** — Pengaturan tata letak, styling komponen visual, dan estetika merek mewah.
- **JavaScript (`script.js`)** — Penanganan interaksi pengguna dan perilaku dinamis pada halaman web.
- **Figma (`Christian Wijaya.fig`)** — Perancangan *wireframe* dan *high-fidelity UI/UX design*.

---

## Cara Menjalankan Proyek

Karena proyek ini merupakan aplikasi web *front-end* statis, tidak diperlukan proses instalasi dependensi atau *build* khusus:

1. **Ekstrak arsip proyek** dan masuk ke direktori `Web Project/`.
2. **Buka melalui browser:**
   - Klik dua kali pada berkas `index.html` untuk membukanya langsung di peramban (*Chrome*, *Edge*, *Firefox*, atau *Safari*), **atau**
   - Gunakan ekstensi **Live Server** di Visual Studio Code pada `index.html` agar pemuatan aset dan navigasi antarhalaman berjalan optimal.
3. **Membuka berkas desain (opsional):**
   - Impor berkas `Christian Wijaya.fig` ke dalam aplikasi **Figma** (Desktop atau Web) untuk meninjau rancangan UI/UX aslinya.

---

## Catatan Struktur Aset

- Seluruh berkas media saat ini tersimpan di dalam subdirektori `Aset dan Dokumentasi/`. Pastikan jalur (*path*) referensi gambar dan video di dalam berkas HTML/CSS tetap sesuai jika melakukan pemindahan atau reorganisasi folder.
- Untuk kebutuhan *deployment* ke layanan hosting web statis (seperti GitHub Pages, Netlify, atau Vercel), disarankan memastikan penamaan berkas dan ekstensi media konsisten agar dapat dimuat di semua sistem operasi.