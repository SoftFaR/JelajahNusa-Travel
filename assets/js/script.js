// ==========================================
// DATA PAKET WISATA
// Ubah nama, harga, durasi, dan fasilitas di bagian ini.
// ==========================================
const dataPaket = {
  bali: {
    name: 'Bali Escape',
    location: 'BALI',
    image: 'assets/images/bali.jpg',
    alt: 'Pura dan pegunungan di Bali',
    duration: '3 Hari 2 Malam',
    price: 'Rp2.450.000',
    highlight: 'Pantai, budaya, dan sunset.',
    description: 'Nikmati perpaduan suasana pantai, tradisi Bali, dan pemandangan matahari terbenam. Perjalanan dirancang untuk mengenal sisi santai sekaligus budaya Pulau Dewata.',
    includes: ['Transportasi lokal', 'Penginapan 2 malam', 'Tiket masuk destinasi', 'Pemandu perjalanan']
  },

  bromo: {
    name: 'Bromo Sunrise Trip',
    location: 'JAWA TIMUR',
    image: 'assets/images/bromo.jpg',
    alt: 'Pemandangan Gunung Bromo',
    duration: '2 Hari 1 Malam',
    price: 'Rp1.350.000',
    highlight: 'Sunrise dan lautan pasir.',
    description: 'Saksikan perubahan warna langit saat matahari terbit, lalu jelajahi lanskap pegunungan dan lautan pasir khas kawasan Bromo.',
    includes: ['Transportasi wisata', 'Penginapan 1 malam', 'Jeep kawasan Bromo', 'Pemandu perjalanan']
  },

  'raja-ampat': {
    name: 'Raja Ampat Discovery',
    location: 'PAPUA BARAT DAYA',
    image: 'assets/images/raja-ampat.jpg',
    alt: 'Gugusan pulau dan laut Raja Ampat',
    duration: '4 Hari 3 Malam',
    price: 'Rp5.750.000',
    highlight: 'Island hopping dan snorkeling.',
    description: 'Jelajahi gugusan pulau, menikmati kejernihan laut, dan mengenal keindahan bawah laut Raja Ampat melalui perjalanan antarpulau.',
    includes: ['Transportasi kapal lokal', 'Penginapan 3 malam', 'Perlengkapan snorkeling', 'Pemandu perjalanan']
  },

  'labuan-bajo': {
    name: 'Labuan Bajo Explorer',
    location: 'NUSA TENGGARA TIMUR',
    image: 'assets/images/labuan-bajo.jpg',
    alt: 'Pulau dan laut Labuan Bajo',
    duration: '3 Hari 2 Malam',
    price: 'Rp3.950.000',
    highlight: 'Pulau Komodo dan sailing.',
    description: 'Berlayar menjelajahi pulau-pulau eksotis di sekitar Labuan Bajo dan menikmati panorama laut dari atas kapal.',
    includes: ['Kapal wisata', 'Penginapan 2 malam', 'Tiket masuk destinasi', 'Pemandu perjalanan']
  }
};

// ==========================================
// MODAL SETUP
// ==========================================
const elemenModalPaket = document.getElementById('packageModal');
const modalPaket = new bootstrap.Modal(elemenModalPaket);

const elemenModalBooking = document.getElementById('bookingModal');
const modalBooking = new bootstrap.Modal(elemenModalBooking);

const elemenModalInvoice = document.getElementById('invoiceModal');
const modalInvoice = new bootstrap.Modal(elemenModalInvoice);

const elemenModalGaleri = document.getElementById('galleryModal');
const modalGaleri = new bootstrap.Modal(elemenModalGaleri);

let paketDipilih = '';

// ==========================================
// PACKAGE DETAILS
// ==========================================
function tampilkanDetailPaket(idPaket) {
  const paket = dataPaket[idPaket];

  if (!paket) {
    return;
  }

  paketDipilih = idPaket;

  document.getElementById('modalPackageImage').src = paket.image;
  document.getElementById('modalPackageImage').alt = paket.alt;
  document.getElementById('modalPackageLocation').textContent = paket.location;
  document.getElementById('packageModalTitle').textContent = paket.name;
  document.getElementById('modalPackageHighlight').textContent = paket.highlight;
  document.getElementById('modalPackageDuration').textContent = paket.duration;
  document.getElementById('modalPackagePrice').textContent = paket.price;
  document.getElementById('modalPackageDescription').textContent = paket.description;

  const daftarFasilitas = document.getElementById('modalPackageIncludes');
  daftarFasilitas.innerHTML = '';

  paket.includes.forEach(function (fasilitas) {
    const item = document.createElement('li');
    const ikon = document.createElement('i');
    ikon.className = 'bi bi-check-circle';
    item.appendChild(ikon);
    item.appendChild(document.createTextNode(fasilitas));
    daftarFasilitas.appendChild(item);
  });

  modalPaket.show();
}

const tombolDetailPaket = document.querySelectorAll('[data-package]');
tombolDetailPaket.forEach(function (tombol) {
  tombol.addEventListener('click', function () {
    tampilkanDetailPaket(tombol.dataset.package);
  });
});

// ==========================================
// PLAN A TRIP
// ==========================================
const pilihanPaket = document.getElementById('bookingPackage');
const kotakPilihan = document.getElementById('bookingSelection');
const namaPaketTerpilih = document.getElementById('bookingSelectedName');
const pesanPaketTerpilih = document.getElementById('bookingSelectedMessage');
const statusPaketTerpilih = document.getElementById('bookingSelectionStatus');

function cariPaket(namaPaket) {
  for (const id in dataPaket) {
    if (dataPaket[id].name === namaPaket) {
      return dataPaket[id];
    }
  }
  return null;
}

function perbaruiPilihanPaket() {
  const paket = cariPaket(pilihanPaket.value);

  if (!paket) {
    kotakPilihan.classList.remove('has-selection');
    namaPaketTerpilih.textContent = 'Belum ada paket dipilih';
    pesanPaketTerpilih.textContent = 'Paket akan terisi otomatis setelah kamu memilih perjalanan.';
    statusPaketTerpilih.textContent = 'MENUNGGU PILIHAN';
    return;
  }

  kotakPilihan.classList.add('has-selection');
  namaPaketTerpilih.textContent = paket.name;
  pesanPaketTerpilih.textContent = paket.duration + ' · ' + paket.price + ' / orang';
  statusPaketTerpilih.textContent = 'PAKET DIPILIH';
}

pilihanPaket.addEventListener('change', perbaruiPilihanPaket);
perbaruiPilihanPaket();

let bukaBookingSetelahTutup = false;

document.getElementById('bookFromModal').addEventListener('click', function () {
  const paket = dataPaket[paketDipilih];

  if (!paket) {
    return;
  }

  pilihanPaket.value = paket.name;
  perbaruiPilihanPaket();
  document.getElementById('bookingFeedback').textContent = '';
  hapusSemuaError();
  bukaBookingSetelahTutup = true;
  modalPaket.hide();
});

elemenModalPaket.addEventListener('hidden.bs.modal', function () {
  if (!bukaBookingSetelahTutup) {
    return;
  }

  bukaBookingSetelahTutup = false;
  modalBooking.show();
});

elemenModalBooking.addEventListener('shown.bs.modal', function () {
  document.getElementById('booking-title').focus({ preventScroll: true });
});

// ==========================================
// GALLERY
// ==========================================
const tombolGaleri = document.querySelectorAll('[data-gallery-src]');
tombolGaleri.forEach(function (tombol) {
  tombol.addEventListener('click', function () {
    const gambarGaleri = document.getElementById('galleryModalImage');
    gambarGaleri.src = tombol.dataset.gallerySrc;
    gambarGaleri.alt = tombol.dataset.galleryAlt;
    modalGaleri.show();
  });
});

// ==========================================
// INVOICE
// Total dihitung dari harga paket x jumlah peserta.
// ==========================================
const inputTanggal = document.getElementById('bookingDate');
const sekarang = new Date();
const tahunSekarang = sekarang.getFullYear();
const bulanSekarang = String(sekarang.getMonth() + 1).padStart(2, '0');
const tanggalSekarang = String(sekarang.getDate()).padStart(2, '0');
const tanggalHariIni = tahunSekarang + '-' + bulanSekarang + '-' + tanggalSekarang;

inputTanggal.min = tanggalHariIni;

function formatRupiah(angka) {
  return 'Rp ' + angka.toLocaleString('id-ID');
}

function formatTanggal(tanggal) {
  const namaBulan = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const bagianTanggal = tanggal.split('-');
  const tahun = bagianTanggal[0];
  const bulan = Number(bagianTanggal[1]) - 1;
  const hari = Number(bagianTanggal[2]);

  return hari + ' ' + namaBulan[bulan] + ' ' + tahun;
}

function isiInvoice(data) {
  const waktu = new Date();
  const kodeTanggal = waktu.getFullYear()
    + String(waktu.getMonth() + 1).padStart(2, '0')
    + String(waktu.getDate()).padStart(2, '0');
  const kodeWaktu = String(waktu.getHours()).padStart(2, '0')
    + String(waktu.getMinutes()).padStart(2, '0')
    + String(waktu.getSeconds()).padStart(2, '0');
  const nomorInvoice = 'JN-' + kodeTanggal + '-' + kodeWaktu;

  const paket = data.paket;
  const hargaSatuan = Number(paket.price.replace(/[^0-9]/g, ''));
  const hargaTotal = hargaSatuan * data.jumlahPeserta;

  document.getElementById('invoiceNumber').textContent = nomorInvoice;
  document.getElementById('invoiceIssuedDate').textContent = formatTanggal(tanggalHariIni);
  document.getElementById('invoiceCustomerName').textContent = data.nama;
  document.getElementById('invoiceCustomerEmail').textContent = data.email;
  document.getElementById('invoiceCustomerPhone').textContent = data.telepon !== '' ? data.telepon : '—';
  document.getElementById('invoicePackageName').textContent = paket.name;
  document.getElementById('invoiceDestination').textContent = paket.location;
  document.getElementById('invoiceTravelDate').textContent = 'Berangkat: ' + formatTanggal(data.tanggal);
  document.getElementById('invoiceDuration').textContent = paket.duration;
  document.getElementById('invoiceItemName').textContent = paket.name;
  document.getElementById('invoiceItemDuration').textContent = paket.duration;
  document.getElementById('invoiceQuantity').textContent = data.jumlahPeserta + ' orang';
  document.getElementById('invoiceUnitPrice').textContent = formatRupiah(hargaSatuan);
  document.getElementById('invoiceLineTotal').textContent = formatRupiah(hargaTotal);
  document.getElementById('invoiceTotal').textContent = formatRupiah(hargaTotal);
}

// ==========================================
// BOOKING FORM
// ==========================================
let bukaInvoiceSetelahTutup = false;
const formBooking = document.getElementById('bookingForm');
const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const polaTelepon = /^[+]?[\d\s()-]{8,20}$/;

function hapusSemuaError() {
  const daftarIdError = ['errorName', 'errorPhone', 'errorEmail', 'errorPackage', 'errorDate', 'errorParticipants'];

  daftarIdError.forEach(function (idError) {
    const kotakError = document.getElementById(idError);
    kotakError.textContent = '';
    kotakError.classList.remove('is-visible');
    kotakError.parentElement.classList.remove('has-error');
  });
}

function tampilkanError(idError, input, pesan) {
  const kotakError = document.getElementById(idError);
  kotakError.innerHTML = '<i class="bi bi-exclamation-circle"></i><span>' + pesan + '</span>';
  kotakError.classList.add('is-visible');
  input.parentElement.classList.add('has-error');
}

formBooking.addEventListener('submit', function (event) {
  event.preventDefault();
  hapusSemuaError();

  const inputNama = document.getElementById('bookingName');
  const inputTelepon = document.getElementById('bookingPhone');
  const inputEmail = document.getElementById('bookingEmail');
  const inputJumlah = document.getElementById('bookingParticipants');

  const nama = inputNama.value.trim();
  const telepon = inputTelepon.value.trim();
  const email = inputEmail.value.trim();
  const namaPaket = pilihanPaket.value;
  const jumlah = Number(inputJumlah.value);
  const tanggalBerangkat = inputTanggal.value;

  let adaError = false;

  if (nama === '') {
    tampilkanError('errorName', inputNama, 'Nama pemesan wajib diisi.');
    adaError = true;
  } else if (nama.length < 3) {
    tampilkanError('errorName', inputNama, 'Nama pemesan minimal 3 karakter.');
    adaError = true;
  }

  if (email === '') {
    tampilkanError('errorEmail', inputEmail, 'Email wajib diisi.');
    adaError = true;
  } else if (!polaEmail.test(email)) {
    tampilkanError('errorEmail', inputEmail, 'Format email belum valid. Contoh: nama@email.com');
    adaError = true;
  }

  if (telepon !== '' && !polaTelepon.test(telepon)) {
    tampilkanError('errorPhone', inputTelepon, 'Format nomor telepon belum valid. Contoh: 0812-3456-7890');
    adaError = true;
  }

  if (namaPaket === '') {
    tampilkanError('errorPackage', pilihanPaket, 'Paket wisata wajib dipilih.');
    adaError = true;
  }

  if (inputJumlah.value === '') {
    tampilkanError('errorParticipants', inputJumlah, 'Jumlah orang tidak boleh kosong.');
    adaError = true;
  } else if (jumlah < 1) {
    tampilkanError('errorParticipants', inputJumlah, 'Jumlah orang minimal 1 orang.');
    adaError = true;
  } else if (jumlah > 20) {
    tampilkanError('errorParticipants', inputJumlah, 'Jumlah orang maksimal 20 orang.');
    adaError = true;
  }

  if (tanggalBerangkat === '') {
    tampilkanError('errorDate', inputTanggal, 'Tanggal berangkat tidak boleh kosong.');
    adaError = true;
  } else if (tanggalBerangkat < tanggalHariIni) {
    tampilkanError('errorDate', inputTanggal, 'Tanggal berangkat tidak boleh kurang dari hari ini.');
    adaError = true;
  }

  if (adaError) {
    const inputPertamaSalah = document.querySelector('.form-field.has-error input, .form-field.has-error select');

    if (inputPertamaSalah) {
      inputPertamaSalah.focus();
    }
    return;
  }

  const paket = cariPaket(namaPaket);

  if (!paket) {
    tampilkanError('errorPackage', pilihanPaket, 'Silakan pilih paket wisata terlebih dahulu.');
    pilihanPaket.focus();
    return;
  }

  isiInvoice({
    nama: nama,
    telepon: telepon,
    email: email,
    paket: paket,
    tanggal: tanggalBerangkat,
    jumlahPeserta: jumlah
  });

  document.getElementById('bookingFeedback').textContent = '';
  bukaInvoiceSetelahTutup = true;
  modalBooking.hide();
});

elemenModalBooking.addEventListener('hidden.bs.modal', function () {
  if (!bukaInvoiceSetelahTutup) {
    return;
  }

  bukaInvoiceSetelahTutup = false;
  modalInvoice.show();
});

elemenModalInvoice.addEventListener('shown.bs.modal', function () {
  document.getElementById('invoiceTitle').focus({ preventScroll: true });
});

elemenModalInvoice.addEventListener('hidden.bs.modal', function () {
  formBooking.reset();
  pilihanPaket.value = '';
  inputTanggal.min = tanggalHariIni;
  hapusSemuaError();
  perbaruiPilihanPaket();
});

// ==========================================
// CONTACT FORM
// ==========================================
const formKontak = document.getElementById('contactForm');

function hapusSemuaErrorKontak() {
  const daftarIdError = ['errorContactName', 'errorContactPhone', 'errorContactEmail', 'errorContactSubject', 'errorContactMessage'];

  daftarIdError.forEach(function (idError) {
    const kotakError = document.getElementById(idError);
    kotakError.textContent = '';
    kotakError.classList.remove('is-visible');
    kotakError.parentElement.classList.remove('has-error');
  });
}

function tampilkanErrorKontak(idError, input, pesan) {
  const kotakError = document.getElementById(idError);
  kotakError.innerHTML = '<i class="bi bi-exclamation-circle"></i><span>' + pesan + '</span>';
  kotakError.classList.add('is-visible');
  input.parentElement.classList.add('has-error');
}

formKontak.addEventListener('submit', function (event) {
  event.preventDefault();
  hapusSemuaErrorKontak();

  const feedback = document.getElementById('contactFeedback');
  const inputNama = document.getElementById('contactName');
  const inputTelepon = document.getElementById('contactPhone');
  const inputEmail = document.getElementById('contactEmail');
  const inputSubjek = document.getElementById('contactSubject');
  const inputPesan = document.getElementById('contactMessage');

  const nama = inputNama.value.trim();
  const telepon = inputTelepon.value.trim();
  const email = inputEmail.value.trim();
  const subjek = inputSubjek.value.trim();
  const pesan = inputPesan.value.trim();

  let adaError = false;

  if (nama === '') {
    tampilkanErrorKontak('errorContactName', inputNama, 'Nama wajib diisi.');
    adaError = true;
  } else if (nama.length < 3) {
    tampilkanErrorKontak('errorContactName', inputNama, 'Nama minimal 3 karakter.');
    adaError = true;
  }

  if (email === '') {
    tampilkanErrorKontak('errorContactEmail', inputEmail, 'Email wajib diisi.');
    adaError = true;
  } else if (!polaEmail.test(email)) {
    tampilkanErrorKontak('errorContactEmail', inputEmail, 'Format email belum valid. Contoh: nama@email.com');
    adaError = true;
  }

  if (telepon !== '' && !polaTelepon.test(telepon)) {
    tampilkanErrorKontak('errorContactPhone', inputTelepon, 'Format nomor telepon belum valid. Contoh: 0812-3456-7890');
    adaError = true;
  }

  if (subjek === '') {
    tampilkanErrorKontak('errorContactSubject', inputSubjek, 'Subjek wajib diisi.');
    adaError = true;
  }

  if (pesan === '') {
    tampilkanErrorKontak('errorContactMessage', inputPesan, 'Pesan wajib diisi.');
    adaError = true;
  }

  if (adaError) {
    const inputPertamaSalah = formKontak.querySelector('.form-field.has-error input, .form-field.has-error textarea');

    if (inputPertamaSalah) {
      inputPertamaSalah.focus();
    }

    feedback.textContent = '';
    feedback.classList.remove('success');
    return;
  }

  feedback.textContent = 'Terima kasih, ' + nama + '! Pesan berhasil. Tim JelajahNusa akan menyambut ceritamu.';
  feedback.classList.add('success');
  formKontak.reset();
  hapusSemuaErrorKontak();
});

// ==========================================
// NAVBAR SCROLL
// ==========================================
const navbar = document.querySelector('.site-header');

function aturNavbar() {
  if (window.scrollY > 36) {
    navbar.classList.add('is-scrolled');
  } else {
    navbar.classList.remove('is-scrolled');
  }
}

aturNavbar();
window.addEventListener('scroll', aturNavbar);

// ==========================================
// MOBILE NAVIGATION
// ==========================================
const linkNavbar = document.querySelectorAll('#mainNavbar a');

linkNavbar.forEach(function (link) {
  link.addEventListener('click', function () {
    const menuNavbar = document.getElementById('mainNavbar');

    if (menuNavbar.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menuNavbar).hide();
    }
  });
});

// ==========================================
// FOOTER & ANIMATIONS
// ==========================================
document.getElementById('currentYear').textContent = new Date().getFullYear();

const semuaReveal = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const pengamat = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  semuaReveal.forEach(function (item) {
    pengamat.observe(item);
  });
} else {
  semuaReveal.forEach(function (item) {
    item.classList.add('is-visible');
  });
}
