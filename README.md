# JelajahNusa — Website Travel Agency

Website satu halaman untuk proyek Sertifikasi Kompetensi X RPL | Web Design.

## Cara menjalankan

1. Ekstrak folder `JelajahNusa-Website`.
2. Buka folder tersebut di Visual Studio Code.
3. Jalankan `index.html` melalui browser (bisa memakai ekstensi Live Server).
4. Koneksi internet diperlukan untuk memuat Bootstrap 5, Bootstrap Icons, dan Google Fonts dari CDN. Foto website sudah disimpan secara lokal di folder `assets/images`.

## Struktur folder

```text
JelajahNusa-Website/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
        ├── hero.jpg
        ├── bali.jpg
        ├── raja-ampat.jpg
        ├── bromo.jpg
        ├── labuan-bajo.jpg
        └── gallery-01.jpg – gallery-06.jpg
```

## Fitur utama

- Navigasi satu halaman menuju Home, About, Destinations, Packages, dan Contact.
- Hero menggunakan foto lanskap fullscreen setinggi viewport; tidak ada file video.
- Navbar transparan di atas hero, tetap fixed saat halaman digulir, lalu berubah menjadi latar terang dengan efek blur.
- Empat kartu destinasi dan empat kartu paket wisata.
- Modal detail paket diisi secara dinamis oleh JavaScript.
- Alur pemesanan menggunakan tiga overlay berurutan: detail paket → Plan a Trip → invoice simulasi.
- Form Plan a Trip tidak menjadi section di halaman utama. Form hanya muncul sebagai overlay kedua setelah tombol `Pesan Paket Ini` ditekan.
- Form Plan a Trip dibagi menjadi dua kelompok: Informasi Pemesan dan Detail Perjalanan.
- Ringkasan paket otomatis terisi sesuai pilihan pengunjung; pilihan paket masih dapat diubah melalui dropdown.
- Form booking meminta nama, email, paket, tanggal perjalanan, dan jumlah peserta (1–20 orang).
- Setelah form valid dan tombol `Kirim Rencana` ditekan, overlay Plan a Trip ditutup dan invoice muncul sebagai overlay ketiga.
- Invoice memuat nomor invoice, identitas pemesan, detail paket, tanggal perjalanan, jumlah peserta, harga per orang, serta estimasi total. Invoice bisa dicetak atau disimpan sebagai PDF melalui dialog print browser.
- Invoice hanya bukti simulasi permintaan perjalanan, bukan tagihan atau bukti pembayaran; tidak ada data yang disimpan ke server.
- Form Contact memeriksa kolom wajib dan format email.
- Galeri berisi enam foto dalam grid yang rapi dan seragam; setiap foto bisa dibuka dalam tampilan lebih besar.
- Responsive layout untuk desktop, tablet, dan smartphone.

## Peta kode — bagian mana yang harus diubah?

Kode sengaja **tidak dibuat minified atau dipendekkan secara berlebihan**. Tujuannya agar setiap bagian mudah dibaca, dipelajari, dan dijelaskan kepada penguji. Cari judul komentar berikut di file terkait.

| File | Penanda komentar | Kegunaan / apa yang bisa diubah |
|---|---|---|
| `index.html` | `01 — NAVBAR` | Nama brand, menu, dan tautan navigasi. |
| `index.html` | `02 — HOME / HERO` | Judul utama, deskripsi, tombol, dan konten hero. |
| `index.html` | `03 — ABOUT` | Deskripsi JelajahNusa dan nilai layanan. |
| `index.html` | `04 — DESTINATIONS` | Nama, lokasi, foto, dan deskripsi destinasi. |
| `index.html` | `05 — GALLERY` | Foto dan caption galeri. |
| `index.html` | `06 — PACKAGES` | Kartu paket yang terlihat di halaman utama. |
| `index.html` | `07 — CONTACT` | Informasi kontak dan form pesan. |
| `index.html` | `OVERLAY 01 — DETAIL PAKET` | Susunan isi popup detail paket. |
| `index.html` | `OVERLAY 02 — PLAN A TRIP` | Teks pengantar dan kolom input form booking. |
| `index.html` | `OVERLAY 03 — INVOICE` | Susunan informasi pada invoice. |
| `assets/css/style.css` | `OVERLAY 02 — PLAN A TRIP` | Warna, ukuran, jarak, kolom, dan responsive form booking. |
| `assets/css/style.css` | `THIRD OVERLAY — INVOICE` | Tampilan invoice dan tombol cetak. |
| `assets/js/script.js` | `01. DATA PAKET` | Nama paket, lokasi, foto, durasi, harga, deskripsi, dan fasilitas. |
| `assets/js/script.js` | `03. DETAIL PAKET` | Proses mengisi dan membuka popup detail paket. |
| `assets/js/script.js` | `04. PLAN A TRIP` | Pengisian otomatis paket dan perpindahan ke overlay form. |
| `assets/js/script.js` | `06. DATA DAN FORMAT INVOICE` | Format harga/tanggal dan pengisian isi invoice. |
| `assets/js/script.js` | `07. FORM BOOKING` | Validasi form serta perpindahan dari form ke invoice. |
| `assets/js/script.js` | `08. FORM CONTACT` | Validasi formulir Contact. |

### Contoh perubahan yang sering diminta

- **Mengganti harga atau nama paket:** buka `assets/js/script.js`, cari `01. DATA PAKET`, lalu ubah `name`, `price`, dan data paket yang sesuai. Sesuaikan juga teks kartu di bagian `06 — PACKAGES` dalam `index.html` agar sama.
- **Mengganti foto paket:** ubah properti `image` pada data paket di `script.js`, lalu pastikan file fotonya berada di `assets/images`.
- **Mengubah kolom form Plan a Trip:** buka `index.html`, cari `OVERLAY 02 — PLAN A TRIP`, lalu ubah bagian di dalam `#bookingForm`. Setiap kolom perlu memiliki `label`, `id`, dan `name` yang benar.
- **Mengubah tampilan form Plan a Trip:** buka `assets/css/style.css`, cari `OVERLAY 02 — PLAN A TRIP`.
- **Mengubah isi invoice:** buka `index.html` pada `OVERLAY 03 — INVOICE` untuk susunan elemen, dan `assets/js/script.js` pada fungsi `populateInvoice()` untuk data yang dimasukkan.
- **Mengubah tampilan invoice:** buka `assets/css/style.css`, cari `THIRD OVERLAY — INVOICE`.

## Catatan

Form booking dan Contact hanya simulasi frontend. Data tidak dikirim atau disimpan karena brief tidak meminta backend/database. Harga dan informasi paket ditampilkan sesuai project brief.
