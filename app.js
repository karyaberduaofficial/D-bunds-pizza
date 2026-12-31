'use strict';

const STORE_WA_NUMBER = '6289516531413';
const OVEN_BATCH_CAPACITY = 3; // 3 loyang 24 cm per oven batch

const STORAGE_KEYS = {
  cart: 'bunds_cart_v5',
  favs: 'bunds_favs_v5',
  orders: 'bunds_orders_v5',
  reviews: 'bunds_reviews_v5',
  ticket: 'bunds_active_ticket_v5',
  ops: 'bunds_ops_v5',
  stamps: 'bunds_stamps_v5',
  role: 'bunds_role_v5'
};

const CATEGORY_NOTES = {
  all: 'Menampilkan seluruh 22 menu Bunds Pizza (Premium, Reguler, Paket), Mam Salad segar, dan Minuman. Status stok sinkron otomatis dari Dashboard Kasir/Owner.',
  premium: 'Ukuran loyang 24 cm (8 / 12 potong) — sudah termasuk keju Mozzarella lumer. Bisa tambah pinggiran Extra Bite & 11 extra topping.',
  reguler: 'Ukuran loyang 24 cm (8 potong) — tanpa keju mozzarella. Pilihan paling hemat mulai Rp30.600 untuk camilan sore atau stok keluarga.',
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
  {
    id: 'none',
    shortName: 'Original Empuk',
    label: 'Pinggiran Original Empuk',
    price: 0,
    extraMins: 0,
    ringClass: 'is-original',
    badgeHot: false,
    img: 'assets/crust-original.jpg',
    tip: 'Pinggiran roti panggang keemasan buatan harian yang lembut di dalam — gratis tanpa tambahan waktu oven.'
  },
  {
    id: 'bite-sosis',
    shortName: 'Extra Bite Sosis',
    label: 'Extra Bite Sosis',
    price: 13300,
    extraMins: 2,
    ringClass: 'is-sosis',
    badgeHot: false,
    img: 'assets/crust-sosis.jpg',
    tip: 'Isian potongan sosis sapi padat di sekeliling pinggiran loyang 24 cm — mantap dengan Smokedbeef atau Ayam Lada.'
  },
  {
    id: 'bite-nugget',
    shortName: 'Extra Bite Nugget',
    label: 'Extra Bite Nugget',
    price: 13300,
    extraMins: 2,
    ringClass: 'is-nugget',
    badgeHot: false,
    img: 'assets/crust-nugget.jpg',
    tip: 'Isian nugget ayam renyah keemasan di dalam pinggiran — favorit utama anak-anak dan acara keluarga.'
  },
  {
    id: 'bite-keju',
    shortName: 'Extra Bite Keju Lumer',
    label: 'Extra Bite Keju',
    price: 17300,
    extraMins: 2,
    ringClass: 'is-keju',
    badgeHot: true,
    img: 'assets/crust-keju.jpg',
    tip: 'Paling laris! Keju lumer melimpah di pinggiran loyang 24 cm — nikmat dipadukan dengan Meat Lover atau Pepperoni.'
  }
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
  // Featured ordering puts top icons across categories first in "all" view!
  {
    id: 'meat-lover',
    category: 'premium',
    name: 'Pizza Meat Lover 24 cm',
    price: 59850,
    popularRank: 1,
    badge: 'Terlaris #1',
    img: 'assets/pizza-meat-lover.jpg',
    desc: 'Saus oles khas, sosis ayam, beef burger, daging sapi cincang, dan keju mozzarella lumer.',
    tags: ['bestseller', 'mozza', 'ramah-anak'],
    meta: '24 cm · 2–3 orang · Sapi & Dairy',
    loyangWeight: 1,
    customizer: 'pizza',
    substitute: 'Beef Pepperoni'
  },
  {
    id: 'paket-rame-rame',
    category: 'paket',
    name: 'Paket Rame-Rame Mix 4 Rasa',
    price: 77150,
    popularRank: 2,
    badge: 'Best Seller Grup',
    img: 'assets/pizza-rame-rame.jpg',
    desc: '1 box isi 4 pizza ukuran small dengan 4 varian rasa pilihan — praktis untuk kumpul.',
    tags: ['bestseller', 'ramah-anak'],
    meta: '4 Pizza Small · 4–6 orang · Mix Rasa',
    loyangWeight: 1.5,
    customizer: 'builder',
    substitute: 'Paket Hemat 2'
  },
  {
    id: 'mam-salad-buah',
    category: 'salad',
    name: 'Mam Salad Buah Creamy Keju',
    price: 18000,
    priceNote: 'Mulai',
    popularRank: 3,
    badge: 'Ready Chiller · +0 mnt antre',
    badgeType: 'fresh',
    img: 'assets/mam-salad-buah.jpg',
    desc: 'Mangga, apel, melon, anggur, stroberi & kiwi dengan saus yogurt-mayo creamy serta keju melimpah.',
    tags: ['bestseller', 'hemat', 'segar', 'ramah-anak'],
    meta: 'Cup 300 ml – Family Box 1 L',
    loyangWeight: 0,
    customizer: 'salad',
    substitute: 'Mam Salad Sayur'
  },
  {
    id: 'beef-pepperoni',
    category: 'premium',
    name: 'Pizza Beef Pepperoni',
    price: 59850,
    popularRank: 4,
    badge: 'Favorit',
    img: 'assets/pizza-cheese-pull.jpg',
    desc: 'Irisan beef pepperoni gurih berpadu saus tomat khas dan mozzarella tarik.',
    tags: ['bestseller', 'mozza'],
    meta: '24 cm · 2–3 orang · Sapi & Dairy',
    loyangWeight: 1,
    customizer: 'pizza',
    substitute: 'Pizza Meat Lover'
  },
  {
    id: 'cheesy-lover',
    category: 'premium',
    name: 'Pizza Cheesy Lover',
    price: 57200,
    popularRank: 5,
    badge: 'Double Mozza',
    img: 'assets/pizza-cheesy-lover.jpg',
    desc: 'Surga pencinta keju: saus oles khas dengan double mozzarella panggang keemasan.',
    tags: ['bestseller', 'mozza', 'ramah-anak'],
    meta: '24 cm · 2–3 orang · Full Keju',
    loyangWeight: 1,
    customizer: 'pizza',
    substitute: 'Chicken Cheese'
  },
  {
    id: 'minum-sinom',
    category: 'minuman',
    name: 'Sinom Dingin Khas Jatim',
    price: 10650,
    popularRank: 6,
    badge: 'Ready Chiller · +0 mnt',
    badgeType: 'fresh',
    img: 'assets/minum-sinom.jpg',
    desc: 'Minuman tradisional daun asam muda & kunyit segar yang asam-manis menyegarkan bersama pizza keju.',
    tags: ['bestseller', 'hemat', 'segar'],
    meta: 'Botol / Gelas Dingin · Khas Lokal',
    loyangWeight: 0,
    customizer: 'simple',
    substitute: 'Teh Sosro / Teh Kotak'
  },
  {
    id: 'reg-smokedbeef',
    category: 'reguler',
    name: 'Pizza Smokedbeef Reguler',
    price: 37400,
    popularRank: 7,
    badge: 'Favorit Hemat',
    img: 'assets/pizza-smoked-beef.jpg',
    desc: 'Aroma smoked beef gurih berpadu saus khas, bombay, jagung manis, dan mayonnaise.',
    tags: ['bestseller', 'hemat'],
    meta: '24 cm · Tanpa Keju · 8 Potong',
    loyangWeight: 1,
    customizer: 'pizza',
    substitute: 'Pizza Ayam Lada Hitam'
  },
  {
    id: 'reg-original',
    category: 'reguler',
    name: 'Pizza Original 24 cm',
    price: 30600,
    popularRank: 8,
    badge: 'Paling Hemat',
    img: 'assets/pizza-sosis-jumbo.jpg',
    desc: 'Saus oles khas Bunds, bawang bombay, jagung manis, sosis ayam, dan mayonnaise.',
    tags: ['bestseller', 'hemat', 'ramah-anak'],
    meta: '24 cm · Tanpa Keju · 8 Potong',
    loyangWeight: 1,
    customizer: 'pizza',
    substitute: 'Pizza Sosis Jumbo'
  },
  {
    id: 'chicken-cheese',
    category: 'premium',
    name: 'Pizza Chicken Cheese',
    price: 55900,
    popularRank: 9,
    img: 'assets/pizza-ayam-lada.jpg',
    desc: 'Nugget ayam empuk, bawang bombay, jagung manis, mozzarella, dan saus keju creamy.',
    tags: ['mozza', 'ramah-anak'],
    meta: '24 cm · 2–3 orang · Ramah Anak',
    loyangWeight: 1,
    customizer: 'pizza',
    substitute: 'Cheesy Lover'
  },
  {
    id: 'roastbeef',
    category: 'premium',
    name: 'Pizza Roastbeef / Kebab',
    price: 55900,
    popularRank: 10,
    img: 'assets/pizza-smoked-beef.jpg',
    desc: 'Daging beef kebab berbumbu gurih, paprika segar, saus khas, dan mozzarella.',
    tags: ['mozza'],
    meta: '24 cm · 2–3 orang · Sapi & Dairy',
    loyangWeight: 1,
    customizer: 'pizza',
    substitute: 'Pizza Smokedbeef'
  },
  {
    id: 'tropical-beef',
    category: 'premium',
    name: 'Pizza Tropical Beef',
    price: 55900,
    popularRank: 11,
    img: 'assets/pizza-ayam-lada.jpg',
    desc: 'Paduan manis-segar nanas, jagung manis, beef burger gurih, dan mozzarella.',
    tags: ['mozza'],
    meta: '24 cm · 2–3 orang · Gurih-Segar',
    loyangWeight: 1,
    customizer: 'pizza',
    substitute: 'Ayam Lada Hitam'
  },
  {
    id: 'sausage-lover',
    category: 'premium',
    name: 'Pizza Sausage Lover',
    price: 57200,
    popularRank: 12,
    img: 'assets/pizza-sosis-jumbo.jpg',
    desc: 'Kombinasi sosis sapi dan sosis ayam melimpah, bombay, dan keju mozzarella.',
    tags: ['mozza', 'ramah-anak'],
    meta: '24 cm · 2–3 orang · Ramah Anak',
    loyangWeight: 1,
    customizer: 'pizza',
    substitute: 'Pizza Sosis Jumbo'
  },
  {
    id: 'seafood-cheese',
    category: 'premium',
    name: 'Pizza Seafood Cheese',
    price: 59850,
    popularRank: 13,
    img: 'assets/pizza-premium.jpg',
    desc: 'Olahan seafood pilihan, paprika merah & hijau, bawang bombay, dan mozzarella.',
    tags: ['mozza'],
    meta: '24 cm · 2–3 orang · Seafood & Dairy',
    loyangWeight: 1,
    customizer: 'pizza',
    substitute: 'Cheesy Lover'
  },
  {
    id: 'reg-sosis-jumbo',
    category: 'reguler',
    name: 'Pizza Sosis Jumbo',
    price: 37400,
    popularRank: 14,
    img: 'assets/pizza-sosis-jumbo.jpg',
    desc: 'Irisan tebal sosis jumbo padat dengan saus khas, bombay, jagung manis, dan mayo.',
    tags: ['hemat', 'ramah-anak'],
    meta: '24 cm · Tanpa Keju · 8 Potong',
    loyangWeight: 1,
    customizer: 'pizza',
    substitute: 'Pizza Original'
  },
  {
    id: 'reg-ayam-lada',
    category: 'reguler',
    name: 'Pizza Ayam Lada Hitam',
    price: 41400,
    popularRank: 15,
    img: 'assets/pizza-ayam-lada.jpg',
    desc: 'Ayam bumbu lada hitam hangat dengan potongan nanas segar, bombay, dan mayo.',
    tags: ['hemat'],
    meta: '24 cm · Tanpa Keju · 8 Potong',
    loyangWeight: 1,
    customizer: 'pizza',
    substitute: 'Pizza Smokedbeef'
  },
  {
    id: 'paket-1',
    category: 'paket',
    name: 'Paket Hemat 1 (2 Reguler)',
    price: 73150,
    popularRank: 16,
    img: 'assets/pizza-sosis-jumbo.jpg',
    desc: '1 Pizza Sosis Jumbo (24 cm) + 1 Pizza Ayam Lada Hitam (24 cm) dalam satu paket hemat.',
    tags: ['hemat'],
    meta: '2 Loyang 24 cm · 16 Potong',
    loyangWeight: 2,
    customizer: 'simple',
    substitute: 'Paket Hemat 2'
  },
  {
    id: 'paket-2',
    category: 'paket',
    name: 'Paket Hemat 2 (Reguler + Mozza)',
    price: 87800,
    popularRank: 17,
    badge: 'Pas Keluarga',
    img: 'assets/pizza-smoked-beef.jpg',
    desc: '1 Pizza Smokedbeef Reguler (24 cm) + 1 Pizza Chicken Cheese Mozzarella (24 cm).',
    tags: ['mozza', 'ramah-anak'],
    meta: '2 Loyang 24 cm · 16 Potong',
    loyangWeight: 2,
    customizer: 'simple',
    substitute: 'Paket Hemat 3'
  },
  {
    id: 'paket-3',
    category: 'paket',
    name: 'Paket Hemat 3 (2 Premium Mozza)',
    price: 105000,
    popularRank: 18,
    img: 'assets/pizza-meat-lover.jpg',
    desc: '1 Pizza Tropical Beef Mozzarella (24 cm) + 1 Pizza Roastbeef Mozzarella (24 cm).',
    tags: ['mozza'],
    meta: '2 Loyang Premium · 16 Potong',
    loyangWeight: 2,
    customizer: 'simple',
    substitute: 'Paket Hemat 2'
  },
  {
    id: 'mam-salad-sayur',
    category: 'salad',
    name: 'Mam Salad Sayur Roasted Sesame',
    price: 20000,
    priceNote: 'Mulai',
    popularRank: 19,
    badge: 'Ready Chiller · Segar',
    badgeType: 'fresh',
    img: 'assets/salad-sinom-pair.jpg',
    desc: 'Selada segar renyah, jagung manis, tomat ceri, timun, dan telur dengan saus wijen sangrai.',
    tags: ['hemat', 'segar'],
    meta: 'Cup 300 ml – Family Box 1 L',
    loyangWeight: 0,
    customizer: 'salad',
    substitute: 'Mam Salad Buah'
  },
  {
    id: 'macaroni-schotel',
    category: 'salad',
    name: 'Macaroni Schotel Panggang',
    price: 22000,
    priceNote: 'Estimasi',
    popularRank: 20,
    img: 'assets/pizza-cheesy-lover.jpg',
    desc: 'Makaroni panggang lembut berbalut saus susu keju dan daging asap — pendamping gurih favorit anak.',
    tags: ['hemat', 'ramah-anak'],
    meta: 'Cup Aluminium Personal · Hangat',
    loyangWeight: 0.4,
    customizer: 'simple',
    substitute: 'Mam Salad Buah'
  },
  {
    id: 'minum-teh',
    category: 'minuman',
    name: 'Teh Sosro / Teh Kotak',
    price: 8000,
    popularRank: 21,
    badge: 'Ready Chiller',
    badgeType: 'fresh',
    img: 'assets/minum-sinom.jpg',
    desc: 'Pilihan teh siap minum dingin untuk menemani santap bersama keluarga.',
    tags: ['hemat', 'segar', 'ramah-anak'],
    meta: 'Dingin / Normal',
    loyangWeight: 0,
    customizer: 'simple',
    substitute: 'Sinom Dingin'
  },
  {
    id: 'minum-aqua',
    category: 'minuman',
    name: 'Aqua Botol 600 ml',
    price: 5350,
    popularRank: 22,
    badge: 'Ready Chiller',
    badgeType: 'fresh',
    img: 'assets/salad-sinom-pair.jpg',
    desc: 'Air mineral kemasan botol praktis untuk perjalanan atau acara.',
    tags: ['hemat', 'segar', 'ramah-anak'],
    meta: '600 ml · Dingin / Normal',
    loyangWeight: 0,
    customizer: 'simple',
    substitute: 'Teh Sosro / Teh Kotak'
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
  { id: 'gal-1', img: 'assets/hero-v5-trio.jpg', tag: 'Signature Pairing', title: 'Duet Pizza Mozza + Mam Salad + Sinom', desc: 'Kombinasi terlaris: gurihnya loyang 24 cm hangat diseimbangkan dengan Mam Salad buah creamy dan Sinom dingin.', menuId: 'meat-lover' },
  { id: 'gal-2', img: 'assets/crust-keju.jpg', tag: 'Extra Bite Keju', title: 'Pinggiran Keju Lumer Melimpah', desc: 'Setiap gigitan akhir loyang 24 cm tetap lembut dan lumer dengan isian keju hangat.', menuId: 'meat-lover' },
  { id: 'gal-3', img: 'assets/pizza-rame-rame.jpg', tag: 'Favorit Acara', title: 'Paket Rame-Rame: 1 Box Isi 4 Rasa', desc: 'Solusi praktis untuk keluarga dan teman kantor: 4 pizza small berbeda topping dalam satu kotak rapi.', menuId: 'paket-rame-rame' },
  { id: 'gal-4', img: 'assets/mam-salad-buah.jpg', tag: 'Mam Salad Segar', title: 'Salad Buah Creamy Bertabur Keju Parut', desc: 'Potongan mangga, stroberi, kiwi, anggur, dan apel berbalut dressing yogurt-mayo yang pas manis-asamnya.', menuId: 'mam-salad-buah' },
  { id: 'gal-5', img: 'assets/crust-sosis.jpg', tag: 'Extra Bite Sosis', title: 'Pinggiran Sosis Padat Gurih', desc: 'Potongan sosis sapi utuh melingkari pinggiran adonan homemade empuk.', menuId: 'reg-smokedbeef' },
  { id: 'gal-6', img: 'assets/minum-sinom.jpg', tag: 'Khas Jawa Timur', title: 'Sinom Dingin Segar Homemade', desc: 'Minuman tradisional asam-manis yang membersihkan rasa gurih keju dan bikin santap sore makin nikmat.', menuId: 'minum-sinom' }
];

const DEFAULT_REVIEWS = [
  { id: 'rev-1', name: 'Nadia P. · Krian', category: 'pizza', rating: 5, favorite: 'Meat Lover + Extra Bite Keju', text: 'Roti pizzanya empuk banget, tidak bantet sama sekali. Sekarang bisa pesan online dulu sebelum berangkat, jadi sampai ruko tinggal ambil hangat tanpa nunggu lama.' },
  { id: 'rev-2', name: 'Rizky A. · Sidoarjo', category: 'paket', rating: 5, favorite: 'Paket Rame-Rame (Isi 4)', text: 'Sering lewat di Reels & TikTok, akhirnya coba Paket Rame-Rame buat arisan di rumah. Praktis banget satu box dapat 4 rasa, anak-anak sampai orang tua kebagian semua.' },
  { id: 'rev-3', name: 'Dewi M. · Mandiri Residence', category: 'salad', rating: 5, favorite: 'Smokedbeef + Mam Salad + Sinom', text: 'Langganan beli sore di Ruko A3. Paling pas kalau pizza gurih dibarengi Mam Salad buahnya yang dingin, dressing creamy, keju melimpah, plus Sinom segar.' },
  { id: 'rev-4', name: 'Fajar W. · Watugolong', category: 'pizza', rating: 4, favorite: 'Pizza Original & Ayam Lada Hitam', text: 'Harga regulernya 30 ribuan sangat ramah di kantong buat camilan bareng teman. Saran: langsung makan pas hangat atau panaskan 2 menit di teflon biar makin mantap.' }
];

const DEMO_ROLES = {
  pelanggan: { key: 'pelanggan', label: 'Member Pelanggan', shortLabel: 'Member', email: 'member@bundspizza.demo', pass: 'demo-member-2026', desc: 'Pantau kartu stempel 5× gratis, Tiket QR aktif, menu favorit, dan riwayat pesananmu.' },
  kasir: { key: 'kasir', label: 'Kasir Outlet Ruko A3', shortLabel: 'Kasir POS', email: 'kasir@bundspizza.demo', pass: 'demo-kasir-2026', desc: 'Verifikasi Tiket QR pickup, input Walk-In cepat, cetak struk 80mm, dan atur stok habis.' },
  dapur: { key: 'dapur', label: 'Dapur (KDS Oven)', shortLabel: 'Dapur KDS', email: 'dapur@bundspizza.demo', pass: 'demo-kds-2026', desc: 'Kelola antrean oven loyang 24 cm dan majukan status pesanan pelanggan secara real-time.' },
  kurir: { key: 'kurir', label: 'Kurir & Tim Mobil OTR', shortLabel: 'Kurir OTR', email: 'kurir@bundspizza.demo', pass: 'demo-otr-2026', desc: 'Pantau pengantaran area Krian–Sidoarjo dan perbarui titik & sisa adonan Mobil OTR.' },
  owner: { key: 'owner', label: 'Owner / Pemilik UMKM', shortLabel: 'Owner UMKM', email: 'owner@bundspizza.demo', pass: 'demo-owner-2026', desc: 'Analitik omzet, rasio cross-sell Mam Salad, tutup darurat outlet, kalkulator HPP, & CSV.' }
};

const KDS_STEP_LABELS = ['Diterima', 'Antre Oven', 'Sedang Dipanggang', 'Siap Diambil!'];

function createDefaultKdsTickets() {
  const now = Date.now();
  return [
    {
      ticketNo: '#BP-046',
      customerName: 'Nadia P. (Krian)',
      method: 'Ambil di Outlet (Ruko Mandiri A3)',
      payment: 'QRIS',
      paid: true,
      slotLabel: 'Secepatnya',
      readyClock: formatClockFromEpoch(now + 12 * 60000),
      readyEpoch: now + 12 * 60000,
      estimatedMins: 18,
      step: 2,
      total: 87150,
      subtotal: 95150,
      discount: 8000,
      voucherCode: 'DUETSEGAR',
      items: [
        { id: 'meat-lover', name: 'Pizza Meat Lover 24 cm', unitPrice: 77150, qty: 1, details: 'Extra Bite Keju' },
        { id: 'mam-salad-buah', name: 'Mam Salad Buah Creamy Keju', unitPrice: 18000, qty: 1, details: 'Personal Cup (300 ml)' }
      ]
    },
    {
      ticketNo: '#BP-047',
      customerName: 'Budi Santoso (Mandiri Res.)',
      method: 'Kirim Kurir Lokal',
      customerAddress: 'Perum Mandiri Residence Blok C4 No. 12',
      zoneLabel: 'Mandiri Residence / Jerukgamping',
      shippingLabel: 'Rp5.000',
      deliveryStatus: 'Siap Antar',
      payment: 'Transfer Bank',
      paid: true,
      slotLabel: 'Secepatnya',
      readyClock: formatClockFromEpoch(now + 24 * 60000),
      readyEpoch: now + 24 * 60000,
      estimatedMins: 26,
      step: 1,
      total: 119550,
      subtotal: 114550,
      discount: 0,
      voucherCode: '',
      items: [
        { id: 'paket-rame-rame', name: 'Paket Rame-Rame Mix 4 Rasa', unitPrice: 77150, qty: 1, details: 'Mix 4 Rasa Keluarga' },
        { id: 'reg-smokedbeef', name: 'Pizza Smokedbeef Reguler', unitPrice: 37400, qty: 1, details: 'Potong 8 Reguler' }
      ]
    }
  ];
}

const state = {
  activeCategory: 'all',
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
  otrDoughLeft: 18,
  activeReviewFilter: 'all',
  reviews: [...DEFAULT_REVIEWS],
  orders: [],
  lightboxItem: null,

  p3dFlavorId: 'meat-lover',
  p3dCrustId: 'bite-keju',
  preferredExtraBite: 'bite-keju',

  queueLoyang: 5,
  emergencyClosed: false,
  soldOutIds: [],
  kdsTickets: [],
  orderDay: 'today',
  selectedSlotId: 'asap',
  slotBookings: {},
  fulfillment: 'Ambil di Outlet (Ruko Mandiri A3)',
  deliveryZone: 'jerukgamping',
  paymentMethod: 'QRIS',
  activeTicket: null,

  stamps: 4, // Starts at 4/5 like Mockup 2 so next online order immediately unlocks a free Mam Salad!
  currentRole: null,
  selectedLoginRole: 'dapur',
  activeWorkspaceTab: null,
  kasirSearch: '',
  posDraft: []
};

const formatRupiah = (amount) => 'Rp' + Math.round(amount).toLocaleString('id-ID');

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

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

function saveOpsState() {
  safeStorageSet(STORAGE_KEYS.ops, {
    queueLoyang: state.queueLoyang,
    emergencyClosed: state.emergencyClosed,
    soldOutIds: state.soldOutIds,
    otrDoughLeft: state.otrDoughLeft,
    otrSchedules: state.otrSchedules,
    kdsTickets: state.kdsTickets
  });
}

function loadPersistedState() {
  const cart = safeStorageGet(STORAGE_KEYS.cart, null);
  if (Array.isArray(cart)) state.cart = cart;

  const favs = safeStorageGet(STORAGE_KEYS.favs, []);
  if (Array.isArray(favs)) state.favorites = favs;

  const orders = safeStorageGet(STORAGE_KEYS.orders, []);
  if (Array.isArray(orders)) state.orders = orders;

  const customReviews = safeStorageGet(STORAGE_KEYS.reviews, []);
  if (Array.isArray(customReviews) && customReviews.length) {
    state.reviews = [...customReviews, ...DEFAULT_REVIEWS];
  }

  const ticket = safeStorageGet(STORAGE_KEYS.ticket, null);
  if (ticket && ticket.ticketNo) state.activeTicket = ticket;

  const stamps = safeStorageGet(STORAGE_KEYS.stamps, 4);
  if (typeof stamps === 'number' && stamps >= 0 && stamps <= 5) state.stamps = stamps;

  const savedRole = safeStorageGet(STORAGE_KEYS.role, null);
  if (savedRole && DEMO_ROLES[savedRole]) state.currentRole = savedRole;

  const ops = safeStorageGet(STORAGE_KEYS.ops, null);
  if (ops && typeof ops === 'object') {
    if (typeof ops.queueLoyang === 'number') state.queueLoyang = ops.queueLoyang;
    state.emergencyClosed = Boolean(ops.emergencyClosed);
    if (Array.isArray(ops.soldOutIds)) state.soldOutIds = ops.soldOutIds;
    if (typeof ops.otrDoughLeft === 'number') state.otrDoughLeft = ops.otrDoughLeft;
    if (ops.otrSchedules && typeof ops.otrSchedules === 'object') {
      state.otrSchedules = { ...DEFAULT_OTR_SCHEDULES, ...ops.otrSchedules };
    }
    state.kdsTickets = Array.isArray(ops.kdsTickets) && ops.kdsTickets.length ? ops.kdsTickets : createDefaultKdsTickets();
  } else {
    state.kdsTickets = createDefaultKdsTickets();
  }
}

// Accessible Toast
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
    if (!toast.contains(document.activeElement)) toast.hidden = true;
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

// =========================================================================
// 1. PWA REGISTRATION, INSTALL PROMPT & NETWORK STATUS
// =========================================================================
let deferredInstallPrompt = null;

function setupPWA() {
  const netBadge = document.getElementById('network-status');
  const syncNetwork = () => {
    if (netBadge) netBadge.hidden = navigator.onLine !== false;
  };
  syncNetwork();
  window.addEventListener('online', () => {
    syncNetwork();
    showToast('Koneksi kembali online — data antrean siap disinkronkan.');
  });
  window.addEventListener('offline', () => {
    syncNetwork();
    showToast('Mode Offline PWA aktif — katalog menu & Tiket QR tetap bisa dilihat.');
  });

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
  });

  const pwaDialog = document.getElementById('pwa-install-dialog');
  document.getElementById('btn-install-pwa')?.addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      try {
        deferredInstallPrompt.prompt();
        const result = await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        if (result?.outcome === 'accepted') {
          showToast('Aplikasi Bunds Pizza PWA berhasil dipasang!');
          return;
        }
      } catch {
        // Fall through to instruction modal
      }
    }
    pwaDialog?.showModal();
  });
  document.getElementById('close-pwa-dialog')?.addEventListener('click', () => pwaDialog?.close());
  document.getElementById('pwa-dialog-ok')?.addEventListener('click', () => pwaDialog?.close());
}

// =========================================================================
// 2. SCROLL PROGRESS, SINGLE-SOURCE SCROLLSPY & SCROLL REVEAL
// =========================================================================
const SUPPORTS_NATIVE_SCROLLSPY =
  typeof CSS !== 'undefined' &&
  typeof CSS.supports === 'function' &&
  CSS.supports('scroll-target-group', 'auto');

function setActiveNavSection(sectionId) {
  const navLinks = document.querySelectorAll('#primary-nav .nav-link');
  for (const link of navLinks) {
    const isMatch = link.getAttribute('href') === `#${sectionId}`;
    if (!SUPPORTS_NATIVE_SCROLLSPY) {
      link.classList.toggle('target-current', isMatch);
    } else {
      link.classList.remove('target-current');
    }
    if (isMatch) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }

  const pwaTabs = document.querySelectorAll('#pwa-bottom-nav .pwa-tab[data-pwa-target]');
  for (const tab of pwaTabs) {
    const target = tab.dataset.pwaTarget;
    const active = target === sectionId || (target === 'pesan-online' && sectionId === 'extra-bite');
    tab.classList.toggle('is-active', active);
  }
}

function setupScrollChoreographyAndSpy() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = Array.from(document.querySelectorAll('[data-reveal]'));

  if (!prefersReduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-anim-ready');
    const revObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );
    for (const el of reveals) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) el.classList.add('is-visible');
      else revObserver.observe(el);
    }
  } else {
    for (const el of reveals) el.classList.add('is-visible');
  }

  const trackedIds = ['beranda', 'extra-bite', 'pesan-online', 'menu', 'paket-builder', 'voucher', 'lokasi'];
  const trackedSections = trackedIds.map((id) => document.getElementById(id)).filter(Boolean);

  for (const link of document.querySelectorAll('#primary-nav .nav-link, #pwa-bottom-nav a[data-pwa-target]')) {
    link.addEventListener('click', () => {
      const targetId = (link.getAttribute('href') || '').replace('#', '');
      if (targetId) setActiveNavSection(targetId);
    });
  }

  const progressBar = document.getElementById('scroll-progress-bar');
  let ticking = false;
  const onScrollFrame = () => {
    ticking = false;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${pct.toFixed(1)}%`;

    const offsetY = window.scrollY + 145;
    let activeId = 'beranda';
    for (const sec of trackedSections) {
      if (sec.offsetTop <= offsetY) activeId = sec.id;
    }
    setActiveNavSection(activeId);
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });
  onScrollFrame();
}

// =========================================================================
// 3. OPTIONAL ON-DEMAND INTERACTIVE 360° 3D PIZZA CONTROLLER
// =========================================================================
const p3dController = { rx: 42, rz: -16, isDragging: false, paused: false, pointerId: null, lastX: 0, lastY: 0 };

function update3DPizzaAppearance() {
  const flavor = MENU_ITEMS.find((m) => m.id === state.p3dFlavorId) || MENU_ITEMS[0];
  const crust = EXTRA_BITES.find((b) => b.id === state.p3dCrustId) || EXTRA_BITES[3];

  const imgEl = document.getElementById('p3d-texture-img');
  const ringEl = document.getElementById('p3d-crust-ring');
  const labelEl = document.getElementById('p3d-active-label');
  const priceEl = document.getElementById('p3d-price-float');

  if (imgEl && imgEl.getAttribute('src') !== flavor.img) imgEl.src = flavor.img;
  if (ringEl) ringEl.className = `p3d-layer p3d-crust-ring ${crust.ringClass}`;
  if (labelEl) labelEl.textContent = `${flavor.name} · ${crust.shortName}`;
  if (priceEl) priceEl.textContent = formatRupiah(flavor.price + crust.price);

  for (const btn of document.querySelectorAll('[data-p3d-flavor]')) {
    const active = btn.dataset.p3dFlavor === state.p3dFlavorId;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
  for (const btn of document.querySelectorAll('[data-p3d-crust]')) {
    const active = btn.dataset.p3dCrust === state.p3dCrustId;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
}

function apply3DPizzaTransform() {
  const rig = document.getElementById('pizza3d-rig');
  const spec = document.getElementById('p3d-specular');
  if (!rig) return;
  rig.style.setProperty('--rx', `${p3dController.rx.toFixed(1)}deg`);
  rig.style.setProperty('--rz', `${p3dController.rz.toFixed(1)}deg`);
  if (spec) {
    spec.style.setProperty('--sx', `${(50 + Math.sin((p3dController.rz * Math.PI) / 180) * 26).toFixed(1)}%`);
    spec.style.setProperty('--sy', `${(50 - ((p3dController.rx - 18) / 44) * 28).toFixed(1)}%`);
  }
}

function setup3DPizzaModal() {
  const dialog = document.getElementById('pizza3d-dialog');
  const stage = document.getElementById('pizza3d-stage');
  const toggleBtn = document.getElementById('p3d-toggle-spin');
  const resetBtn = document.getElementById('p3d-reset-view');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    p3dController.paused = true;
    if (toggleBtn) toggleBtn.textContent = 'Putar';
  }

  update3DPizzaAppearance();
  apply3DPizzaTransform();

  const open3D = () => {
    state.p3dCrustId = state.preferredExtraBite;
    update3DPizzaAppearance();
    dialog?.showModal();
  };
  document.getElementById('open-3d-preview-btn')?.addEventListener('click', open3D);
  document.getElementById('eb-preview-3d')?.addEventListener('click', open3D);
  document.getElementById('close-pizza3d')?.addEventListener('click', () => dialog?.close());

  if (stage) {
    stage.addEventListener('pointerdown', (e) => {
      p3dController.isDragging = true;
      p3dController.pointerId = e.pointerId;
      p3dController.lastX = e.clientX;
      p3dController.lastY = e.clientY;
      stage.classList.add('is-dragging');
      stage.setPointerCapture?.(e.pointerId);
    });
    stage.addEventListener('pointermove', (e) => {
      if (!p3dController.isDragging || e.pointerId !== p3dController.pointerId) return;
      const dx = e.clientX - p3dController.lastX;
      const dy = e.clientY - p3dController.lastY;
      p3dController.lastX = e.clientX;
      p3dController.lastY = e.clientY;
      p3dController.rz = (p3dController.rz + dx * 0.65) % 360;
      p3dController.rx = Math.min(62, Math.max(18, p3dController.rx - dy * 0.35));
      apply3DPizzaTransform();
    });
    const endDrag = (e) => {
      if (!p3dController.isDragging) return;
      p3dController.isDragging = false;
      stage.classList.remove('is-dragging');
      if (e.pointerId != null) stage.releasePointerCapture?.(e.pointerId);
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
  }

  toggleBtn?.addEventListener('click', () => {
    p3dController.paused = !p3dController.paused;
    toggleBtn.textContent = p3dController.paused ? 'Putar' : 'Jeda';
  });
  resetBtn?.addEventListener('click', () => {
    p3dController.rx = 42;
    p3dController.rz = -16;
    apply3DPizzaTransform();
  });

  for (const btn of document.querySelectorAll('[data-p3d-flavor]')) {
    btn.addEventListener('click', () => {
      state.p3dFlavorId = btn.dataset.p3dFlavor;
      update3DPizzaAppearance();
    });
  }
  for (const btn of document.querySelectorAll('[data-p3d-crust]')) {
    btn.addEventListener('click', () => {
      state.p3dCrustId = btn.dataset.p3dCrust;
      state.preferredExtraBite = btn.dataset.p3dCrust;
      update3DPizzaAppearance();
      renderExtraBiteShowcase();
    });
  }

  document.getElementById('p3d-order-current')?.addEventListener('click', () => {
    const flavor = MENU_ITEMS.find((m) => m.id === state.p3dFlavorId) || MENU_ITEMS[0];
    dialog?.close();
    if (state.soldOutIds.includes(flavor.id)) {
      showToast(`${flavor.name} sedang habis hari ini.`);
      return;
    }
    state.preferredExtraBite = state.p3dCrustId;
    openCustomizer(flavor, state.p3dCrustId);
  });

  if (!prefersReduced) {
    const loop = () => {
      if (dialog?.open && !p3dController.paused && !p3dController.isDragging) {
        p3dController.rz = (p3dController.rz + 0.18) % 360;
        apply3DPizzaTransform();
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

// =========================================================================
// 4. 4 REAL PHOTO EXTRA BITE CARDS (Mockup 2)
// =========================================================================
function renderExtraBiteShowcase() {
  const grid = document.getElementById('extrabite-cards-grid');
  if (!grid) return;

  grid.innerHTML = '';
  for (const bite of EXTRA_BITES) {
    const isSelected = state.preferredExtraBite === bite.id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'extrabite-card';
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(isSelected));
    btn.dataset.ebId = bite.id;

    const priceLabel = bite.price > 0 ? `+${formatRupiah(bite.price)}` : 'Gratis';
    btn.innerHTML = `
      <div class="eb-img-wrap">
        <img src="${bite.img}" alt="Foto asli ${bite.label} Bunds Pizza" width="320" height="240" loading="lazy">
        ${bite.badgeHot ? `<span class="eb-badge">🔥 Terlaris · ${priceLabel}</span>` : ''}
      </div>
      <div class="eb-card-foot">
        <div>
          <h3>${bite.shortName}</h3>
          <span class="eb-price-pill ${bite.price === 0 ? 'is-free' : ''}">${priceLabel}</span>
        </div>
        <span class="eb-check-dot" aria-hidden="true">✓</span>
      </div>
    `;
    btn.addEventListener('click', () => {
      state.preferredExtraBite = bite.id;
      state.p3dCrustId = bite.id;
      renderExtraBiteShowcase();
      update3DPizzaAppearance();
    });
    grid.appendChild(btn);
  }

  const active = EXTRA_BITES.find((b) => b.id === state.preferredExtraBite) || EXTRA_BITES[3];
  const inspTitle = document.getElementById('eb-insp-title');
  const inspTip = document.getElementById('eb-insp-tip');

  if (inspTitle) {
    const costTxt = active.price > 0 ? `+${formatRupiah(active.price)}` : 'Gratis';
    const timeTxt = active.extraMins > 0 ? `Estimasi Oven +${active.extraMins} Menit` : 'Tanpa Tambahan Waktu Oven';
    inspTitle.textContent = `Dipilih: ${active.shortName} (${costTxt} · ${timeTxt})`;
  }
  if (inspTip) inspTip.textContent = active.tip;
}

// =========================================================================
// 5. LIVE WIB STORE STATUS & EMERGENCY OVERRIDE
// =========================================================================
function updateStoreStatus() {
  const pill = document.getElementById('store-status');
  const banner = document.getElementById('emergency-closed-banner');
  const submitBtn = document.getElementById('lock-queue-submit-btn');

  if (banner) banner.hidden = !state.emergencyClosed;
  if (!pill) return;
  const label = pill.querySelector('.status-label');

  if (state.emergencyClosed) {
    pill.classList.remove('is-open');
    label.textContent = 'Istirahat · PO Besok';
    if (submitBtn && state.orderDay === 'today') submitBtn.textContent = 'Mode Istirahat · Pilih Besok (PO)';
    return;
  }

  if (submitBtn) submitBtn.textContent = '🎫 Kunci Antrean & Dapat QR';

  const { totalMins } = getJakartaNowParts();
  if (totalMins >= 12 * 60 && totalMins < 19 * 60) {
    pill.classList.add('is-open');
    label.textContent = 'Buka · Ruko A3';
  } else {
    pill.classList.remove('is-open');
    label.textContent = 'Buka 12.00 WIB · PO Aktif';
  }
}

// =========================================================================
// 6. LIVE KITCHEN QUEUE, DYNAMIC ETA, SLOTS & QR TICKET
// =========================================================================
function calculateDynamicETA() {
  const queueBatches = state.queueLoyang > 0 ? Math.ceil(state.queueLoyang / OVEN_BATCH_CAPACITY) : 0;
  const queueWaitMins = queueBatches * 8;

  let userLoyang = 0;
  let extraBiteCount = 0;
  let hasOnlyChiller = state.cart.length > 0;

  for (const item of state.cart) {
    const def = MENU_ITEMS.find((m) => m.id === item.id);
    const weight = def ? def.loyangWeight : 0;
    if (weight > 0) {
      hasOnlyChiller = false;
      userLoyang += weight * item.qty;
    }
    if (item.details && item.details.includes('Extra Bite')) extraBiteCount += item.qty;
  }

  let userPrepMins = 0;
  let breakdown = '';

  if (state.cart.length === 0) {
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

  return { queueWaitMins, userPrepMins, kitchenMins, travelMins, totalMins, userLoyang: Math.max(1, Math.ceil(userLoyang || 1)), hasOnlyChiller, readyEpoch, readyClock, breakdown, isDelivery };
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
      label: `Secepatnya (~${eta.readyClock})`,
      shortLabel: `Secepatnya (~${eta.readyClock} WIB)`,
      statusText: state.emergencyClosed ? 'Dijeda' : `±${eta.totalMins} mnt`,
      statusClass: state.emergencyClosed ? 'is-full' : 'is-asap',
      remaining: state.emergencyClosed ? 0 : 99,
      disabled: state.emergencyClosed
    });
  }

  for (const base of BASE_TIME_SLOTS) {
    const [hStr, mStr] = base.id.split(':');
    const slotMins = Number(hStr) * 60 + Number(mStr);
    const key = `${state.orderDay}__${base.id}`;
    const userAdded = state.slotBookings[key] || 0;

    let dynamicBooked = base.booked + userAdded;
    if (state.orderDay === 'tomorrow') dynamicBooked = Math.min(2, base.booked) + userAdded;
    else if (isRamai) dynamicBooked = Math.min(base.capacity, base.booked + 2 + userAdded);
    else if (isSepi) dynamicBooked = Math.max(0, base.booked - 1 + userAdded);

    const remaining = Math.max(0, base.capacity - dynamicBooked);
    const isPastToday = state.orderDay === 'today' && slotMins <= nowWibMins + 15;

    let statusText = 'Tersedia';
    let statusClass = 'is-ok';
    let disabled = false;

    if (state.emergencyClosed && state.orderDay === 'today') { statusText = 'Dijeda'; statusClass = 'is-full'; disabled = true; }
    else if (isPastToday) { statusText = 'Lewat'; statusClass = 'is-full'; disabled = true; }
    else if (remaining === 0) { statusText = 'Penuh'; statusClass = 'is-full'; disabled = true; }
    else if (remaining <= 2) { statusText = `Sisa ${remaining}`; statusClass = 'is-low'; }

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
  const scProgEl = document.getElementById('sc-oven-progress');
  const queueText = document.getElementById('oven-queue-text');
  const etaHeadline = document.getElementById('oven-eta-headline');
  const readyClockEl = document.getElementById('eta-ready-clock');
  const breakdownEl = document.getElementById('eta-breakdown-text');
  const heroQueueEl = document.getElementById('hero-queue-summary');

  let loadLabel = 'Normal';
  let loadClass = '';
  if (state.queueLoyang <= 3) { loadLabel = 'Lancar · Cepat'; loadClass = 'is-sepi'; }
  else if (state.queueLoyang >= 8) { loadLabel = 'Ramai · Kunci Slot!'; loadClass = 'is-ramai'; }

  if (loadBadge) {
    loadBadge.textContent = state.emergencyClosed ? 'Mode Istirahat' : loadLabel;
    loadBadge.className = `load-badge ${state.emergencyClosed ? 'is-ramai' : loadClass}`.trim();
  }
  if (progressEl) {
    progressEl.value = Math.min(12, state.queueLoyang);
    progressEl.className = `oven-progress ${loadClass}`.trim();
  }
  if (scProgEl) {
    scProgEl.value = Math.min(12, state.queueLoyang);
    scProgEl.className = `oven-progress ${loadClass || 'is-sepi'}`.trim();
  }
  if (queueText) queueText.innerHTML = `Antrean Dapur: <strong>${state.queueLoyang} Loyang</strong>`;
  if (etaHeadline) etaHeadline.innerHTML = `Perkiraan Jadi: <strong>±${formatDurationMinutes(eta.kitchenMins)}</strong>`;
  if (readyClockEl) {
    readyClockEl.textContent = eta.isDelivery
      ? `Estimasi tiba pkl ${eta.readyClock} WIB (+${eta.travelMins} mnt kurir)`
      : `Siap pkl ${eta.readyClock} WIB`;
  }
  if (breakdownEl) breakdownEl.textContent = eta.breakdown;
  if (heroQueueEl) {
    heroQueueEl.innerHTML = state.emergencyClosed
      ? 'Outlet <strong>Mode Istirahat</strong> · Pre-Order <strong>Besok Aktif</strong>'
      : `Antrean Oven: <strong>${state.queueLoyang} Loyang</strong> · Estimasi <strong>±${eta.kitchenMins} Mnt</strong>`;
  }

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
      btn.setAttribute('aria-checked', String(slot.id === state.selectedSlotId && !slot.disabled));
      btn.disabled = slot.disabled;
      btn.dataset.slotId = slot.id;
      btn.innerHTML = `<span class="slot-time-text">${slot.label}</span><span class="slot-status-pill ${slot.statusClass}">${slot.statusText}</span>`;
      btn.addEventListener('click', () => {
        if (slot.disabled) return;
        state.selectedSlotId = slot.id;
        renderQueueAndSlots();
        syncCartUI();
      });
      grid.appendChild(btn);
    }
  }

  const chosen = slots.find((s) => s.id === state.selectedSlotId && !s.disabled);
  if (noteEl) {
    if (!chosen) noteEl.textContent = 'Slot hari ini dijeda Owner — klik "Besok (PO)" untuk menjadwalkan pesanan.';
    else if (chosen.id === 'asap') noteEl.textContent = `Slot aktif: ${chosen.shortLabel} — diproses segera setelah antrean dikunci.`;
    else noteEl.textContent = `Slot terjadwal: ${chosen.shortLabel} — pizza baru dipanggang mendekati jam pilihanmu agar tetap hangat.`;
  }

  for (const b of document.querySelectorAll('[data-sim-load]')) {
    const active = Number(b.dataset.simLoad) === state.queueLoyang;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-pressed', String(active));
  }

  updateStoreStatus();
  return { eta, chosenSlot: chosen || slots[0] };
}

function generateTicketQrSvg(seedText) {
  const size = 21;
  const cells = Array.from({ length: size }, () => Array(size).fill(false));
  const drawFinder = (r0, c0) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        cells[r0 + r][c0 + c] = r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);
  for (let i = 8; i < size - 8; i++) {
    cells[6][i] = i % 2 === 0;
    cells[i][6] = i % 2 === 0;
  }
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
      if ((r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8) || r === 6 || c === 6) continue;
      cells[r][c] = nextBit();
    }
  }
  const rects = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (cells[r][c]) rects.push(`<rect x="${c + 1}" y="${r + 1}" width="1" height="1" fill="#1E1612"/>`);
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size + 2} ${size + 2}" width="136" height="136" shape-rendering="crispEdges" role="img" aria-label="Kode QR Tiket ${escapeHtml(seedText)}"><rect width="${size + 2}" height="${size + 2}" fill="#FFFFFF"/>${rects.join('')}</svg>`;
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

  const remSec = ticket.step >= 3 ? 0 : Math.max(0, Math.floor((ticket.readyEpoch - Date.now()) / 1000));
  const mm = String(Math.floor(remSec / 60)).padStart(2, '0');
  const ss = String(remSec % 60).padStart(2, '0');

  if (headerText) headerText.textContent = ticket.step >= 3 ? `${ticket.ticketNo} · Siap!` : `${ticket.ticketNo} · ${mm}:${ss}`;

  const titleEl = document.getElementById('ticket-title');
  const subEl = document.getElementById('ticket-subline');
  const cdEl = document.getElementById('ticket-countdown');
  const cdCap = document.getElementById('ticket-countdown-caption');
  const progEl = document.getElementById('ticket-progress');
  const qrWrap = document.getElementById('ticket-qr-wrap');
  const briefEl = document.getElementById('ticket-items-brief');

  if (titleEl) titleEl.textContent = ticket.step >= 3 ? `${ticket.ticketNo} · Pesanan Siap!` : `${ticket.ticketNo} · Siap ~${ticket.readyClock} WIB`;
  if (subEl) subEl.textContent = `${ticket.method} · Slot ${ticket.slotLabel} · ${ticket.payment}`;
  if (cdEl) {
    cdEl.textContent = ticket.step >= 3 ? 'SIAP!' : `${mm}:${ss}`;
    cdEl.style.color = ticket.step >= 3 ? 'var(--fresh)' : 'var(--ink)';
  }
  if (cdCap) {
    cdCap.textContent = ticket.step >= 3
      ? 'Pesanan hangat siap diambil di kasir Ruko A3 (tunjukkan QR di bawah)'
      : 'perkiraan waktu tersisa hingga matang';
  }
  if (progEl) {
    progEl.value = [22, 48, 76, 100][ticket.step] ?? 25;
    progEl.className = `oven-progress ticket-progress ${ticket.step >= 3 ? 'is-sepi' : 'is-ramai'}`;
  }

  document.querySelectorAll('#ticket-tracker li').forEach((li, idx) => {
    li.classList.remove('is-done', 'is-active', 'is-ready-final');
    if (ticket.step >= 3) li.classList.add(idx === 3 ? 'is-ready-final' : 'is-done');
    else if (idx < ticket.step) li.classList.add('is-done');
    else if (idx === ticket.step) li.classList.add('is-active');
  });

  if (qrWrap && qrWrap.dataset.renderedId !== ticket.ticketNo) {
    qrWrap.innerHTML = generateTicketQrSvg(`${ticket.ticketNo}|${ticket.customerName}|${ticket.total}`);
    qrWrap.dataset.renderedId = ticket.ticketNo;
  }
  if (briefEl) {
    briefEl.textContent = `${ticket.customerName} — ${ticket.items.map((i) => `${i.qty}× ${i.name}`).join(' · ')} (${formatRupiah(ticket.total)})`;
  }
}

function startTicketCountdownLoop() {
  clearInterval(countdownInterval);
  if (!state.activeTicket) return;
  renderActiveTicketUI();
  countdownInterval = setInterval(() => {
    if (!state.activeTicket) { clearInterval(countdownInterval); return; }
    renderActiveTicketUI();
  }, 1000);
}

function printThermalReceipt(ticket) {
  const area = document.getElementById('print-receipt-area');
  if (!area || !ticket) return;
  const lines = ticket.items.map((item) => `
    <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
      <span>${item.qty}x ${escapeHtml(item.name)}${item.details ? `<br><small>&nbsp;&nbsp;(${escapeHtml(item.details)})</small>` : ''}</span>
      <span>${formatRupiah(item.unitPrice * item.qty)}</span>
    </div>
  `).join('');

  area.innerHTML = `
    <div style="text-align:center;border-bottom:1px dashed #000;padding-bottom:8px;margin-bottom:8px;">
      <strong style="font-size:15px;">BUNDS PIZZA &amp; MAM SALAD</strong><br>
      Ruko Mandiri Residence No. 5 Blok A3<br>Jerukgamping, Krian, Sidoarjo<br>WA: +62 895-1653-1413
    </div>
    <div style="margin-bottom:8px;border-bottom:1px dashed #000;padding-bottom:6px;">
      <div><strong>Tiket:</strong> ${escapeHtml(ticket.ticketNo)} (${escapeHtml(KDS_STEP_LABELS[ticket.step] || 'Aktif')})</div>
      <div><strong>Pemesan:</strong> ${escapeHtml(ticket.customerName)}</div>
      <div><strong>Slot:</strong> ${escapeHtml(ticket.slotLabel)} (~${escapeHtml(ticket.readyClock)} WIB)</div>
      <div><strong>Metode:</strong> ${escapeHtml(ticket.method)} · ${escapeHtml(ticket.payment)}</div>
    </div>
    <div style="border-bottom:1px dashed #000;padding-bottom:6px;margin-bottom:6px;">${lines}</div>
    <div style="display:flex;justify-content:space-between;"><span>Subtotal</span><span>${formatRupiah(ticket.subtotal || ticket.total)}</span></div>
    ${ticket.discount > 0 ? `<div style="display:flex;justify-content:space-between;"><span>Voucher (${escapeHtml(ticket.voucherCode)})</span><span>-${formatRupiah(ticket.discount)}</span></div>` : ''}
    ${ticket.shippingLabel ? `<div style="display:flex;justify-content:space-between;"><span>Ongkir</span><span>${escapeHtml(ticket.shippingLabel)}</span></div>` : ''}
    <div style="display:flex;justify-content:space-between;font-weight:bold;font-size:14px;margin-top:4px;border-top:1px solid #000;padding-top:4px;">
      <span>TOTAL</span><span>${formatRupiah(ticket.total)}</span>
    </div>
    <div style="text-align:center;margin-top:10px;border-top:1px dashed #000;padding-top:8px;">
      Terima kasih telah memesan via Web PWA!<br>Tunjukkan struk/QR ini di kasir tanpa antre.
    </div>
  `;
  window.print();
}

// =========================================================================
// 7. LOYALTY 5-STAMP CARD (SYNCED IN STICKY SIDEBAR & HOT DEALS SECTION)
// =========================================================================
function renderLoyaltyUI() {
  const remaining = Math.max(0, 5 - state.stamps);

  // Sticky Cart Green Loyalty Card (Mockup 2!)
  const scRow = document.getElementById('sc-stamps-row');
  const scRatio = document.getElementById('sc-stamp-ratio');
  const scClaimBtn = document.getElementById('sc-claim-loyalty-btn');
  if (scRow) {
    scRow.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
      const dot = document.createElement('div');
      const filled = i <= state.stamps;
      dot.className = `sc-stamp-circle ${filled ? 'is-filled' : ''}`;
      dot.textContent = filled ? '✓' : String(i);
      scRow.appendChild(dot);
    }
  }
  if (scRatio) scRatio.textContent = `${state.stamps}/5 Stempel`;
  if (scClaimBtn) scClaimBtn.hidden = remaining > 0;

  // Full Voucher Section Loyalty Banner
  const mainRow = document.getElementById('main-stamps-row');
  const desc = document.getElementById('loyalty-status-desc');
  const claimBtn = document.getElementById('claim-loyalty-reward-btn');
  if (mainRow) {
    mainRow.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
      const slot = document.createElement('div');
      const filled = i <= state.stamps;
      slot.className = `stamp-slot ${filled ? 'is-filled' : ''}`;
      slot.textContent = filled ? '✓' : String(i);
      mainRow.appendChild(slot);
    }
  }
  if (desc) {
    desc.innerHTML = remaining === 0
      ? '🎉 Selamat! <strong>5 dari 5 stempel penuh</strong> — klik tombol di samping untuk klaim Mam Salad Cup / Sinom gratis!'
      : `Kamu sudah mengumpulkan <strong>${state.stamps} dari 5 stempel</strong>. ${remaining} pesanan online lagi untuk membuka hadiah gratis!`;
  }
  if (claimBtn) {
    claimBtn.disabled = remaining > 0;
    claimBtn.textContent = remaining === 0
      ? '🎁 Klaim Mam Salad Cup GRATIS Sekarang!'
      : `Klaim Hadiah (Butuh ${remaining} Stempel Lagi)`;
  }
}

function claimLoyaltyReward() {
  if (state.stamps < 5) return;
  state.stamps = 0;
  safeStorageSet(STORAGE_KEYS.stamps, state.stamps);
  addToCart({
    id: 'mam-salad-buah',
    name: '🎁 BONUS Mam Salad Buah Cup (Hadiah 5 Stempel)',
    unitPrice: 0,
    qty: 1,
    details: 'Gratis Member Loyalty 5× Stempel'
  });
  renderLoyaltyUI();
  if (document.getElementById('workspace-dialog')?.open) renderWorkspaceContent();
  showToast('Hadiah Mam Salad Buah GRATIS masuk ke keranjang!');
}

// =========================================================================
// 8. MENU CATALOG RENDERING, FILTER, FAVORITES & REAL-TIME SOLD OUT
// =========================================================================
function updateFavCountUI() {
  const el = document.getElementById('fav-filter-count');
  if (el) el.textContent = String(state.favorites.length);
}

function toggleFavorite(itemId) {
  const idx = state.favorites.indexOf(itemId);
  if (idx === -1) { state.favorites.push(itemId); showToast('Menu disimpan ke Favoritku'); }
  else { state.favorites.splice(idx, 1); showToast('Menu dihapus dari Favoritku'); }
  safeStorageSet(STORAGE_KEYS.favs, state.favorites);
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
    if (state.activeFilter === 'favorites') return state.favorites.includes(item.id);
    if (state.activeFilter !== 'all') return item.tags.includes(state.activeFilter);
    return true;
  });

  if (state.sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  else if (state.sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
  else if (state.sortBy === 'popular') list = [...list].sort((a, b) => a.popularRank - b.popularRank);

  if (query) noteEl.textContent = `Menampilkan ${list.length} hasil untuk "${state.searchQuery.trim()}" di semua kategori.`;
  else if (state.activeFilter === 'favorites') noteEl.textContent = `Menampilkan ${list.length} menu favorit tersimpan di perangkat ini.`;
  else noteEl.textContent = CATEGORY_NOTES[state.activeCategory] || '';

  grid.setAttribute('aria-labelledby', `tab-${state.activeCategory}`);
  grid.innerHTML = '';

  if (list.length === 0) { emptyEl.hidden = false; return; }
  emptyEl.hidden = true;

  const frag = document.createDocumentFragment();
  for (const item of list) {
    const isFav = state.favorites.includes(item.id);
    const isSoldOut = state.soldOutIds.includes(item.id);
    const wrap = document.createElement('div');
    wrap.className = 'menu-card-wrap';

    const card = document.createElement('article');
    card.className = `menu-card ${isSoldOut ? 'is-sold-out' : ''}`.trim();

    const badgeMarkup = item.badge
      ? `<span class="menu-badge ${item.badgeType === 'fresh' ? 'menu-badge-fresh' : ''}">${item.badge}</span>`
      : '';
    const soldOutMarkup = isSoldOut
      ? `<span class="sold-out-ribbon">Habis Hari Ini · Coba ${item.substitute || 'Varian Lain'}</span>`
      : '';
    const priceNote = item.priceNote ? `<span class="menu-price-note">${item.priceNote}</span>` : '';

    let ctaLabel = '+ Tambah';
    if (item.customizer === 'pizza' || item.customizer === 'salad') ctaLabel = '+ Atur & Tambah';
    if (item.customizer === 'builder') ctaLabel = '+ Rakit 4 Rasa';
    if (isSoldOut) ctaLabel = 'Habis Hari Ini';

    card.innerHTML = `
      <div class="menu-card-media">
        <img src="${item.img}" alt="${item.name}" width="400" height="300" loading="lazy">
        ${badgeMarkup}
        ${soldOutMarkup}
        <button type="button" class="btn-fav" data-fav-id="${item.id}" aria-pressed="${isFav}" aria-label="${isFav ? 'Hapus dari favorit' : 'Simpan ke favorit'}: ${item.name}">${isFav ? '♥' : '♡'}</button>
      </div>
      <div class="menu-card-body">
        <div>
          <h3>${item.name}</h3>
          <p class="menu-desc">${item.desc}</p>
          <div class="menu-tags"><span class="menu-tag">${item.meta}</span></div>
        </div>
        <div class="menu-card-footer">
          <div class="menu-price">${priceNote}${formatRupiah(item.price)}</div>
          <button type="button" class="btn-card-add" data-item-id="${item.id}" ${isSoldOut ? 'disabled' : ''}>${ctaLabel}</button>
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
  if (state.activeFilter === 'favorites') { state.activeFilter = 'all'; syncFilterButtons(); }
  const searchInput = document.getElementById('menu-search-input');
  if (searchInput) searchInput.value = '';

  for (const tab of document.querySelectorAll('[role="tab"]')) {
    const selected = tab.dataset.category === category;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  renderMenu();
  if (shouldScroll) document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
}

function syncFilterButtons() {
  for (const btn of document.querySelectorAll('[data-filter]')) {
    const active = btn.dataset.filter === state.activeFilter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
}

// =========================================================================
// 9. PAKET RAME-RAME BUILDER & CUSTOMIZER MODAL
// =========================================================================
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
    slotCard.innerHTML = `<img src="${flavor.img}" alt="" width="50" height="50"><div><span class="box-slot-num">Slot ${idx + 1}</span><span class="box-slot-name">${flavor.name}</span></div>`;
    previewGrid.appendChild(slotCard);

    const field = document.createElement('div');
    field.className = 'slot-field';
    const label = document.createElement('label');
    label.htmlFor = `slot-select-${idx}`;
    label.textContent = `Pizza Small Slot ${idx + 1}`;
    const select = document.createElement('select');
    select.id = `slot-select-${idx}`;
    select.innerHTML = RAMERAME_FLAVORS.map((opt) => `<option value="${opt.id}" ${opt.id === flavor.id ? 'selected' : ''}>${opt.name}</option>`).join('');
    select.addEventListener('change', (e) => { state.rameSlots[idx] = e.target.value; renderRameRameBuilder(); });
    field.append(label, select);
    selectList.appendChild(field);
  });
}

function openCustomizer(item, preselectCrustId = null) {
  const dialog = document.getElementById('customizer-dialog');
  if (!dialog) return;

  state.activeModalItem = item;
  state.modalQty = 1;
  const chosenCrust = preselectCrustId || state.preferredExtraBite || 'none';

  document.getElementById('customizer-title').textContent = item.name;
  document.getElementById('customizer-desc').textContent = item.desc;
  document.getElementById('customizer-meta').textContent = item.meta;
  document.getElementById('customizer-img').src = item.img;
  document.getElementById('customizer-img').alt = item.name;
  document.getElementById('customizer-category').textContent = item.customizer === 'salad' ? 'Atur Porsi & Dressing Mam Salad' : 'Kustomisasi Loyang 24 cm Bunds Pizza';
  document.getElementById('item-note').value = '';
  document.getElementById('modal-qty-val').textContent = '1';

  const pizzaBox = document.getElementById('customizer-pizza-options');
  const saladBox = document.getElementById('customizer-salad-options');

  if (item.customizer === 'pizza') {
    pizzaBox.hidden = false;
    saladBox.hidden = true;
    document.getElementById('cut-options').innerHTML = CUT_STYLES.map((opt, i) => `<label class="option-row"><span class="option-left"><input type="radio" name="cutStyle" value="${opt.id}" ${i === 0 ? 'checked' : ''}><span>${opt.label}</span></span><span class="option-price">Gratis</span></label>`).join('');
    document.getElementById('crust-options').innerHTML = EXTRA_BITES.map((opt) => `<label class="option-row"><span class="option-left"><input type="radio" name="crust" value="${opt.id}" ${opt.id === chosenCrust ? 'checked' : ''}><span>${opt.label}</span></span><span class="option-price">${opt.price > 0 ? '+' + formatRupiah(opt.price) : 'Gratis'}</span></label>`).join('');
    document.getElementById('sauce-options').innerHTML = SAUCE_PREFS.map((opt, i) => `<label class="option-row"><span class="option-left"><input type="radio" name="saucePref" value="${opt.id}" ${i === 0 ? 'checked' : ''}><span>${opt.label}</span></span><span class="option-price">${opt.price > 0 ? '+' + formatRupiah(opt.price) : 'Gratis'}</span></label>`).join('');
    document.getElementById('topping-options').innerHTML = EXTRA_TOPPINGS.map((opt) => `<label class="option-row"><span class="option-left"><input type="checkbox" name="topping" value="${opt.id}"><span>${opt.label}</span></span><span class="option-price">+${formatRupiah(opt.price)}</span></label>`).join('');
  } else {
    pizzaBox.hidden = true;
    saladBox.hidden = false;
    document.getElementById('salad-size-options').innerHTML = SALAD_SIZES.map((opt, i) => `<label class="option-row"><span class="option-left"><input type="radio" name="saladSize" value="${opt.id}" ${i === 0 ? 'checked' : ''}><span>${opt.label}</span></span><span class="option-price">${formatRupiah(item.price + opt.delta)}</span></label>`).join('');
    document.getElementById('salad-dressing-options').innerHTML = SALAD_DRESSINGS.map((opt, i) => `<label class="option-row"><span class="option-left"><input type="radio" name="saladDressing" value="${opt.id}" ${i === 0 ? 'checked' : ''}><span>${opt.label}</span></span><span class="option-price">Gratis</span></label>`).join('');
    document.getElementById('salad-addon-options').innerHTML = SALAD_ADDONS.map((opt) => `<label class="option-row"><span class="option-left"><input type="checkbox" name="saladAddon" value="${opt.id}"><span>${opt.label}</span></span><span class="option-price">${opt.price > 0 ? '+' + formatRupiah(opt.price) : 'Gratis'}</span></label>`).join('');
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
    const cut = CUT_STYLES.find((c) => c.id === document.querySelector('#customizer-form input[name="cutStyle"]:checked')?.value);
    if (cut && cut.id !== 'cut-8') optionsText.push(cut.label);
    const crust = EXTRA_BITES.find((c) => c.id === document.querySelector('#customizer-form input[name="crust"]:checked')?.value);
    if (crust && crust.price > 0) { unitPrice += crust.price; optionsText.push(crust.label); }
    const sauce = SAUCE_PREFS.find((s) => s.id === document.querySelector('#customizer-form input[name="saucePref"]:checked')?.value);
    if (sauce && sauce.id !== 'sauce-normal') { unitPrice += sauce.price; optionsText.push(sauce.label); }
    for (const inp of document.querySelectorAll('#customizer-form input[name="topping"]:checked')) {
      const top = EXTRA_TOPPINGS.find((t) => t.id === inp.value);
      if (top) { unitPrice += top.price; optionsText.push(top.label); }
    }
  } else {
    const size = SALAD_SIZES.find((s) => s.id === document.querySelector('#customizer-form input[name="saladSize"]:checked')?.value);
    if (size) { unitPrice += size.delta; optionsText.push(size.label); }
    const dress = SALAD_DRESSINGS.find((d) => d.id === document.querySelector('#customizer-form input[name="saladDressing"]:checked')?.value);
    if (dress && dress.id !== 'dress-ori') optionsText.push(dress.label);
    for (const inp of document.querySelectorAll('#customizer-form input[name="saladAddon"]:checked')) {
      const addon = SALAD_ADDONS.find((a) => a.id === inp.value);
      if (addon) { unitPrice += addon.price; optionsText.push(addon.label); }
    }
  }
  return { unitPrice, optionsText };
}

function updateCustomizerPrice() {
  const { unitPrice } = calculateCustomizerSelection();
  const btn = document.getElementById('modal-submit-btn');
  if (btn) btn.textContent = `Tambah ke Keranjang · ${formatRupiah(unitPrice * state.modalQty)}`;
}

// =========================================================================
// 10. CART, STICKY SIDEBAR, VOUCHERS, LOCAL DELIVERY & TICKET CREATION
// =========================================================================
function inferItemGroup(id) {
  const found = MENU_ITEMS.find((m) => m.id === id);
  if (!found) return 'pizza';
  if (found.category === 'salad') return 'salad';
  if (found.category === 'minuman') return 'minuman';
  return 'pizza';
}

function addToCart({ id, name, unitPrice, qty = 1, details = '' }) {
  const key = `${id}__${unitPrice}__${details}`;
  const group = inferItemGroup(id);
  const def = MENU_ITEMS.find((m) => m.id === id);
  const img = def ? def.img : 'assets/pizza-meat-lover.jpg';
  const existing = state.cart.find((c) => c.key === key);
  if (existing) existing.qty += qty;
  else state.cart.push({ key, id, group, img, name, unitPrice, qty, details });

  // Auto-apply DUETSEGAR when both pizza & salad exist in cart!
  if (!state.appliedVoucher && state.cart.some((c) => c.group === 'pizza') && state.cart.some((c) => c.group === 'salad')) {
    state.appliedVoucher = 'DUETSEGAR';
    const vi = document.getElementById('voucher-input');
    if (vi) vi.value = 'DUETSEGAR';
  }

  safeStorageSet(STORAGE_KEYS.cart, state.cart);
  renderQueueAndSlots();
  syncCartUI();
}

function updateCartQty(key, delta) {
  const idx = state.cart.findIndex((c) => c.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  safeStorageSet(STORAGE_KEYS.cart, state.cart);
  renderQueueAndSlots();
  syncCartUI();
}

function evaluateVoucher(code, subtotal, fulfillment) {
  const clean = (code || '').trim().toUpperCase();
  if (!clean) return { valid: false, discount: 0, msg: '' };
  const hasPizza = state.cart.some((c) => c.group === 'pizza');
  const hasSalad = state.cart.some((c) => c.group === 'salad');

  if (clean === 'DUETSEGAR') {
    if (hasPizza && hasSalad) return { valid: true, code: clean, discount: 8000, msg: 'Voucher DUETSEGAR aktif: hemat Rp8.000!' };
    return { valid: false, discount: 0, msg: 'Tambahkan minimal 1 Pizza + 1 Mam Salad untuk memakai DUETSEGAR.' };
  }
  if (clean === 'RAMERAME10') {
    if (subtotal >= 120000) {
      const disc = Math.min(15000, Math.round(subtotal * 0.1));
      return { valid: true, code: clean, discount: disc, msg: `Voucher RAMERAME10 aktif: diskon ${formatRupiah(disc)}!` };
    }
    return { valid: false, discount: 0, msg: `Belanja ${formatRupiah(120000 - subtotal)} lagi untuk RAMERAME10.` };
  }
  if (clean === 'AMBILHEMAT') {
    if (!fulfillment.includes('Outlet')) return { valid: false, discount: 0, msg: 'Voucher AMBILHEMAT khusus Ambil di Outlet Ruko A3.' };
    if (subtotal < 50000) return { valid: false, discount: 0, msg: `Minimal belanja Rp50.000 untuk AMBILHEMAT.` };
    return { valid: true, code: clean, discount: 5000, msg: 'Voucher AMBILHEMAT aktif: hemat Rp5.000!' };
  }
  return { valid: false, discount: 0, msg: 'Kode tidak dikenal. Coba DUETSEGAR, RAMERAME10, atau AMBILHEMAT.' };
}

function getCartSummary() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const fulfillment = state.fulfillment;
  const voucherRes = state.appliedVoucher ? evaluateVoucher(state.appliedVoucher, subtotal, fulfillment) : { valid: false, discount: 0, msg: '' };

  let shipping = 0;
  let shippingLabel = '';
  const isDelivery = fulfillment.includes('Kurir');
  if (isDelivery) {
    const zone = DELIVERY_ZONES[state.deliveryZone] || DELIVERY_ZONES.jerukgamping;
    if (zone.tbd) shippingLabel = 'Konfirmasi Admin';
    else if (zone.freeThreshold && subtotal >= zone.freeThreshold) shippingLabel = 'Gratis Ongkir!';
    else { shipping = zone.fee; shippingLabel = formatRupiah(zone.fee); }
  }

  const discount = voucherRes.valid ? voucherRes.discount : 0;
  const grandTotal = Math.max(0, subtotal - discount + shipping);
  const eta = calculateDynamicETA();
  const slots = getSlotStatusList();
  const chosenSlot = slots.find((s) => s.id === state.selectedSlotId) || slots[0];
  return { count, subtotal, discount, shipping, shippingLabel, isDelivery, grandTotal, voucherRes, fulfillment, eta, chosenSlot };
}

function getActiveUpsellSuggestion() {
  const hasPizza = state.cart.some((c) => c.group === 'pizza');
  const hasSalad = state.cart.some((c) => c.group === 'salad');
  const hasDrink = state.cart.some((c) => c.group === 'minuman');

  if (hasPizza && !hasSalad && !state.soldOutIds.includes('mam-salad-buah')) {
    return { id: 'mam-salad-buah', short: 'Tambah Mam Salad Cup (+0 mnt) & hemat Rp8.000!', title: 'Tambah Mam Salad Buah Cup 300 ml (Rp18.000)', desc: 'Ready chiller (+0 mnt antre) — otomatis aktifkan voucher DUETSEGAR (-Rp8.000)!' };
  }
  if (!hasPizza && hasSalad && !state.soldOutIds.includes('reg-original')) {
    return { id: 'reg-original', short: 'Tambah Pizza Original (Rp30.600) & hemat Rp8.000!', title: 'Tambah Pizza Original 24 cm (Rp30.600)', desc: 'Lengkapi salad dinginmu dengan pizza hangat dan aktifkan DUETSEGAR!' };
  }
  if ((hasPizza || hasSalad) && !hasDrink && !state.soldOutIds.includes('minum-sinom')) {
    return { id: 'minum-sinom', short: 'Lengkapi Sinom Dingin Rp10.650 (+0 mnt antre)', title: 'Lengkapi dengan Sinom Dingin Khas Jatim (Rp10.650)', desc: 'Ready chiller (+0 mnt antre), segar asam-manis buatan rumahan.' };
  }
  return null;
}

function syncStickyCartSidebar(summary) {
  const emptyBox = document.getElementById('online-empty-box');
  const filledWrap = document.getElementById('online-thumbs-wrap');
  const listEl = document.getElementById('sc-items-list');
  const modeShort = summary.isDelivery ? 'Kurir Lokal' : 'Ambil Ruko A3';
  const slotShort = summary.chosenSlot ? summary.chosenSlot.shortLabel : 'Secepatnya';

  const slotReadout = document.getElementById('online-slot-readout');
  const etaReadout = document.getElementById('online-eta-readout');
  const etaSub = document.getElementById('sc-eta-sub');
  const totalReadout = document.getElementById('online-total-readout');

  if (slotReadout) slotReadout.textContent = `${modeShort} · ${slotShort}`;
  if (etaReadout) etaReadout.textContent = `Estimasi Siap ±${summary.eta.totalMins} Menit`;
  if (etaSub) etaSub.textContent = summary.isDelivery ? `Estimasi tiba ~${summary.eta.readyClock} WIB` : `Siap hangat ~${summary.eta.readyClock} WIB`;
  if (totalReadout) totalReadout.textContent = formatRupiah(summary.grandTotal);

  if (!emptyBox || !filledWrap || !listEl) return;

  if (summary.count === 0) {
    emptyBox.hidden = false;
    filledWrap.hidden = true;
    return;
  }

  emptyBox.hidden = true;
  filledWrap.hidden = false;
  listEl.innerHTML = '';

  for (const item of state.cart) {
    const li = document.createElement('li');
    li.className = 'sc-item-row';
    const info = document.createElement('div');
    info.className = 'sc-item-info';
    info.innerHTML = `<strong>${item.qty}× ${escapeHtml(item.name)}</strong>${item.details ? `<small>${escapeHtml(item.details)}</small>` : ''}`;

    const right = document.createElement('div');
    right.className = 'sc-item-right';
    const price = document.createElement('span');
    price.className = 'sc-item-price';
    price.textContent = item.unitPrice === 0 ? 'GRATIS' : formatRupiah(item.unitPrice * item.qty);

    const btns = document.createElement('div');
    btns.className = 'sc-qty-btns';
    const dec = document.createElement('button');
    dec.type = 'button';
    dec.textContent = '−';
    dec.setAttribute('aria-label', `Kurangi ${item.name}`);
    dec.addEventListener('click', () => updateCartQty(item.key, -1));
    const inc = document.createElement('button');
    inc.type = 'button';
    inc.textContent = '+';
    inc.setAttribute('aria-label', `Tambah ${item.name}`);
    inc.addEventListener('click', () => updateCartQty(item.key, 1));
    btns.append(dec, inc);
    right.append(price, btns);
    li.append(info, right);
    listEl.appendChild(li);
  }

  const upsell = getActiveUpsellSuggestion();
  const scUpsellBox = document.getElementById('sc-upsell-box');
  if (scUpsellBox) {
    if (upsell) {
      scUpsellBox.hidden = false;
      document.getElementById('sc-upsell-text').textContent = upsell.short;
      document.getElementById('sc-upsell-btn').dataset.upsellId = upsell.id;
    } else {
      scUpsellBox.hidden = true;
    }
  }

  const vRow = document.getElementById('online-voucher-row');
  if (vRow) {
    if (summary.discount > 0) {
      vRow.hidden = false;
      document.getElementById('online-voucher-val').textContent = `${summary.voucherRes.code} -${formatRupiah(summary.discount)}`;
    } else {
      vRow.hidden = true;
    }
  }
}

function syncCartUI() {
  const summary = getCartSummary();

  document.getElementById('header-cart-count').textContent = String(summary.count);
  document.getElementById('floating-cart-qty').textContent = `${summary.count} item · ±${summary.eta.totalMins} mnt`;
  document.getElementById('floating-cart-total').textContent = formatRupiah(summary.grandTotal);
  document.getElementById('floating-cart').hidden = summary.count === 0;

  syncStickyCartSidebar(summary);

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
    price.textContent = item.unitPrice === 0 ? 'GRATIS' : formatRupiah(item.unitPrice * item.qty);

    const qtyBox = document.createElement('div');
    qtyBox.className = 'cart-mini-qty';
    const dec = document.createElement('button');
    dec.type = 'button';
    dec.textContent = '−';
    dec.addEventListener('click', () => updateCartQty(item.key, -1));
    const val = document.createElement('span');
    val.className = 'tabular';
    val.textContent = String(item.qty);
    const inc = document.createElement('button');
    inc.type = 'button';
    inc.textContent = '+';
    inc.addEventListener('click', () => updateCartQty(item.key, 1));
    qtyBox.append(dec, val, inc);
    right.append(price, qtyBox);
    li.append(info, right);
    frag.appendChild(li);
  }
  listEl.appendChild(frag);

  const upsell = getActiveUpsellSuggestion();
  const box = document.getElementById('cart-upsell-box');
  if (box) {
    if (upsell) {
      box.hidden = false;
      document.getElementById('upsell-title').textContent = upsell.title;
      document.getElementById('upsell-desc').textContent = upsell.desc;
      document.getElementById('upsell-add-btn').dataset.upsellId = upsell.id;
    } else {
      box.hidden = true;
    }
  }
}

function syncFulfillmentControls(newFulfillment) {
  state.fulfillment = newFulfillment;
  const isDelivery = newFulfillment.includes('Kurir');

  for (const t of document.querySelectorAll('[data-mode-tab]')) {
    const active = (isDelivery && t.dataset.modeTab === 'delivery') || (!isDelivery && t.dataset.modeTab === 'pickup');
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  }

  for (const r of document.querySelectorAll('input[name="onlineFulfillment"]')) {
    r.checked = r.value === newFulfillment || (isDelivery && r.value.includes('Kurir')) || (!isDelivery && r.value.includes('Outlet'));
  }
  document.getElementById('online-zone-wrap').hidden = !isDelivery;
  document.getElementById('online-address-wrap').hidden = !isDelivery;
  document.getElementById('online-customer-address').required = isDelivery;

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

function createDigitalQueueOrder({ customerName, customerAddress, customTimeNote, payment }) {
  const summary = getCartSummary();
  const ticketSeq = 48 + state.orders.length;
  const ticketNo = `#BP-${String(ticketSeq).padStart(3, '0')}`;
  const chosenSlot = summary.chosenSlot;
  const slotLabel = customTimeNote || (chosenSlot ? chosenSlot.shortLabel : `Secepatnya (~${summary.eta.readyClock} WIB)`);

  if (chosenSlot && chosenSlot.id !== 'asap') {
    const key = `${state.orderDay}__${chosenSlot.id}`;
    state.slotBookings[key] = (state.slotBookings[key] || 0) + 1;
  }
  if (!summary.eta.hasOnlyChiller) state.queueLoyang = Math.min(12, state.queueLoyang + summary.eta.userLoyang);

  const ticket = {
    ticketNo,
    date: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
    customerName,
    customerAddress: summary.isDelivery ? customerAddress : '',
    method: summary.fulfillment,
    payment,
    paid: payment === 'QRIS',
    deliveryStatus: summary.isDelivery ? 'Siap Antar' : '',
    slotLabel,
    readyClock: chosenSlot && chosenSlot.id !== 'asap' ? chosenSlot.id : summary.eta.readyClock,
    readyEpoch: Date.now() + summary.eta.totalMins * 60 * 1000,
    estimatedMins: summary.eta.totalMins,
    step: 1,
    subtotal: summary.subtotal,
    discount: summary.discount,
    voucherCode: summary.discount > 0 ? summary.voucherRes.code : '',
    shippingLabel: summary.isDelivery ? summary.shippingLabel : '',
    zoneLabel: summary.isDelivery ? (DELIVERY_ZONES[state.deliveryZone]?.label || '') : '',
    total: summary.grandTotal,
    items: state.cart.map((c) => ({ id: c.id, name: c.name, unitPrice: c.unitPrice, qty: c.qty, details: c.details }))
  };

  state.activeTicket = ticket;
  safeStorageSet(STORAGE_KEYS.ticket, ticket);

  state.kdsTickets.unshift(ticket);
  if (state.kdsTickets.length > 15) state.kdsTickets.pop();
  saveOpsState();

  state.stamps = Math.min(5, state.stamps + 1);
  safeStorageSet(STORAGE_KEYS.stamps, state.stamps);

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
  if (state.orders.length > 12) state.orders.pop();
  safeStorageSet(STORAGE_KEYS.orders, state.orders);

  renderQueueAndSlots();
  renderLoyaltyUI();
  renderOrdersHistory();
  startTicketCountdownLoop();
  syncCartUI();
  return ticket;
}

function buildTicketWhatsAppText(ticket) {
  const lines = [
    'Halo *Bunds Pizza & Mam Salad*, saya sudah mengunci antrean online:',
    `*Tiket Antrean:* ${ticket.ticketNo}`,
    `*Slot / Estimasi Siap:* ${ticket.slotLabel} (Siap ~${ticket.readyClock} WIB)`,
    ''
  ];
  ticket.items.forEach((item, idx) => {
    const det = item.details ? ` (${item.details})` : '';
    lines.push(`${idx + 1}. ${item.qty}× ${item.name}${det} — ${item.unitPrice === 0 ? 'GRATIS' : formatRupiah(item.unitPrice * item.qty)}`);
  });
  lines.push('');
  lines.push(`*Subtotal:* ${formatRupiah(ticket.subtotal || ticket.total)}`);
  if (ticket.discount > 0) lines.push(`*Voucher (${ticket.voucherCode}):* -${formatRupiah(ticket.discount)}`);
  if (ticket.shippingLabel) lines.push(`*Zona Kirim:* ${ticket.zoneLabel} (${ticket.shippingLabel})`);
  lines.push(`*Total Estimasi:* ${formatRupiah(ticket.total)}`);
  lines.push(`*Metode:* ${ticket.method}`);
  lines.push(`*Pembayaran:* ${ticket.payment}`);
  lines.push(`*Nama:* ${ticket.customerName}`);
  if (ticket.customerAddress) lines.push(`*Alamat / Patokan:* ${ticket.customerAddress}`);
  lines.push('', 'Saya akan tunjukkan Tiket QR ini saat pengambilan/konfirmasi. Terima kasih!');
  return lines.join('\n');
}

// =========================================================================
// 11. EVENT CALCULATOR (2–60 TAMU) + WHOLESALE B2B DISCOUNT
// =========================================================================
let currentCalc = null;

function computeBundleRecommendation(guests, occasion) {
  const items = [];
  let totalSlices = 0;
  let totalLoyang = 0;

  if (occasion === 'hemat') {
    const rameCount = Math.max(1, Math.ceil(guests / 5));
    items.push({ id: 'paket-rame-rame', name: 'Paket Rame-Rame Mix 4 Rasa', qty: rameCount, unitPrice: 77150 });
    totalSlices += rameCount * 16;
    totalLoyang += rameCount * 1.5;
    if (guests >= 10) {
      const regCount = Math.floor(guests / 10);
      items.push({ id: 'reg-smokedbeef', name: 'Pizza Smokedbeef Reguler (24 cm)', qty: regCount, unitPrice: 37400 });
      totalSlices += regCount * 8;
      totalLoyang += regCount;
    }
    const saladBowl = Math.max(1, Math.ceil(guests / 5));
    items.push({ id: 'mam-salad-buah', name: 'Mam Salad Buah (Medium Bowl 500 ml)', qty: saladBowl, unitPrice: 28000, details: 'Medium Bowl (500 ml)' });
  } else if (occasion === 'lengkap') {
    if (guests <= 3) {
      items.push({ id: 'meat-lover', name: 'Pizza Meat Lover (24 cm · Extra Bite Keju)', qty: 1, unitPrice: 77150, details: 'Extra Bite Keju' });
      totalSlices += 8;
      totalLoyang += 1;
      items.push({ id: 'mam-salad-buah', name: 'Mam Salad Buah (Medium Bowl 500 ml)', qty: 1, unitPrice: 28000, details: 'Medium Bowl (500 ml)' });
      items.push({ id: 'minum-sinom', name: 'Sinom Dingin Khas Jatim', qty: guests, unitPrice: 10650 });
    } else {
      const paket3 = Math.max(1, Math.floor(guests / 6));
      const rameCount = Math.max(0, Math.ceil((guests - paket3 * 5) / 5));
      items.push({ id: 'paket-3', name: 'Paket Hemat 3 (2 Premium Mozza)', qty: paket3, unitPrice: 105000 });
      totalSlices += paket3 * 16;
      totalLoyang += paket3 * 2;
      if (rameCount > 0) {
        items.push({ id: 'paket-rame-rame', name: 'Paket Rame-Rame Mix 4 Rasa', qty: rameCount, unitPrice: 77150 });
        totalSlices += rameCount * 16;
        totalLoyang += rameCount * 1.5;
      }
      items.push({ id: 'mam-salad-buah', name: 'Mam Salad Buah (Family Box 1000 ml)', qty: Math.max(1, Math.ceil(guests / 6)), unitPrice: 45000, details: 'Family Box Sharing (1000 ml)' });
      items.push({ id: 'minum-sinom', name: 'Sinom Dingin Khas Jatim', qty: guests, unitPrice: 10650 });
    }
  } else if (occasion === 'kantor') {
    const rameCount = Math.max(1, Math.ceil(guests / 4));
    items.push({ id: 'paket-rame-rame', name: 'Paket Rame-Rame Mix 4 Rasa', qty: rameCount, unitPrice: 77150 });
    totalSlices += rameCount * 16;
    totalLoyang += rameCount * 1.5;
    items.push({ id: 'mam-salad-buah', name: 'Mam Salad Buah (Personal Cup 300 ml)', qty: guests, unitPrice: 18000, details: 'Personal Cup (300 ml)' });
    items.push({ id: 'minum-sinom', name: 'Sinom Dingin Khas Jatim', qty: guests, unitPrice: 10650 });
  } else {
    const loyang = Math.max(1, Math.ceil(guests / 3.5));
    const meatQty = Math.ceil(loyang / 2);
    const chickQty = Math.floor(loyang / 2);
    items.push({ id: 'meat-lover', name: 'Pizza Meat Lover 24 cm', qty: meatQty, unitPrice: 59850 });
    totalSlices += meatQty * 8;
    totalLoyang += meatQty;
    if (chickQty > 0) {
      items.push({ id: 'chicken-cheese', name: 'Pizza Chicken Cheese 24 cm', qty: chickQty, unitPrice: 55900 });
      totalSlices += chickQty * 8;
      totalLoyang += chickQty;
    }
    items.push({ id: 'mam-salad-buah', name: 'Mam Salad Buah (Personal Cup 300 ml)', qty: Math.max(1, Math.ceil(guests / 2.5)), unitPrice: 18000, details: 'Personal Cup (300 ml)' });
    items.push({ id: 'minum-sinom', name: 'Sinom Dingin Khas Jatim', qty: Math.min(guests, Math.max(2, Math.ceil(guests / 2))), unitPrice: 10650 });
  }

  const grossTotal = items.reduce((acc, it) => acc + it.qty * it.unitPrice, 0);
  const roundedLoyang = Math.ceil(totalLoyang);
  let wholesalePct = 0;
  if (roundedLoyang >= 20) wholesalePct = 10;
  else if (roundedLoyang >= 10) wholesalePct = 5;
  const wholesaleDiscount = Math.round((grossTotal * wholesalePct) / 100);
  const total = grossTotal - wholesaleDiscount;

  return { guests, occasion, items, grossTotal, wholesalePct, wholesaleDiscount, total, perHead: total / guests, totalSlices, slicesPerPerson: (totalSlices / guests).toFixed(1).replace('.0', ''), roundedLoyang };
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
    <div class="calc-metric-box"><span>Setara Loyang</span><strong>±${currentCalc.roundedLoyang} loyang</strong></div>
    <div class="calc-metric-box"><span>Porsi / Orang</span><strong>±${currentCalc.slicesPerPerson} slice</strong></div>
  `;

  const banner = document.getElementById('wholesale-banner');
  if (banner) {
    if (currentCalc.wholesalePct > 0) {
      banner.hidden = false;
      banner.textContent = `🎉 Diskon Grosir B2B ${currentCalc.wholesalePct}% aktif (±${currentCalc.roundedLoyang} loyang): hemat ${formatRupiah(currentCalc.wholesaleDiscount)} dari ${formatRupiah(currentCalc.grossTotal)}!`;
    } else {
      banner.hidden = true;
    }
  }

  const listEl = document.getElementById('calc-items');
  listEl.innerHTML = '';
  for (const item of currentCalc.items) {
    const li = document.createElement('li');
    li.innerHTML = `<span>${item.qty}× ${item.name}</span><span>${formatRupiah(item.qty * item.unitPrice)}</span>`;
    listEl.appendChild(li);
  }
}

// =========================================================================
// 12. OTR SCHEDULE, GALLERY, REVIEWS & ORDER HISTORY
// =========================================================================
function renderOtrSchedule() {
  const card = document.getElementById('otr-schedule-card');
  const doughPill = document.getElementById('otr-live-dough-pill');
  if (doughPill) doughPill.textContent = `Sisa ${state.otrDoughLeft} Loyang`;
  if (!card) return;
  const info = state.otrSchedules[state.activeOtrDay] || DEFAULT_OTR_SCHEDULES['senin-kamis'];
  card.innerHTML = `
    <h4>${escapeHtml(info.title)}</h4>
    <p><strong>Titik Lokasi:</strong> ${escapeHtml(info.spot)}</p>
    <p><strong>Jam Operasional:</strong> ${escapeHtml(info.hours)}</p>
    <span class="otr-schedule-status">${escapeHtml(info.status)}</span>
  `;
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  grid.innerHTML = '';
  for (const item of GALLERY_ITEMS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gallery-item';
    btn.innerHTML = `<img src="${item.img}" alt="${item.title}" width="400" height="300" loading="lazy"><div class="gallery-meta"><strong>${item.title}</strong><span>${item.tag} · Klik perbesar</span></div>`;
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

function renderReviews() {
  const grid = document.getElementById('reviews-grid');
  if (!grid) return;
  const list = state.activeReviewFilter === 'all' ? state.reviews : state.reviews.filter((r) => r.category === state.activeReviewFilter);
  grid.innerHTML = '';
  for (const rev of list) {
    const block = document.createElement('blockquote');
    block.className = 'review-item';
    block.innerHTML = `
      <div><div class="review-stars-sm" aria-label="Rating ${rev.rating} dari 5">${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}</div><p>“${escapeHtml(rev.text)}”</p></div>
      <footer><strong>${escapeHtml(rev.name)}</strong><span>Favorit: ${escapeHtml(rev.favorite || 'Bunds Pizza & Mam Salad')}</span></footer>
    `;
    grid.appendChild(block);
  }
}

function renderOrdersHistory() {
  const emptyEl = document.getElementById('orders-empty');
  const listEl = document.getElementById('orders-history-list');
  if (!emptyEl || !listEl) return;
  if (state.orders.length === 0) { emptyEl.hidden = false; listEl.innerHTML = ''; return; }
  emptyEl.hidden = true;
  listEl.innerHTML = '';
  for (const order of state.orders) {
    const li = document.createElement('li');
    li.className = 'order-history-card';
    li.innerHTML = `
      <div class="order-history-head"><strong>${escapeHtml(order.orderNo)}</strong><span class="otr-pill">${escapeHtml(order.slotLabel || order.method)}</span></div>
      <p class="order-history-meta">${escapeHtml(order.date)} · ${escapeHtml(order.customerName)} · ${escapeHtml(order.payment)}</p>
      <ul class="order-history-items">${order.items.map((i) => `<li>${i.qty}× ${escapeHtml(i.name)}${i.details ? ` (${escapeHtml(i.details)})` : ''}</li>`).join('')}</ul>
      <div class="order-history-foot">
        <strong class="tabular">Total ${formatRupiah(order.total)}</strong>
        <div class="order-foot-btns">
          <button type="button" class="btn-chip-ghost" data-view-ticket="${escapeHtml(order.orderNo)}">Lihat QR</button>
          <button type="button" class="btn-chip-sm" data-reorder-id="${escapeHtml(order.orderNo)}">Pesan Ulang</button>
        </div>
      </div>
    `;
    listEl.appendChild(li);
  }
}

// =========================================================================
// 13. FULL-SCREEN 5-ROLE OPERATIONAL PORTAL & RBAC ACCESS MATRIX
// =========================================================================
const RBAC_MATRIX = [
  { feature: 'Pesan Online, Kunci Slot & Tiket QR', pelanggan: true, kasir: true, dapur: false, kurir: false, owner: true },
  { feature: 'Kartu Stempel 5× & Klaim Hadiah Member', pelanggan: true, kasir: false, dapur: false, kurir: false, owner: true },
  { feature: 'Verifikasi Tiket QR & Konfirmasi Pembayaran', pelanggan: false, kasir: true, dapur: false, kurir: false, owner: true },
  { feature: 'Input Pesanan Walk-In (POS) & Struk 80mm', pelanggan: false, kasir: true, dapur: false, kurir: false, owner: true },
  { feature: 'Papan KDS Oven & Ubah Tahap Panggang', pelanggan: false, kasir: false, dapur: true, kurir: false, owner: true },
  { feature: 'Kontrol Beban Antrean Oven Live (0–12 Loyang)', pelanggan: false, kasir: false, dapur: true, kurir: false, owner: true },
  { feature: 'Kelola Stok Menu Habis (Sold Out Real-Time)', pelanggan: false, kasir: true, dapur: true, kurir: false, owner: true },
  { feature: 'Dispatch Pengantaran Kurir Lokal (Maps & Status)', pelanggan: false, kasir: false, dapur: false, kurir: true, owner: true },
  { feature: 'Update Titik Lokasi & Sisa Adonan Mobil OTR', pelanggan: false, kasir: false, dapur: false, kurir: true, owner: true },
  { feature: 'Analitik Omzet, Tutup Darurat Outlet, HPP & CSV', pelanggan: false, kasir: false, dapur: false, kurir: false, owner: true }
];

const ROLE_MODULES = {
  pelanggan: [
    { id: 'overview', label: '🏠 Ringkasan & Stempel 5×' },
    { id: 'ticket', label: '🎫 Tiket QR & Live Tracker' },
    { id: 'history', label: '♥ Favorit & Riwayat Order' },
    { id: 'permissions', label: '🔐 Hak Akses Role Member' }
  ],
  kasir: [
    { id: 'verify', label: '🧾 Verifikasi QR & Bayar' },
    { id: 'pos', label: '⚡ Kasir Walk-In (POS)' },
    { id: 'stock', label: '📦 Kontrol Stok 22 Menu' },
    { id: 'permissions', label: '🔐 Hak Akses Role Kasir' }
  ],
  dapur: [
    { id: 'kanban', label: '🔥 Layar KDS Oven (Kanban)' },
    { id: 'oven', label: '⏱ Beban & Kapasitas Oven' },
    { id: 'stock', label: '📦 Stok Bahan & Menu' },
    { id: 'permissions', label: '🔐 Hak Akses Role Dapur' }
  ],
  kurir: [
    { id: 'delivery', label: '🛵 Antrean Pengantaran' },
    { id: 'otr', label: '🚐 Radar & Jadwal Mobil OTR' },
    { id: 'zones', label: '🗺️ Zona & Tarif Ongkir Krian' },
    { id: 'permissions', label: '🔐 Hak Akses Role Kurir OTR' }
  ],
  owner: [
    { id: 'analytics', label: '📊 Analitik Omzet & Laporan' },
    { id: 'controls', label: '🎛️ Kontrol Outlet & Stok' },
    { id: 'hpp', label: '🧮 Kalkulator HPP & Margin' },
    { id: 'permissions', label: '🔐 Matriks RBAC 5 Role' }
  ]
};

function selectDemoLoginRole(roleKey, showAutofillBadges = true) {
  const role = DEMO_ROLES[roleKey] || DEMO_ROLES.dapur;
  state.selectedLoginRole = role.key;
  for (const card of document.querySelectorAll('[data-demo-role]')) {
    card.classList.toggle('is-selected', card.dataset.demoRole === role.key);
  }
  const emailEl = document.getElementById('login-email');
  const passEl = document.getElementById('login-password');
  const submitBtn = document.getElementById('login-submit-btn');
  const badgeE = document.getElementById('autofill-email-badge');
  const badgeP = document.getElementById('autofill-pass-badge');
  const errEl = document.getElementById('login-error-msg');
  if (emailEl) emailEl.value = role.email;
  if (passEl) passEl.value = role.pass;
  if (submitBtn) submitBtn.textContent = `Masuk sebagai ${role.shortLabel} →`;
  if (badgeE) badgeE.hidden = !showAutofillBadges;
  if (badgeP) badgeP.hidden = !showAutofillBadges;
  if (errEl) errEl.textContent = '';
}

function openDemoLoginModal(preferredRole = null) {
  selectDemoLoginRole(preferredRole || state.currentRole || 'dapur', true);
  document.getElementById('login-dialog')?.showModal();
}

function switchActiveDemoRole(roleKey) {
  if (!DEMO_ROLES[roleKey]) return;
  state.currentRole = roleKey;
  state.activeWorkspaceTab = ROLE_MODULES[roleKey][0].id;
  safeStorageSet(STORAGE_KEYS.role, state.currentRole);
  updateRoleHeaderAndBar();
  renderWorkspaceContent();
}

function updateRoleHeaderAndBar() {
  const headerLabel = document.getElementById('header-role-label');
  const roleBar = document.getElementById('role-active-bar');
  const barBadge = document.getElementById('role-bar-badge');
  const barDesc = document.getElementById('role-bar-desc');

  if (!state.currentRole || !DEMO_ROLES[state.currentRole]) {
    if (headerLabel) headerLabel.textContent = 'Demo Role';
    if (roleBar) roleBar.hidden = true;
    return;
  }
  const role = DEMO_ROLES[state.currentRole];
  if (headerLabel) headerLabel.textContent = `● ${role.shortLabel}`;
  if (roleBar) roleBar.hidden = false;
  if (barBadge) barBadge.textContent = role.label;
  if (barDesc) barDesc.textContent = role.desc;
}

function advanceKdsTicketStep(ticketNo, resetToZero = false) {
  const ticket = state.kdsTickets.find((t) => t.ticketNo === ticketNo);
  if (!ticket) return;
  ticket.step = resetToZero ? 0 : Math.min(3, (ticket.step || 0) + 1);
  if (ticket.step >= 3 && state.queueLoyang > 0) state.queueLoyang = Math.max(0, state.queueLoyang - 1);
  if (state.activeTicket && state.activeTicket.ticketNo === ticketNo) {
    state.activeTicket.step = ticket.step;
    safeStorageSet(STORAGE_KEYS.ticket, state.activeTicket);
    renderActiveTicketUI();
  }
  saveOpsState();
  renderQueueAndSlots();
  renderWorkspaceContent();
}

function toggleMenuStock(menuId) {
  const idx = state.soldOutIds.indexOf(menuId);
  if (idx === -1) state.soldOutIds.push(menuId);
  else state.soldOutIds.splice(idx, 1);
  saveOpsState();
  renderMenu();
  renderWorkspaceContent();
}

function exportOwnerDailyCsv() {
  const rows = [['Tiket', 'Pemesan', 'Metode', 'Pembayaran', 'Status Dapur', 'Total (IDR)', 'Rincian Menu']];
  for (const t of state.kdsTickets) {
    rows.push([t.ticketNo, t.customerName, t.method, t.payment, KDS_STEP_LABELS[t.step] || 'Aktif', String(t.total), t.items.map((i) => `${i.qty}x ${i.name}`).join('; ')]);
  }
  const csv = rows.map((r) => r.map((c) => `"${String(c).replaceAll('"', '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `laporan-bunds-pizza-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderStockGridHtml() {
  return `<div class="stock-grid-2">${MENU_ITEMS.map((m) => {
    const isOut = state.soldOutIds.includes(m.id);
    return `
      <div class="stock-item-row">
        <span><strong>${escapeHtml(m.name)}</strong><br><small style="color:var(--ink-muted)">${escapeHtml(m.category.toUpperCase())} · ${formatRupiah(m.price)}</small></span>
        <button type="button" class="stock-toggle-btn ${isOut ? 'is-out' : 'is-available'}" data-toggle-stock="${m.id}">
          ${isOut ? 'Habis (Aktifkan)' : 'Tersedia ✓'}
        </button>
      </div>
    `;
  }).join('')}</div>`;
}

function renderRolePermissionTabHtml(roleKey) {
  const role = DEMO_ROLES[roleKey];
  const allowed = RBAC_MATRIX.filter((r) => r[roleKey]);
  const denied = RBAC_MATRIX.filter((r) => !r[roleKey]);
  const roleKeys = ['pelanggan', 'kasir', 'dapur', 'kurir', 'owner'];

  return `
    <div class="rbac-grid">
      <section class="rbac-card">
        <h3>✅ Fitur yang Boleh Diakses — ${escapeHtml(role.label)} (${allowed.length})</h3>
        <ul class="rbac-list">
          ${allowed.map((r) => `<li class="is-allowed"><span>✅</span><span>${escapeHtml(r.feature)}</span></li>`).join('')}
        </ul>
      </section>
      <section class="rbac-card">
        <h3>🔒 Fitur Terbatas / Diblokir untuk Role Ini (${denied.length})</h3>
        ${denied.length ? `<ul class="rbac-list">${denied.map((r) => `<li class="is-denied"><span>🔒</span><span>${escapeHtml(r.feature)}</span></li>`).join('')}</ul>` : '<p class="dialog-desc"><strong>Akses Penuh (Superadmin UMKM):</strong> Owner memiliki hak kontrol atas seluruh modul operasional, stok, antrean, OTR, dan keuangan.</p>'}
      </section>
    </div>

    <section class="portal-card">
      <h2>📋 Matriks Perbandingan Hak Akses 5 Role (RBAC)</h2>
      <p class="dialog-desc">Kolom bertanda merah menunjukkan hak akses role yang sedang aktif saat ini. Klik tombol pindah cepat di sidebar untuk mencoba role lain.</p>
      <div class="table-scroll">
        <table class="rbac-matrix-table">
          <thead>
            <tr>
              <th>Modul / Fitur Sistem</th>
              ${roleKeys.map((k) => `<th class="${k === roleKey ? 'is-current-col' : ''}">${escapeHtml(DEMO_ROLES[k].shortLabel)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${RBAC_MATRIX.map((row) => `
              <tr>
                <td>${escapeHtml(row.feature)}</td>
                ${roleKeys.map((k) => `<td class="${k === roleKey ? 'is-current-col' : ''}">${row[k] ? '✅' : '—'}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function getModuleBadgeCount(roleKey, modId) {
  if (modId === 'kanban' || modId === 'verify') return String(state.kdsTickets.length);
  if (modId === 'delivery') return String(state.kdsTickets.filter((t) => t.method.includes('Kurir')).length);
  if (modId === 'stock' || modId === 'controls') return state.soldOutIds.length ? `${state.soldOutIds.length} habis` : '22 ok';
  if (modId === 'overview' && roleKey === 'pelanggan') return `${state.stamps}/5`;
  if (modId === 'permissions') return `${RBAC_MATRIX.filter((r) => r[roleKey]).length}/10`;
  return '';
}

function renderWorkspaceContent() {
  const roleKey = state.currentRole;
  const body = document.getElementById('workspace-body');
  if (!body || !roleKey || !DEMO_ROLES[roleKey]) return;

  const role = DEMO_ROLES[roleKey];
  const modules = ROLE_MODULES[roleKey] || [];
  if (!modules.some((m) => m.id === state.activeWorkspaceTab)) {
    state.activeWorkspaceTab = modules[0]?.id || 'permissions';
  }
  const activeTab = state.activeWorkspaceTab;
  const activeMod = modules.find((m) => m.id === activeTab) || modules[0];

  // Update Sidebar & Topbar metadata
  const allowedCount = RBAC_MATRIX.filter((r) => r[roleKey]).length;
  const eyebrow = document.getElementById('ws-role-eyebrow');
  const sideBadge = document.getElementById('ws-sidebar-role-badge');
  const sideName = document.getElementById('ws-sidebar-role-name');
  const sideEmail = document.getElementById('ws-sidebar-role-email');
  const titleEl = document.getElementById('workspace-title');
  const subEl = document.getElementById('ws-topbar-sub');
  const permEl = document.getElementById('ws-perm-summary');

  if (eyebrow) eyebrow.textContent = 'Portal Operasional Full-Screen';
  if (sideBadge) sideBadge.textContent = role.shortLabel;
  if (sideName) sideName.textContent = role.label;
  if (sideEmail) sideEmail.textContent = role.email;
  if (titleEl) titleEl.textContent = `${role.label} — ${activeMod.label.replace(/^[^\w]+/, '')}`;
  if (subEl) subEl.textContent = role.desc;
  if (permEl) permEl.textContent = `Hak Akses: ${allowedCount}/10 Fitur Aktif`;

  // Render Sidebar Navigation & Mobile Horizontal Tabs
  const sideNav = document.getElementById('ws-sidebar-nav');
  const mobileTabs = document.getElementById('ws-mobile-tabs');
  if (sideNav) {
    sideNav.innerHTML = modules.map((m) => {
      const badge = getModuleBadgeCount(roleKey, m.id);
      return `
        <button type="button" class="portal-nav-btn ${m.id === activeTab ? 'is-active' : ''}" data-ws-tab="${m.id}">
          <span>${escapeHtml(m.label)}</span>
          ${badge ? `<span class="portal-nav-badge">${escapeHtml(badge)}</span>` : ''}
        </button>
      `;
    }).join('');
    for (const btn of sideNav.querySelectorAll('[data-ws-tab]')) {
      btn.addEventListener('click', () => { state.activeWorkspaceTab = btn.dataset.wsTab; renderWorkspaceContent(); });
    }
  }
  if (mobileTabs) {
    mobileTabs.innerHTML = modules.map((m) => `<button type="button" class="portal-mtab ${m.id === activeTab ? 'is-active' : ''}" data-ws-tab="${m.id}">${escapeHtml(m.label)}</button>`).join('');
    for (const btn of mobileTabs.querySelectorAll('[data-ws-tab]')) {
      btn.addEventListener('click', () => { state.activeWorkspaceTab = btn.dataset.wsTab; renderWorkspaceContent(); });
    }
  }

  // Render Quick 5-Role Switcher in Sidebar
  const quickRoles = document.getElementById('ws-quick-roles');
  if (quickRoles) {
    quickRoles.innerHTML = Object.values(DEMO_ROLES).map((r) => `<button type="button" class="portal-qrole-btn ${r.key === roleKey ? 'is-active' : ''}" data-quick-role="${r.key}">${escapeHtml(r.shortLabel)}</button>`).join('');
    for (const btn of quickRoles.querySelectorAll('[data-quick-role]')) {
      btn.addEventListener('click', () => switchActiveDemoRole(btn.dataset.quickRole));
    }
  }

  const mobileRoleStripHtml = `
    <div class="portal-mobile-roles" aria-label="Pindah cepat role demo">
      <strong style="font-size:0.74rem;margin-right:0.25rem;">Pindah Role:</strong>
      ${Object.values(DEMO_ROLES).map((r) => `<button type="button" class="portal-qrole-btn ${r.key === roleKey ? 'is-active' : ''}" data-mobile-quick-role="${r.key}">${escapeHtml(r.shortLabel)}</button>`).join('')}
    </div>
  `;

  // Shared Permissions Tab across all 5 roles
  if (activeTab === 'permissions') {
    body.innerHTML = mobileRoleStripHtml + renderRolePermissionTabHtml(roleKey);
    for (const btn of body.querySelectorAll('[data-mobile-quick-role]')) btn.addEventListener('click', () => switchActiveDemoRole(btn.dataset.mobileQuickRole));
    return;
  }

  // -------------------- ROLE 1: PELANGGAN (MEMBER) --------------------
  if (roleKey === 'pelanggan') {
    const favItems = MENU_ITEMS.filter((m) => state.favorites.includes(m.id));
    if (activeTab === 'overview') {
      body.innerHTML = mobileRoleStripHtml + `
        <div class="ws-kpi-grid">
          <div class="ws-kpi"><span>Stempel Loyalitas</span><strong class="tabular">${state.stamps} / 5</strong><small>${state.stamps >= 5 ? 'Siap Klaim Gratis!' : `${5 - state.stamps} pesanan online lagi`}</small></div>
          <div class="ws-kpi"><span>Tiket Antrean Aktif</span><strong>${state.activeTicket ? escapeHtml(state.activeTicket.ticketNo) : 'Belum Ada'}</strong><small>${state.activeTicket ? escapeHtml(KDS_STEP_LABELS[state.activeTicket.step]) : 'Kunci slot di toko'}</small></div>
          <div class="ws-kpi"><span>Menu Favorit</span><strong class="tabular">${favItems.length} Menu</strong><small>Tersimpan di PWA</small></div>
          <div class="ws-kpi"><span>Riwayat Pesanan</span><strong class="tabular">${state.orders.length} Transaksi</strong><small>Bisa pesan ulang 1 klik</small></div>
        </div>
        <div class="portal-grid-2">
          <section class="portal-card">
            <h2>🎁 Kartu Stempel Member (5× Online Gratis Mam Salad / Sinom)</h2>
            <div class="sc-loyalty-card">
              <div class="sc-loyalty-head"><strong>Progres Stempel Digitalmu</strong><span class="tabular">${state.stamps}/5 Stempel</span></div>
              <div class="sc-stamps-row">${[1, 2, 3, 4, 5].map((n) => `<div class="sc-stamp-circle ${n <= state.stamps ? 'is-filled' : ''}">${n <= state.stamps ? '✓' : n}</div>`).join('')}</div>
            </div>
            <div class="owner-action-row">
              <button type="button" class="btn btn-primary btn-sm" id="ws-claim-stamp-btn" ${state.stamps < 5 ? 'disabled' : ''}>${state.stamps >= 5 ? '🎁 Klaim Mam Salad Cup Gratis!' : `Butuh ${5 - state.stamps} Stempel Lagi`}</button>
              <button type="button" class="btn btn-secondary btn-sm" id="ws-back-shop-btn">Pesan Menu di Toko &rarr;</button>
            </div>
          </section>
          <section class="portal-card">
            <h2>🏷️ Voucher Aktif Khusus Member Web PWA</h2>
            <div class="stock-item-row"><span><strong>DUETSEGAR</strong> · Hemat Rp8.000 (Pizza + Mam Salad)</span><button type="button" class="btn-chip-sm" data-ws-voucher="DUETSEGAR">Pakai</button></div>
            <div class="stock-item-row"><span><strong>RAMERAME10</strong> · Diskon 10% (Min. Rp120rb)</span><button type="button" class="btn-chip-sm" data-ws-voucher="RAMERAME10">Pakai</button></div>
            <div class="stock-item-row"><span><strong>AMBILHEMAT</strong> · Hemat Rp5.000 (Ambil Ruko A3)</span><button type="button" class="btn-chip-sm" data-ws-voucher="AMBILHEMAT">Pakai</button></div>
          </section>
        </div>
      `;
      body.querySelector('#ws-claim-stamp-btn')?.addEventListener('click', () => { claimLoyaltyReward(); document.getElementById('workspace-dialog')?.close(); });
      body.querySelector('#ws-back-shop-btn')?.addEventListener('click', () => { document.getElementById('workspace-dialog')?.close(); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }); });
      for (const b of body.querySelectorAll('[data-ws-voucher]')) {
        b.addEventListener('click', () => {
          state.appliedVoucher = b.dataset.wsVoucher;
          const vi = document.getElementById('voucher-input');
          if (vi) vi.value = state.appliedVoucher;
          syncCartUI();
          b.textContent = 'Aktif ✓';
        });
      }
    } else if (activeTab === 'ticket') {
      const t = state.activeTicket;
      body.innerHTML = mobileRoleStripHtml + (t ? `
        <div class="portal-grid-2">
          <section class="portal-card">
            <h2>🎫 Status Live Tiket ${escapeHtml(t.ticketNo)}</h2>
            <p class="dialog-desc">${escapeHtml(t.method)} · Slot ${escapeHtml(t.slotLabel)} · Siap ~${escapeHtml(t.readyClock)} WIB</p>
            <ol class="ticket-tracker">
              ${KDS_STEP_LABELS.map((lbl, idx) => `<li class="${t.step >= 3 ? (idx === 3 ? 'is-ready-final' : 'is-done') : (idx < t.step ? 'is-done' : (idx === t.step ? 'is-active' : ''))}"><span class="step-num">${idx + 1}</span><div><strong>${idx + 1}. ${escapeHtml(lbl)}</strong></div></li>`).join('')}
            </ol>
            <div class="owner-action-row">
              <button type="button" class="btn btn-primary btn-sm" id="ws-ticket-wa">Kirim Konfirmasi WA</button>
              <button type="button" class="btn btn-secondary btn-sm" id="ws-ticket-print">Cetak Struk 80mm</button>
            </div>
          </section>
          <section class="portal-card" style="align-items:center;text-align:center;">
            <h2>Kode QR Pengambilan Tanpa Antre</h2>
            <div class="qr-svg-wrap">${generateTicketQrSvg(`${t.ticketNo}|${t.customerName}|${t.total}`)}</div>
            <p class="qr-caption"><strong>Tunjukkan QR ini di Kasir Ruko Mandiri A3</strong></p>
            <p class="qr-meta">${escapeHtml(t.customerName)} · ${formatRupiah(t.total)} (${escapeHtml(t.payment)})</p>
          </section>
        </div>
      ` : `
        <section class="portal-card">
          <h2>🎫 Belum Ada Tiket Antrean Aktif</h2>
          <p class="dialog-desc">Kunci pesanan online dari halaman toko untuk mendapatkan nomor tiket <code>#BP-xxx</code> dan QR Pickup tanpa antre.</p>
          <div><button type="button" class="btn btn-primary btn-sm" id="ws-go-order">Kunci Antrean Sekarang &rarr;</button></div>
        </section>
      `);
      body.querySelector('#ws-ticket-wa')?.addEventListener('click', () => window.open(`https://wa.me/${STORE_WA_NUMBER}?text=${encodeURIComponent(buildTicketWhatsAppText(t))}`, '_blank', 'noopener,noreferrer'));
      body.querySelector('#ws-ticket-print')?.addEventListener('click', () => printThermalReceipt(t));
      body.querySelector('#ws-go-order')?.addEventListener('click', () => { document.getElementById('workspace-dialog')?.close(); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }); });
    } else {
      body.innerHTML = mobileRoleStripHtml + `
        <div class="portal-grid-2">
          <section class="portal-card">
            <h2>♥ Menu Favorit Tersimpan (${favItems.length})</h2>
            ${favItems.length ? favItems.map((m) => `<div class="stock-item-row"><span><strong>${escapeHtml(m.name)}</strong> · ${formatRupiah(m.price)}</span><button type="button" class="btn-chip-sm" data-ws-quick-add="${m.id}">+ Keranjang</button></div>`).join('') : '<p class="dialog-desc">Belum ada favorit. Klik ikon ♡ pada kartu menu di halaman utama.</p>'}
          </section>
          <section class="portal-card">
            <h2>📜 Riwayat Pesanan (${state.orders.length})</h2>
            ${state.orders.length ? state.orders.map((o) => `
              <div class="kds-card step-3">
                <div class="kds-card-top"><strong>${escapeHtml(o.orderNo)}</strong><span class="otr-pill">${escapeHtml(o.slotLabel)}</span></div>
                <p class="kds-items">${o.items.map((i) => `${i.qty}× ${escapeHtml(i.name)}`).join(' · ')} — <strong>${formatRupiah(o.total)}</strong></p>
                <div class="kds-card-foot"><small>${escapeHtml(o.date)}</small><button type="button" class="btn-chip-sm" data-ws-reorder="${escapeHtml(o.orderNo)}">Pesan Ulang 1-Klik</button></div>
              </div>
            `).join('') : '<p class="dialog-desc">Belum ada riwayat pesanan tersimpan di perangkat ini.</p>'}
          </section>
        </div>
      `;
      for (const b of body.querySelectorAll('[data-ws-quick-add]')) b.addEventListener('click', () => { const item = MENU_ITEMS.find((m) => m.id === b.dataset.wsQuickAdd); if (item) { addToCart({ id: item.id, name: item.name, unitPrice: item.price, qty: 1 }); b.textContent = 'Ditambah ✓'; } });
      for (const b of body.querySelectorAll('[data-ws-reorder]')) b.addEventListener('click', () => { const ord = state.orders.find((o) => o.orderNo === b.dataset.wsReorder); if (ord) { for (const it of ord.items) addToCart(it); document.getElementById('workspace-dialog')?.close(); document.getElementById('cart-dialog')?.showModal(); } });
    }
    for (const btn of body.querySelectorAll('[data-mobile-quick-role]')) btn.addEventListener('click', () => switchActiveDemoRole(btn.dataset.mobileQuickRole));
    return;
  }

  // -------------------- ROLE 2: KASIR OUTLET (POS) --------------------
  if (roleKey === 'kasir') {
    const paidCount = state.kdsTickets.filter((t) => t.paid).length;
    if (activeTab === 'verify') {
      const q = state.kasirSearch.trim().toLowerCase();
      const filtered = q ? state.kdsTickets.filter((t) => `${t.ticketNo} ${t.customerName}`.toLowerCase().includes(q)) : state.kdsTickets;
      body.innerHTML = mobileRoleStripHtml + `
        <div class="ws-kpi-grid">
          <div class="ws-kpi"><span>Total Tiket Aktif</span><strong class="tabular">${state.kdsTickets.length}</strong><small>Online PWA &amp; Walk-In</small></div>
          <div class="ws-kpi"><span>Sudah Lunas</span><strong class="tabular">${paidCount} / ${state.kdsTickets.length}</strong><small>Siap serah terima QR</small></div>
          <div class="ws-kpi"><span>Siap Diambil Kasir</span><strong class="tabular">${state.kdsTickets.filter((t) => t.step >= 3).length}</strong><small>Update dari Dapur KDS</small></div>
        </div>
        <section class="portal-card">
          <h2>🧾 Verifikasi Nomor Tiket QR &amp; Pembayaran</h2>
          <div class="form-field"><label for="kasir-search-input">Cari / Scan Nomor Tiket atau Nama Pemesan</label><input type="text" id="kasir-search-input" value="${escapeHtml(state.kasirSearch)}" placeholder="Ketik #BP-046 atau nama pelanggan..."></div>
          <div class="portal-grid-2">
            ${filtered.length ? filtered.map((t) => `
              <article class="kds-card step-${t.step}">
                <div class="kds-card-top"><strong>${escapeHtml(t.ticketNo)} · ${escapeHtml(t.customerName)}</strong><span class="otr-pill">${t.paid ? 'LUNAS ✓' : 'BELUM BAYAR'}</span></div>
                <p class="kds-items">${t.items.map((i) => `${i.qty}× ${escapeHtml(i.name)}`).join(' · ')}</p>
                <p class="kds-items"><strong>${formatRupiah(t.total)}</strong> · ${escapeHtml(t.payment)} · ${escapeHtml(t.method)}</p>
                <div class="kds-card-foot">
                  <small>Dapur: <strong>${escapeHtml(KDS_STEP_LABELS[t.step])}</strong></small>
                  <div class="order-foot-btns">
                    <button type="button" class="btn-chip-sm" data-kasir-paid="${escapeHtml(t.ticketNo)}">${t.paid ? 'Tandai Belum' : 'Konfirmasi Lunas'}</button>
                    <button type="button" class="btn-chip-ghost" data-kasir-print="${escapeHtml(t.ticketNo)}">🖨️ Struk 80mm</button>
                  </div>
                </div>
              </article>
            `).join('') : '<p class="dialog-desc">Tidak ada tiket yang cocok dengan pencarian.</p>'}
          </div>
        </section>
      `;
      body.querySelector('#kasir-search-input')?.addEventListener('input', (e) => { state.kasirSearch = e.target.value; renderWorkspaceContent(); body.querySelector('#kasir-search-input')?.focus(); });
      for (const b of body.querySelectorAll('[data-kasir-paid]')) b.addEventListener('click', () => { const t = state.kdsTickets.find((x) => x.ticketNo === b.dataset.kasirPaid); if (t) { t.paid = !t.paid; saveOpsState(); renderWorkspaceContent(); } });
      for (const b of body.querySelectorAll('[data-kasir-print]')) b.addEventListener('click', () => { const t = state.kdsTickets.find((x) => x.ticketNo === b.dataset.kasirPrint); if (t) printThermalReceipt(t); });
    } else if (activeTab === 'pos') {
      const draftTotal = state.posDraft.reduce((s, i) => s + i.unitPrice * i.qty, 0);
      body.innerHTML = mobileRoleStripHtml + `
        <div class="ws-cols">
          <section class="portal-card">
            <h2>⚡ Pilih Menu Cepat Walk-In (Klik untuk Tambah)</h2>
            <div class="pos-menu-grid">
              ${MENU_ITEMS.filter((m) => !state.soldOutIds.includes(m.id)).slice(0, 12).map((m) => `
                <button type="button" class="pos-tile" data-pos-add="${m.id}">
                  <strong>${escapeHtml(m.name)}</strong>
                  <span>${formatRupiah(m.price)}</span>
                </button>
              `).join('')}
            </div>
          </section>
          <section class="portal-card">
            <h2>🧾 Struk Walk-In Aktif</h2>
            ${state.posDraft.length ? state.posDraft.map((d, idx) => `
              <div class="stock-item-row">
                <span><strong>${d.qty}× ${escapeHtml(d.name)}</strong><br><small>${formatRupiah(d.unitPrice * d.qty)}</small></span>
                <button type="button" class="btn-chip-ghost" data-pos-rem="${idx}">&minus;</button>
              </div>
            `).join('') : '<p class="dialog-desc">Klik menu di samping untuk menyusun pesanan Walk-In pelanggan di kasir.</p>'}
            <form id="kasir-walkin-form" class="sc-form">
              <div class="form-field"><label for="walkin-name">Nama Pembeli Walk-In *</label><input type="text" id="walkin-name" required placeholder="Mis. Ibu Siti (Walk-In)"></div>
              <div class="sc-total-row"><span>Total Bayar</span><strong class="tabular">${formatRupiah(draftTotal)}</strong></div>
              <button type="submit" class="btn btn-primary btn-full" ${state.posDraft.length ? '' : 'disabled'}>Masukkan ke Dapur KDS &amp; Terbitkan Tiket</button>
            </form>
          </section>
        </div>
      `;
      for (const b of body.querySelectorAll('[data-pos-add]')) {
        b.addEventListener('click', () => {
          const m = MENU_ITEMS.find((x) => x.id === b.dataset.posAdd);
          if (!m) return;
          const ex = state.posDraft.find((d) => d.id === m.id);
          if (ex) ex.qty += 1;
          else state.posDraft.push({ id: m.id, name: m.name, unitPrice: m.price, qty: 1, details: 'Walk-In Outlet' });
          renderWorkspaceContent();
        });
      }
      for (const b of body.querySelectorAll('[data-pos-rem]')) {
        b.addEventListener('click', () => {
          const idx = Number(b.dataset.posRem);
          if (state.posDraft[idx].qty > 1) state.posDraft[idx].qty -= 1;
          else state.posDraft.splice(idx, 1);
          renderWorkspaceContent();
        });
      }
      body.querySelector('#kasir-walkin-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = body.querySelector('#walkin-name').value.trim();
        if (!name || !state.posDraft.length) return;
        const ticketNo = `#BP-${String(48 + state.kdsTickets.length).padStart(3, '0')}`;
        const readyEpoch = Date.now() + 20 * 60000;
        const total = state.posDraft.reduce((s, i) => s + i.unitPrice * i.qty, 0);
        state.kdsTickets.unshift({ ticketNo, customerName: `${name} (Walk-In)`, method: 'Walk-In Kasir Ruko A3', payment: 'Tunai Kasir', paid: true, slotLabel: 'Walk-In', readyClock: formatClockFromEpoch(readyEpoch), readyEpoch, estimatedMins: 20, step: 1, subtotal: total, discount: 0, voucherCode: '', total, items: [...state.posDraft] });
        state.queueLoyang = Math.min(12, state.queueLoyang + 1);
        state.posDraft = [];
        saveOpsState();
        renderQueueAndSlots();
        state.activeWorkspaceTab = 'verify';
        renderWorkspaceContent();
      });
    } else {
      body.innerHTML = mobileRoleStripHtml + `
        <section class="portal-card">
          <h2>📦 Manajemen Stok 22 Menu Real-Time (Sinkron ke Halaman Pelanggan)</h2>
          <p class="dialog-desc">Menandai menu <strong>Habis</strong> langsung mengunci tombol pesan di katalog pelanggan dan menyarankan menu pengganti.</p>
          ${renderStockGridHtml()}
        </section>
      `;
      for (const b of body.querySelectorAll('[data-toggle-stock]')) b.addEventListener('click', () => toggleMenuStock(b.dataset.toggleStock));
    }
    for (const btn of body.querySelectorAll('[data-mobile-quick-role]')) btn.addEventListener('click', () => switchActiveDemoRole(btn.dataset.mobileQuickRole));
    return;
  }

  // -------------------- ROLE 3: DAPUR (KDS OVEN) --------------------
  if (roleKey === 'dapur') {
    const colQueued = state.kdsTickets.filter((t) => t.step <= 1);
    const colBaking = state.kdsTickets.filter((t) => t.step === 2);
    const colReady = state.kdsTickets.filter((t) => t.step >= 3);

    const renderKdsColumnCard = (t) => `
      <article class="kds-card step-${t.step}">
        <div class="kds-card-top"><strong>${escapeHtml(t.ticketNo)} · ${escapeHtml(t.customerName)}</strong><span class="otr-pill">${escapeHtml(t.readyClock)} WIB</span></div>
        <p class="kds-items">${t.items.map((i) => `${i.qty}× ${escapeHtml(i.name)}${i.details ? ` (${escapeHtml(i.details)})` : ''}`).join('<br>')}</p>
        <div class="kds-card-foot">
          <small>${escapeHtml(t.method)}</small>
          ${t.step < 3
            ? `<button type="button" class="btn-chip-sm" data-kds-advance="${escapeHtml(t.ticketNo)}">→ ${escapeHtml(KDS_STEP_LABELS[t.step + 1])}</button>`
            : `<button type="button" class="btn-chip-ghost" data-kds-reset="${escapeHtml(t.ticketNo)}">Ulang Demo</button>`}
        </div>
      </article>
    `;

    if (activeTab === 'kanban') {
      body.innerHTML = mobileRoleStripHtml + `
        <div class="ws-kpi-grid">
          <div class="ws-kpi"><span>Antrean Oven Live</span><strong class="tabular">${state.queueLoyang} Loyang</strong><small>Kapasitas 3 loyang/batch</small></div>
          <div class="ws-kpi"><span>Masuk &amp; Antre Oven</span><strong class="tabular">${colQueued.length} Tiket</strong><small>Menunggu giliran oven</small></div>
          <div class="ws-kpi"><span>Sedang Dipanggang 🔥</span><strong class="tabular">${colBaking.length} Tiket</strong><small>Di dalam oven 24 cm</small></div>
          <div class="ws-kpi"><span>Siap Diambil ✓</span><strong class="tabular">${colReady.length} Tiket</strong><small>Siap serah terima kasir</small></div>
        </div>
        <div class="kds-kanban-3">
          <section class="kds-col">
            <div class="kds-col-head"><span>1. Masuk &amp; Antre Oven</span><span class="portal-nav-badge">${colQueued.length}</span></div>
            ${colQueued.length ? colQueued.map(renderKdsColumnCard).join('') : '<p class="dialog-desc">Tidak ada antrean menunggu.</p>'}
          </section>
          <section class="kds-col">
            <div class="kds-col-head"><span>2. Sedang Dipanggang 🔥</span><span class="portal-nav-badge">${colBaking.length}</span></div>
            ${colBaking.length ? colBaking.map(renderKdsColumnCard).join('') : '<p class="dialog-desc">Oven sedang kosong.</p>'}
          </section>
          <section class="kds-col">
            <div class="kds-col-head"><span>3. Siap Diambil ✓</span><span class="portal-nav-badge">${colReady.length}</span></div>
            ${colReady.length ? colReady.map(renderKdsColumnCard).join('') : '<p class="dialog-desc">Belum ada pesanan selesai.</p>'}
          </section>
        </div>
      `;
      for (const b of body.querySelectorAll('[data-kds-advance]')) b.addEventListener('click', () => advanceKdsTicketStep(b.dataset.kdsAdvance, false));
      for (const b of body.querySelectorAll('[data-kds-reset]')) b.addEventListener('click', () => advanceKdsTicketStep(b.dataset.kdsReset, true));
    } else if (activeTab === 'oven') {
      const eta = calculateDynamicETA();
      body.innerHTML = mobileRoleStripHtml + `
        <section class="portal-card">
          <h2>⏱ Kontrol Beban Antrean Oven Real-Time</h2>
          <p class="dialog-desc">Setiap perubahan jumlah loyang di sini langsung mengubah estimasi waktu matang di halaman utama pelanggan &amp; Sticky Cart secara real-time.</p>
          <div class="queue-live-box">
            <div class="oven-progress-labels">
              <span>Beban Oven Saat Ini: <strong>${state.queueLoyang} / 12 Loyang</strong></span>
              <span class="tabular">Estimasi Pelanggan Baru: <strong>±${eta.kitchenMins} Menit (Siap ~${eta.readyClock} WIB)</strong></span>
            </div>
            <progress class="oven-progress ${state.queueLoyang <= 3 ? 'is-sepi' : (state.queueLoyang >= 8 ? 'is-ramai' : '')}" max="12" value="${state.queueLoyang}"></progress>
          </div>
          <div class="owner-action-row">
            <button type="button" class="btn btn-secondary btn-sm" id="kds-dec-oven">&minus; 1 Loyang</button>
            <button type="button" class="btn btn-primary btn-sm" id="kds-inc-oven">+ 1 Loyang</button>
            <button type="button" class="btn-chip-ghost" data-kds-preset="2">Preset Sepi (2)</button>
            <button type="button" class="btn-chip-ghost" data-kds-preset="5">Preset Normal (5)</button>
            <button type="button" class="btn-chip-ghost" data-kds-preset="10">Preset Ramai Sore (10)</button>
          </div>
        </section>
      `;
      body.querySelector('#kds-dec-oven')?.addEventListener('click', () => { state.queueLoyang = Math.max(0, state.queueLoyang - 1); saveOpsState(); renderQueueAndSlots(); renderWorkspaceContent(); });
      body.querySelector('#kds-inc-oven')?.addEventListener('click', () => { state.queueLoyang = Math.min(12, state.queueLoyang + 1); saveOpsState(); renderQueueAndSlots(); renderWorkspaceContent(); });
      for (const b of body.querySelectorAll('[data-kds-preset]')) b.addEventListener('click', () => { state.queueLoyang = Number(b.dataset.kdsPreset); saveOpsState(); renderQueueAndSlots(); renderWorkspaceContent(); });
    } else {
      body.innerHTML = mobileRoleStripHtml + `
        <section class="portal-card">
          <h2>📦 Kontrol Stok Bahan &amp; Menu Dapur (22 Menu)</h2>
          <p class="dialog-desc">Jika topping atau adonan varian tertentu habis, langsung matikan di sini agar pelanggan tidak memesannya.</p>
          ${renderStockGridHtml()}
        </section>
      `;
      for (const b of body.querySelectorAll('[data-toggle-stock]')) b.addEventListener('click', () => toggleMenuStock(b.dataset.toggleStock));
    }
    for (const btn of body.querySelectorAll('[data-mobile-quick-role]')) btn.addEventListener('click', () => switchActiveDemoRole(btn.dataset.mobileQuickRole));
    return;
  }

  // -------------------- ROLE 4: KURIR & TIM MOBIL OTR --------------------
  if (roleKey === 'kurir') {
    const deliveries = state.kdsTickets.filter((t) => t.method.includes('Kurir'));
    const curInfo = state.otrSchedules[state.activeOtrDay] || DEFAULT_OTR_SCHEDULES['senin-kamis'];

    if (activeTab === 'delivery') {
      body.innerHTML = mobileRoleStripHtml + `
        <div class="ws-kpi-grid">
          <div class="ws-kpi"><span>Total Antrean Kurir</span><strong class="tabular">${deliveries.length} Order</strong><small>Area Krian – Sidoarjo</small></div>
          <div class="ws-kpi"><span>Sedang Di Jalan</span><strong class="tabular">${deliveries.filter((d) => d.deliveryStatus === 'Di Jalan').length} Order</strong><small>Dalam pengantaran</small></div>
          <div class="ws-kpi"><span>Terkirim Selesai</span><strong class="tabular">${deliveries.filter((d) => d.deliveryStatus === 'Terkirim').length} Order</strong><small>Hari ini</small></div>
          <div class="ws-kpi"><span>Sisa Adonan OTR</span><strong class="tabular">${state.otrDoughLeft} Loyang</strong><small>Sinkron ke halaman utama</small></div>
        </div>
        <section class="portal-card">
          <h2>🛵 Daftar Pengantaran Kurir Lokal</h2>
          <div class="portal-grid-2">
            ${deliveries.length ? deliveries.map((d) => {
              const dStatus = d.deliveryStatus || 'Siap Antar';
              const nextStatus = dStatus === 'Siap Antar' ? 'Di Jalan' : (dStatus === 'Di Jalan' ? 'Terkirim' : 'Siap Antar');
              return `
                <article class="kds-card step-${dStatus === 'Terkirim' ? 3 : (dStatus === 'Di Jalan' ? 2 : 1)}">
                  <div class="kds-card-top"><strong>${escapeHtml(d.ticketNo)} · ${escapeHtml(d.customerName)}</strong><span class="otr-pill">${escapeHtml(dStatus)}</span></div>
                  <p class="kds-items">📍 ${escapeHtml(d.customerAddress || d.zoneLabel || 'Area Krian')}</p>
                  <p class="kds-items">${d.items.map((i) => `${i.qty}× ${escapeHtml(i.name)}`).join(' · ')} — <strong>${formatRupiah(d.total)} (${escapeHtml(d.payment)})</strong></p>
                  <div class="kds-card-foot">
                    <div class="order-foot-btns">
                      <a class="btn-chip-ghost" href="https://maps.google.com/?q=${encodeURIComponent(d.customerAddress || 'Krian Sidoarjo')}" target="_blank" rel="noopener noreferrer">🗺️ Maps</a>
                      <a class="btn-chip-ghost" href="https://wa.me/${STORE_WA_NUMBER}?text=${encodeURIComponent(`Halo ${d.customerName}, pesanan ${d.ticketNo} Bunds Pizza sedang menuju lokasi Anda!`)}" target="_blank" rel="noopener noreferrer">💬 Hubungi</a>
                    </div>
                    <button type="button" class="btn-chip-sm" data-kurir-step="${escapeHtml(d.ticketNo)}" data-next-status="${nextStatus}">Ubah ke: ${nextStatus}</button>
                  </div>
                </article>
              `;
            }).join('') : '<p class="dialog-desc">Belum ada pesanan Kurir Lokal saat ini.</p>'}
          </div>
        </section>
      `;
      for (const b of body.querySelectorAll('[data-kurir-step]')) {
        b.addEventListener('click', () => {
          const d = state.kdsTickets.find((x) => x.ticketNo === b.dataset.kurirStep);
          if (d) { d.deliveryStatus = b.dataset.nextStatus; if (d.deliveryStatus === 'Terkirim') d.step = 3; saveOpsState(); renderWorkspaceContent(); }
        });
      }
    } else if (activeTab === 'otr') {
      body.innerHTML = mobileRoleStripHtml + `
        <div class="portal-grid-2">
          <section class="portal-card">
            <h2>🚐 Editor Jadwal &amp; Sisa Adonan Mobil OTR</h2>
            <form id="ws-otr-form" class="sc-form">
              <div class="form-field"><label for="ws-otr-day">Pilih Hari Jadwal OTR</label><select id="ws-otr-day"><option value="senin-kamis" ${state.activeOtrDay === 'senin-kamis' ? 'selected' : ''}>Senin – Kamis</option><option value="jumat" ${state.activeOtrDay === 'jumat' ? 'selected' : ''}>Jumat</option><option value="sabtu" ${state.activeOtrDay === 'sabtu' ? 'selected' : ''}>Sabtu</option><option value="minggu" ${state.activeOtrDay === 'minggu' ? 'selected' : ''}>Minggu</option></select></div>
              <div class="form-field"><label for="ws-otr-dough">Sisa Adonan Mobil OTR Saat Ini (Loyang)</label><input type="number" id="ws-otr-dough" min="0" max="100" value="${state.otrDoughLeft}"></div>
              <div class="form-field"><label for="ws-otr-spot">Titik Lokasi Mangkal Hari Ini</label><input type="text" id="ws-otr-spot" required value="${escapeHtml(curInfo.spot)}"></div>
              <div class="form-field"><label for="ws-otr-hours">Jam Mangkal</label><input type="text" id="ws-otr-hours" required value="${escapeHtml(curInfo.hours)}"></div>
              <div class="form-field"><label for="ws-otr-status">Info Status / Pengumuman Pelanggan</label><input type="text" id="ws-otr-status" required value="${escapeHtml(curInfo.status)}"></div>
              <button type="submit" class="btn btn-primary btn-full">Simpan &amp; Terbitkan ke Halaman Utama</button>
            </form>
          </section>
          <section class="portal-card">
            <h2>👁️ Pratinjau Langsung di Halaman Pelanggan</h2>
            <div class="otr-schedule-card">
              <div class="otr-head"><h4>${escapeHtml(curInfo.title)}</h4><span class="otr-pill">Sisa ${state.otrDoughLeft} Loyang</span></div>
              <p><strong>Titik Lokasi:</strong> ${escapeHtml(curInfo.spot)}</p>
              <p><strong>Jam Operasional:</strong> ${escapeHtml(curInfo.hours)}</p>
              <span class="otr-schedule-status">${escapeHtml(curInfo.status)}</span>
            </div>
            <p class="dialog-desc">Setiap kali Anda menekan <em>Simpan &amp; Terbitkan</em>, kartu Radar Mobil OTR dan lencana sisa loyang di halaman depan otomatis terbarui seketika.</p>
          </section>
        </div>
      `;
      const daySel = body.querySelector('#ws-otr-day');
      daySel?.addEventListener('change', (e) => { state.activeOtrDay = e.target.value; renderWorkspaceContent(); });
      body.querySelector('#ws-otr-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const dayKey = daySel.value;
        state.otrDoughLeft = Math.max(0, Number(body.querySelector('#ws-otr-dough').value) || 0);
        state.otrSchedules[dayKey] = { ...state.otrSchedules[dayKey], spot: body.querySelector('#ws-otr-spot').value.trim(), hours: body.querySelector('#ws-otr-hours').value.trim(), status: body.querySelector('#ws-otr-status').value.trim() };
        state.activeOtrDay = dayKey;
        saveOpsState();
        renderOtrSchedule();
        renderWorkspaceContent();
      });
    } else {
      body.innerHTML = mobileRoleStripHtml + `
        <section class="portal-card">
          <h2>🗺️ Referensi Zona Pengantaran &amp; Ongkir Lokal Krian – Sidoarjo</h2>
          <div class="table-scroll">
            <table class="compare-table">
              <thead><tr><th>Zona Wilayah</th><th>Estimasi Waktu Kurir</th><th>Tarif Ongkir</th><th>Keterangan Gratis Ongkir</th></tr></thead>
              <tbody>
                ${Object.values(DELIVERY_ZONES).map((z) => `
                  <tr>
                    <td><strong>${escapeHtml(z.label)}</strong></td>
                    <td>+${z.travelMins} menit</td>
                    <td>${z.tbd ? 'Konfirmasi Admin' : formatRupiah(z.fee)}</td>
                    <td>${z.freeThreshold ? `Gratis untuk belanja ≥ ${formatRupiah(z.freeThreshold)}` : 'Tarif flat lokal'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      `;
    }
    for (const btn of body.querySelectorAll('[data-mobile-quick-role]')) btn.addEventListener('click', () => switchActiveDemoRole(btn.dataset.mobileQuickRole));
    return;
  }

  // -------------------- ROLE 5: OWNER / PEMILIK UMKM --------------------
  const totalRevenue = 2645000 + state.kdsTickets.reduce((s, t) => s + (t.total || 0), 0);
  const loyangSold = 38 + state.kdsTickets.reduce((s, t) => s + t.items.length, 0);
  const saladOrders = state.kdsTickets.filter((t) => t.items.some((i) => i.id.includes('salad') || i.id.includes('sinom'))).length;
  const crossSellPct = Math.round(((16 + saladOrders) / (40 + state.kdsTickets.length)) * 100);

  if (activeTab === 'analytics') {
    body.innerHTML = mobileRoleStripHtml + `
      <div class="ws-kpi-grid">
        <div class="ws-kpi"><span>Omzet Hari Ini</span><strong class="tabular">${formatRupiah(totalRevenue)}</strong><small>${state.kdsTickets.length} tiket PWA aktif</small></div>
        <div class="ws-kpi"><span>Loyang Terjual</span><strong class="tabular">${loyangSold} Loyang</strong><small>Rata-rata Rp58.900/trx</small></div>
        <div class="ws-kpi"><span>Cross-Sell Mam Salad</span><strong class="tabular">${crossSellPct}%</strong><small>Target sehat UMKM ≥ 35%</small></div>
        <div class="ws-kpi"><span>Status Outlet &amp; OTR</span><strong>${state.emergencyClosed ? 'Istirahat' : 'Buka Aktif'}</strong><small>OTR sisa ${state.otrDoughLeft} loyang</small></div>
      </div>
      <section class="portal-card">
        <h2>📑 Ringkasan Transaksi Live Hari Ini <button type="button" class="btn btn-primary btn-sm" id="owner-export-csv">📥 Unduh Laporan (.CSV)</button></h2>
        <div class="table-scroll">
          <table class="compare-table">
            <thead><tr><th>Tiket</th><th>Pemesan</th><th>Kanal / Metode</th><th>Pembayaran</th><th>Status Dapur</th><th>Total</th></tr></thead>
            <tbody>
              ${state.kdsTickets.map((t) => `
                <tr>
                  <td><strong>${escapeHtml(t.ticketNo)}</strong></td>
                  <td>${escapeHtml(t.customerName)}</td>
                  <td>${escapeHtml(t.method)}</td>
                  <td>${escapeHtml(t.payment)} ${t.paid ? '✓' : '(Belum)'}</td>
                  <td><span class="otr-pill">${escapeHtml(KDS_STEP_LABELS[t.step])}</span></td>
                  <td class="tabular"><strong>${formatRupiah(t.total)}</strong></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;
    body.querySelector('#owner-export-csv')?.addEventListener('click', exportOwnerDailyCsv);
  } else if (activeTab === 'controls') {
    body.innerHTML = mobileRoleStripHtml + `
      <div class="portal-grid-2">
        <section class="portal-card">
          <h2>🚨 Sakelar Buka / Tutup Darurat Outlet</h2>
          <p class="dialog-desc">Gunakan saat adonan habis mendadak atau oven butuh istirahat. Pesanan <strong>Hari Ini</strong> akan dijeda otomatis sementara <strong>Besok (PO)</strong> tetap aktif menerima pesanan.</p>
          <div>
            <button type="button" class="btn ${state.emergencyClosed ? 'btn-primary' : 'btn-secondary'}" id="owner-toggle-emergency">
              ${state.emergencyClosed ? '🟢 Buka Kembali Pesanan Hari Ini' : '🔴 Aktifkan Mode Tutup Darurat / Istirahat'}
            </button>
          </div>
        </section>
        <section class="portal-card">
          <h2>🔥 Override Beban Oven &amp; Sisa Adonan OTR</h2>
          <div class="owner-action-row">
            <button type="button" class="btn-chip-ghost" id="owner-dec-oven">&minus;1 Antre Oven</button>
            <strong class="tabular" style="align-self:center;">Oven: ${state.queueLoyang} Loyang</strong>
            <button type="button" class="btn-chip-sm" id="owner-inc-oven">+1 Antre Oven</button>
          </div>
        </section>
      </div>
      <section class="portal-card">
        <h2>📦 Manajemen Stok 22 Menu Real-Time (${state.soldOutIds.length} Habis)</h2>
        ${renderStockGridHtml()}
      </section>
    `;
    body.querySelector('#owner-toggle-emergency')?.addEventListener('click', () => { state.emergencyClosed = !state.emergencyClosed; saveOpsState(); renderQueueAndSlots(); renderWorkspaceContent(); });
    body.querySelector('#owner-dec-oven')?.addEventListener('click', () => { state.queueLoyang = Math.max(0, state.queueLoyang - 1); saveOpsState(); renderQueueAndSlots(); renderWorkspaceContent(); });
    body.querySelector('#owner-inc-oven')?.addEventListener('click', () => { state.queueLoyang = Math.min(12, state.queueLoyang + 1); saveOpsState(); renderQueueAndSlots(); renderWorkspaceContent(); });
    for (const b of body.querySelectorAll('[data-toggle-stock]')) b.addEventListener('click', () => toggleMenuStock(b.dataset.toggleStock));
  } else {
    body.innerHTML = mobileRoleStripHtml + `
      <section class="portal-card">
        <h2>🧮 Kalkulator HPP, Margin &amp; Proyeksi Profit UMKM</h2>
        <div class="owner-action-row">
          <button type="button" class="btn-chip-ghost" data-hpp-preset="59850,28500">Meat Lover (Rp59.850)</button>
          <button type="button" class="btn-chip-ghost" data-hpp-preset="30600,15200">Original Reguler (Rp30.600)</button>
          <button type="button" class="btn-chip-ghost" data-hpp-preset="77150,36500">Paket Rame-Rame (Rp77.150)</button>
          <button type="button" class="btn-chip-ghost" data-hpp-preset="18000,8200">Mam Salad Cup (Rp18.000)</button>
        </div>
        <div class="checkout-2col">
          <div class="form-field"><label for="hpp-sell">Harga Jual / Porsi (Rp)</label><input type="number" id="hpp-sell" value="59850" step="500"></div>
          <div class="form-field"><label for="hpp-cost">Total HPP Bahan + Box + Gas (Rp)</label><input type="number" id="hpp-cost" value="28500" step="500"></div>
          <div class="form-field"><label for="hpp-vol">Target Penjualan / Hari (Porsi)</label><input type="number" id="hpp-vol" value="35" min="1" max="500"></div>
        </div>
        <div class="wholesale-banner" id="hpp-result-box" style="margin-bottom:0;"></div>
      </section>
    `;
    const sellInp = body.querySelector('#hpp-sell');
    const costInp = body.querySelector('#hpp-cost');
    const volInp = body.querySelector('#hpp-vol');
    const resBox = body.querySelector('#hpp-result-box');
    const recalcHpp = () => {
      const sell = Math.max(1, Number(sellInp.value) || 0);
      const cost = Math.max(0, Number(costInp.value) || 0);
      const vol = Math.max(1, Number(volInp.value) || 1);
      const profit = sell - cost;
      resBox.textContent = `Margin Bersih: ${formatRupiah(profit)} / porsi (${((profit / sell) * 100).toFixed(1)}%) · Proyeksi ${vol} porsi/hari = ${formatRupiah(profit * vol)}/hari (±${formatRupiah(profit * vol * 30)}/bulan)`;
    };
    sellInp?.addEventListener('input', recalcHpp);
    costInp?.addEventListener('input', recalcHpp);
    volInp?.addEventListener('input', recalcHpp);
    for (const b of body.querySelectorAll('[data-hpp-preset]')) {
      b.addEventListener('click', () => {
        const [s, c] = b.dataset.hppPreset.split(',');
        sellInp.value = s;
        costInp.value = c;
        recalcHpp();
      });
    }
    recalcHpp();
  }

  for (const btn of body.querySelectorAll('[data-mobile-quick-role]')) btn.addEventListener('click', () => switchActiveDemoRole(btn.dataset.mobileQuickRole));
}

function openWorkspaceModal() {
  if (!state.currentRole || !DEMO_ROLES[state.currentRole]) { openDemoLoginModal('dapur'); return; }
  state.activeWorkspaceTab = ROLE_MODULES[state.currentRole]?.[0]?.id || 'permissions';
  renderWorkspaceContent();
  document.getElementById('workspace-dialog')?.showModal();
  document.getElementById('workspace-title')?.focus({ preventScroll: true });
}

// =========================================================================
// 14. VALIDATION, DIALOG FALLBACK & CROSS-TAB SYNC
// =========================================================================
function validateField(input, errorEl, message) {
  const ok = input.checkValidity();
  if (!ok) { input.setAttribute('aria-invalid', 'true'); errorEl.textContent = message; }
  else { input.removeAttribute('aria-invalid'); errorEl.textContent = ''; }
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
    dialog.addEventListener('pointerdown', (e) => { downOutside = isOutside(e, dialog); });
    dialog.addEventListener('pointerup', (e) => { if (downOutside && isOutside(e, dialog)) dialog.close(); });
  }
}

function setupCrossTabStorageSync() {
  window.addEventListener('storage', (e) => {
    if (!e.key || !Object.values(STORAGE_KEYS).includes(e.key)) return;
    loadPersistedState();
    renderQueueAndSlots();
    renderMenu();
    renderOtrSchedule();
    renderLoyaltyUI();
    renderOrdersHistory();
    renderActiveTicketUI();
    syncCartUI();
    if (document.getElementById('workspace-dialog')?.open) renderWorkspaceContent();
  });
}

// =========================================================================
// 15. INITIALIZE APPLICATION
// =========================================================================
function init() {
  loadPersistedState();
  setupPWA();
  setupScrollChoreographyAndSpy();
  setup3DPizzaModal();
  setupCrossTabStorageSync();

  updateStoreStatus();
  updateRoleHeaderAndBar();
  updateFavCountUI();
  renderExtraBiteShowcase();
  renderQueueAndSlots();
  renderMenu();
  renderRameRameBuilder();
  renderCalculator();
  renderLoyaltyUI();
  renderOtrSchedule();
  renderGallery();
  renderReviews();
  renderOrdersHistory();
  syncCartUI();
  startTicketCountdownLoop();
  setupDialogLightDismissFallback();

  // Announcement & Toast
  document.getElementById('close-announcement')?.addEventListener('click', () => { document.getElementById('announcement-bar').hidden = true; });
  document.getElementById('toast-close')?.addEventListener('click', () => { document.getElementById('toast').hidden = true; });

  // Mobile nav
  const navToggle = document.getElementById('mobile-nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    mobileNav.hidden = expanded;
  });
  mobileNav?.addEventListener('click', (e) => {
    if (e.target.closest('a')) { navToggle.setAttribute('aria-expanded', 'false'); mobileNav.hidden = true; }
  });

  // Hero "Lihat Menu Populer"
  document.getElementById('hero-popular-btn')?.addEventListener('click', () => {
    state.activeFilter = 'bestseller';
    syncFilterButtons();
    selectTab('all', true);
  });

  // Floating Instant Order Mode Bar (4 Tabs — Mockup 1)
  for (const tab of document.querySelectorAll('[data-mode-tab]')) {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.modeTab;
      if (mode === 'pickup') {
        syncFulfillmentControls('Ambil di Outlet (Ruko Mandiri A3)');
        showToast('Mode: Ambil di Outlet Ruko Mandiri A3 (Anti-Antre)');
      } else if (mode === 'delivery') {
        syncFulfillmentControls('Kirim Kurir Lokal');
        showToast('Mode: Kirim Kurir Lokal Krian — pilih zona & alamat di keranjang');
      } else if (mode === 'otr') {
        document.getElementById('lokasi')?.scrollIntoView({ behavior: 'smooth' });
      } else if (mode === 'catering') {
        document.getElementById('kalkulator')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // 7 Circular Quick Categories (Mockup 1)
  for (const btn of document.querySelectorAll('[data-quick-cat]')) {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.quickCat;
      if (cat === 'hot-deals') {
        state.activeFilter = 'bestseller';
        syncFilterButtons();
        selectTab('all', true);
      } else if (cat === 'extra-bite') {
        document.getElementById('extra-bite')?.scrollIntoView({ behavior: 'smooth' });
      } else if (cat === 'mix-4') {
        document.getElementById('paket-builder')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        state.activeFilter = 'all';
        syncFilterButtons();
        selectTab(cat, true);
      }
    });
  }

  // Extra Bite CTA
  document.getElementById('eb-apply-and-browse')?.addEventListener('click', () => {
    const bite = EXTRA_BITES.find((b) => b.id === state.preferredExtraBite) || EXTRA_BITES[3];
    selectTab('premium', true);
    showToast(`${bite.shortName} aktif — otomatis terpilih saat kamu menambah pizza!`);
  });

  // Loyalty claim buttons (Sticky Sidebar + Main Voucher section)
  document.getElementById('sc-claim-loyalty-btn')?.addEventListener('click', claimLoyaltyReward);
  document.getElementById('claim-loyalty-reward-btn')?.addEventListener('click', () => {
    claimLoyaltyReward();
    document.getElementById('sticky-cart-panel')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Multi-Role Demo Login & Workspace
  const loginDialog = document.getElementById('login-dialog');
  const workspaceDialog = document.getElementById('workspace-dialog');
  document.getElementById('open-login-header')?.addEventListener('click', () => state.currentRole ? openWorkspaceModal() : openDemoLoginModal('dapur'));
  document.getElementById('open-kds-demo-btn')?.addEventListener('click', () => state.currentRole === 'dapur' ? openWorkspaceModal() : openDemoLoginModal('dapur'));
  document.getElementById('open-otr-editor')?.addEventListener('click', () => (state.currentRole === 'kurir' || state.currentRole === 'owner') ? openWorkspaceModal() : openDemoLoginModal('kurir'));
  document.getElementById('pwa-tab-role')?.addEventListener('click', () => state.currentRole ? openWorkspaceModal() : openDemoLoginModal('pelanggan'));
  document.getElementById('pwa-tab-ticket')?.addEventListener('click', () => {
    if (state.activeTicket) { renderActiveTicketUI(); document.getElementById('ticket-dialog')?.showModal(); }
    else document.getElementById('orders-dialog')?.showModal();
  });

  document.getElementById('open-workspace-from-bar')?.addEventListener('click', openWorkspaceModal);
  document.getElementById('switch-role-from-bar')?.addEventListener('click', () => openDemoLoginModal(state.currentRole));
  document.getElementById('ws-switch-role-btn')?.addEventListener('click', () => { workspaceDialog?.close(); openDemoLoginModal(state.currentRole); });
  const logoutRole = () => {
    state.currentRole = null;
    safeStorageSet(STORAGE_KEYS.role, null);
    workspaceDialog?.close();
    updateRoleHeaderAndBar();
    showToast('Keluar dari sesi Mode Demo Role.');
  };
  document.getElementById('logout-role-btn')?.addEventListener('click', logoutRole);
  document.getElementById('ws-logout-btn')?.addEventListener('click', logoutRole);

  document.getElementById('close-login')?.addEventListener('click', () => loginDialog?.close());
  document.getElementById('close-workspace')?.addEventListener('click', () => workspaceDialog?.close());
  for (const card of document.querySelectorAll('[data-demo-role]')) {
    card.addEventListener('click', () => selectDemoLoginRole(card.dataset.demoRole, true));
  }
  document.getElementById('toggle-login-pass')?.addEventListener('click', (e) => {
    const passInput = document.getElementById('login-password');
    if (!passInput) return;
    const isHidden = passInput.type === 'password';
    passInput.type = isHidden ? 'text' : 'password';
    e.currentTarget.textContent = isHidden ? 'Tutup' : 'Lihat';
    e.currentTarget.setAttribute('aria-pressed', String(isHidden));
  });
  document.getElementById('login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailVal = document.getElementById('login-email').value.trim().toLowerCase();
    const passVal = document.getElementById('login-password').value.trim();
    if (!emailVal || !passVal) {
      document.getElementById('login-error-msg').textContent = 'Pilih salah satu role demo untuk isi otomatis.';
      return;
    }
    const matchedRole = Object.values(DEMO_ROLES).find((r) => r.email === emailVal) || DEMO_ROLES[state.selectedLoginRole] || DEMO_ROLES.dapur;
    state.currentRole = matchedRole.key;
    safeStorageSet(STORAGE_KEYS.role, state.currentRole);
    updateRoleHeaderAndBar();
    loginDialog?.close();
    openWorkspaceModal();
  });

  // Queue Sim & Day Switch
  for (const btn of document.querySelectorAll('[data-sim-load]')) {
    btn.addEventListener('click', () => { state.queueLoyang = Number(btn.dataset.simLoad); saveOpsState(); renderQueueAndSlots(); syncCartUI(); });
  }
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

  // Quick Fill Popular Duet (matches Mockup 2 Rp87.150: Meat Lover + Extra Bite Keju + Mam Salad - DUETSEGAR!)
  document.getElementById('quick-fill-sample-order')?.addEventListener('click', () => {
    addToCart({ id: 'meat-lover', name: 'Pizza Meat Lover 24 cm', unitPrice: 77150, qty: 1, details: 'Extra Bite Keju' });
    addToCart({ id: 'mam-salad-buah', name: 'Mam Salad Buah Creamy Keju', unitPrice: 18000, qty: 1, details: 'Personal Cup (300 ml)' });
    state.appliedVoucher = 'DUETSEGAR';
    document.getElementById('voucher-input').value = 'DUETSEGAR';
    syncCartUI();
    showToast('Duet Populer + Voucher DUETSEGAR (-Rp8.000) masuk keranjang!');
  });

  document.getElementById('edit-cart-from-online')?.addEventListener('click', () => document.getElementById('cart-dialog')?.showModal());

  // Fulfillment, Zone, Payment, Name & Address Sync
  for (const r of document.querySelectorAll('input[name="onlineFulfillment"]')) r.addEventListener('change', () => syncFulfillmentControls(r.value));
  for (const r of document.querySelectorAll('input[name="fulfillment"]')) r.addEventListener('change', () => syncFulfillmentControls(r.value));
  document.getElementById('online-delivery-zone')?.addEventListener('change', (e) => syncZoneControls(e.target.value));
  document.getElementById('delivery-zone')?.addEventListener('change', (e) => syncZoneControls(e.target.value));
  for (const r of document.querySelectorAll('input[name="onlinePayment"]')) {
    r.addEventListener('change', () => { state.paymentMethod = r.value; const sel = document.getElementById('payment-method'); if (sel) sel.value = r.value; });
  }
  document.getElementById('payment-method')?.addEventListener('change', (e) => {
    state.paymentMethod = e.target.value;
    for (const r of document.querySelectorAll('input[name="onlinePayment"]')) if (r.value === e.target.value) r.checked = true;
  });

  const onlineName = document.getElementById('online-customer-name');
  const cartName = document.getElementById('customer-name');
  const onlineAddr = document.getElementById('online-customer-address');
  const cartAddr = document.getElementById('customer-address');

  onlineName?.addEventListener('input', () => { if (cartName) cartName.value = onlineName.value; if (onlineName.checkValidity()) { onlineName.removeAttribute('aria-invalid'); document.getElementById('online-name-error').textContent = ''; } });
  cartName?.addEventListener('input', () => { if (onlineName) onlineName.value = cartName.value; if (cartName.checkValidity()) { cartName.removeAttribute('aria-invalid'); document.getElementById('customer-name-error').textContent = ''; } });
  onlineAddr?.addEventListener('input', () => { if (cartAddr) cartAddr.value = onlineAddr.value; if (onlineAddr.checkValidity()) { onlineAddr.removeAttribute('aria-invalid'); document.getElementById('online-address-error').textContent = ''; } });
  cartAddr?.addEventListener('input', () => { if (onlineAddr) onlineAddr.value = cartAddr.value; if (cartAddr.checkValidity()) { cartAddr.removeAttribute('aria-invalid'); document.getElementById('customer-address-error').textContent = ''; } });

  // Sticky Cart Quick Submit -> Ticket QR
  const ticketDialog = document.getElementById('ticket-dialog');
  document.getElementById('quick-online-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.emergencyClosed && state.orderDay === 'today') { showToast('Outlet sedang istirahat — pilih "Besok (PO)".'); return; }
    if (state.cart.length === 0) { showToast('Pilih minimal 1 menu dulu atau klik "Isi Duet Populer"'); document.getElementById('quick-fill-sample-order')?.focus(); return; }
    const nameOk = validateField(onlineName, document.getElementById('online-name-error'), 'Isi nama pemesan minimal 2 karakter.');
    let addrOk = true;
    if (!document.getElementById('online-address-wrap').hidden) addrOk = validateField(onlineAddr, document.getElementById('online-address-error'), 'Isi alamat lengkap & patokan terdekat.');
    if (!nameOk) { onlineName.scrollIntoView({ block: 'center', behavior: 'smooth' }); onlineName.focus(); return; }
    if (!addrOk) { onlineAddr.scrollIntoView({ block: 'center', behavior: 'smooth' }); onlineAddr.focus(); return; }

    const ticket = createDigitalQueueOrder({ customerName: onlineName.value.trim(), customerAddress: onlineAddr.value.trim(), customTimeNote: '', payment: state.paymentMethod });
    document.getElementById('ticket-inline-status').textContent = `Antrean ${ticket.ticketNo} dikunci & masuk Dapur KDS! (+1 Stempel Member)`;
    ticketDialog.showModal();
  });

  // Ticket Modal actions
  const openTicket = () => { if (!state.activeTicket) return; renderActiveTicketUI(); ticketDialog.showModal(); };
  document.getElementById('open-active-ticket-header')?.addEventListener('click', openTicket);
  document.getElementById('open-ticket-from-section')?.addEventListener('click', openTicket);
  document.getElementById('close-ticket')?.addEventListener('click', () => ticketDialog.close());
  document.getElementById('ticket-send-wa')?.addEventListener('click', () => { if (state.activeTicket) window.open(`https://wa.me/${STORE_WA_NUMBER}?text=${encodeURIComponent(buildTicketWhatsAppText(state.activeTicket))}`, '_blank', 'noopener,noreferrer'); });
  document.getElementById('ticket-print-btn')?.addEventListener('click', () => { if (state.activeTicket) printThermalReceipt(state.activeTicket); });
  document.getElementById('ticket-copy-btn')?.addEventListener('click', async () => {
    if (!state.activeTicket) return;
    const ok = await copyText(buildTicketWhatsAppText(state.activeTicket));
    document.getElementById('ticket-inline-status').textContent = ok ? `Detail tiket ${state.activeTicket.ticketNo} disalin!` : 'Gagal menyalin otomatis.';
  });
  document.getElementById('sim-advance-step')?.addEventListener('click', () => {
    if (!state.activeTicket) return;
    state.activeTicket.step = Math.min(3, state.activeTicket.step + 1);
    const kdsMatch = state.kdsTickets.find((t) => t.ticketNo === state.activeTicket.ticketNo);
    if (kdsMatch) kdsMatch.step = state.activeTicket.step;
    safeStorageSet(STORAGE_KEYS.ticket, state.activeTicket);
    saveOpsState();
    renderActiveTicketUI();
    document.getElementById('ticket-inline-status').textContent = `Status diperbarui: ${KDS_STEP_LABELS[state.activeTicket.step]}`;
  });
  document.getElementById('sim-reset-step')?.addEventListener('click', () => {
    if (!state.activeTicket) return;
    state.activeTicket.step = 0;
    state.activeTicket.readyEpoch = Date.now() + state.activeTicket.estimatedMins * 60 * 1000;
    const kdsMatch = state.kdsTickets.find((t) => t.ticketNo === state.activeTicket.ticketNo);
    if (kdsMatch) kdsMatch.step = 0;
    safeStorageSet(STORAGE_KEYS.ticket, state.activeTicket);
    saveOpsState();
    renderActiveTicketUI();
    document.getElementById('ticket-inline-status').textContent = 'Simulasi diulang ke Tahap 1 (Diterima).';
  });

  // Tabs, Filter, Search, Sort
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectTab(tab.dataset.category));
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) { e.preventDefault(); tabs[next].focus(); selectTab(tabs[next].dataset.category); }
    });
  });
  for (const chip of document.querySelectorAll('[data-filter]')) {
    chip.addEventListener('click', () => { state.activeFilter = chip.dataset.filter; syncFilterButtons(); renderMenu(); });
  }
  document.getElementById('menu-sort')?.addEventListener('change', (e) => { state.sortBy = e.target.value; renderMenu(); });
  document.getElementById('menu-search-input')?.addEventListener('input', (e) => { state.searchQuery = e.target.value; renderMenu(); });
  document.getElementById('reset-menu-filters')?.addEventListener('click', () => {
    state.searchQuery = ''; state.activeFilter = 'all'; state.sortBy = 'featured';
    document.getElementById('menu-search-input').value = ''; document.getElementById('menu-sort').value = 'featured';
    syncFilterButtons(); selectTab('all');
  });

  // Menu Card Clicks
  document.getElementById('menu-grid')?.addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-fav-id]');
    if (favBtn) { toggleFavorite(favBtn.dataset.favId); return; }
    const addBtn = e.target.closest('.btn-card-add');
    if (!addBtn || addBtn.disabled) return;
    const item = MENU_ITEMS.find((m) => m.id === addBtn.dataset.itemId);
    if (!item || state.soldOutIds.includes(item.id)) return;
    if (item.customizer === 'builder') document.getElementById('paket-builder')?.scrollIntoView({ behavior: 'smooth' });
    else if (item.customizer === 'simple') { addToCart({ id: item.id, name: item.name, unitPrice: item.price, qty: 1 }); showToast(`${item.name} masuk keranjang`); }
    else openCustomizer(item);
  });

  // Sticky & Modal Upsell Add
  const handleUpsellClick = (e) => {
    const item = MENU_ITEMS.find((m) => m.id === e.currentTarget.dataset.upsellId);
    if (!item) return;
    addToCart({ id: item.id, name: item.name, unitPrice: item.price, qty: 1, details: item.id === 'mam-salad-buah' ? 'Personal Cup (300 ml)' : '' });
    showToast(`${item.name} ditambahkan ke keranjang!`);
  };
  document.getElementById('sc-upsell-btn')?.addEventListener('click', handleUpsellClick);
  document.getElementById('upsell-add-btn')?.addEventListener('click', handleUpsellClick);

  // Paket Rame-Rame Builder
  const presets = {
    keluarga: ['ayam-lada', 'smoked-beef', 'cheesy-lover', 'sosis-jumbo'],
    keju: ['cheesy-lover', 'meat-lover', 'smoked-beef', 'chicken-cheese'],
    anak: ['cheesy-lover', 'chicken-cheese', 'sosis-jumbo', 'sosis-jumbo']
  };
  for (const btn of document.querySelectorAll('[data-preset]')) {
    btn.addEventListener('click', () => { state.rameSlots = [...presets[btn.dataset.preset]]; renderRameRameBuilder(); showToast(`Preset "${btn.textContent}" diterapkan`); });
  }
  document.getElementById('ramerame-builder-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const names = state.rameSlots.map((id, i) => `${i + 1}:${RAMERAME_FLAVORS.find((f) => f.id === id)?.name || id}`);
    const note = document.getElementById('ramerame-note').value.trim();
    addToCart({ id: 'paket-rame-rame', name: 'Paket Rame-Rame Mix 4 Rasa', unitPrice: 77150, qty: 1, details: `Mix [${names.join(', ')}]${note ? ` · ${note}` : ''}` });
    document.getElementById('ramerame-note').value = '';
    showToast('Paket Rame-Rame rakitanmu masuk keranjang!');
  });

  // Customizer Modal
  const customizerDialog = document.getElementById('customizer-dialog');
  const customizerForm = document.getElementById('customizer-form');
  document.getElementById('close-customizer')?.addEventListener('click', () => customizerDialog.close());
  customizerForm?.addEventListener('change', updateCustomizerPrice);
  document.getElementById('modal-qty-dec')?.addEventListener('click', () => { if (state.modalQty > 1) { state.modalQty -= 1; document.getElementById('modal-qty-val').textContent = String(state.modalQty); updateCustomizerPrice(); } });
  document.getElementById('modal-qty-inc')?.addEventListener('click', () => { if (state.modalQty < 20) { state.modalQty += 1; document.getElementById('modal-qty-val').textContent = String(state.modalQty); updateCustomizerPrice(); } });
  customizerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const item = state.activeModalItem;
    if (!item) return;
    const { unitPrice, optionsText } = calculateCustomizerSelection();
    const note = document.getElementById('item-note').value.trim();
    if (note) optionsText.push(`Catatan: ${note}`);
    addToCart({ id: item.id, name: item.name, unitPrice, qty: state.modalQty, details: optionsText.join(' · ') });
    customizerDialog.close();
    showToast(`${state.modalQty}× ${item.name} masuk keranjang`);
  });

  // Calculator
  document.getElementById('guest-count')?.addEventListener('input', renderCalculator);
  for (const r of document.querySelectorAll('input[name="occasion"]')) r.addEventListener('change', renderCalculator);
  document.getElementById('apply-calc-bundle')?.addEventListener('click', () => {
    if (!currentCalc) return;
    for (const item of currentCalc.items) addToCart({ id: item.id, name: item.name, unitPrice: item.unitPrice, qty: item.qty, details: item.details || '' });
    document.getElementById('cart-dialog')?.showModal();
  });
  document.getElementById('wa-calc-proposal')?.addEventListener('click', () => {
    if (!currentCalc) return;
    const wholesaleLine = currentCalc.wholesalePct > 0 ? `*Diskon Grosir B2B (${currentCalc.wholesalePct}%):* -${formatRupiah(currentCalc.wholesaleDiscount)}` : '';
    const lines = [`Halo *Bunds Pizza & Mam Salad*, saya ingin tanya Pre-Order acara untuk *${currentCalc.guests} orang*:`, '', ...currentCalc.items.map((it, i) => `${i + 1}. ${it.qty}× ${it.name} — ${formatRupiah(it.qty * it.unitPrice)}`), '', wholesaleLine, `*Estimasi Total:* ${formatRupiah(currentCalc.total)} (±${formatRupiah(currentCalc.perHead)}/orang)`, 'Apakah slot oven bisa dijadwalkan untuk acara kami? Terima kasih!'].filter(Boolean);
    window.open(`https://wa.me/${STORE_WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  });

  // Vouchers & Copy
  for (const btn of document.querySelectorAll('[data-apply-voucher]')) {
    btn.addEventListener('click', () => {
      state.appliedVoucher = btn.dataset.applyVoucher;
      document.getElementById('voucher-input').value = state.appliedVoucher;
      syncCartUI();
      if (state.cart.length > 0) document.getElementById('cart-dialog')?.showModal();
      else showToast(`Kode ${state.appliedVoucher} disimpan — pilih menu dulu ya!`);
    });
  }
  for (const btn of document.querySelectorAll('[data-copy-target]')) {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      const ok = await copyText(target.innerText.trim());
      const prev = btn.textContent;
      btn.textContent = ok ? 'Tersalin ✓' : 'Gagal';
      setTimeout(() => { btn.textContent = prev; }, 1800);
      if (ok) showToast(`Berhasil disalin: ${target.innerText.trim().slice(0, 32)}`);
    });
  }

  // Cart Modal
  const cartDialog = document.getElementById('cart-dialog');
  document.getElementById('open-cart-header')?.addEventListener('click', () => cartDialog.showModal());
  document.getElementById('open-cart-bar')?.addEventListener('click', () => cartDialog.showModal());
  document.getElementById('close-cart')?.addEventListener('click', () => cartDialog.close());
  document.getElementById('browse-from-cart')?.addEventListener('click', () => { cartDialog.close(); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }); });
  document.getElementById('change-slot-from-cart')?.addEventListener('click', () => { cartDialog.close(); document.getElementById('pesan-online')?.scrollIntoView({ behavior: 'smooth' }); });
  document.getElementById('clear-cart-btn')?.addEventListener('click', () => { state.cart = []; state.appliedVoucher = null; safeStorageSet(STORAGE_KEYS.cart, state.cart); renderQueueAndSlots(); syncCartUI(); });
  document.getElementById('apply-voucher-btn')?.addEventListener('click', () => { state.appliedVoucher = document.getElementById('voucher-input').value.trim().toUpperCase() || null; syncCartUI(); });

  document.getElementById('checkout-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.emergencyClosed && state.orderDay === 'today') { document.getElementById('checkout-inline-status').textContent = 'Outlet sedang mode istirahat — pilih Besok (PO).'; return; }
    const nameOk = validateField(cartName, document.getElementById('customer-name-error'), 'Isi nama pemesan minimal 2 karakter.');
    let addrOk = true;
    if (!document.getElementById('address-field-wrap').hidden) addrOk = validateField(cartAddr, document.getElementById('customer-address-error'), 'Isi alamat lengkap dan patokan.');
    if (!nameOk) { cartName.focus(); return; }
    if (!addrOk) { cartAddr.focus(); return; }
    const ticket = createDigitalQueueOrder({ customerName: cartName.value.trim(), customerAddress: cartAddr.value.trim(), customTimeNote: document.getElementById('order-time').value.trim(), payment: document.getElementById('payment-method').value });
    cartDialog.close();
    document.getElementById('ticket-inline-status').textContent = `Tiket ${ticket.ticketNo} diterbitkan & masuk Dapur KDS! Siap ~${ticket.readyClock} WIB.`;
    ticketDialog.showModal();
  });

  document.getElementById('copy-wa-order')?.addEventListener('click', async () => {
    const nameOk = validateField(cartName, document.getElementById('customer-name-error'), 'Isi nama pemesan minimal 2 karakter.');
    if (!nameOk) { cartName.focus(); return; }
    const ticket = createDigitalQueueOrder({ customerName: cartName.value.trim(), customerAddress: cartAddr.value.trim(), customTimeNote: document.getElementById('order-time').value.trim(), payment: document.getElementById('payment-method').value });
    const ok = await copyText(buildTicketWhatsAppText(ticket));
    document.getElementById('checkout-inline-status').textContent = ok ? `Tiket ${ticket.ticketNo} dikunci & teks WA tersalin!` : 'Gagal menyalin otomatis.';
  });

  // Orders Modal
  const ordersDialog = document.getElementById('orders-dialog');
  document.getElementById('close-orders')?.addEventListener('click', () => ordersDialog.close());
  document.getElementById('orders-history-list')?.addEventListener('click', (e) => {
    const viewBtn = e.target.closest('[data-view-ticket]');
    if (viewBtn) {
      const order = state.orders.find((o) => o.orderNo === viewBtn.dataset.viewTicket);
      if (order?.ticketRef) { state.activeTicket = order.ticketRef; safeStorageSet(STORAGE_KEYS.ticket, state.activeTicket); ordersDialog.close(); startTicketCountdownLoop(); ticketDialog.showModal(); }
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

  // OTR Tabs
  for (const btn of document.querySelectorAll('#otr-day-tabs .day-btn')) {
    btn.addEventListener('click', () => {
      state.activeOtrDay = btn.dataset.day;
      for (const b of document.querySelectorAll('#otr-day-tabs .day-btn')) { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); }
      renderOtrSchedule();
    });
  }

  // Lightbox
  const lightbox = document.getElementById('lightbox-dialog');
  document.getElementById('close-lightbox')?.addEventListener('click', () => lightbox.close());
  document.getElementById('lightbox-close-btn')?.addEventListener('click', () => lightbox.close());
  document.getElementById('lightbox-order-btn')?.addEventListener('click', () => {
    const item = state.lightboxItem ? MENU_ITEMS.find((m) => m.id === state.lightboxItem.menuId) : null;
    lightbox.close();
    if (!item || state.soldOutIds.includes(item.id)) return;
    if (item.customizer === 'builder') document.getElementById('paket-builder')?.scrollIntoView({ behavior: 'smooth' });
    else if (item.customizer === 'simple') { addToCart({ id: item.id, name: item.name, unitPrice: item.price, qty: 1 }); showToast(`${item.name} masuk keranjang`); }
    else openCustomizer(item);
  });

  // Reviews
  for (const btn of document.querySelectorAll('[data-review-filter]')) {
    btn.addEventListener('click', () => {
      state.activeReviewFilter = btn.dataset.reviewFilter;
      for (const b of document.querySelectorAll('[data-review-filter]')) { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); }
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
    if (!validateField(rName, document.getElementById('rev-name-error'), 'Isi namamu minimal 2 karakter.') || !validateField(rText, document.getElementById('rev-text-error'), 'Tulis ulasan minimal 10 karakter.')) return;
    const newRev = { id: `rev-${Date.now()}`, name: rName.value.trim(), category: document.getElementById('rev-category').value, rating: Number(document.getElementById('rev-rating').value), favorite: document.getElementById('rev-favorite').value.trim() || 'Bunds Pizza & Mam Salad', text: rText.value.trim() };
    state.reviews.unshift(newRev);
    const saved = safeStorageGet(STORAGE_KEYS.reviews, []);
    saved.unshift(newRev);
    safeStorageSet(STORAGE_KEYS.reviews, saved);
    e.target.reset();
    renderReviews();
    reviewDialog.close();
    showToast('Terima kasih! Ulasanmu berhasil ditampilkan.');
  });

  // Optional direct demo deep-link (e.g. ?demoRole=dapur&demoTab=permissions)
  const params = new URLSearchParams(window.location.search);
  const demoRoleParam = params.get('demoRole');
  if (demoRoleParam && DEMO_ROLES[demoRoleParam]) {
    state.currentRole = demoRoleParam;
    updateRoleHeaderAndBar();
    const tabParam = params.get('demoTab');
    state.activeWorkspaceTab = (ROLE_MODULES[demoRoleParam]?.some((m) => m.id === tabParam) ? tabParam : ROLE_MODULES[demoRoleParam][0].id);
    renderWorkspaceContent();
    workspaceDialog?.showModal();
  }
}

document.addEventListener('DOMContentLoaded', init);
