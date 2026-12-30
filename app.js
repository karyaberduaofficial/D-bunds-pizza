'use strict';

const STORE_WA_NUMBER = '6289516531413';
const OVEN_BATCH_CAPACITY = 3; // 3 loyang 24 cm per oven batch

const CATEGORY_NOTES = {
  all: 'Menampilkan seluruh 22 menu Bunds Pizza (Reguler, Premium, Paket), Mam Salad, dan Minuman. Gunakan filter cepat di atas untuk menyaring.',
  premium: 'Ukuran loyang 24 cm (8 potong / opsi 12 potong) — sudah termasuk keju Mozzarella lumer. Bisa tambah pinggiran Extra Bite & 11 extra topping.',
  reguler: 'Ukuran loyang 24 cm (8 potong) — tanpa keju cheddar/mozzarella. Pilihan paling hemat untuk camilan sore atau stok keluarga.',
  paket: 'Paket bundling hemat 2 loyang dan Paket Rame-Rame (1 box isi 4 pizza ukuran small yang bisa dirakit sendiri rasanya).',
  salad: 'Lini Mam Salad buah & sayur segar buatan harian dari chiller (+0 menit tambahan antre oven). Harga salad berupa estimasi awal.',
  minuman: 'Pelengkap segar termasuk Sinom tradisional dingin khas Jawa Timur — langsung siap dari chiller (+0 menit antre oven).'
};

const CUT_STYLES = [
  { id: 'cut-8', label: 'Potong 8 Reguler', price: 0 },
  { id: 'cut-12', label: 'Potong 12 (Party Cut)', price: 0 }
];

const SAUCE_PREFS = [
  { id: 'sauce-normal', label: 'Saus Normal + Sambal Sachet', price: 0 },
  { id: 'sauce-kids', label: 'Tanpa Pedas (Ramah Anak)', price: 0 },
  { id: 'sauce-pisah', label: 'Semua Saus Dipisah', price: 0 },
  { id: 'sauce-extramayo', label: 'Extra Saus Mayo', price: 4000 }
];

const EXTRA_BITES = [
  { id: 'none', label: 'Pinggiran Original Empuk', price: 0 },
  { id: 'bite-sosis', label: 'Extra Bite Sosis', price: 13300 },
  { id: 'bite-nugget', label: 'Extra Bite Nugget', price: 13300 },
  { id: 'bite-keju', label: 'Extra Bite Keju', price: 17300 }
];

const EXTRA_TOPPINGS = [
  { id: 'top-mozza', label: 'Extra Mozzarella', price: 16000 },
  { id: 'top-ayam', label: 'Extra Ayam Lada Hitam', price: 13300 },
  { id: 'top-sosisjumbo', label: 'Extra Sosis Jumbo', price: 10650 },
  { id: 'top-seafood', label: 'Extra Seafood', price: 10650 },
  { id: 'top-smoked', label: 'Extra Smokedbeef', price: 8000 },
  { id: 'top-sosis', label: 'Extra Sosis Sapi', price: 8000 },
  { id: 'top-cheddar', label: 'Extra Keju Cheddar', price: 6650 },
  { id: 'top-beefburger', label: 'Extra Beef Burger / Nugget', price: 6650 },
  { id: 'top-sauskeju', label: 'Extra Saus Keju / Paprika', price: 5350 },
  { id: 'top-nanas', label: 'Extra Nanas / Jagung Manis', price: 4000 },
  { id: 'top-bombay', label: 'Extra Bombay / Saus Sachet', price: 2700 }
];

const SALAD_SIZES = [
  { id: 'cup-300', label: 'Personal Cup (300 ml)', delta: 0 },
  { id: 'bowl-500', label: 'Medium Bowl (500 ml)', delta: 10000 },
  { id: 'bowl-750', label: 'Large Bowl (750 ml)', delta: 18000 },
  { id: 'family-1000', label: 'Family Box Sharing (1000 ml)', delta: 27000 }
];

const SALAD_DRESSINGS = [
  { id: 'dress-ori', label: 'Creamy Yogurt-Mayo Original', price: 0 },
  { id: 'dress-less', label: 'Less Sugar (Lebih Ringan)', price: 0 },
  { id: 'dress-pisah', label: 'Dressing Dipisah (Aman Perjalanan)', price: 0 }
];

const SALAD_ADDONS = [
  { id: 'salad-extracheese', label: 'Extra Parutan Keju Melimpah', price: 5000 },
  { id: 'salad-extrafruit', label: 'Extra Topping Mangga & Stroberi', price: 6000 },
  { id: 'salad-nomelon', label: 'Tanpa Melon / Apel (Request Buah)', price: 0 }
];

const DELIVERY_ZONES = {
  jerukgamping: { label: 'Mandiri Residence / Jerukgamping', fee: 5000, freeThreshold: 100000, travelMins: 10 },
  krian: { label: 'Krian Kota / Bypass / Watugolong', fee: 10000, freeThreshold: null, travelMins: 15 },
  sekitar: { label: 'Balongbendo / Prambon / Wonoayu', fee: 15000, freeThreshold: null, travelMins: 20 },
  sidoarjo: { label: 'Sukodono / Taman / Sepanjang', fee: 22000, freeThreshold: null, travelMins: 25 },
  lainnya: { label: 'Area Lainnya (Konfirmasi Admin)', fee: 0, freeThreshold: null, travelMins: 25, tbd: true }
};

const BASE_TIME_SLOTS = [
  { id: '12:30', label: '12:30 WIB', capacity: 6, booked: 1 },
  { id: '13:00', label: '13:00 WIB', capacity: 6, booked: 2 },
  { id: '13:30', label: '13:30 WIB', capacity: 6, booked: 1 },
  { id: '14:30', label: '14:30 WIB', capacity: 6, booked: 2 },
  { id: '16:00', label: '16:00 WIB', capacity: 6, booked: 4 },
  { id: '17:00', label: '17:00 WIB', capacity: 6, booked: 6 },
  { id: '18:00', label: '18:00 WIB', capacity: 6, booked: 3 }
];

const MENU_ITEMS = [
  // Pizza Premium (8)
  {
    id: 'meat-lover',
    category: 'premium',
    name: 'Pizza Meat Lover',
    price: 59850,
    popularRank: 1,
    badge: 'Terlaris #1',
    img: 'assets/pizza-meat-lover.jpg',
    desc: 'Saus oles khas, sosis ayam, beef burger, daging sapi cincang, dan keju mozzarella lumer.',
    tags: ['bestseller', 'mozza', 'ramah-anak'],
    meta: '24 cm · 2–3 orang · Sapi & Dairy',
    loyangWeight: 1,
    customizer: 'pizza'
  },
  {
    id: 'beef-pepperoni',
    category: 'premium',
    name: 'Pizza Beef Pepperoni',
    price: 59850,
    popularRank: 3,
    badge: 'Favorit',
    img: 'assets/pizza-cheese-pull.jpg',
    desc: 'Irisan beef pepperoni gurih berpadu saus tomat khas dan mozzarella tarik.',
    tags: ['bestseller', 'mozza'],
    meta: '24 cm · 2–3 orang · Sapi & Dairy',
    loyangWeight: 1,
    customizer: 'pizza'
  },
  {
    id: 'cheesy-lover',
    category: 'premium',
    name: 'Pizza Cheesy Lover',
    price: 57200,
    popularRank: 4,
    badge: 'Double Mozza',
    img: 'assets/pizza-cheesy-lover.jpg',
    desc: 'Surga pencinta keju: saus oles khas dengan double mozzarella panggang keemasan.',
    tags: ['bestseller', 'mozza', 'ramah-anak'],
    meta: '24 cm · 2–3 orang · Full Keju',
    loyangWeight: 1,
    customizer: 'pizza'
  },
  {
    id: 'chicken-cheese',
    category: 'premium',
    name: 'Pizza Chicken Cheese',
    price: 55900,
    popularRank: 6,
    img: 'assets/pizza-ayam-lada.jpg',
    desc: 'Nugget ayam empuk, bawang bombay, jagung manis, mozzarella, dan saus keju creamy.',
    tags: ['mozza', 'ramah-anak'],
    meta: '24 cm · 2–3 orang · Ramah Anak',
    loyangWeight: 1,
    customizer: 'pizza'
  },
  {
    id: 'roastbeef',
    category: 'premium',
    name: 'Pizza Roastbeef / Kebab',
    price: 55900,
    popularRank: 7,
    img: 'assets/pizza-smoked-beef.jpg',
    desc: 'Daging beef kebab berbumbu gurih, paprika segar, saus khas, dan mozzarella.',
    tags: ['mozza'],
    meta: '24 cm · 2–3 orang · Sapi & Dairy',
    loyangWeight: 1,
    customizer: 'pizza'
  },
  {
    id: 'tropical-beef',
    category: 'premium',
    name: 'Pizza Tropical Beef',
    price: 55900,
    popularRank: 9,
    img: 'assets/pizza-ayam-lada.jpg',
    desc: 'Paduan manis-segar nanas, jagung manis, beef burger gurih, dan mozzarella.',
    tags: ['mozza'],
    meta: '24 cm · 2–3 orang · Gurih-Segar',
    loyangWeight: 1,
    customizer: 'pizza'
  },
  {
    id: 'sausage-lover',
    category: 'premium',
    name: 'Pizza Sausage Lover',
    price: 57200,
    popularRank: 8,
    img: 'assets/pizza-sosis-jumbo.jpg',
    desc: 'Kombinasi sosis sapi dan sosis ayam melimpah, bombay, dan keju mozzarella.',
    tags: ['mozza', 'ramah-anak'],
    meta: '24 cm · 2–3 orang · Ramah Anak',
    loyangWeight: 1,
    customizer: 'pizza'
  },
  {
    id: 'seafood-cheese',
    category: 'premium',
    name: 'Pizza Seafood Cheese',
    price: 59850,
    popularRank: 11,
    img: 'assets/pizza-premium.jpg',
    desc: 'Olahan seafood pilihan, paprika merah & hijau, bawang bombay, dan mozzarella.',
    tags: ['mozza'],
    meta: '24 cm · 2–3 orang · Seafood & Dairy',
    loyangWeight: 1,
    customizer: 'pizza'
  },

  // Pizza Reguler (4)
  {
    id: 'reg-original',
    category: 'reguler',
    name: 'Pizza Original',
    price: 30600,
    popularRank: 5,
    badge: 'Paling Hemat',
    img: 'assets/pizza-sosis-jumbo.jpg',
    desc: 'Saus oles khas Bunds, bawang bombay, jagung manis, sosis ayam, dan mayonnaise.',
    tags: ['bestseller', 'hemat', 'ramah-anak'],
    meta: '24 cm · Tanpa Keju · 8 Potong',
    loyangWeight: 1,
    customizer: 'pizza'
  },
  {
    id: 'reg-sosis-jumbo',
    category: 'reguler',
    name: 'Pizza Sosis Jumbo',
    price: 37400,
    popularRank: 10,
    img: 'assets/pizza-sosis-jumbo.jpg',
    desc: 'Irisan tebal sosis jumbo padat dengan saus khas, bombay, jagung manis, dan mayo.',
    tags: ['hemat', 'ramah-anak'],
    meta: '24 cm · Tanpa Keju · 8 Potong',
    loyangWeight: 1,
    customizer: 'pizza'
  },
  {
    id: 'reg-smokedbeef',
    category: 'reguler',
    name: 'Pizza Smokedbeef',
    price: 37400,
    popularRank: 6,
    badge: 'Favorit Hemat',
    img: 'assets/pizza-smoked-beef.jpg',
    desc: 'Aroma smoked beef gurih berpadu saus khas, bombay, jagung manis, dan mayonnaise.',
    tags: ['bestseller', 'hemat'],
    meta: '24 cm · Tanpa Keju · 8 Potong',
    loyangWeight: 1,
    customizer: 'pizza'
  },
  {
    id: 'reg-ayam-lada',
    category: 'reguler',
    name: 'Pizza Ayam Lada Hitam',
    price: 41400,
    popularRank: 12,
    img: 'assets/pizza-ayam-lada.jpg',
    desc: 'Ayam bumbu lada hitam hangat dengan potongan nanas segar, bombay, dan mayo.',
    tags: ['hemat'],
    meta: '24 cm · Tanpa Keju · 8 Potong',
    loyangWeight: 1,
    customizer: 'pizza'
  },

  // Paket Hemat & Rame-Rame (4)
  {
    id: 'paket-rame-rame',
    category: 'paket',
    name: 'Pizza Paket Rame-Rame (Isi 4)',
    price: 77150,
    popularRank: 2,
    badge: 'Best Seller Grup',
    img: 'assets/pizza-rame-rame.jpg',
    desc: '1 box isi 4 pizza ukuran small dengan 4 varian rasa pilihan — praktis untuk kumpul.',
    tags: ['bestseller', 'ramah-anak'],
    meta: '4 Pizza Small · 4–6 orang · Bisa Mix Rasa',
    loyangWeight: 1.5,
    customizer: 'builder'
  },
  {
    id: 'paket-1',
    category: 'paket',
    name: 'Paket Hemat 1 (2 Reguler)',
    price: 73150,
    popularRank: 13,
    img: 'assets/pizza-sosis-jumbo.jpg',
    desc: '1 Pizza Sosis Jumbo (24 cm) + 1 Pizza Ayam Lada Hitam (24 cm) dalam satu paket hemat.',
    tags: ['hemat'],
    meta: '2 Loyang 24 cm · 16 Potong',
    loyangWeight: 2,
    customizer: 'simple'
  },
  {
    id: 'paket-2',
    category: 'paket',
    name: 'Paket Hemat 2 (Mix Reguler + Mozza)',
    price: 87800,
    popularRank: 7,
    badge: 'Pas Keluarga',
    img: 'assets/pizza-smoked-beef.jpg',
    desc: '1 Pizza Smokedbeef Reguler (24 cm) + 1 Pizza Chicken Cheese Mozzarella (24 cm).',
    tags: ['mozza', 'ramah-anak'],
    meta: '2 Loyang 24 cm · 16 Potong',
    loyangWeight: 2,
    customizer: 'simple'
  },
  {
    id: 'paket-3',
    category: 'paket',
    name: 'Paket Hemat 3 (2 Premium Mozza)',
    price: 105000,
    popularRank: 9,
    img: 'assets/pizza-meat-lover.jpg',
    desc: '1 Pizza Tropical Beef Mozzarella (24 cm) + 1 Pizza Roastbeef Mozzarella (24 cm).',
    tags: ['mozza'],
    meta: '2 Loyang Premium · 16 Potong',
    loyangWeight: 2,
    customizer: 'simple'
  },

  // Mam Salad & Pendamping (3)
  {
    id: 'mam-salad-buah',
    category: 'salad',
    name: 'Mam Salad Buah Creamy Keju',
    price: 18000,
    priceNote: 'Mulai (estimasi)',
    popularRank: 3,
    badge: 'Ready Chiller',
    badgeType: 'fresh',
    img: 'assets/mam-salad-buah.jpg',
    desc: 'Mangga, apel, melon, anggur, stroberi & kiwi dengan saus yogurt-mayo creamy serta parutan keju melimpah.',
    tags: ['bestseller', 'hemat', 'segar', 'ramah-anak'],
    meta: 'Cup 300 ml – Family Box 1 L · +0 mnt antre',
    loyangWeight: 0,
    customizer: 'salad'
  },
  {
    id: 'mam-salad-sayur',
    category: 'salad',
    name: 'Mam Salad Sayur Roasted Sesame',
    price: 20000,
    priceNote: 'Mulai (estimasi)',
    popularRank: 14,
    badge: 'Sehat & Renyah',
    badgeType: 'fresh',
    img: 'assets/salad-sinom-pair.jpg',
    desc: 'Selada segar renyah, jagung manis, tomat ceri, timun, dan telur dengan saus wijen sangrai.',
    tags: ['hemat', 'segar'],
    meta: 'Cup 300 ml – Family Box 1 L · Dressing Pisah',
    loyangWeight: 0,
    customizer: 'salad'
  },
  {
    id: 'macaroni-schotel',
    category: 'salad',
    name: 'Macaroni Schotel Panggang',
    price: 22000,
    priceNote: 'Estimasi',
    popularRank: 15,
    img: 'assets/pizza-cheesy-lover.jpg',
    desc: 'Makaroni panggang lembut berbalut saus susu keju dan daging asap — pendamping gurih favorit anak.',
    tags: ['hemat', 'ramah-anak'],
    meta: 'Cup Aluminium Personal · Hangat',
    loyangWeight: 0.4,
    customizer: 'simple'
  },

  // Minuman & Sinom (3)
  {
    id: 'minum-sinom',
    category: 'minuman',
    name: 'Sinom Dingin Khas Jatim',
    price: 10650,
    popularRank: 5,
    badge: 'Khas Lokal',
    badgeType: 'fresh',
    img: 'assets/minum-sinom.jpg',
    desc: 'Minuman tradisional daun asam muda & kunyit segar yang asam-manis menyegarkan bersama pizza keju.',
    tags: ['bestseller', 'hemat', 'segar'],
    meta: 'Botol / Gelas Dingin · +0 mnt antre',
    loyangWeight: 0,
    customizer: 'simple'
  },
  {
    id: 'minum-teh',
    category: 'minuman',
    name: 'Teh Sosro / Teh Kotak',
    price: 8000,
    popularRank: 16,
    img: 'assets/minum-sinom.jpg',
    desc: 'Pilihan teh siap minum dingin untuk menemani santap bersama keluarga.',
    tags: ['hemat', 'segar', 'ramah-anak'],
    meta: 'Dingin / Normal',
    loyangWeight: 0,
    customizer: 'simple'
  },
  {
    id: 'minum-aqua',
    category: 'minuman',
    name: 'Aqua Botol 600 ml',
    price: 5350,
    popularRank: 17,
    img: 'assets/salad-sinom-pair.jpg',
    desc: 'Air mineral kemasan botol praktis untuk perjalanan atau acara.',
    tags: ['hemat', 'segar', 'ramah-anak'],
    meta: '600 ml · Dingin / Normal',
    loyangWeight: 0,
    customizer: 'simple'
  }
];

const RAMERAME_FLAVORS = [
  { id: 'ayam-lada', name: 'Ayam Lada Hitam & Nanas', img: 'assets/pizza-ayam-lada.jpg' },
  { id: 'smoked-beef', name: 'Smoked Beef & Jagung Mayo', img: 'assets/pizza-smoked-beef.jpg' },
  { id: 'cheesy-lover', name: 'Cheesy Lover Double Mozza', img: 'assets/pizza-cheesy-lover.jpg' },
  { id: 'sosis-jumbo', name: 'Sosis Jumbo & Saus Khas', img: 'assets/pizza-sosis-jumbo.jpg' },
  { id: 'meat-lover', name: 'Meat Lover Sapi & Sosis', img: 'assets/pizza-meat-lover.jpg' },
  { id: 'chicken-cheese', name: 'Chicken Cheese (Ramah Anak)', img: 'assets/pizza-cheese-pull.jpg' }
];

const DEFAULT_OTR_SCHEDULES = {
  'senin-kamis': {
    title: 'Senin – Kamis · Area Krian & Sekitarnya',
    spot: 'Sekitar Alun-Alun / Jalur Ramai Krian – Watugolong (cek pin harian di IG)',
    hours: '15.30 – 19.30 WIB (atau sampai adonan habis)',
    status: 'Outlet Ruko A3 tetap buka normal 12.00 – 19.00 WIB'
  },
  jumat: {
    title: 'Jumat · Sidoarjo Barat & Perumahan',
    spot: 'Kawasan Ruko / Titik Keramaian Sore Krian – Balongbendo',
    hours: '15.00 – 19.30 WIB',
    status: 'Disarankan kunci slot online dulu untuk menghindari antrean Jumat sore'
  },
  sabtu: {
    title: 'Sabtu · Malam Minggu Sidoarjo – Surabaya',
    spot: 'Titik Kuliner Sore & Malam Minggu (diumumkan H-0 di IG Story @bunds_pizza)',
    hours: '16.00 – 20.30 WIB',
    status: 'Antrean paling ramai — gunakan fitur Pesan Online Anti-Antre di atas!'
  },
  minggu: {
    title: 'Minggu · Pagi / Sore Keluarga',
    spot: 'Area CFD / Taman & Jalur Keluarga Sidoarjo + Outlet Ruko Mandiri A3',
    hours: 'Outlet 12.00 – 19.00 WIB · OTR menyesuaikan agenda CFD',
    status: 'Tersedia paket keluarga & Mam Salad dingin siap bawa pulang'
  }
};

const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    img: 'assets/hero-spread.jpg',
    tag: 'Signature Pairing',
    title: 'Duet Pizza Mozza + Mam Salad + Sinom',
    desc: 'Kombinasi paling diminati: gurihnya loyang 24 cm hangat diseimbangkan dengan Mam Salad buah creamy dan Sinom dingin.',
    menuId: 'meat-lover'
  },
  {
    id: 'gal-2',
    img: 'assets/pizza-cheese-pull.jpg',
    tag: 'Tarikan Mozzarella',
    title: 'Lelehan Mozzarella Royal di Setiap Potong',
    desc: 'Lini Pizza Premium Bunds Pizza menggunakan mozzarella melimpah yang paling nikmat disantap selagi hangat.',
    menuId: 'beef-pepperoni'
  },
  {
    id: 'gal-3',
    img: 'assets/pizza-rame-rame.jpg',
    tag: 'Favorit Acara',
    title: 'Paket Rame-Rame: 1 Box Isi 4 Rasa',
    desc: 'Solusi praktis untuk keluarga dan teman kantor: 4 pizza small berbeda topping dalam satu kotak rapi.',
    menuId: 'paket-rame-rame'
  },
  {
    id: 'gal-4',
    img: 'assets/mam-salad-buah.jpg',
    tag: 'Mam Salad Segar',
    title: 'Salad Buah Creamy Bertabur Keju Parut',
    desc: 'Potongan mangga, stroberi, kiwi, anggur, dan apel berbalut dressing yogurt-mayo yang pas manis-asamnya.',
    menuId: 'mam-salad-buah'
  },
  {
    id: 'gal-5',
    img: 'assets/pizza-cheesy-lover.jpg',
    tag: 'Double Mozza',
    title: 'Cheesy Lover Panggang Keemasan',
    desc: 'Adonan homemade yang empuk dipadu double mozzarella keemasan — favorit anak-anak dan pecinta keju.',
    menuId: 'cheesy-lover'
  },
  {
    id: 'gal-6',
    img: 'assets/minum-sinom.jpg',
    tag: 'Khas Jawa Timur',
    title: 'Sinom Dingin Segar Homemade',
    desc: 'Minuman tradisional asam-manis yang membersihkan rasa gurih keju dan bikin santap sore makin nikmat.',
    menuId: 'minum-sinom'
  }
];

const DEFAULT_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Nadia P. · Krian',
    category: 'pizza',
    rating: 5,
    favorite: 'Meat Lover + Extra Bite Keju',
    text: 'Roti pizzanya empuk banget, tidak bantet sama sekali. Sekarang bisa pesan online dulu sebelum berangkat, jadi sampai ruko tinggal ambil hangat tanpa nunggu lama.'
  },
  {
    id: 'rev-2',
    name: 'Rizky A. · Sidoarjo',
    category: 'paket',
    rating: 5,
    favorite: 'Paket Rame-Rame (Isi 4)',
    text: 'Sering lewat di Reels & TikTok, akhirnya coba Paket Rame-Rame buat arisan di rumah. Praktis banget satu box dapat 4 rasa, anak-anak sampai orang tua kebagian semua.'
  },
  {
    id: 'rev-3',
    name: 'Dewi M. · Mandiri Residence',
    category: 'salad',
    rating: 5,
    favorite: 'Smokedbeef + Mam Salad + Sinom',
    text: 'Langganan beli sore di Ruko A3. Paling pas kalau pizza gurih dibarengi Mam Salad buahnya yang dingin, dressing creamy, keju melimpah, plus Sinom segar.'
  },
  {
    id: 'rev-4',
    name: 'Fajar W. · Watugolong',
    category: 'pizza',
    rating: 4,
    favorite: 'Pizza Original & Ayam Lada Hitam',
    text: 'Harga regulernya 30 ribuan sangat ramah di kantong buat camilan bareng teman. Saran: langsung makan pas hangat atau panaskan 2 menit di teflon biar makin mantap.'
  }
];

const state = {
  activeCategory: 'premium',
  activeFilter: 'all',
  sortBy: 'featured',
  searchQuery: '',
  favorites: [],
  cart: [],
  appliedVoucher: null,
  activeModalItem: null,
  modalQty: 1,
  rameSlots: ['ayam-lada', 'smoked-beef', 'cheesy-lover', 'sosis-jumbo'],
  activeOtrDay: 'senin-kamis',
  otrSchedules: { ...DEFAULT_OTR_SCHEDULES },
  activeReviewFilter: 'all',
  reviews: [...DEFAULT_REVIEWS],
  orders: [],
  lightboxItem: null,

  // Online Ordering & Live Kitchen Queue State
  queueLoyang: 5,
  orderDay: 'today', // 'today' | 'tomorrow'
  selectedSlotId: 'asap',
  slotBookings: {}, // { 'today__16:00': 1, ... }
  fulfillment: 'Ambil di Outlet (Ruko Mandiri A3)',
  deliveryZone: 'jerukgamping',
  paymentMethod: 'QRIS',
  activeTicket: null // persisted live queue ticket
};

const formatRupiah = (amount) => 'Rp' + Math.round(amount).toLocaleString('id-ID');

function formatDurationMinutes(totalMins) {
  const mins = Math.max(1, Math.round(totalMins));
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (typeof Intl !== 'undefined' && typeof Intl.DurationFormat === 'function') {
    try {
      const df = new Intl.DurationFormat('id-ID', { style: 'short' });
      return df.format(hours > 0 ? { hours, minutes: remMins } : { minutes: remMins });
    } catch {
      // Fallback below
    }
  }
  if (hours > 0 && remMins > 0) return `${hours} jam ${remMins} mnt`;
  if (hours > 0) return `${hours} jam`;
  return `${remMins} menit`;
}

function getJakartaNowParts() {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    return { now, hour, minute, totalMins: hour * 60 + minute };
  } catch {
    const now = new Date();
    return { now, hour: now.getHours(), minute: now.getMinutes(), totalMins: now.getHours() * 60 + now.getMinutes() };
  }
}

function formatClockFromEpoch(ms) {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(new Date(ms)).replace('.', ':');
  } catch {
    const d = new Date(ms);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }
}

function safeStorageGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeStorageSet(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore storage failures
  }
}

function loadPersistedState() {
  const cart = safeStorageGet('bunds_cart_v3', []);
  if (Array.isArray(cart)) state.cart = cart;

  const favs = safeStorageGet('bunds_favs_v3', []);
  if (Array.isArray(favs)) state.favorites = favs;

  const orders = safeStorageGet('bunds_orders_v3', []);
  if (Array.isArray(orders)) state.orders = orders;

  const customReviews = safeStorageGet('bunds_reviews_v3', []);
  if (Array.isArray(customReviews) && customReviews.length) {
    state.reviews = [...customReviews, ...DEFAULT_REVIEWS];
  }

  const otr = safeStorageGet('bunds_otr_v3', null);
  if (otr && typeof otr === 'object') {
    state.otrSchedules = { ...DEFAULT_OTR_SCHEDULES, ...otr };
  }

  const ticket = safeStorageGet('bunds_active_ticket_v3', null);
  if (ticket && ticket.ticketNo) {
    state.activeTicket = ticket;
  }
}

// Accessible Toast (suppressed while any modal dialog is open)
let toastTimer = null;
let lastToastMsg = '';
function showToast(message) {
  if (document.querySelector('dialog[open]')) return;
  const toast = document.getElementById('toast');
  const textEl = document.getElementById('toast-text');
  if (!toast || !textEl) return;

  let msg = message;
  if (msg === lastToastMsg) msg += '\u00A0';
  lastToastMsg = msg;

  textEl.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    if (!toast.contains(document.activeElement)) {
      toast.hidden = true;
    }
  }, 3200);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  const previousFocus = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    if (previousFocus && typeof previousFocus.focus === 'function') {
      previousFocus.focus({ preventScroll: true });
    }
  }
}

// 1. Live WIB Store Status
function updateStoreStatus() {
  const pill = document.getElementById('store-status');
  if (!pill) return;
  const label = pill.querySelector('.status-label');
  const { totalMins } = getJakartaNowParts();
  const openMins = 12 * 60;
  const closeMins = 19 * 60;

  if (totalMins >= openMins && totalMins < closeMins) {
    const rem = closeMins - totalMins;
    const h = Math.floor(rem / 60);
    const m = rem % 60;
    pill.classList.add('is-open');
    label.textContent = h > 0 ? `Buka · Tutup ${h}j ${m}m lagi` : `Buka · Tutup ${m} mnt lagi`;
  } else {
    pill.classList.remove('is-open');
    label.textContent = 'Tutup · Buka 12.00 WIB (PO Aktif)';
  }
}

// =========================================================================
// NEW MODULE: Live Kitchen Queue, Dynamic ETA, Time-Slot Picker & QR Ticket
// =========================================================================
function calculateDynamicETA() {
  const queueBatches = state.queueLoyang > 0 ? Math.ceil(state.queueLoyang / OVEN_BATCH_CAPACITY) : 0;
  const queueWaitMins = queueBatches * 8; // 8 min offset per batch ahead (5 loyang => 2 batches => 16m + 9m = ~25m)

  let userLoyang = 0;
  let extraBiteCount = 0;
  let hasOnlyChiller = state.cart.length > 0;

  for (const item of state.cart) {
    const def = MENU_ITEMS.find((m) => m.id === item.id);
    const weight = def ? def.loyangWeight : 1;
    if (weight > 0) {
      hasOnlyChiller = false;
      userLoyang += weight * item.qty;
    }
    if (item.details && item.details.includes('Extra Bite')) {
      extraBiteCount += item.qty;
    }
  }

  let userPrepMins = 0;
  let breakdown = '';

  if (state.cart.length === 0) {
    // Baseline preview for 1 regular/premium pizza so user immediately sees realistic wait time
    userPrepMins = 9;
    breakdown = `Antrean ${state.queueLoyang} loyang (±${queueWaitMins} mnt) + standar 1 pizza (±${userPrepMins} mnt). Mam Salad & Sinom ready chiller (+0 mnt).`;
  } else if (hasOnlyChiller) {
    userPrepMins = 6;
    breakdown = 'Pesananmu hanya berisi Mam Salad / Minuman dari chiller — tanpa antre oven, langsung siap ±6 menit!';
  } else {
    const extraLoyang = Math.max(0, userLoyang - 1);
    userPrepMins = Math.round(9 + extraLoyang * 4 + extraBiteCount * 2);
    const loyangLabel = Number.isInteger(userLoyang) ? `${userLoyang}` : userLoyang.toFixed(1);
    const biteNote = extraBiteCount > 0 ? ` + ${extraBiteCount} Extra Bite` : '';
    breakdown = `Antrean ${state.queueLoyang} loyang (±${queueWaitMins} mnt) + pesananmu ${loyangLabel} loyang${biteNote} (±${userPrepMins} mnt). Salad & Sinom +0 mnt.`;
  }

  const kitchenMins = hasOnlyChiller ? userPrepMins : Math.max(10, queueWaitMins + userPrepMins);
  const isDelivery = state.fulfillment.includes('Kurir');
  const zone = DELIVERY_ZONES[state.deliveryZone] || DELIVERY_ZONES.jerukgamping;
  const travelMins = isDelivery ? zone.travelMins : 0;
  const totalMins = kitchenMins + travelMins;

  const readyEpoch = Date.now() + totalMins * 60 * 1000;
  const readyClock = formatClockFromEpoch(readyEpoch);

  return {
    queueWaitMins,
    userPrepMins,
    kitchenMins,
    travelMins,
    totalMins,
    userLoyang: Math.max(1, Math.ceil(userLoyang || 1)),
    hasOnlyChiller,
    readyEpoch,
    readyClock,
    breakdown,
    isDelivery
  };
}

function getSlotStatusList() {
  const eta = calculateDynamicETA();
  const { totalMins: nowWibMins } = getJakartaNowParts();
  const isRamai = state.queueLoyang >= 8;
  const isSepi = state.queueLoyang <= 3;

  const slots = [];

  if (state.orderDay === 'today') {
    slots.push({
      id: 'asap',
      label: `Secepatnya (~${eta.readyClock} WIB)`,
      shortLabel: `Secepatnya (~${eta.readyClock} WIB)`,
      statusText: `±${eta.totalMins} mnt`,
      statusClass: 'is-asap',
      remaining: 99,
      disabled: false
    });
  }

  for (const base of BASE_TIME_SLOTS) {
    const [hStr, mStr] = base.id.split(':');
    const slotMins = Number(hStr) * 60 + Number(mStr);
    const key = `${state.orderDay}__${base.id}`;
    const userAdded = state.slotBookings[key] || 0;

    let dynamicBooked = base.booked + userAdded;
    if (state.orderDay === 'tomorrow') {
      dynamicBooked = Math.min(2, base.booked) + userAdded;
    } else if (isRamai) {
      dynamicBooked = Math.min(base.capacity, base.booked + 2 + userAdded);
    } else if (isSepi) {
      dynamicBooked = Math.max(0, base.booked - 1 + userAdded);
    }

    const remaining = Math.max(0, base.capacity - dynamicBooked);
    const isPastToday = state.orderDay === 'today' && slotMins <= nowWibMins + 15;

    let statusText = 'Tersedia';
    let statusClass = 'is-ok';
    let disabled = false;

    if (isPastToday) {
      statusText = 'Lewat';
      statusClass = 'is-full';
      disabled = true;
    } else if (remaining === 0) {
      statusText = 'Penuh';
      statusClass = 'is-full';
      disabled = true;
    } else if (remaining <= 2) {
      statusText = `Sisa ${remaining} slot`;
      statusClass = 'is-low';
    }

    slots.push({
      id: base.id,
      label: base.label,
      shortLabel: `${state.orderDay === 'tomorrow' ? 'Besok ' : ''}${base.label}`,
      statusText,
      statusClass,
      remaining,
      disabled
    });
  }

  return slots;
}

function renderQueueAndSlots() {
  const eta = calculateDynamicETA();
  const loadBadge = document.getElementById('queue-load-badge');
  const progressEl = document.getElementById('oven-load-progress');
  const queueText = document.getElementById('oven-queue-text');
  const etaHeadline = document.getElementById('oven-eta-headline');
  const readyClockEl = document.getElementById('eta-ready-clock');
  const breakdownEl = document.getElementById('eta-breakdown-text');
  const heroQueueEl = document.getElementById('hero-queue-summary');

  let loadLabel = 'Normal';
  let loadClass = '';
  if (state.queueLoyang <= 3) {
    loadLabel = 'Lancar · Cepat';
    loadClass = 'is-sepi';
  } else if (state.queueLoyang >= 8) {
    loadLabel = 'Ramai · Kunci Slot!';
    loadClass = 'is-ramai';
  }

  if (loadBadge) {
    loadBadge.textContent = loadLabel;
    loadBadge.className = `load-badge ${loadClass}`.trim();
  }
  if (progressEl) {
    progressEl.value = Math.min(12, state.queueLoyang);
    progressEl.className = `oven-progress ${loadClass}`.trim();
  }
  if (queueText) {
    queueText.innerHTML = `Antrean Dapur: <strong>${state.queueLoyang} Loyang</strong>`;
  }
  if (etaHeadline) {
    etaHeadline.innerHTML = `Perkiraan Jadi: <strong>±${formatDurationMinutes(eta.kitchenMins)}</strong>`;
  }
  if (readyClockEl) {
    readyClockEl.textContent = eta.isDelivery
      ? `Estimasi tiba pkl ${eta.readyClock} WIB (+${eta.travelMins} mnt kurir)`
      : `Siap pkl ${eta.readyClock} WIB`;
  }
  if (breakdownEl) {
    breakdownEl.textContent = eta.breakdown;
  }
  if (heroQueueEl) {
    heroQueueEl.innerHTML = `Antrean dapur saat ini: <strong>${state.queueLoyang} loyang (${loadLabel.split(' · ')[0]})</strong> · Perkiraan jadi <strong>±${eta.kitchenMins} menit</strong>`;
  }

  // Render Time-Slot Picker
  const slots = getSlotStatusList();
  const validSelected = slots.find((s) => s.id === state.selectedSlotId && !s.disabled);
  if (!validSelected) {
    const firstOpen = slots.find((s) => !s.disabled);
    state.selectedSlotId = firstOpen ? firstOpen.id : 'asap';
  }

  const grid = document.getElementById('timeslots-grid');
  const noteEl = document.getElementById('selected-slot-summary');
  if (grid) {
    grid.innerHTML = '';
    for (const slot of slots) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-option';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(slot.id === state.selectedSlotId));
      btn.disabled = slot.disabled;
      btn.dataset.slotId = slot.id;
      btn.innerHTML = `
        <span class="slot-time-text">${slot.label}</span>
        <span class="slot-status-pill ${slot.statusClass}">${slot.statusText}</span>
      `;
      btn.addEventListener('click', () => {
        if (slot.disabled) return;
        state.selectedSlotId = slot.id;
        renderQueueAndSlots();
        syncCartUI();
      });
      grid.appendChild(btn);
    }
  }

  const chosen = slots.find((s) => s.id === state.selectedSlotId);
  if (noteEl && chosen) {
    noteEl.textContent = chosen.id === 'asap'
      ? `Slot terpilih: ${chosen.shortLabel} — diproses segera setelah antrean dikunci.`
      : `Slot terjadwal terpilih: ${chosen.shortLabel} (${chosen.statusText}) — pizza baru dipanggang mendekati jam pilihanmu agar tetap hangat!`;
  }

  return { eta, chosenSlot: chosen || slots[0] };
}

// Deterministic 21x21 SVG QR Code Generator (visual high-contrast pickup ticket QR)
function generateTicketQrSvg(seedText) {
  const size = 21;
  const cells = Array.from({ length: size }, () => Array(size).fill(false));

  const drawFinder = (r0, c0) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const border = r === 0 || r === 6 || c === 0 || c === 6;
        const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        cells[r0 + r][c0 + c] = border || inner;
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    cells[6][i] = i % 2 === 0;
    cells[i][6] = i % 2 === 0;
  }

  // Deterministic pseudo-random fill seeded by ticket text
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const nextBit = () => {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    return (hash >>> 0) % 2 === 0;
  };

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBotLeft = r >= size - 8 && c < 8;
      if (inTopLeft || inTopRight || inBotLeft || r === 6 || c === 6) continue;
      cells[r][c] = nextBit();
    }
  }

  const rects = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (cells[r][c]) {
        rects.push(`<rect x="${c + 1}" y="${r + 1}" width="1" height="1" fill="#1F1915"/>`);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size + 2} ${size + 2}" width="136" height="136" shape-rendering="crispEdges" role="img" aria-label="Kode QR Tiket ${seedText}"><rect width="${size + 2}" height="${size + 2}" fill="#FFFFFF"/>${rects.join('')}</svg>`;
}

let countdownInterval = null;

function renderActiveTicketUI() {
  const ticket = state.activeTicket;
  const headerPill = document.getElementById('open-active-ticket-header');
  const headerText = document.getElementById('header-ticket-text');
  const sectionBtn = document.getElementById('open-ticket-from-section');

  if (!ticket) {
    if (headerPill) headerPill.hidden = true;
    if (sectionBtn) sectionBtn.hidden = true;
    clearInterval(countdownInterval);
    return;
  }

  if (headerPill) headerPill.hidden = false;
  if (sectionBtn) sectionBtn.hidden = false;

  const remSec = ticket.step >= 3
    ? 0
    : Math.max(0, Math.floor((ticket.readyEpoch - Date.now()) / 1000));
  const mm = String(Math.floor(remSec / 60)).padStart(2, '0');
  const ss = String(remSec % 60).padStart(2, '0');

  if (headerText) {
    headerText.textContent = ticket.step >= 3
      ? `${ticket.ticketNo} · Siap Diambil!`
      : `${ticket.ticketNo} · ${mm}:${ss}`;
  }

  // Update ticket modal contents
  const titleEl = document.getElementById('ticket-title');
  const subEl = document.getElementById('ticket-subline');
  const cdEl = document.getElementById('ticket-countdown');
  const cdCap = document.getElementById('ticket-countdown-caption');
  const progEl = document.getElementById('ticket-progress');
  const qrWrap = document.getElementById('ticket-qr-wrap');
  const briefEl = document.getElementById('ticket-items-brief');

  if (titleEl) {
    titleEl.textContent = ticket.step >= 3
      ? `${ticket.ticketNo} · Pesanan Siap!`
      : `${ticket.ticketNo} · Perkiraan Siap ${ticket.readyClock} WIB`;
  }
  if (subEl) {
    subEl.textContent = `${ticket.method} · Slot ${ticket.slotLabel} · Bayar via ${ticket.payment}`;
  }
  if (cdEl) {
    cdEl.textContent = ticket.step >= 3 ? 'SIAP!' : `${mm}:${ss}`;
    cdEl.style.color = ticket.step >= 3 ? 'var(--fresh)' : 'var(--ink)';
  }
  if (cdCap) {
    cdCap.textContent = ticket.step >= 3
      ? 'Pesanan hangat siap diambil di kasir Ruko A3 (tunjukkan QR di bawah)'
      : 'perkiraan waktu tersisa hingga pesanan siap';
  }
  if (progEl) {
    const stepPct = [22, 48, 76, 100][ticket.step] ?? 25;
    progEl.value = stepPct;
    progEl.className = `oven-progress ticket-progress ${ticket.step >= 3 ? 'is-sepi' : ''}`.trim();
  }

  const trackerItems = document.querySelectorAll('#ticket-tracker li');
  trackerItems.forEach((li, idx) => {
    li.classList.remove('is-done', 'is-active', 'is-ready-final');
    if (ticket.step >= 3) {
      li.classList.add(idx === 3 ? 'is-ready-final' : 'is-done');
    } else if (idx < ticket.step) {
      li.classList.add('is-done');
    } else if (idx === ticket.step) {
      li.classList.add('is-active');
    }
  });

  if (qrWrap && qrWrap.dataset.renderedId !== ticket.ticketNo) {
    qrWrap.innerHTML = generateTicketQrSvg(`${ticket.ticketNo}|${ticket.customerName}|${ticket.total}`);
    qrWrap.dataset.renderedId = ticket.ticketNo;
  }

  if (briefEl) {
    const summaryItems = ticket.items.map((i) => `${i.qty}× ${i.name}`).join(' · ');
    briefEl.textContent = `${ticket.customerName} — ${summaryItems} (${formatRupiah(ticket.total)})`;
  }
}

function startTicketCountdownLoop() {
  clearInterval(countdownInterval);
  if (!state.activeTicket) return;
  renderActiveTicketUI();
  countdownInterval = setInterval(() => {
    if (!state.activeTicket) {
      clearInterval(countdownInterval);
      return;
    }
    renderActiveTicketUI();
  }, 1000);
}

// 2. Menu Catalog Rendering, Filter & Favorites
function updateFavCountUI() {
  const el = document.getElementById('fav-filter-count');
  if (el) el.textContent = String(state.favorites.length);
}

function toggleFavorite(itemId) {
  const idx = state.favorites.indexOf(itemId);
  if (idx === -1) {
    state.favorites.push(itemId);
    showToast('Menu disimpan ke Favoritku');
  } else {
    state.favorites.splice(idx, 1);
    showToast('Menu dihapus dari Favoritku');
  }
  safeStorageSet('bunds_favs_v3', state.favorites);
  updateFavCountUI();
  renderMenu();
}

function renderMenu() {
  const grid = document.getElementById('menu-grid');
  const noteEl = document.getElementById('category-note');
  const emptyEl = document.getElementById('menu-empty');
  if (!grid || !noteEl || !emptyEl) return;

  const query = state.searchQuery.trim().toLowerCase();

  let list = MENU_ITEMS.filter((item) => {
    if (query) {
      const hay = `${item.name} ${item.desc} ${item.meta} ${item.tags.join(' ')}`.toLowerCase();
      if (!hay.includes(query)) return false;
    } else if (state.activeCategory !== 'all' && state.activeFilter !== 'favorites') {
      if (item.category !== state.activeCategory) return false;
    }

    if (state.activeFilter === 'favorites') {
      return state.favorites.includes(item.id);
    }
    if (state.activeFilter !== 'all') {
      return item.tags.includes(state.activeFilter);
    }
    return true;
  });

  if (state.sortBy === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sortBy === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sortBy === 'popular') {
    list = [...list].sort((a, b) => a.popularRank - b.popularRank);
  }

  if (query) {
    noteEl.textContent = `Menampilkan ${list.length} hasil pencarian untuk "${state.searchQuery.trim()}" di semua kategori.`;
  } else if (state.activeFilter === 'favorites') {
    noteEl.textContent = `Menampilkan ${list.length} menu favorit yang kamu simpan di perangkat ini.`;
  } else {
    noteEl.textContent = CATEGORY_NOTES[state.activeCategory] || '';
  }

  grid.setAttribute('aria-labelledby', `tab-${state.activeCategory}`);
  grid.innerHTML = '';

  if (list.length === 0) {
    emptyEl.hidden = false;
    return;
  }
  emptyEl.hidden = true;

  const frag = document.createDocumentFragment();
  for (const item of list) {
    const isFav = state.favorites.includes(item.id);
    const wrap = document.createElement('div');
    wrap.className = 'menu-card-wrap';

    const card = document.createElement('article');
    card.className = 'menu-card';

    const badgeMarkup = item.badge
      ? `<span class="menu-badge ${item.badgeType === 'fresh' ? 'menu-badge-fresh' : ''}">${item.badge}</span>`
      : '';
    const priceNote = item.priceNote ? `<span class="menu-price-note">${item.priceNote}</span>` : '';

    let ctaLabel = '+ Tambah';
    if (item.customizer === 'pizza' || item.customizer === 'salad') ctaLabel = 'Atur & Tambah';
    if (item.customizer === 'builder') ctaLabel = 'Rakit 4 Rasa';

    card.innerHTML = `
      <div class="menu-card-media">
        <img src="${item.img}" alt="${item.name}" width="400" height="300" loading="lazy">
        ${badgeMarkup}
        <button type="button" class="btn-fav" data-fav-id="${item.id}" aria-pressed="${isFav}" aria-label="${isFav ? 'Hapus dari favorit' : 'Simpan ke favorit'}: ${item.name}">${isFav ? '♥' : '♡'}</button>
      </div>
      <div class="menu-card-body">
        <div>
          <h3>${item.name}</h3>
          <p class="menu-desc">${item.desc}</p>
          <div class="menu-tags">
            <span class="menu-tag">${item.meta}</span>
          </div>
        </div>
        <div class="menu-card-footer">
          <div class="menu-price">${priceNote}${formatRupiah(item.price)}</div>
          <button type="button" class="btn-card-add" data-item-id="${item.id}">${ctaLabel}</button>
        </div>
      </div>
    `;

    wrap.appendChild(card);
    frag.appendChild(wrap);
  }
  grid.appendChild(frag);
}

function selectTab(category, shouldScroll = false) {
  state.activeCategory = category;
  state.searchQuery = '';
  if (state.activeFilter === 'favorites') {
    state.activeFilter = 'all';
    syncFilterButtons();
  }
  const searchInput = document.getElementById('menu-search-input');
  if (searchInput) searchInput.value = '';

  const tabs = document.querySelectorAll('[role="tab"]');
  for (const tab of tabs) {
    const selected = tab.dataset.category === category;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected) tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  renderMenu();
  if (shouldScroll) {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  }
}

function syncFilterButtons() {
  for (const btn of document.querySelectorAll('[data-filter]')) {
    const active = btn.dataset.filter === state.activeFilter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
}

// 3. Paket Rame-Rame 4-Slot Builder
function renderRameRameBuilder() {
  const previewGrid = document.getElementById('box-preview-grid');
  const selectList = document.getElementById('slot-select-list');
  if (!previewGrid || !selectList) return;

  previewGrid.innerHTML = '';
  selectList.innerHTML = '';

  state.rameSlots.forEach((flavorId, idx) => {
    const flavor = RAMERAME_FLAVORS.find((f) => f.id === flavorId) || RAMERAME_FLAVORS[0];

    const slotCard = document.createElement('div');
    slotCard.className = 'box-slot-card';
    slotCard.innerHTML = `
      <img src="${flavor.img}" alt="" width="52" height="52">
      <div>
        <span class="box-slot-num">Slot ${idx + 1}</span>
        <span class="box-slot-name">${flavor.name}</span>
      </div>
    `;
    previewGrid.appendChild(slotCard);

    const field = document.createElement('div');
    field.className = 'slot-field';
    const label = document.createElement('label');
    label.htmlFor = `slot-select-${idx}`;
    label.textContent = `Pizza Small Slot ${idx + 1}`;

    const select = document.createElement('select');
    select.id = `slot-select-${idx}`;
    select.innerHTML = RAMERAME_FLAVORS.map(
      (opt) => `<option value="${opt.id}" ${opt.id === flavor.id ? 'selected' : ''}>${opt.name}</option>`
    ).join('');
    select.addEventListener('change', (e) => {
      state.rameSlots[idx] = e.target.value;
      renderRameRameBuilder();
    });

    field.append(label, select);
    selectList.appendChild(field);
  });
}

// 4. Customizer Modal
function openCustomizer(item) {
  const dialog = document.getElementById('customizer-dialog');
  if (!dialog) return;

  state.activeModalItem = item;
  state.modalQty = 1;

  document.getElementById('customizer-title').textContent = item.name;
  document.getElementById('customizer-desc').textContent = item.desc;
  document.getElementById('customizer-meta').textContent = item.meta;
  document.getElementById('customizer-img').src = item.img;
  document.getElementById('customizer-img').alt = item.name;
  document.getElementById('customizer-category').textContent =
    item.customizer === 'salad' ? 'Atur Porsi & Dressing Mam Salad' : 'Kustomisasi Loyang 24 cm Bunds Pizza';
  document.getElementById('item-note').value = '';
  document.getElementById('modal-qty-val').textContent = '1';

  const pizzaBox = document.getElementById('customizer-pizza-options');
  const saladBox = document.getElementById('customizer-salad-options');

  if (item.customizer === 'pizza') {
    pizzaBox.hidden = false;
    saladBox.hidden = true;

    document.getElementById('cut-options').innerHTML = CUT_STYLES.map(
      (opt, idx) => `
        <label class="option-row">
          <span class="option-left">
            <input type="radio" name="cutStyle" value="${opt.id}" ${idx === 0 ? 'checked' : ''}>
            <span>${opt.label}</span>
          </span>
          <span class="option-price">Gratis</span>
        </label>
      `
    ).join('');

    document.getElementById('crust-options').innerHTML = EXTRA_BITES.map(
      (opt, idx) => `
        <label class="option-row">
          <span class="option-left">
            <input type="radio" name="crust" value="${opt.id}" ${idx === 0 ? 'checked' : ''}>
            <span>${opt.label}</span>
          </span>
          <span class="option-price">${opt.price > 0 ? '+' + formatRupiah(opt.price) : 'Gratis'}</span>
        </label>
      `
    ).join('');

    document.getElementById('sauce-options').innerHTML = SAUCE_PREFS.map(
      (opt, idx) => `
        <label class="option-row">
          <span class="option-left">
            <input type="radio" name="saucePref" value="${opt.id}" ${idx === 0 ? 'checked' : ''}>
            <span>${opt.label}</span>
          </span>
          <span class="option-price">${opt.price > 0 ? '+' + formatRupiah(opt.price) : 'Gratis'}</span>
        </label>
      `
    ).join('');

    document.getElementById('topping-options').innerHTML = EXTRA_TOPPINGS.map(
      (opt) => `
        <label class="option-row">
          <span class="option-left">
            <input type="checkbox" name="topping" value="${opt.id}">
            <span>${opt.label}</span>
          </span>
          <span class="option-price">+${formatRupiah(opt.price)}</span>
        </label>
      `
    ).join('');
  } else {
    pizzaBox.hidden = true;
    saladBox.hidden = false;

    document.getElementById('salad-size-options').innerHTML = SALAD_SIZES.map(
      (opt, idx) => `
        <label class="option-row">
          <span class="option-left">
            <input type="radio" name="saladSize" value="${opt.id}" ${idx === 0 ? 'checked' : ''}>
            <span>${opt.label}</span>
          </span>
          <span class="option-price">${formatRupiah(item.price + opt.delta)}</span>
        </label>
      `
    ).join('');

    document.getElementById('salad-dressing-options').innerHTML = SALAD_DRESSINGS.map(
      (opt, idx) => `
        <label class="option-row">
          <span class="option-left">
            <input type="radio" name="saladDressing" value="${opt.id}" ${idx === 0 ? 'checked' : ''}>
            <span>${opt.label}</span>
          </span>
          <span class="option-price">Gratis</span>
        </label>
      `
    ).join('');

    document.getElementById('salad-addon-options').innerHTML = SALAD_ADDONS.map(
      (opt) => `
        <label class="option-row">
          <span class="option-left">
            <input type="checkbox" name="saladAddon" value="${opt.id}">
            <span>${opt.label}</span>
          </span>
          <span class="option-price">${opt.price > 0 ? '+' + formatRupiah(opt.price) : 'Gratis'}</span>
        </label>
      `
    ).join('');
  }

  updateCustomizerPrice();
  dialog.showModal();
}

function calculateCustomizerSelection() {
  const item = state.activeModalItem;
  if (!item) return { unitPrice: 0, optionsText: [] };

  let unitPrice = item.price;
  const optionsText = [];

  if (item.customizer === 'pizza') {
    const cutId = document.querySelector('#customizer-form input[name="cutStyle"]:checked')?.value;
    const cut = CUT_STYLES.find((c) => c.id === cutId);
    if (cut && cut.id !== 'cut-8') optionsText.push(cut.label);

    const crustId = document.querySelector('#customizer-form input[name="crust"]:checked')?.value;
    const crust = EXTRA_BITES.find((c) => c.id === crustId);
    if (crust && crust.price > 0) {
      unitPrice += crust.price;
      optionsText.push(crust.label);
    }

    const sauceId = document.querySelector('#customizer-form input[name="saucePref"]:checked')?.value;
    const sauce = SAUCE_PREFS.find((s) => s.id === sauceId);
    if (sauce && sauce.id !== 'sauce-normal') {
      unitPrice += sauce.price;
      optionsText.push(sauce.label);
    }

    for (const inp of document.querySelectorAll('#customizer-form input[name="topping"]:checked')) {
      const top = EXTRA_TOPPINGS.find((t) => t.id === inp.value);
      if (top) {
        unitPrice += top.price;
        optionsText.push(top.label);
      }
    }
  } else {
    const sizeId = document.querySelector('#customizer-form input[name="saladSize"]:checked')?.value;
    const size = SALAD_SIZES.find((s) => s.id === sizeId);
    if (size) {
      unitPrice += size.delta;
      optionsText.push(size.label);
    }

    const dressId = document.querySelector('#customizer-form input[name="saladDressing"]:checked')?.value;
    const dress = SALAD_DRESSINGS.find((d) => d.id === dressId);
    if (dress && dress.id !== 'dress-ori') optionsText.push(dress.label);

    for (const inp of document.querySelectorAll('#customizer-form input[name="saladAddon"]:checked')) {
      const addon = SALAD_ADDONS.find((a) => a.id === inp.value);
      if (addon) {
        unitPrice += addon.price;
        optionsText.push(addon.label);
      }
    }
  }

  return { unitPrice, optionsText };
}

function updateCustomizerPrice() {
  const { unitPrice } = calculateCustomizerSelection();
  const total = unitPrice * state.modalQty;
  const btn = document.getElementById('modal-submit-btn');
  if (btn) btn.textContent = `Tambah ke Keranjang · ${formatRupiah(total)}`;
}

// 5. Cart, Vouchers, Local Shipping, Online Panel Sync & Cross-Sell
function inferItemGroup(id) {
  const found = MENU_ITEMS.find((m) => m.id === id);
  if (!found) return 'pizza';
  if (found.category === 'salad') return 'salad';
  if (found.category === 'minuman') return 'minuman';
  return 'pizza';
}

function addToCart({ id, name, unitPrice, qty = 1, details = '' }) {
  const key = `${id}__${details}`;
  const group = inferItemGroup(id);
  const def = MENU_ITEMS.find((m) => m.id === id);
  const img = def ? def.img : 'assets/pizza-meat-lover.jpg';
  const existing = state.cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ key, id, group, img, name, unitPrice, qty, details });
  }
  safeStorageSet('bunds_cart_v3', state.cart);
  renderQueueAndSlots();
  syncCartUI();
}

function updateCartQty(key, delta) {
  const idx = state.cart.findIndex((c) => c.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  safeStorageSet('bunds_cart_v3', state.cart);
  renderQueueAndSlots();
  syncCartUI();
}

function evaluateVoucher(code, subtotal, fulfillment) {
  const clean = (code || '').trim().toUpperCase();
  if (!clean) return { valid: false, discount: 0, msg: '' };

  const hasPizza = state.cart.some((c) => c.group === 'pizza');
  const hasSalad = state.cart.some((c) => c.group === 'salad');

  if (clean === 'DUETSEGAR') {
    if (hasPizza && hasSalad) {
      return { valid: true, code: clean, discount: 8000, msg: 'Voucher DUETSEGAR aktif: hemat Rp8.000!' };
    }
    return { valid: false, discount: 0, msg: 'Tambahkan minimal 1 Pizza + 1 Mam Salad untuk memakai DUETSEGAR.' };
  }

  if (clean === 'RAMERAME10') {
    if (subtotal >= 120000) {
      const disc = Math.min(15000, Math.round(subtotal * 0.1));
      return { valid: true, code: clean, discount: disc, msg: `Voucher RAMERAME10 aktif: diskon ${formatRupiah(disc)}!` };
    }
    return { valid: false, discount: 0, msg: `Belanja ${formatRupiah(120000 - subtotal)} lagi untuk mengaktifkan RAMERAME10.` };
  }

  if (clean === 'AMBILHEMAT') {
    const isPickup = fulfillment.includes('Outlet');
    if (!isPickup) {
      return { valid: false, discount: 0, msg: 'Voucher AMBILHEMAT khusus untuk metode Ambil di Outlet Ruko A3.' };
    }
    if (subtotal < 50000) {
      return { valid: false, discount: 0, msg: `Minimal belanja Rp50.000 untuk AMBILHEMAT (kurang ${formatRupiah(50000 - subtotal)}).` };
    }
    return { valid: true, code: clean, discount: 5000, msg: 'Voucher AMBILHEMAT aktif: hemat Rp5.000!' };
  }

  return { valid: false, discount: 0, msg: 'Kode voucher tidak dikenal. Coba DUETSEGAR, RAMERAME10, atau AMBILHEMAT.' };
}

function getCartSummary() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const fulfillment = state.fulfillment;

  const voucherRes = state.appliedVoucher
    ? evaluateVoucher(state.appliedVoucher, subtotal, fulfillment)
    : { valid: false, discount: 0, msg: '' };

  let shipping = 0;
  let shippingLabel = '';
  const isDelivery = fulfillment.includes('Kurir');
  if (isDelivery) {
    const zone = DELIVERY_ZONES[state.deliveryZone] || DELIVERY_ZONES.jerukgamping;
    if (zone.tbd) {
      shipping = 0;
      shippingLabel = 'Konfirmasi Admin';
    } else if (zone.freeThreshold && subtotal >= zone.freeThreshold) {
      shipping = 0;
      shippingLabel = 'Gratis Ongkir!';
    } else {
      shipping = zone.fee;
      shippingLabel = formatRupiah(zone.fee);
    }
  }

  const discount = voucherRes.valid ? voucherRes.discount : 0;
  const grandTotal = Math.max(0, subtotal - discount + shipping);
  const eta = calculateDynamicETA();
  const slots = getSlotStatusList();
  const chosenSlot = slots.find((s) => s.id === state.selectedSlotId) || slots[0];

  return { count, subtotal, discount, shipping, shippingLabel, isDelivery, grandTotal, voucherRes, fulfillment, eta, chosenSlot };
}

function renderCartUpsell() {
  const box = document.getElementById('cart-upsell-box');
  const titleEl = document.getElementById('upsell-title');
  const descEl = document.getElementById('upsell-desc');
  const btnEl = document.getElementById('upsell-add-btn');
  if (!box || !titleEl || !descEl || !btnEl) return;

  const hasPizza = state.cart.some((c) => c.group === 'pizza');
  const hasSalad = state.cart.some((c) => c.group === 'salad');
  const hasDrink = state.cart.some((c) => c.group === 'minuman');

  if (hasPizza && !hasSalad) {
    box.hidden = false;
    titleEl.textContent = 'Tambah Mam Salad Buah Cup 300 ml (Rp18.000)';
    descEl.textContent = 'Ready chiller (+0 mnt antre) — sekaligus aktifkan voucher DUETSEGAR hemat Rp8.000!';
    btnEl.dataset.upsellId = 'mam-salad-buah';
  } else if (!hasPizza && hasSalad) {
    box.hidden = false;
    titleEl.textContent = 'Tambah Pizza Original 24 cm (Rp30.600)';
    descEl.textContent = 'Lengkapi salad dinginmu dengan pizza hangat dan aktifkan voucher DUETSEGAR!';
    btnEl.dataset.upsellId = 'reg-original';
  } else if ((hasPizza || hasSalad) && !hasDrink) {
    box.hidden = false;
    titleEl.textContent = 'Lengkapi dengan Sinom Dingin Khas Jatim (Rp10.650)';
    descEl.textContent = 'Ready chiller (+0 mnt antre), segar asam-manis buatan rumahan.';
    btnEl.dataset.upsellId = 'minum-sinom';
  } else {
    box.hidden = true;
  }
}

function syncOnlineSummaryPanel(summary) {
  const emptyBox = document.getElementById('online-empty-box');
  const thumbsWrap = document.getElementById('online-thumbs-wrap');
  const thumbsGrid = document.getElementById('online-thumbs-grid');

  if (!emptyBox || !thumbsWrap || !thumbsGrid) return;

  if (summary.count === 0) {
    emptyBox.hidden = false;
    thumbsWrap.hidden = true;
    return;
  }

  emptyBox.hidden = true;
  thumbsWrap.hidden = false;

  thumbsGrid.innerHTML = '';
  const visible = state.cart.slice(0, 3);
  for (const item of visible) {
    const def = MENU_ITEMS.find((m) => m.id === item.id);
    const imgSrc = item.img || (def ? def.img : 'assets/pizza-meat-lover.jpg');
    const card = document.createElement('div');
    card.className = 'online-thumb-card';
    card.innerHTML = `
      <img src="${imgSrc}" alt="${item.name}" width="120" height="90">
      <div class="online-thumb-cap">
        <strong>${item.name}</strong>
        <span>${item.qty}× · ${formatRupiah(item.unitPrice * item.qty)}</span>
      </div>
    `;
    thumbsGrid.appendChild(card);
  }

  document.getElementById('online-slot-readout').textContent = summary.chosenSlot ? summary.chosenSlot.shortLabel : 'Secepatnya';
  document.getElementById('online-eta-readout').textContent = summary.chosenSlot?.id === 'asap'
    ? `±${summary.eta.totalMins} mnt (~${summary.eta.readyClock} WIB)`
    : `${summary.chosenSlot.shortLabel}`;
  document.getElementById('online-total-readout').textContent = formatRupiah(summary.grandTotal);

  const vRow = document.getElementById('online-voucher-row');
  if (summary.discount > 0) {
    vRow.hidden = false;
    document.getElementById('online-voucher-val').textContent = `-${formatRupiah(summary.discount)} (${summary.voucherRes.code})`;
  } else {
    vRow.hidden = true;
  }
}

function syncCartUI() {
  const summary = getCartSummary();

  document.getElementById('header-cart-count').textContent = String(summary.count);
  document.getElementById('floating-cart-qty').textContent = `${summary.count} item · ±${summary.eta.totalMins} mnt`;
  document.getElementById('floating-cart-total').textContent = formatRupiah(summary.grandTotal);
  document.getElementById('floating-cart').hidden = summary.count === 0;

  syncOnlineSummaryPanel(summary);

  const cartEta = document.getElementById('cart-eta-summary');
  if (cartEta) {
    cartEta.textContent = summary.chosenSlot?.id === 'asap'
      ? `±${summary.eta.totalMins} menit (Siap ~${summary.eta.readyClock} WIB)`
      : `Slot Terjadwal: ${summary.chosenSlot.shortLabel}`;
  }

  const emptyState = document.getElementById('cart-empty-state');
  const filledState = document.getElementById('cart-filled-state');
  const listEl = document.getElementById('cart-items-list');

  if (summary.count === 0) {
    emptyState.hidden = false;
    filledState.hidden = true;
    return;
  }

  emptyState.hidden = true;
  filledState.hidden = false;
  document.getElementById('cart-item-summary').textContent = `${summary.count} item dalam keranjang`;
  document.getElementById('cart-subtotal').textContent = formatRupiah(summary.subtotal);
  document.getElementById('cart-grand-total').textContent = formatRupiah(summary.grandTotal);

  const discRow = document.getElementById('cart-discount-row');
  if (summary.discount > 0) {
    discRow.hidden = false;
    document.getElementById('applied-voucher-label').textContent = summary.voucherRes.code;
    document.getElementById('cart-discount').textContent = '-' + formatRupiah(summary.discount);
  } else {
    discRow.hidden = true;
  }

  const shipRow = document.getElementById('cart-shipping-row');
  if (summary.isDelivery) {
    shipRow.hidden = false;
    document.getElementById('cart-shipping').textContent = summary.shippingLabel;
  } else {
    shipRow.hidden = true;
  }

  const vFeedback = document.getElementById('voucher-feedback');
  if (state.appliedVoucher) {
    vFeedback.textContent = summary.voucherRes.msg;
    vFeedback.classList.toggle('is-error', !summary.voucherRes.valid);
  } else {
    vFeedback.textContent = '';
    vFeedback.classList.remove('is-error');
  }

  listEl.innerHTML = '';
  const frag = document.createDocumentFragment();
  for (const item of state.cart) {
    const li = document.createElement('li');
    li.className = 'cart-row';

    const info = document.createElement('div');
    info.className = 'cart-row-info';
    const h3 = document.createElement('h3');
    h3.textContent = item.name;
    info.appendChild(h3);
    if (item.details) {
      const p = document.createElement('p');
      p.className = 'cart-row-meta';
      p.textContent = item.details;
      info.appendChild(p);
    }

    const right = document.createElement('div');
    right.className = 'cart-row-right';
    const price = document.createElement('span');
    price.className = 'cart-row-price';
    price.textContent = formatRupiah(item.unitPrice * item.qty);

    const qtyBox = document.createElement('div');
    qtyBox.className = 'cart-mini-qty';
    const dec = document.createElement('button');
    dec.type = 'button';
    dec.textContent = '−';
    dec.setAttribute('aria-label', `Kurangi ${item.name}`);
    dec.addEventListener('click', () => updateCartQty(item.key, -1));

    const val = document.createElement('span');
    val.className = 'tabular';
    val.textContent = String(item.qty);

    const inc = document.createElement('button');
    inc.type = 'button';
    inc.textContent = '+';
    inc.setAttribute('aria-label', `Tambah ${item.name}`);
    inc.addEventListener('click', () => updateCartQty(item.key, 1));

    qtyBox.append(dec, val, inc);
    right.append(price, qtyBox);
    li.append(info, right);
    frag.appendChild(li);
  }
  listEl.appendChild(frag);
  renderCartUpsell();
}

function syncFulfillmentControls(newFulfillment) {
  state.fulfillment = newFulfillment;
  const isDelivery = newFulfillment.includes('Kurir');

  // Sync Online Panel controls
  for (const r of document.querySelectorAll('input[name="onlineFulfillment"]')) {
    r.checked = r.value === newFulfillment || (isDelivery && r.value.includes('Kurir')) || (!isDelivery && r.value.includes('Outlet'));
  }
  document.getElementById('online-zone-wrap').hidden = !isDelivery;
  document.getElementById('online-address-wrap').hidden = !isDelivery;
  document.getElementById('online-customer-address').required = isDelivery;

  // Sync Cart Modal controls
  for (const r of document.querySelectorAll('input[name="fulfillment"]')) {
    if (r.value === newFulfillment) r.checked = true;
  }
  document.getElementById('zone-field-wrap').hidden = !isDelivery;
  document.getElementById('address-field-wrap').hidden = !isDelivery;
  document.getElementById('customer-address').required = isDelivery;

  renderQueueAndSlots();
  syncCartUI();
}

function syncZoneControls(zoneKey) {
  state.deliveryZone = zoneKey;
  const s1 = document.getElementById('online-delivery-zone');
  const s2 = document.getElementById('delivery-zone');
  if (s1 && s1.value !== zoneKey) s1.value = zoneKey;
  if (s2 && s2.value !== zoneKey) s2.value = zoneKey;
  renderQueueAndSlots();
  syncCartUI();
}

// Create & Lock Digital Queue Ticket from either Inline Online Form or Cart Checkout Modal
function createDigitalQueueOrder({ customerName, customerAddress, customTimeNote, payment }) {
  const summary = getCartSummary();
  const ticketSeq = 48 + state.orders.length;
  const ticketNo = `#BP-${String(ticketSeq).padStart(3, '0')}`;

  const chosenSlot = summary.chosenSlot;
  const slotLabel = customTimeNote || (chosenSlot ? chosenSlot.shortLabel : `Secepatnya (~${summary.eta.readyClock} WIB)`);

  // Reserve slot capacity & increment kitchen queue
  if (chosenSlot && chosenSlot.id !== 'asap') {
    const key = `${state.orderDay}__${chosenSlot.id}`;
    state.slotBookings[key] = (state.slotBookings[key] || 0) + 1;
  }
  if (!summary.eta.hasOnlyChiller) {
    state.queueLoyang = Math.min(12, state.queueLoyang + summary.eta.userLoyang);
  }

  const ticket = {
    ticketNo,
    date: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
    customerName,
    customerAddress: summary.isDelivery ? customerAddress : '',
    method: summary.fulfillment,
    payment,
    slotLabel,
    readyClock: chosenSlot && chosenSlot.id !== 'asap' ? chosenSlot.id : summary.eta.readyClock,
    readyEpoch: Date.now() + summary.eta.totalMins * 60 * 1000,
    estimatedMins: summary.eta.totalMins,
    step: 1, // Starts at "2. Antre Oven" once locked so user sees active queue progress immediately
    subtotal: summary.subtotal,
    discount: summary.discount,
    voucherCode: summary.discount > 0 ? summary.voucherRes.code : '',
    shippingLabel: summary.isDelivery ? summary.shippingLabel : '',
    zoneLabel: summary.isDelivery ? (DELIVERY_ZONES[state.deliveryZone]?.label || '') : '',
    total: summary.grandTotal,
    items: state.cart.map((c) => ({ id: c.id, name: c.name, unitPrice: c.unitPrice, qty: c.qty, details: c.details }))
  };

  state.activeTicket = ticket;
  safeStorageSet('bunds_active_ticket_v3', ticket);

  state.orders.unshift({
    orderNo: ticketNo,
    date: ticket.date,
    customerName,
    method: ticket.method,
    payment,
    slotLabel: ticket.slotLabel,
    total: ticket.total,
    items: ticket.items,
    ticketRef: ticket
  });
  if (state.orders.length > 10) state.orders.pop();
  safeStorageSet('bunds_orders_v3', state.orders);

  renderQueueAndSlots();
  renderOrdersHistory();
  startTicketCountdownLoop();
  syncCartUI();

  return ticket;
}

function buildTicketWhatsAppText(ticket) {
  const lines = [
    `Halo *Bunds Pizza & Mam Salad*, saya sudah mengunci antrean online:`,
    `*Tiket Antrean:* ${ticket.ticketNo}`,
    `*Slot / Estimasi Siap:* ${ticket.slotLabel} (Siap ~${ticket.readyClock} WIB)`,
    ''
  ];

  ticket.items.forEach((item, idx) => {
    const det = item.details ? ` (${item.details})` : '';
    lines.push(`${idx + 1}. ${item.qty}× ${item.name}${det} — ${formatRupiah(item.unitPrice * item.qty)}`);
  });

  lines.push('');
  lines.push(`*Subtotal:* ${formatRupiah(ticket.subtotal)}`);
  if (ticket.discount > 0) {
    lines.push(`*Voucher (${ticket.voucherCode}):* -${formatRupiah(ticket.discount)}`);
  }
  if (ticket.shippingLabel) {
    lines.push(`*Zona Kirim:* ${ticket.zoneLabel} (${ticket.shippingLabel})`);
  }
  lines.push(`*Total Estimasi:* ${formatRupiah(ticket.total)}`);
  lines.push(`*Metode:* ${ticket.method}`);
  lines.push(`*Pembayaran:* ${ticket.payment}`);
  lines.push(`*Nama:* ${ticket.customerName}`);
  if (ticket.customerAddress) lines.push(`*Alamat / Patokan:* ${ticket.customerAddress}`);
  lines.push('');
  lines.push('Saya akan tunjukkan Tiket QR ini saat pengambilan/konfirmasi. Terima kasih!');

  return lines.join('\n');
}

// 6. Portion Calculator & PO Proposal
let currentCalc = null;

function computeBundleRecommendation(guests, occasion) {
  const items = [];
  let totalSlices = 0;

  if (occasion === 'hemat') {
    const rameCount = Math.max(1, Math.ceil(guests / 5));
    items.push({ id: 'paket-rame-rame', name: 'Pizza Paket Rame-Rame (Isi 4 Small)', qty: rameCount, unitPrice: 77150 });
    totalSlices += rameCount * 16;
    if (guests >= 10) {
      const regCount = Math.floor(guests / 10);
      items.push({ id: 'reg-smokedbeef', name: 'Pizza Smokedbeef Reguler (24 cm)', qty: regCount, unitPrice: 37400 });
      totalSlices += regCount * 8;
    }
    const saladBowl = Math.max(1, Math.ceil(guests / 5));
    items.push({ id: 'mam-salad-buah', name: 'Mam Salad Buah (Medium Bowl 500 ml)', qty: saladBowl, unitPrice: 28000, details: 'Medium Bowl (500 ml)' });
  } else if (occasion === 'lengkap') {
    if (guests <= 3) {
      items.push({ id: 'meat-lover', name: 'Pizza Meat Lover (24 cm · Extra Bite Keju)', qty: 1, unitPrice: 77150, details: 'Extra Bite Keju' });
      totalSlices += 8;
      items.push({ id: 'mam-salad-buah', name: 'Mam Salad Buah (Medium Bowl 500 ml)', qty: 1, unitPrice: 28000, details: 'Medium Bowl (500 ml)' });
      items.push({ id: 'minum-sinom', name: 'Sinom Dingin Khas Jatim', qty: guests, unitPrice: 10650 });
    } else {
      const paket3 = Math.max(1, Math.floor(guests / 6));
      const rameCount = Math.max(0, Math.ceil((guests - paket3 * 5) / 5));
      items.push({ id: 'paket-3', name: 'Paket Hemat 3 (2 Pizza Premium Mozza)', qty: paket3, unitPrice: 105000 });
      totalSlices += paket3 * 16;
      if (rameCount > 0) {
        items.push({ id: 'paket-rame-rame', name: 'Pizza Paket Rame-Rame (Isi 4 Small)', qty: rameCount, unitPrice: 77150 });
        totalSlices += rameCount * 16;
      }
      const familySalad = Math.max(1, Math.ceil(guests / 6));
      items.push({ id: 'mam-salad-buah', name: 'Mam Salad Buah (Family Box 1000 ml)', qty: familySalad, unitPrice: 45000, details: 'Family Box Sharing (1000 ml)' });
      items.push({ id: 'minum-sinom', name: 'Sinom Dingin Khas Jatim', qty: guests, unitPrice: 10650 });
    }
  } else if (occasion === 'kantor') {
    const rameCount = Math.max(1, Math.ceil(guests / 4));
    items.push({ id: 'paket-rame-rame', name: 'Pizza Paket Rame-Rame (Isi 4 Small)', qty: rameCount, unitPrice: 77150 });
    totalSlices += rameCount * 16;
    items.push({ id: 'mam-salad-buah', name: 'Mam Salad Buah (Personal Cup 300 ml)', qty: guests, unitPrice: 18000, details: 'Personal Cup (300 ml)' });
    items.push({ id: 'minum-sinom', name: 'Sinom Dingin Khas Jatim', qty: guests, unitPrice: 10650 });
  } else {
    const loyang = Math.max(1, Math.ceil(guests / 3.5));
    const meatQty = Math.ceil(loyang / 2);
    const chickQty = Math.floor(loyang / 2);
    items.push({ id: 'meat-lover', name: 'Pizza Meat Lover (24 cm · Mozza)', qty: meatQty, unitPrice: 59850 });
    totalSlices += meatQty * 8;
    if (chickQty > 0) {
      items.push({ id: 'chicken-cheese', name: 'Pizza Chicken Cheese (24 cm · Mozza)', qty: chickQty, unitPrice: 55900 });
      totalSlices += chickQty * 8;
    }
    const saladCup = Math.max(1, Math.ceil(guests / 2.5));
    items.push({ id: 'mam-salad-buah', name: 'Mam Salad Buah (Personal Cup 300 ml)', qty: saladCup, unitPrice: 18000, details: 'Personal Cup (300 ml)' });
    items.push({ id: 'minum-sinom', name: 'Sinom Dingin Khas Jatim', qty: Math.min(guests, Math.max(2, Math.ceil(guests / 2))), unitPrice: 10650 });
  }

  const total = items.reduce((acc, it) => acc + it.qty * it.unitPrice, 0);
  const slicesPerPerson = (totalSlices / guests).toFixed(1).replace('.0', '');
  return { guests, occasion, items, total, perHead: total / guests, totalSlices, slicesPerPerson };
}

function renderCalculator() {
  const guests = Number(document.getElementById('guest-count')?.value ?? 8);
  const occasion = document.querySelector('input[name="occasion"]:checked')?.value ?? 'santai';
  currentCalc = computeBundleRecommendation(guests, occasion);

  document.getElementById('guest-output').textContent = `${guests} orang`;
  document.getElementById('calc-tag').textContent = `Rekomendasi untuk ${guests} orang`;
  document.getElementById('calc-per-head').textContent = formatRupiah(currentCalc.perHead);
  document.getElementById('calc-total').textContent = formatRupiah(currentCalc.total);

  document.getElementById('calc-metrics').innerHTML = `
    <div class="calc-metric-box"><span>Total Potongan</span><strong>±${currentCalc.totalSlices} slice</strong></div>
    <div class="calc-metric-box"><span>Porsi / Orang</span><strong>±${currentCalc.slicesPerPerson} slice</strong></div>
    <div class="calc-metric-box"><span>Jenis Menu</span><strong>${currentCalc.items.length} kategori</strong></div>
  `;

  const listEl = document.getElementById('calc-items');
  listEl.innerHTML = '';
  for (const item of currentCalc.items) {
    const li = document.createElement('li');
    li.innerHTML = `<span>${item.qty}× ${item.name}</span><span>${formatRupiah(item.qty * item.unitPrice)}</span>`;
    listEl.appendChild(li);
  }
}

// 7. OTR Schedule Board
function renderOtrSchedule() {
  const card = document.getElementById('otr-schedule-card');
  if (!card) return;
  const info = state.otrSchedules[state.activeOtrDay] || DEFAULT_OTR_SCHEDULES['senin-kamis'];

  card.innerHTML = `
    <h4>${info.title}</h4>
    <p><strong>Titik Lokasi:</strong> ${info.spot}</p>
    <p><strong>Jam Operasional:</strong> ${info.hours}</p>
    <span class="otr-schedule-status">${info.status}</span>
  `;
}

// 8. Gallery & Lightbox
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  grid.innerHTML = '';
  for (const item of GALLERY_ITEMS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gallery-item';
    btn.innerHTML = `
      <img src="${item.img}" alt="${item.title}" width="400" height="300" loading="lazy">
      <div class="gallery-meta">
        <strong>${item.title}</strong>
        <span>${item.tag} · Klik untuk perbesar</span>
      </div>
    `;
    btn.addEventListener('click', () => openLightbox(item));
    grid.appendChild(btn);
  }
}

function openLightbox(item) {
  state.lightboxItem = item;
  document.getElementById('lightbox-tag').textContent = item.tag;
  document.getElementById('lightbox-title').textContent = item.title;
  document.getElementById('lightbox-img').src = item.img;
  document.getElementById('lightbox-img').alt = item.title;
  document.getElementById('lightbox-desc').textContent = item.desc;
  document.getElementById('lightbox-dialog').showModal();
}

// 9. Reviews
function renderReviews() {
  const grid = document.getElementById('reviews-grid');
  if (!grid) return;

  const list = state.activeReviewFilter === 'all'
    ? state.reviews
    : state.reviews.filter((r) => r.category === state.activeReviewFilter);

  grid.innerHTML = '';
  for (const rev of list) {
    const block = document.createElement('blockquote');
    block.className = 'review-item';
    const stars = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);
    block.innerHTML = `
      <div>
        <div class="review-stars-sm" aria-label="Rating ${rev.rating} dari 5">${stars}</div>
        <p>“${rev.text}”</p>
      </div>
      <footer>
        <strong>${rev.name}</strong>
        <span>Favorit: ${rev.favorite || 'Bunds Pizza & Mam Salad'}</span>
      </footer>
    `;
    grid.appendChild(block);
  }
}

// 10. Order History
function renderOrdersHistory() {
  const badge = document.getElementById('header-orders-count');
  const emptyEl = document.getElementById('orders-empty');
  const listEl = document.getElementById('orders-history-list');

  if (badge) {
    badge.textContent = String(state.orders.length);
    badge.hidden = state.orders.length === 0;
  }
  if (!emptyEl || !listEl) return;

  if (state.orders.length === 0) {
    emptyEl.hidden = false;
    listEl.innerHTML = '';
    return;
  }

  emptyEl.hidden = true;
  listEl.innerHTML = '';
  for (const order of state.orders) {
    const li = document.createElement('li');
    li.className = 'order-history-card';

    const itemsMarkup = order.items
      .map((i) => `<li>${i.qty}× ${i.name}${i.details ? ` (${i.details})` : ''}</li>`)
      .join('');

    li.innerHTML = `
      <div class="order-history-head">
        <strong>${order.orderNo}</strong>
        <span class="otr-pill">${order.slotLabel || order.method}</span>
      </div>
      <p class="order-history-meta">${order.date} · ${order.customerName} · ${order.payment}</p>
      <ul class="order-history-items">${itemsMarkup}</ul>
      <div class="order-history-foot">
        <strong class="tabular">Total ${formatRupiah(order.total)}</strong>
        <div class="order-foot-btns">
          <button type="button" class="btn-chip-ghost" data-view-ticket="${order.orderNo}">Lihat QR</button>
          <button type="button" class="btn-chip-sm" data-reorder-id="${order.orderNo}">Pesan Ulang</button>
        </div>
      </div>
    `;
    listEl.appendChild(li);
  }
}

function validateField(input, errorEl, message) {
  const ok = input.checkValidity();
  if (!ok) {
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
  } else {
    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
  }
  return ok;
}

function setupDialogLightDismissFallback() {
  if ('closedBy' in HTMLDialogElement.prototype) return;

  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let downOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      downOutside = isOutside(e, dialog);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (downOutside && isOutside(e, dialog)) dialog.close();
    });
  }
}

function init() {
  loadPersistedState();
  updateStoreStatus();
  updateFavCountUI();
  renderQueueAndSlots();
  renderMenu();
  renderRameRameBuilder();
  renderCalculator();
  renderOtrSchedule();
  renderGallery();
  renderReviews();
  renderOrdersHistory();
  syncCartUI();
  startTicketCountdownLoop();
  setupDialogLightDismissFallback();

  // Announcement & Toast dismiss
  document.getElementById('close-announcement')?.addEventListener('click', () => {
    document.getElementById('announcement-bar').hidden = true;
  });
  document.getElementById('toast-close')?.addEventListener('click', () => {
    document.getElementById('toast').hidden = true;
  });

  // Mobile nav
  const navToggle = document.getElementById('mobile-nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    mobileNav.hidden = expanded;
  });
  mobileNav?.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      navToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    }
  });

  // Queue Load Simulator buttons (Sepi / Normal / Ramai)
  for (const btn of document.querySelectorAll('[data-sim-load]')) {
    btn.addEventListener('click', () => {
      state.queueLoyang = Number(btn.dataset.simLoad);
      for (const b of document.querySelectorAll('[data-sim-load]')) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      renderQueueAndSlots();
      syncCartUI();
    });
  }

  // Day switcher (Today vs Tomorrow PO)
  for (const btn of document.querySelectorAll('[data-order-day]')) {
    btn.addEventListener('click', () => {
      state.orderDay = btn.dataset.orderDay;
      for (const b of document.querySelectorAll('[data-order-day]')) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      state.selectedSlotId = state.orderDay === 'today' ? 'asap' : '12:30';
      renderQueueAndSlots();
      syncCartUI();
    });
  }

  // Quick Fill Popular Combo in Online Panel (Pizza + Mam Salad + Sinom)
  document.getElementById('quick-fill-sample-order')?.addEventListener('click', () => {
    addToCart({ id: 'meat-lover', name: 'Pizza Meat Lover', unitPrice: 59850, qty: 1, details: '24 cm · Mozzarella' });
    addToCart({ id: 'mam-salad-buah', name: 'Mam Salad Buah Creamy Keju', unitPrice: 18000, qty: 1, details: 'Personal Cup (300 ml)' });
    addToCart({ id: 'minum-sinom', name: 'Sinom Dingin Khas Jatim', unitPrice: 10650, qty: 1 });
    state.appliedVoucher = 'DUETSEGAR';
    document.getElementById('voucher-input').value = 'DUETSEGAR';
    syncCartUI();
    showToast('Paket Populer + Voucher DUETSEGAR (-Rp8.000) diterapkan!');
  });

  document.getElementById('edit-cart-from-online')?.addEventListener('click', () => {
    document.getElementById('cart-dialog')?.showModal();
  });

  // Sync fulfillment & zone between Online Panel & Cart Modal
  for (const r of document.querySelectorAll('input[name="onlineFulfillment"]')) {
    r.addEventListener('change', () => syncFulfillmentControls(r.value));
  }
  for (const r of document.querySelectorAll('input[name="fulfillment"]')) {
    r.addEventListener('change', () => syncFulfillmentControls(r.value));
  }
  document.getElementById('online-delivery-zone')?.addEventListener('change', (e) => syncZoneControls(e.target.value));
  document.getElementById('delivery-zone')?.addEventListener('change', (e) => syncZoneControls(e.target.value));

  for (const r of document.querySelectorAll('input[name="onlinePayment"]')) {
    r.addEventListener('change', () => {
      state.paymentMethod = r.value;
      const sel = document.getElementById('payment-method');
      if (sel) sel.value = r.value;
    });
  }
  document.getElementById('payment-method')?.addEventListener('change', (e) => {
    state.paymentMethod = e.target.value;
    for (const r of document.querySelectorAll('input[name="onlinePayment"]')) {
      if (r.value === e.target.value) r.checked = true;
    }
  });

  // Sync Name & Address inputs bidirectionally
  const onlineName = document.getElementById('online-customer-name');
  const cartName = document.getElementById('customer-name');
  const onlineAddr = document.getElementById('online-customer-address');
  const cartAddr = document.getElementById('customer-address');

  onlineName?.addEventListener('input', () => {
    if (cartName) cartName.value = onlineName.value;
    if (onlineName.checkValidity()) {
      onlineName.removeAttribute('aria-invalid');
      document.getElementById('online-name-error').textContent = '';
    }
  });
  cartName?.addEventListener('input', () => {
    if (onlineName) onlineName.value = cartName.value;
    if (cartName.checkValidity()) {
      cartName.removeAttribute('aria-invalid');
      document.getElementById('customer-name-error').textContent = '';
    }
  });
  onlineAddr?.addEventListener('input', () => {
    if (cartAddr) cartAddr.value = onlineAddr.value;
    if (onlineAddr.checkValidity()) {
      onlineAddr.removeAttribute('aria-invalid');
      document.getElementById('online-address-error').textContent = '';
    }
  });
  cartAddr?.addEventListener('input', () => {
    if (onlineAddr) onlineAddr.value = cartAddr.value;
    if (cartAddr.checkValidity()) {
      cartAddr.removeAttribute('aria-invalid');
      document.getElementById('customer-address-error').textContent = '';
    }
  });

  onlineName?.addEventListener('blur', () => {
    if (onlineName.value.length > 0) validateField(onlineName, document.getElementById('online-name-error'), 'Isi nama pemesan minimal 2 karakter.');
  });
  onlineAddr?.addEventListener('blur', () => {
    if (!document.getElementById('online-address-wrap').hidden && onlineAddr.value.length > 0) {
      validateField(onlineAddr, document.getElementById('online-address-error'), 'Isi alamat lengkap & patokan terdekat.');
    }
  });

  // Inline Quick Online Form Submit -> Lock Queue & Open Digital Ticket
  const ticketDialog = document.getElementById('ticket-dialog');
  document.getElementById('quick-online-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.cart.length === 0) {
      showToast('Pilih minimal 1 menu dulu atau klik "Isi Paket Populer"');
      document.getElementById('quick-fill-sample-order')?.focus();
      return;
    }

    const nameOk = validateField(onlineName, document.getElementById('online-name-error'), 'Isi nama pemesan minimal 2 karakter.');
    let addrOk = true;
    if (!document.getElementById('online-address-wrap').hidden) {
      addrOk = validateField(onlineAddr, document.getElementById('online-address-error'), 'Isi alamat lengkap & patokan terdekat.');
    }
    if (!nameOk) {
      onlineName.focus();
      return;
    }
    if (!addrOk) {
      onlineAddr.focus();
      return;
    }

    createDigitalQueueOrder({
      customerName: onlineName.value.trim(),
      customerAddress: onlineAddr.value.trim(),
      customTimeNote: '',
      payment: state.paymentMethod
    });

    document.getElementById('ticket-inline-status').textContent = 'Antrean berhasil dikunci! Tunjukkan QR ini di kasir atau kirim ke WhatsApp.';
    ticketDialog.showModal();
  });

  // Open / Close Digital Queue Ticket Modal
  const openTicket = () => {
    if (!state.activeTicket) return;
    renderActiveTicketUI();
    ticketDialog.showModal();
  };
  document.getElementById('open-active-ticket-header')?.addEventListener('click', openTicket);
  document.getElementById('open-ticket-from-section')?.addEventListener('click', openTicket);
  document.getElementById('close-ticket')?.addEventListener('click', () => ticketDialog.close());

  document.getElementById('ticket-send-wa')?.addEventListener('click', () => {
    if (!state.activeTicket) return;
    const text = buildTicketWhatsAppText(state.activeTicket);
    window.open(`https://wa.me/${STORE_WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  });

  document.getElementById('ticket-copy-btn')?.addEventListener('click', async () => {
    if (!state.activeTicket) return;
    const ok = await copyText(buildTicketWhatsAppText(state.activeTicket));
    document.getElementById('ticket-inline-status').textContent = ok
      ? `Detail tiket ${state.activeTicket.ticketNo} berhasil disalin!`
      : 'Gagal menyalin otomatis — gunakan tombol WhatsApp.';
  });

  // Ticket Kitchen Progress Simulator (Demo Owner)
  document.getElementById('sim-advance-step')?.addEventListener('click', () => {
    if (!state.activeTicket) return;
    state.activeTicket.step = Math.min(3, state.activeTicket.step + 1);
    safeStorageSet('bunds_active_ticket_v3', state.activeTicket);
    renderActiveTicketUI();
    const stepMsgs = [
      'Tahap 1: Pesanan diterima dapur.',
      'Tahap 2: Pesanan masuk antrean oven.',
      'Tahap 3: Pizza sedang dipanggang & Mam Salad disiapkan dari chiller!',
      'Tahap 4: Pesanan SIAP DIAMBIL! Tunjukkan QR di kasir Ruko A3 tanpa antre.'
    ];
    document.getElementById('ticket-inline-status').textContent = stepMsgs[state.activeTicket.step];
  });

  document.getElementById('sim-reset-step')?.addEventListener('click', () => {
    if (!state.activeTicket) return;
    state.activeTicket.step = 0;
    state.activeTicket.readyEpoch = Date.now() + state.activeTicket.estimatedMins * 60 * 1000;
    safeStorageSet('bunds_active_ticket_v3', state.activeTicket);
    renderActiveTicketUI();
    document.getElementById('ticket-inline-status').textContent = 'Simulasi diulang ke Tahap 1 (Diterima).';
  });

  // Category tabs & keyboard navigation
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectTab(tab.dataset.category));
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        tabs[next].focus();
        selectTab(tabs[next].dataset.category);
      }
    });
  });

  for (const btn of document.querySelectorAll('[data-jump-tab]')) {
    btn.addEventListener('click', () => selectTab(btn.dataset.jumpTab, true));
  }

  for (const chip of document.querySelectorAll('[data-filter]')) {
    chip.addEventListener('click', () => {
      state.activeFilter = chip.dataset.filter;
      syncFilterButtons();
      renderMenu();
    });
  }

  document.getElementById('menu-sort')?.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderMenu();
  });

  document.getElementById('menu-search-input')?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderMenu();
  });

  document.getElementById('reset-menu-filters')?.addEventListener('click', () => {
    state.searchQuery = '';
    state.activeFilter = 'all';
    state.sortBy = 'featured';
    document.getElementById('menu-search-input').value = '';
    document.getElementById('menu-sort').value = 'featured';
    syncFilterButtons();
    selectTab('all');
  });

  // Menu card delegation
  document.getElementById('menu-grid')?.addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-fav-id]');
    if (favBtn) {
      toggleFavorite(favBtn.dataset.favId);
      return;
    }

    const addBtn = e.target.closest('.btn-card-add');
    if (!addBtn) return;
    const item = MENU_ITEMS.find((m) => m.id === addBtn.dataset.itemId);
    if (!item) return;

    if (item.customizer === 'builder') {
      document.getElementById('paket-builder')?.scrollIntoView({ behavior: 'smooth' });
    } else if (item.customizer === 'simple') {
      addToCart({ id: item.id, name: item.name, unitPrice: item.price, qty: 1 });
      showToast(`${item.name} masuk keranjang · Estimasi diperbarui`);
    } else {
      openCustomizer(item);
    }
  });

  // Paket Rame-Rame Builder
  const presets = {
    keluarga: ['ayam-lada', 'smoked-beef', 'cheesy-lover', 'sosis-jumbo'],
    keju: ['cheesy-lover', 'meat-lover', 'smoked-beef', 'chicken-cheese'],
    anak: ['cheesy-lover', 'chicken-cheese', 'sosis-jumbo', 'sosis-jumbo']
  };
  for (const btn of document.querySelectorAll('[data-preset]')) {
    btn.addEventListener('click', () => {
      state.rameSlots = [...presets[btn.dataset.preset]];
      renderRameRameBuilder();
      showToast(`Preset "${btn.textContent}" diterapkan`);
    });
  }

  document.getElementById('ramerame-builder-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const names = state.rameSlots.map((id, i) => {
      const fl = RAMERAME_FLAVORS.find((f) => f.id === id);
      return `${i + 1}:${fl ? fl.name : id}`;
    });
    const note = document.getElementById('ramerame-note').value.trim();
    const details = `Mix [${names.join(', ')}]` + (note ? ` · Catatan: ${note}` : '');

    addToCart({
      id: 'paket-rame-rame',
      name: 'Pizza Paket Rame-Rame (Isi 4 Small)',
      unitPrice: 77150,
      qty: 1,
      details
    });
    document.getElementById('ramerame-note').value = '';
    showToast('Paket Rame-Rame rakitanmu masuk keranjang!');
  });

  // Customizer modal
  const customizerDialog = document.getElementById('customizer-dialog');
  const customizerForm = document.getElementById('customizer-form');
  document.getElementById('close-customizer')?.addEventListener('click', () => customizerDialog.close());
  customizerForm?.addEventListener('change', updateCustomizerPrice);

  document.getElementById('modal-qty-dec')?.addEventListener('click', () => {
    if (state.modalQty > 1) {
      state.modalQty -= 1;
      document.getElementById('modal-qty-val').textContent = String(state.modalQty);
      updateCustomizerPrice();
    }
  });
  document.getElementById('modal-qty-inc')?.addEventListener('click', () => {
    if (state.modalQty < 20) {
      state.modalQty += 1;
      document.getElementById('modal-qty-val').textContent = String(state.modalQty);
      updateCustomizerPrice();
    }
  });

  customizerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const item = state.activeModalItem;
    if (!item) return;

    const { unitPrice, optionsText } = calculateCustomizerSelection();
    const note = document.getElementById('item-note').value.trim();
    if (note) optionsText.push(`Catatan: ${note}`);

    addToCart({
      id: item.id,
      name: item.name,
      unitPrice,
      qty: state.modalQty,
      details: optionsText.join(' · ')
    });
    customizerDialog.close();
    showToast(`${state.modalQty}× ${item.name} masuk keranjang`);
  });

  // Calculator
  document.getElementById('guest-count')?.addEventListener('input', renderCalculator);
  for (const r of document.querySelectorAll('input[name="occasion"]')) {
    r.addEventListener('change', renderCalculator);
  }
  document.getElementById('apply-calc-bundle')?.addEventListener('click', () => {
    if (!currentCalc) return;
    for (const item of currentCalc.items) {
      addToCart({ id: item.id, name: item.name, unitPrice: item.unitPrice, qty: item.qty, details: item.details || '' });
    }
    document.getElementById('cart-dialog')?.showModal();
  });
  document.getElementById('wa-calc-proposal')?.addEventListener('click', () => {
    if (!currentCalc) return;
    const lines = [
      `Halo *Bunds Pizza & Mam Salad*, saya ingin tanya Pre-Order acara untuk *${currentCalc.guests} orang*:`,
      '',
      ...currentCalc.items.map((it, i) => `${i + 1}. ${it.qty}× ${it.name} — ${formatRupiah(it.qty * it.unitPrice)}`),
      '',
      `*Estimasi Total:* ${formatRupiah(currentCalc.total)} (±${formatRupiah(currentCalc.perHead)}/orang)`,
      'Apakah slot oven bisa dijadwalkan untuk acara kami? Terima kasih!'
    ];
    window.open(`https://wa.me/${STORE_WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  });

  // Vouchers & Copy
  for (const btn of document.querySelectorAll('[data-apply-voucher]')) {
    btn.addEventListener('click', () => {
      state.appliedVoucher = btn.dataset.applyVoucher;
      document.getElementById('voucher-input').value = state.appliedVoucher;
      syncCartUI();
      if (state.cart.length > 0) {
        document.getElementById('cart-dialog')?.showModal();
      } else {
        showToast(`Kode ${state.appliedVoucher} disimpan — pilih menu dulu ya!`);
      }
    });
  }

  for (const btn of document.querySelectorAll('[data-copy-target]')) {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      const ok = await copyText(target.innerText.trim());
      const prev = btn.textContent;
      btn.textContent = ok ? 'Tersalin ✓' : 'Gagal';
      setTimeout(() => {
        btn.textContent = prev;
      }, 1800);
      if (ok) showToast(`Berhasil disalin: ${target.innerText.trim().slice(0, 32)}`);
    });
  }

  // Cart Modal
  const cartDialog = document.getElementById('cart-dialog');
  document.getElementById('open-cart-header')?.addEventListener('click', () => cartDialog.showModal());
  document.getElementById('open-cart-bar')?.addEventListener('click', () => cartDialog.showModal());
  document.getElementById('close-cart')?.addEventListener('click', () => cartDialog.close());
  document.getElementById('browse-from-cart')?.addEventListener('click', () => {
    cartDialog.close();
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('change-slot-from-cart')?.addEventListener('click', () => {
    cartDialog.close();
    document.getElementById('pesan-online')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('clear-cart-btn')?.addEventListener('click', () => {
    state.cart = [];
    state.appliedVoucher = null;
    safeStorageSet('bunds_cart_v3', state.cart);
    renderQueueAndSlots();
    syncCartUI();
  });

  document.getElementById('upsell-add-btn')?.addEventListener('click', (e) => {
    const id = e.currentTarget.dataset.upsellId;
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item) return;
    addToCart({
      id: item.id,
      name: item.name,
      unitPrice: item.price,
      qty: 1,
      details: item.id === 'mam-salad-buah' ? 'Personal Cup (300 ml)' : ''
    });
    if (state.cart.some((c) => c.group === 'pizza') && state.cart.some((c) => c.group === 'salad') && !state.appliedVoucher) {
      state.appliedVoucher = 'DUETSEGAR';
      document.getElementById('voucher-input').value = 'DUETSEGAR';
      syncCartUI();
    }
  });

  document.getElementById('apply-voucher-btn')?.addEventListener('click', () => {
    state.appliedVoucher = document.getElementById('voucher-input').value.trim().toUpperCase() || null;
    syncCartUI();
  });

  cartName?.addEventListener('blur', () => {
    if (cartName.value.length > 0) validateField(cartName, document.getElementById('customer-name-error'), 'Isi nama pemesan minimal 2 karakter.');
  });
  cartAddr?.addEventListener('blur', () => {
    if (!document.getElementById('address-field-wrap').hidden && cartAddr.value.length > 0) {
      validateField(cartAddr, document.getElementById('customer-address-error'), 'Isi alamat lengkap dan patokan terdekat.');
    }
  });

  document.getElementById('checkout-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameOk = validateField(cartName, document.getElementById('customer-name-error'), 'Isi nama pemesan minimal 2 karakter.');
    let addrOk = true;
    if (!document.getElementById('address-field-wrap').hidden) {
      addrOk = validateField(cartAddr, document.getElementById('customer-address-error'), 'Isi alamat lengkap dan patokan terdekat.');
    }
    if (!nameOk) {
      cartName.focus();
      return;
    }
    if (!addrOk) {
      cartAddr.focus();
      return;
    }

    const ticket = createDigitalQueueOrder({
      customerName: cartName.value.trim(),
      customerAddress: cartAddr.value.trim(),
      customTimeNote: document.getElementById('order-time').value.trim(),
      payment: document.getElementById('payment-method').value
    });

    cartDialog.close();
    document.getElementById('ticket-inline-status').textContent = `Tiket ${ticket.ticketNo} diterbitkan! Siap ~${ticket.readyClock} WIB.`;
    ticketDialog.showModal();
  });

  document.getElementById('copy-wa-order')?.addEventListener('click', async () => {
    const nameOk = validateField(cartName, document.getElementById('customer-name-error'), 'Isi nama pemesan minimal 2 karakter.');
    if (!nameOk) {
      cartName.focus();
      return;
    }
    const ticket = createDigitalQueueOrder({
      customerName: cartName.value.trim(),
      customerAddress: cartAddr.value.trim(),
      customTimeNote: document.getElementById('order-time').value.trim(),
      payment: document.getElementById('payment-method').value
    });
    const ok = await copyText(buildTicketWhatsAppText(ticket));
    document.getElementById('checkout-inline-status').textContent = ok
      ? `Tiket ${ticket.ticketNo} dikunci & teks WA tersalin!`
      : 'Gagal menyalin otomatis — buka Tiket untuk kirim WA.';
  });

  // Orders modal (view QR or 1-click reorder)
  const ordersDialog = document.getElementById('orders-dialog');
  document.getElementById('open-orders-header')?.addEventListener('click', () => ordersDialog.showModal());
  document.getElementById('close-orders')?.addEventListener('click', () => ordersDialog.close());
  document.getElementById('orders-history-list')?.addEventListener('click', (e) => {
    const viewBtn = e.target.closest('[data-view-ticket]');
    if (viewBtn) {
      const order = state.orders.find((o) => o.orderNo === viewBtn.dataset.viewTicket);
      if (order && order.ticketRef) {
        state.activeTicket = order.ticketRef;
        safeStorageSet('bunds_active_ticket_v3', state.activeTicket);
        ordersDialog.close();
        startTicketCountdownLoop();
        ticketDialog.showModal();
      }
      return;
    }

    const reorderBtn = e.target.closest('[data-reorder-id]');
    if (!reorderBtn) return;
    const order = state.orders.find((o) => o.orderNo === reorderBtn.dataset.reorderId);
    if (!order) return;
    for (const item of order.items) addToCart(item);
    ordersDialog.close();
    cartDialog.showModal();
  });

  // OTR Schedule & Owner Editor
  for (const btn of document.querySelectorAll('#otr-day-tabs .day-btn')) {
    btn.addEventListener('click', () => {
      state.activeOtrDay = btn.dataset.day;
      for (const b of document.querySelectorAll('#otr-day-tabs .day-btn')) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      renderOtrSchedule();
    });
  }

  const otrEditor = document.getElementById('otr-editor-dialog');
  const populateOtrEditor = (dayKey) => {
    const info = state.otrSchedules[dayKey] || DEFAULT_OTR_SCHEDULES[dayKey];
    document.getElementById('otr-edit-day').value = dayKey;
    document.getElementById('otr-edit-spot').value = info.spot;
    document.getElementById('otr-edit-hours').value = info.hours;
    document.getElementById('otr-edit-status').value = info.status;
  };
  document.getElementById('open-otr-editor')?.addEventListener('click', () => {
    populateOtrEditor(state.activeOtrDay);
    otrEditor.showModal();
  });
  document.getElementById('close-otr-editor')?.addEventListener('click', () => otrEditor.close());
  document.getElementById('otr-edit-day')?.addEventListener('change', (e) => populateOtrEditor(e.target.value));
  document.getElementById('otr-editor-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const dayKey = document.getElementById('otr-edit-day').value;
    state.otrSchedules[dayKey] = {
      ...state.otrSchedules[dayKey],
      spot: document.getElementById('otr-edit-spot').value.trim(),
      hours: document.getElementById('otr-edit-hours').value.trim(),
      status: document.getElementById('otr-edit-status').value.trim()
    };
    safeStorageSet('bunds_otr_v3', state.otrSchedules);
    state.activeOtrDay = dayKey;
    for (const b of document.querySelectorAll('#otr-day-tabs .day-btn')) {
      const active = b.dataset.day === dayKey;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    }
    renderOtrSchedule();
    otrEditor.close();
    showToast('Papan jadwal Mobil OTR berhasil diperbarui');
  });

  // Gallery Lightbox
  const lightbox = document.getElementById('lightbox-dialog');
  document.getElementById('close-lightbox')?.addEventListener('click', () => lightbox.close());
  document.getElementById('lightbox-close-btn')?.addEventListener('click', () => lightbox.close());
  document.getElementById('lightbox-order-btn')?.addEventListener('click', () => {
    const item = state.lightboxItem ? MENU_ITEMS.find((m) => m.id === state.lightboxItem.menuId) : null;
    lightbox.close();
    if (!item) return;
    if (item.customizer === 'builder') {
      document.getElementById('paket-builder')?.scrollIntoView({ behavior: 'smooth' });
    } else if (item.customizer === 'simple') {
      addToCart({ id: item.id, name: item.name, unitPrice: item.price, qty: 1 });
      showToast(`${item.name} masuk keranjang`);
    } else {
      openCustomizer(item);
    }
  });

  // Reviews filter & submit
  for (const btn of document.querySelectorAll('[data-review-filter]')) {
    btn.addEventListener('click', () => {
      state.activeReviewFilter = btn.dataset.reviewFilter;
      for (const b of document.querySelectorAll('[data-review-filter]')) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      renderReviews();
    });
  }

  const reviewDialog = document.getElementById('review-dialog');
  document.getElementById('open-review-modal')?.addEventListener('click', () => reviewDialog.showModal());
  document.getElementById('close-review-modal')?.addEventListener('click', () => reviewDialog.close());

  document.getElementById('review-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const rName = document.getElementById('rev-name');
    const rText = document.getElementById('rev-text');
    const ok1 = validateField(rName, document.getElementById('rev-name-error'), 'Isi namamu minimal 2 karakter.');
    const ok2 = validateField(rText, document.getElementById('rev-text-error'), 'Tulis ulasan minimal 10 karakter.');
    if (!ok1 || !ok2) return;

    const newRev = {
      id: `rev-${Date.now()}`,
      name: rName.value.trim(),
      category: document.getElementById('rev-category').value,
      rating: Number(document.getElementById('rev-rating').value),
      favorite: document.getElementById('rev-favorite').value.trim() || 'Bunds Pizza & Mam Salad',
      text: rText.value.trim()
    };
    state.reviews.unshift(newRev);
    const saved = safeStorageGet('bunds_reviews_v3', []);
    saved.unshift(newRev);
    safeStorageSet('bunds_reviews_v3', saved);
    e.target.reset();
    renderReviews();
    reviewDialog.close();
    showToast('Terima kasih! Ulasanmu berhasil ditampilkan.');
  });
}

document.addEventListener('DOMContentLoaded', init);
