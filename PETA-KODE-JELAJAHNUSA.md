# Peta Kode JelajahNusa

Dokumen ini membantu menjelaskan struktur kode saat presentasi. Setiap bagian
ditulis singkat supaya mudah dicari dan dijelaskan.

## 1. Ringkasan Proyek

JelajahNusa adalah website travel statis dengan fitur:

- Navbar yang berubah saat halaman di-scroll.
- Bagian hero, about, destinasi, galeri, paket, dan kontak.
- Detail paket dalam modal.
- Form "Plan a Trip" dengan validasi per field.
- Invoice otomatis setelah form valid.
- Semua overlay bisa di-scroll di layar kecil.
- Galeri foto dalam modal.
- Form kontak dengan validasi per field.

Teknologi yang dipakai:

- HTML5
- CSS3
- JavaScript dasar
- Bootstrap 5.3.3 lewat CDN
- Bootstrap Icons
- Google Fonts

## 2. Peta File

| File | Isi |
| --- | --- |
| `index.html` | Struktur halaman, modal, form, dan pemanggilan file CSS/JS. |
| `assets/css/style.css` | Semua tampilan: warna, layout, responsif, dan gaya cetak. |
| `assets/js/script.js` | Data paket, interaksi modal, validasi, invoice, navbar, dan animasi. |
| `assets/images/` | Gambar hero, destinasi, galeri, dan paket. |
| `README.md` | Catatan umum proyek. |

## 3. Peta Halaman (index.html)

Cari komentar pembatas seperti:

```html
<!-- =========================================
     NAMA BAGIAN
========================================= -->
```

| Bagian | Elemen penting | Yang dijelaskan |
| --- | --- | --- |
| HEAD & DEPENDENCIES | `<head>`, link Bootstrap, Google Fonts | Sumber library dan font. |
| NAVBAR | `.site-header`, `#mainNavbar` | Menu utama dan tombol mobile. |
| HERO | `#home`, `.hero` | Gambar pembuka dan judul utama. |
| ABOUT | `#about` | Cerita singkat JelajahNusa. |
| DESTINATIONS | `#destinations` | Kartu destinasi. |
| GALLERY | `.gallery-section` | Foto yang bisa diklik. |
| PACKAGES | `#packages` | Kartu paket dan tombol `data-package`. |
| CONTACT | `#contact`, `#contactForm` | Form kontak dan error per field. |
| FOOTER | `.site-footer` | Info penutup dan tahun otomatis. |
| OVERLAY DETAIL PAKET | `#packageModal`, `.modal-body` | Detail paket yang bisa di-scroll. |
| OVERLAY PLAN A TRIP | `#bookingModal`, `#bookingForm` | Form pemesanan, error per field, dan area scroll. |
| OVERLAY INVOICE | `#invoiceModal`, `.modal-body` | Ringkasan invoice yang bisa di-scroll. |
| OVERLAY GALERI | `#galleryModal` | Foto galeri ukuran besar. |

## 4. Peta CSS (assets/css/style.css)

Cari komentar pembatas seperti:

```css
/* =========================================
   NAMA BAGIAN
========================================= */
```

| Bagian | Isi |
| --- | --- |
| VARIABLES | Warna, font, lebar container, dan offset scroll. |
| GLOBAL STYLES | Reset dasar, body, link, gambar, dan skip link. |
| NAVBAR | Tampilan menu, logo, dan keadaan saat scroll. |
| BUTTONS | Gaya tombol. |
| HERO | Tampilan bagian pembuka. |
| SHARED SECTION STYLES | Gaya judul dan jarak antar bagian. |
| ABOUT | Layout bagian about. |
| DESTINATIONS | Grid dan kartu destinasi. |
| GALLERY | Grid galeri dan caption. |
| PACKAGES | Kartu paket dan harga. |
| FORM ELEMENTS | Input, label, dan pesan feedback. |
| CONTACT | Layout form kontak. |
| FOOTER | Tampilan footer. |
| OVERLAY DETAIL PAKET | Modal detail paket. |
| ANIMATIONS | Efek muncul saat di-scroll. |
| RESPONSIVE DESIGN | Penyesuaian tablet dan mobile. |
| VISUAL REFINEMENTS | Penyempurnaan tampilan. |
| OVERLAY PLAN A TRIP | Modal form pemesanan, termasuk gaya `.field-error` bersama. |
| RESPONSIVE REFINEMENTS | Penyesuaian modal di layar kecil. |
| OVERLAY INVOICE | Tampilan invoice. |
| OVERLAY SCROLL & SMALL SCREEN | Ukuran overlay dan gambar galeri di layar kecil. |
| PRINT STYLES | Aturan khusus saat invoice dicetak lewat browser. |

Catatan: `.field-error` dan `.has-error` dipakai bersama oleh form booking dan
form kontak. Gaya error ada di bagian OVERLAY PLAN A TRIP.

## 5. Peta JavaScript (assets/js/script.js)

| Bagian | Nama kode | Fungsi |
| --- | --- | --- |
| DATA PAKET WISATA | `dataPaket` | Menyimpan nama, harga, durasi, gambar, dan fasilitas paket. |
| MODAL SETUP | `modalPaket`, `modalBooking`, `modalInvoice`, `modalGaleri` | Menyiapkan modal Bootstrap. |
| PACKAGE DETAILS | `tampilkanDetailPaket()` | Mengisi dan membuka modal detail paket. |
| PACKAGE DETAILS | `tombolDetailPaket` | Mencari semua tombol `data-package`. |
| PLAN A TRIP | `cariPaket()` | Mencari data paket berdasarkan nama. |
| PLAN A TRIP | `perbaruiPilihanPaket()` | Mengubah kotak pilihan sesuai paket. |
| GALLERY | `tombolGaleri` | Membuka foto galeri yang diklik. |
| INVOICE | `formatRupiah()` | Mengubah angka menjadi format Rupiah. |
| INVOICE | `formatTanggal()` | Mengubah tanggal menjadi teks Indonesia. |
| INVOICE | `isiInvoice()` | Mengisi semua data invoice dan menghitung total. |
| BOOKING FORM | `hapusSemuaError()` | Membersihkan semua pesan error booking. |
| BOOKING FORM | `tampilkanError()` | Menampilkan error di bawah input booking. |
| CONTACT FORM | `hapusSemuaErrorKontak()` | Membersihkan semua pesan error form kontak. |
| CONTACT FORM | `tampilkanErrorKontak()` | Menampilkan error di bawah input kontak. |
| CONTACT FORM | `formKontak` | Menangani validasi dan pesan form kontak. |
| NAVBAR SCROLL | `aturNavbar()` | Menambah atau menghapus class saat scroll. |
| MOBILE NAVIGATION | `linkNavbar` | Menutup menu mobile setelah link diklik. |
| FOOTER & ANIMATIONS | `semuaReveal`, `pengamat` | Menampilkan elemen saat masuk layar. |

## 6. Alur Fitur Pemesanan

1. Pengunjung klik tombol "Lihat Detail" pada kartu paket.
2. JavaScript membaca nilai `data-package`.
3. `tampilkanDetailPaket()` mengisi modal detail.
4. Pengunjung klik "Pesan Paket Ini".
5. Modal detail ditutup, lalu modal booking dibuka.
6. Paket yang dipilih otomatis masuk ke form.
7. Saat form dikirim, `event.preventDefault()` mencegah reload.
8. Setiap input dicek satu per satu.
9. Kalau ada yang salah, `tampilkanError()` menampilkan pesan.
10. Kalau valid, `isiInvoice()` menghitung total.
11. Modal booking ditutup, lalu invoice ditampilkan.
12. Isi invoice yang panjang tetap bisa dibaca dengan scroll.

## 7. Alur Fitur Kontak

1. Pengunjung mengisi nama, email, subjek, dan pesan.
2. Saat form dikirim, `event.preventDefault()` mencegah reload.
3. `hapusSemuaErrorKontak()` membersihkan error lama.
4. Nama dicek wajib diisi dan minimal 3 karakter.
5. Email dicek wajib diisi dan formatnya valid.
6. Subjek dan pesan dicek wajib diisi.
7. `tampilkanErrorKontak()` menampilkan pesan di bawah input.
8. Fokus berpindah ke input pertama yang salah.
9. Kalau valid, pesan sukses ditampilkan dan form direset.

## 8. ID Penting yang Tidak Boleh Diubah Sembarangan

JavaScript mengambil elemen berdasarkan ID berikut:

- Form booking: `bookingForm`
- Input booking: `bookingName`, `bookingEmail`, `bookingPackage`,
  `bookingDate`, `bookingParticipants`
- Error booking: `errorName`, `errorEmail`, `errorPackage`, `errorDate`,
  `errorParticipants`
- Kotak pilihan paket: `bookingSelection`, `bookingSelectedName`,
  `bookingSelectedMessage`, `bookingSelectionStatus`
- Feedback booking: `bookingFeedback`
- Modal: `packageModal`, `bookingModal`, `invoiceModal`, `galleryModal`
- Detail paket: `modalPackageImage`, `modalPackageLocation`,
  `packageModalTitle`, `modalPackageHighlight`, `modalPackageDuration`,
  `modalPackagePrice`, `modalPackageDescription`, `modalPackageIncludes`,
  `bookFromModal`
- Galeri: `galleryModalImage`
- Invoice: `invoiceNumber`, `invoiceIssuedDate`, `invoiceCustomerName`,
  `invoiceCustomerEmail`, `invoicePackageName`, `invoiceDestination`,
  `invoiceTravelDate`, `invoiceDuration`, `invoiceItemName`,
  `invoiceItemDuration`, `invoiceQuantity`, `invoiceUnitPrice`,
  `invoiceLineTotal`, `invoiceTotal`
- Kontak: `contactForm`, `contactFeedback`, `contactName`, `contactEmail`,
  `contactSubject`, `contactMessage`
- Error kontak: `errorContactName`, `errorContactEmail`,
  `errorContactSubject`, `errorContactMessage`
- Lainnya: `currentYear`, `mainNavbar`, `booking-title`, `invoiceTitle`

Kalau ID di HTML diubah, JavaScript harus ikut diubah.

## 9. Konsep Coding yang Dipakai

| Konsep | Contoh di proyek |
| --- | --- |
| Variabel `const` dan `let` | `const dataPaket`, `let paketDipilih` |
| Object | Data setiap paket wisata. |
| Array | Daftar fasilitas, daftar bulan, dan daftar ID error. |
| Function | `cariPaket()`, `isiInvoice()`, `formatRupiah()` |
| `if` / `else if` / `else` | Validasi form dan pengecekan data. |
| `forEach` | Mengisi daftar fasilitas dan memasang event. |
| `addEventListener` | Menangani klik, submit, change, dan scroll. |
| `getElementById` | Mengambil elemen berdasarkan ID. |
| `querySelector` / `querySelectorAll` | Mengambil elemen berdasarkan selector. |
| `textContent` | Mengubah teks tanpa HTML. |
| `innerHTML` | Mengisi pesan error yang memakai ikon. |
| `classList` | Menambah atau menghapus class tampilan. |
| `dataset` | Membaca `data-package` dan `data-gallery-src`. |
| `event.preventDefault()` | Mencegah form reload halaman. |
| `Number()` dan `trim()` | Mengubah teks menjadi angka dan menghapus spasi. |
| `toLocaleString()` | Membuat format angka Rupiah. |
| `IntersectionObserver` | Animasi muncul saat elemen terlihat. |
| Bootstrap Modal | Membuka dan menutup modal. |

## 10. Urutan Demo Presentasi

1. Tampilkan halaman utama dan jelaskan navbar.
2. Scroll dan tunjukkan perubahan navbar.
3. Buka bagian destinasi dan galeri.
4. Klik satu paket, jelaskan isi modal.
5. Klik "Pesan Paket Ini".
6. Coba submit form kosong untuk menunjukkan validasi.
7. Isi form dengan benar.
8. Tunjukkan invoice dan hitungan total.
9. Scroll invoice untuk menunjukkan isinya tetap bisa dibaca.
10. Tutup invoice dan tunjukkan form kembali bersih.
11. Buka form kontak dan submit kosong untuk menunjukkan error per field.
12. Isi form kontak dengan benar dan kirim pesan simulasi.
13. Tutup dengan responsivitas mobile dan scroll setiap overlay.

## 11. Bagian yang Aman untuk Diedit

- Teks di `index.html`.
- Warna dan font di bagian `VARIABLES`.
- Data paket di `dataPaket`.
- Pesan validasi di `tampilkanError()` dan `tampilkanErrorKontak()`.
- Durasi animasi di bagian `ANIMATIONS`.

Bagian yang perlu hati-hati:

- ID elemen yang dipakai JavaScript.
- Struktur `data-package` pada kartu paket.
- Nama paket di `dataPaket` dan di `<option>` form.
- Rumus total invoice.
