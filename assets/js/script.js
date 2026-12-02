// ==========================================
// DATA PAKET WISATA
// Ubah nama, harga, durasi, dan fasilitas di bagian ini.
// ==========================================
const packages = {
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
const packageModalElement = document.getElementById('packageModal');
const packageModal = bootstrap.Modal.getOrCreateInstance(packageModalElement);
const bookingModalElement = document.getElementById('bookingModal');
const bookingModal = bootstrap.Modal.getOrCreateInstance(bookingModalElement);
const invoiceModalElement = document.getElementById('invoiceModal');
const invoiceModal = bootstrap.Modal.getOrCreateInstance(invoiceModalElement);
const galleryModalElement = document.getElementById('galleryModal');
const galleryModal = bootstrap.Modal.getOrCreateInstance(galleryModalElement);
let selectedPackage = '';

// ==========================================
// PACKAGE DETAILS
// ==========================================
function showPackageDetails(packageId) {
  const packageInfo = packages[packageId];

  if (!packageInfo) {
    return;
  }

  selectedPackage = packageId;
  document.getElementById('modalPackageImage').src = packageInfo.image;
  document.getElementById('modalPackageImage').alt = packageInfo.alt;
  document.getElementById('modalPackageLocation').textContent = packageInfo.location;
  document.getElementById('packageModalTitle').textContent = packageInfo.name;
  document.getElementById('modalPackageHighlight').textContent = packageInfo.highlight;
  document.getElementById('modalPackageDuration').textContent = packageInfo.duration;
  document.getElementById('modalPackagePrice').textContent = packageInfo.price;
  document.getElementById('modalPackageDescription').textContent = packageInfo.description;

  const includeList = document.getElementById('modalPackageIncludes');
  includeList.innerHTML = '';
  packageInfo.includes.forEach(function (facility) {
    const item = document.createElement('li');
    const icon = document.createElement('i');
    icon.className = 'bi bi-check-circle';
    item.appendChild(icon);
    item.appendChild(document.createTextNode(facility));
    includeList.appendChild(item);
  });

  packageModal.show();
}

document.querySelectorAll('[data-package]').forEach(function (button) {
  button.addEventListener('click', function () {
    showPackageDetails(button.dataset.package);
  });
});

// ==========================================
// PLAN A TRIP
// ==========================================
const bookingPackageSelect = document.getElementById('bookingPackage');
const bookingSelection = document.getElementById('bookingSelection');
const bookingSelectedName = document.getElementById('bookingSelectedName');
const bookingSelectedMessage = document.getElementById('bookingSelectedMessage');
const bookingSelectionStatus = document.getElementById('bookingSelectionStatus');
function updateBookingSelection() {
  const selectedName = bookingPackageSelect.value;
  const packageEntry = Object.values(packages).find(function (item) {
    return item.name === selectedName;
  });

  if (!packageEntry) {
    bookingSelection.classList.remove('has-selection');
    bookingSelectedName.textContent = 'Belum ada paket dipilih';
    bookingSelectedMessage.textContent = 'Paket akan terisi otomatis setelah kamu memilih perjalanan.';
    bookingSelectionStatus.textContent = 'MENUNGGU PILIHAN';
    return;
  }

  bookingSelection.classList.add('has-selection');
  bookingSelectedName.textContent = packageEntry.name;
  bookingSelectedMessage.textContent = packageEntry.duration + ' · ' + packageEntry.price + ' / orang';
  bookingSelectionStatus.textContent = 'PAKET DIPILIH';
}

bookingPackageSelect.addEventListener('change', updateBookingSelection);
updateBookingSelection();

let shouldOpenBookingModal = false;

document.getElementById('bookFromModal').addEventListener('click', function () {
  const packageInfo = packages[selectedPackage];
  if (!packageInfo) return;

  bookingPackageSelect.value = packageInfo.name;
  updateBookingSelection();
  document.getElementById('bookingFeedback').textContent = '';
  clearFieldErrors();
  shouldOpenBookingModal = true;
  packageModal.hide();
});

packageModalElement.addEventListener('hidden.bs.modal', function () {
  if (!shouldOpenBookingModal) return;

  shouldOpenBookingModal = false;
  bookingModal.show();
});

bookingModalElement.addEventListener('shown.bs.modal', function () {
  document.getElementById('booking-title').focus({ preventScroll: true });
});

// ==========================================
// GALLERY
// ==========================================
document.querySelectorAll('[data-gallery-src]').forEach(function (photoButton) {
  photoButton.addEventListener('click', function () {
    const galleryImage = document.getElementById('galleryModalImage');
    galleryImage.src = photoButton.dataset.gallerySrc;
    galleryImage.alt = photoButton.dataset.galleryAlt;
    galleryModal.show();
  });
});

// ==========================================
// INVOICE
// Total dihitung dari harga paket x jumlah peserta.
// ==========================================
const bookingDate = document.getElementById('bookingDate');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
bookingDate.min = localToday;

function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount).replace(/\u00a0/g, ' ');
}

function formatLongDate(dateValue) {
  return new Date(dateValue + 'T00:00:00').toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

function populateInvoice(bookingData) {
  const now = new Date();
  const dateCode = now.getFullYear() + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
  const timeCode = String(now.getHours()).padStart(2, '0') + String(now.getMinutes()).padStart(2, '0') + String(now.getSeconds()).padStart(2, '0');
  const invoiceCode = 'JN-' + dateCode + '-' + timeCode;
  const packageInfo = bookingData.packageInfo;
  const unitPrice = Number(packageInfo.price.replace(/[^0-9]/g, ''));
  const totalPrice = unitPrice * bookingData.participants;

  document.getElementById('invoiceNumber').textContent = invoiceCode;
  document.getElementById('invoiceIssuedDate').textContent = now.toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
  document.getElementById('invoiceCustomerName').textContent = bookingData.name;
  document.getElementById('invoiceCustomerEmail').textContent = bookingData.email;
  document.getElementById('invoicePackageName').textContent = packageInfo.name;
  document.getElementById('invoiceDestination').textContent = packageInfo.location;
  document.getElementById('invoiceTravelDate').textContent = 'Berangkat: ' + formatLongDate(bookingData.date);
  document.getElementById('invoiceDuration').textContent = packageInfo.duration;
  document.getElementById('invoiceItemName').textContent = packageInfo.name;
  document.getElementById('invoiceItemDuration').textContent = packageInfo.duration;
  document.getElementById('invoiceQuantity').textContent = bookingData.participants + ' orang';
  document.getElementById('invoiceUnitPrice').textContent = formatRupiah(unitPrice);
  document.getElementById('invoiceLineTotal').textContent = formatRupiah(totalPrice);
  document.getElementById('invoiceTotal').textContent = formatRupiah(totalPrice);
}

// ==========================================
// BOOKING FORM
// ==========================================
let shouldOpenInvoiceModal = false;
const bookingForm = document.getElementById('bookingForm');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const bookingFields = {
  name: { input: document.getElementById('bookingName'), error: document.getElementById('errorName') },
  email: { input: document.getElementById('bookingEmail'), error: document.getElementById('errorEmail') },
  package: { input: bookingPackageSelect, error: document.getElementById('errorPackage') },
  date: { input: bookingDate, error: document.getElementById('errorDate') },
  participants: { input: document.getElementById('bookingParticipants'), error: document.getElementById('errorParticipants') }
};

function clearFieldErrors() {
  Object.keys(bookingFields).forEach(function (key) {
    const field = bookingFields[key];
    field.error.textContent = '';
    field.error.classList.remove('is-visible');
    field.input.closest('.form-field').classList.remove('has-error');
  });
}

function setFieldError(key, message) {
  const field = bookingFields[key];
  if (!field) return;
  field.error.innerHTML = '<i class="bi bi-exclamation-circle"></i><span>' + message + '</span>';
  field.error.classList.add('is-visible');
  field.input.closest('.form-field').classList.add('has-error');
}

bookingForm.addEventListener('submit', function (event) {
  event.preventDefault();
  clearFieldErrors();

  const nama = document.getElementById('bookingName').value.trim();
  const email = document.getElementById('bookingEmail').value.trim();
  const paket = bookingPackageSelect.value;
  const inputJumlah = document.getElementById('bookingParticipants');
  const jumlah = Number(inputJumlah.value);
  const berangkat = bookingDate.value;
  const hariIni = localToday;
  let hasError = false;

  if (nama === "") {
    setFieldError("name", "Nama pemesan wajib diisi.");
    hasError = true;
  } else if (nama.length < 3) {
    setFieldError("name", "Nama pemesan minimal 3 karakter.");
    hasError = true;
  }

  if (email === "") {
    setFieldError("email", "Email wajib diisi.");
    hasError = true;
  } else if (!emailPattern.test(email)) {
    setFieldError("email", "Format email belum valid. Contoh: nama@email.com");
    hasError = true;
  }

  if (paket === "") {
    setFieldError("package", "Paket wisata wajib dipilih.");
    hasError = true;
  }

  if (inputJumlah.value === "") {
    setFieldError("participants", "Jumlah orang tidak boleh kosong.");
    hasError = true;
  } else if (jumlah < 1) {
    setFieldError("participants", "Jumlah orang minimal 1 orang.");
    hasError = true;
  } else if (jumlah > 20) {
    setFieldError("participants", "Jumlah orang maksimal 20 orang.");
    hasError = true;
  }

  if (berangkat === "") {
    setFieldError("date", "Tanggal berangkat tidak boleh kosong.");
    hasError = true;
  } else if (berangkat < hariIni) {
    setFieldError("date", "Tanggal berangkat tidak boleh kurang dari hari ini.");
    hasError = true;
  }

  if (hasError) {
    const firstInvalid = bookingForm.querySelector('.form-field.has-error input, .form-field.has-error select');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const packageInfo = Object.values(packages).find(function (item) {
    return item.name === paket;
  });

  if (!packageInfo) {
    setFieldError("package", "Silakan pilih paket wisata terlebih dahulu.");
    bookingFields.package.input.focus();
    return;
  }

  const bookingData = {
    name: nama,
    email: email,
    packageName: paket,
    date: berangkat,
    participants: jumlah,
    packageInfo: packageInfo
  };

  populateInvoice(bookingData);
  document.getElementById('bookingFeedback').textContent = '';
  shouldOpenInvoiceModal = true;
  bookingModal.hide();
});

bookingModalElement.addEventListener('hidden.bs.modal', function () {
  if (!shouldOpenInvoiceModal) return;

  shouldOpenInvoiceModal = false;
  invoiceModal.show();
});

invoiceModalElement.addEventListener('shown.bs.modal', function () {
  document.getElementById('invoiceTitle').focus({ preventScroll: true });
});

document.getElementById('printInvoice').addEventListener('click', function () {
  window.print();
});

invoiceModalElement.addEventListener('hidden.bs.modal', function () {
  bookingForm.reset();
  bookingPackageSelect.value = '';
  bookingDate.min = localToday;
  clearFieldErrors();
  updateBookingSelection();
});

// ==========================================
// CONTACT FORM
// ==========================================
document.getElementById('contactForm').addEventListener('submit', function (event) {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = document.getElementById('contactFeedback');
  const emailInput = document.getElementById('contactEmail');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const requiredFields = [
    document.getElementById('contactName'),
    emailInput,
    document.getElementById('contactSubject'),
    document.getElementById('contactMessage')
  ];
  const hasEmptyField = requiredFields.some(function (field) {
    return field.value.trim() === '';
  });

  if (hasEmptyField) {
    form.reportValidity();
    feedback.textContent = 'Nama, email, subjek, dan pesan wajib diisi.';
    feedback.classList.remove('success');
    return;
  }

  if (!emailPattern.test(emailInput.value.trim())) {
    emailInput.setCustomValidity('Masukkan alamat email dengan format yang benar.');
    emailInput.reportValidity();
    emailInput.setCustomValidity('');
    feedback.textContent = 'Format email belum valid. Contoh: nama@email.com';
    feedback.classList.remove('success');
    return;
  }

  const senderName = document.getElementById('contactName').value.trim();
  feedback.textContent = 'Terima kasih, ' + senderName + '! Pesan berhasil disimulasikan. Tim JelajahNusa akan menyambut ceritamu.';
  feedback.classList.add('success');
  form.reset();
});

// ==========================================
// NAVBAR SCROLL
// ==========================================
const siteHeader = document.querySelector('.site-header');
function updateHeaderState() {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 36);
}
updateHeaderState();
window.addEventListener('scroll', updateHeaderState, { passive: true });

// ==========================================
// MOBILE NAVIGATION
// ==========================================
document.querySelectorAll('#mainNavbar a').forEach(function (link) {
  link.addEventListener('click', function () {
    const navbarContent = document.getElementById('mainNavbar');
    if (navbarContent.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(navbarContent).hide();
    }
  });
});

// ==========================================
// FOOTER & ANIMATIONS
// ==========================================
document.getElementById('currentYear').textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(function (item) {
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach(function (item) {
    item.classList.add('is-visible');
  });
}
