export interface GamePackage {
  id: string;
  name: string;
  amount: number;
  price: number;
  popular?: boolean;
}

export interface GameFieldConfig {
  key: "gameUserId" | "gameZoneId" | "robloxUsername";
  label: string;
  placeholder: string;
  helperText?: string;
  type?: "text" | "number";
  required: boolean;
}

export interface GameConfig {
  id: "roblox" | "mlbb" | "pubg" | "freefire" | "fcmobile";
  name: string;
  shortName: string;
  publisher: string;
  badge?: string;
  currencyName: string;
  currencyUnit: string;
  icon: string;
  logoUrl: string;
  bannerGradient: string;
  tagline: string;
  idGuide: string;
  fields: GameFieldConfig[];
  configKey: string;
  orderPrefix: string;
}

export const GAMES: Record<string, GameConfig> = {
  roblox: {
    id: "roblox",
    name: "Roblox",
    shortName: "Roblox",
    publisher: "Roblox Corporation",
    badge: "Fokus Utama",
    currencyName: "Robux",
    currencyUnit: "R$",
    icon: "🎮",
    logoUrl: "/brand/bloxpop-mascot.png",
    bannerGradient: "from-[#FFCC00]/30 via-[#292932] to-[#161616]",
    tagline: "Pilihan paket Robux via Gamepass & Group Payout untuk akun Roblox kamu",
    idGuide: "Masukkan Username akun Roblox Anda tanpa spasi.",
    fields: [
      {
        key: "robloxUsername",
        label: "Username Roblox",
        placeholder: "Contoh: GamerSejati123",
        helperText: "Pastikan username benar dan akun tidak di-private.",
        required: true,
      },
    ],
    configKey: "pricing",
    orderPrefix: "RBX",
  },
  mlbb: {
    id: "mlbb",
    name: "Mobile Legends: Bang Bang",
    shortName: "MLBB",
    publisher: "Moonton",
    badge: "Pilihan Populer",
    currencyName: "Diamonds",
    currencyUnit: "💎",
    icon: "⚔️",
    logoUrl: "/games/art/mlbb.png",
    bannerGradient: "from-[#164BCB]/35 via-[#292932] to-[#161616]",
    tagline: "Top up Diamond & Weekly Diamond Pass tanpa password akun",
    idGuide: "User ID (angka 8-10 digit) dan Zone ID (angka dalam kurung 4-5 digit) ada di profil game.",
    fields: [
      {
        key: "gameUserId",
        label: "User ID",
        placeholder: "Contoh: 12345678",
        helperText: "Contoh: 123456789 (lihat di profil MLBB Anda).",
        type: "number",
        required: true,
      },
      {
        key: "gameZoneId",
        label: "Zone ID / Server",
        placeholder: "Contoh: 2134",
        helperText: "4-5 digit angka di dalam tanda kurung.",
        type: "number",
        required: true,
      },
    ],
    configKey: "pricing_mlbb",
    orderPrefix: "MLB",
  },
  pubg: {
    id: "pubg",
    name: "PUBG Mobile",
    shortName: "PUBG Mobile",
    publisher: "Level Infinite / Krafton",
    badge: "Indonesia",
    currencyName: "Unknown Cash (UC)",
    currencyUnit: "UC",
    icon: "🪖",
    logoUrl: "/games/art/pubg.jpg",
    bannerGradient: "from-[#FFCC00]/25 via-[#292932] to-[#161616]",
    tagline: "Isi UC PUBG Mobile langsung ke Character ID Anda",
    idGuide: "Buka profil PUBG Mobile Anda, Character ID (UID) tertera di bawah avatar profil.",
    fields: [
      {
        key: "gameUserId",
        label: "Character ID (UID)",
        placeholder: "Contoh: 5123456789",
        helperText: "Kombinasi angka Player ID karakter PUBG Mobile Anda.",
        type: "number",
        required: true,
      },
    ],
    configKey: "pricing_pubg",
    orderPrefix: "PBG",
  },
  freefire: {
    id: "freefire",
    name: "Free Fire",
    shortName: "Free Fire",
    publisher: "Garena",
    badge: "Favorit",
    currencyName: "Diamonds",
    currencyUnit: "💎",
    icon: "🔥",
    logoUrl: "/games/art/freefire.webp",
    bannerGradient: "from-[#FF3030]/30 via-[#292932] to-[#161616]",
    tagline: "Top up FF Diamond & Membership tanpa ribet login akun",
    idGuide: "Lihat Player ID di profil akun Free Fire Anda (tertera di bawah nickname).",
    fields: [
      {
        key: "gameUserId",
        label: "Player ID Free Fire",
        placeholder: "Contoh: 1234567890",
        helperText: "Nomor Player ID akun Free Fire Anda.",
        type: "number",
        required: true,
      },
    ],
    configKey: "pricing_freefire",
    orderPrefix: "FF",
  },
  fcmobile: {
    id: "fcmobile",
    name: "EA SPORTS FC™ Mobile",
    shortName: "FC Mobile",
    publisher: "Electronic Arts (EA)",
    badge: "Event Special",
    currencyName: "FC Points / Silver",
    currencyUnit: "⚽",
    icon: "⚽",
    logoUrl: "/games/art/fcmobile.jpg",
    bannerGradient: "from-[#164BCB]/30 via-[#292932] to-[#161616]",
    tagline: "Pilihan paket FC Points untuk pack pemain & event terbaru",
    idGuide: "UID Akun dapat dilihat pada menu Settings > Customer Service > UID Akun.",
    fields: [
      {
        key: "gameUserId",
        label: "UID Akun FC Mobile",
        placeholder: "Contoh: 1029384756",
        helperText: "UID akun FC Mobile Anda di menu pengaturan.",
        required: true,
      },
    ],
    configKey: "pricing_fcmobile",
    orderPrefix: "FCM",
  },
};

export const GAME_LIST: GameConfig[] = Object.values(GAMES);

export function getGameConfig(gameId: string): GameConfig | null {
  return GAMES[gameId.toLowerCase()] ?? null;
}
