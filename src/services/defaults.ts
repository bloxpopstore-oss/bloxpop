import { PricingItem, RekeningItem } from "./config";

/** Satu sumber default untuk semua page/action/seed. DB (config) tetap sumber utama. */
export const DEFAULT_PRICING: PricingItem[] = [
  { robux: 2000, price: 35000 },
  { robux: 2450, price: 45000 },
  { robux: 3100, price: 55000 },
  { robux: 3800, price: 65000 },
  { robux: 4400, price: 80000 },
  { robux: 5800, price: 90000 },
  { robux: 6500, price: 100000 },
  { robux: 13250, price: 200000 },
  { robux: 20000, price: 300000 },
  { robux: 26750, price: 400000 },
  { robux: 33500, price: 500000 },
];

export const DEFAULT_REKENING: RekeningItem[] = [
  { bank: "BCA", nomor: "8735123984", atasNama: "BLOXPOP STORE" },
  { bank: "BRI", nomor: "019283746519283", atasNama: "BLOXPOP STORE" },
  { bank: "DANA", nomor: "081234567890", atasNama: "BLOXPOP STORE" },
  { bank: "GoPay", nomor: "081234567890", atasNama: "BLOXPOP STORE" },
];

/** Kosong = link WhatsApp disembunyikan sampai admin isi di settings. */
export const DEFAULT_ADMIN_WHATSAPP = "";

export const DEFAULT_SERVICE_HOURS = "09.00–22.00 WIB";

export interface DefaultTestimonialItem {
  name: string;
  quote: string;
  game?: string;
  robux?: number;
  time?: string;
}

export const DEFAULT_TESTIMONIALS: DefaultTestimonialItem[] = [
  {
    name: "Fajar",
    game: "Roblox (2.000 Robux)",
    robux: 2000,
    time: "2 menit lalu",
    quote: "Gila cepet banget! Habis upload bukti transfer, Robux langsung masuk. Trusted seller!",
  },
  {
    name: "Wahyu Pratama",
    game: "Mobile Legends (1.200 💎)",
    time: "5 menit lalu",
    quote: "Awalnya sempat ragu karena harganya murah, ternyata aman banget tanpa minta password. Mantap!",
  },
  {
    name: "x_shadow99",
    game: "Roblox (6.500 Robux)",
    robux: 6500,
    time: "9 menit lalu",
    quote: "Beli 6.500 robux masuk utuh tanpa potongan aneh-aneh. Recommended buat anak Blox Fruits.",
  },
  {
    name: "Doni Saputra",
    game: "Free Fire (720 💎)",
    time: "14 menit lalu",
    quote: "Udah 4x order di BLOXPOP buat adik, selalu lancar. QRIS langsung kebaca, status order bisa dilacak real-time.",
  },
  {
    name: "alvin.rbx",
    game: "Roblox (3.800 Robux)",
    robux: 3800,
    time: "18 menit lalu",
    quote: "Adminnya fast respon banget pas gw bingung setting gamepass. Top tier service!",
  },
  {
    name: "Bagus",
    game: "PUBG Mobile (1.000 UC)",
    time: "25 menit lalu",
    quote: "UC PUBG mendarat kilat. Langsung bisa gacha skin baru. Makasih BLOXPOP!",
  },
  {
    name: "Arief Rahman",
    game: "FC Mobile (520 FP)",
    time: "31 menit lalu",
    quote: "Top up FC Points prosesnya sat set, cuma butuh UID akun tanpa ribet login.",
  },
  {
    name: "kyrie_fn",
    game: "Mobile Legends (Weekly Pass)",
    time: "38 menit lalu",
    quote: "Weekly Diamond Pass langsung aktif, dapet harga ramah kantong lagi. Langganan terus ini mah.",
  },
  {
    name: "Tiara",
    game: "Roblox (2.450 Robux)",
    robux: 2450,
    time: "42 menit lalu",
    quote: "Pertama kali beli robux online sendiri, gampang banget alurnya gak bikin pusing.",
  },
  {
    name: "Dinda Maharani",
    game: "Mobile Legends (500 💎)",
    time: "49 menit lalu",
    quote: "Langganan tiap awal season buat borong skin starlight. Aman dan amanah di BLOXPOP.",
  },
  {
    name: "frostbyte_",
    game: "PUBG Mobile (1.800 UC)",
    time: "1 jam lalu",
    quote: "Harga UC masuk akal banget. Udah order berkali-kali ga pernah mengecewakan.",
  },
  {
    name: "Rian",
    game: "Roblox (13.250 Robux)",
    robux: 13250,
    time: "1 jam lalu",
    quote: "Order nominal gede 13k robux sempat deg-degan, ternyata beres lancar. Keren parah.",
  },
  {
    name: "Surya Wijaya",
    game: "Free Fire (1.450 💎)",
    time: "1 jam lalu",
    quote: "Buat para player FF ga usah ragu, diamond langsung masuk via ID Player.",
  },
  {
    name: "zack_mlbb",
    game: "Mobile Legends (750 💎)",
    time: "2 jam lalu",
    quote: "Server dan ID langsung tervalidasi otomatis. Gak pake drama salah kirim.",
  },
  {
    name: "Ilham",
    game: "Roblox (4.400 Robux)",
    robux: 4400,
    time: "2 jam lalu",
    quote: "Top up robux paling sat set. CS di WhatsApp juga ramah kalo mau tanya-tanya.",
  },
  {
    name: "Hendra Gunawan",
    game: "FC Mobile (1.075 FP)",
    time: "2 jam lalu",
    quote: "Beli FC Points buat pack event baru, proses cepat dan pembayaran QRIS praktis.",
  },
  {
    name: "reihan_gaming",
    game: "Roblox (5.800 Robux)",
    robux: 5800,
    time: "3 jam lalu",
    quote: "Pake metode gamepass roblox aman, grup payout juga lancar jaya di BLOXPOP.",
  },
  {
    name: "daniellll_",
    game: "Roblox (20.000 Robux)",
    robux: 20000,
    time: "4 jam lalu",
    quote: "Sultan approved! 20.000 Robux masuk selamat tanpa kendala. Sukses selalu buat BLOXPOP.",
  },
  {
    name: "Aditya Nugraha",
    game: "Roblox (3.100 Robux)",
    robux: 3100,
    time: "5 jam lalu",
    quote: "Tracking pesanan di webnya transparan banget, tau progres udah diproses atau belum.",
  },
  {
    name: "bocil_ff",
    game: "Free Fire (Membership)",
    time: "6 jam lalu",
    quote: "Langganan beli membership mingguan di sini. Murah dan cepet.",
  },
];

export interface UniversalGamePackage {
  id: string;
  name: string;
  amount: number;
  price: number;
  popular?: boolean;
}

export const DEFAULT_MLBB_PACKAGES: UniversalGamePackage[] = [
  { id: "mlbb-250", name: "250 Diamonds", amount: 250, price: 50000 },
  { id: "mlbb-350", name: "350 Diamonds", amount: 350, price: 75000 },
  { id: "mlbb-500", name: "500 Diamonds", amount: 500, price: 100000, popular: true },
  { id: "mlbb-750", name: "750 Diamonds", amount: 750, price: 200000 },
  { id: "mlbb-1000", name: "1.000 Diamonds", amount: 1000, price: 300000 },
  { id: "mlbb-1200", name: "1.200 Diamonds", amount: 1200, price: 400000 },
  { id: "mlbb-1800", name: "1.800 Diamonds", amount: 1800, price: 500000 },
];

export const DEFAULT_PUBG_PACKAGES: UniversalGamePackage[] = [
  { id: "pubg-1000", name: "1.000 UC", amount: 1000, price: 35000 },
  { id: "pubg-1200", name: "1.200 UC", amount: 1200, price: 45000 },
  { id: "pubg-1700", name: "1.700 UC", amount: 1700, price: 55000 },
  { id: "pubg-2100", name: "2.100 UC", amount: 2100, price: 80000 },
  { id: "pubg-2600", name: "2.600 UC", amount: 2600, price: 100000, popular: true },
  { id: "pubg-3600", name: "3.600 UC", amount: 3600, price: 200000 },
  { id: "pubg-4200", name: "4.200 UC", amount: 4200, price: 300000 },
  { id: "pubg-5300", name: "5.300 UC", amount: 5300, price: 400000 },
  { id: "pubg-6100", name: "6.100 UC", amount: 6100, price: 500000 },
];

export const DEFAULT_FREEFIRE_PACKAGES: UniversalGamePackage[] = [
  { id: "ff-140", name: "140 Diamonds", amount: 140, price: 20000 },
  { id: "ff-355", name: "355 Diamonds", amount: 355, price: 50000 },
  { id: "ff-720", name: "720 Diamonds", amount: 720, price: 100000, popular: true },
  { id: "ff-1450", name: "1.450 Diamonds", amount: 1450, price: 200000 },
  { id: "ff-2180", name: "2.180 Diamonds", amount: 2180, price: 300000 },
  { id: "ff-3640", name: "3.640 Diamonds", amount: 3640, price: 500000 },
];

export const DEFAULT_FCMOBILE_PACKAGES: UniversalGamePackage[] = [
  { id: "fc-40", name: "40 FC Points", amount: 40, price: 8000 },
  { id: "fc-100", name: "100 FC Points", amount: 100, price: 20000 },
  { id: "fc-520", name: "520 FC Points", amount: 520, price: 100000, popular: true },
  { id: "fc-1075", name: "1.075 FC Points", amount: 1075, price: 200000 },
  { id: "fc-2200", name: "2.200 FC Points", amount: 2200, price: 400000 },
  { id: "fc-5700", name: "5.700 FC Points", amount: 5700, price: 1000000 },
];

export function getDefaultPackagesForGame(gameId: string): UniversalGamePackage[] {
  switch (gameId.toLowerCase()) {
    case "mlbb":
      return DEFAULT_MLBB_PACKAGES;
    case "pubg":
      return DEFAULT_PUBG_PACKAGES;
    case "freefire":
      return DEFAULT_FREEFIRE_PACKAGES;
    case "fcmobile":
      return DEFAULT_FCMOBILE_PACKAGES;
    case "roblox":
    default:
      return DEFAULT_PRICING.map((p) => ({
        id: `rbx-${p.robux}`,
        name: `${p.robux.toLocaleString("id-ID")} Robux`,
        amount: p.robux,
        price: p.price,
      }));
  }
}
