import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GameComicBanner } from "@/components/checkout/GameComicBanner";
import { DynamicCheckoutWizard } from "@/components/checkout/DynamicCheckoutWizard";
import { BloxpopTrustBar } from "@/components/ui/ComicAccents";
import { getGameConfig } from "@/lib/games";
import { getConfigValue, RekeningItem } from "@/services/config";
import { DEFAULT_REKENING, DEFAULT_ADMIN_WHATSAPP, getDefaultPackagesForGame, UniversalGamePackage } from "@/services/defaults";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ game: string }>;
  searchParams: Promise<{ package?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { game } = await params;
  const config = getGameConfig(game);
  if (!config) return { title: "Game Tidak Ditemukan" };

  return {
    title: `Top Up ${config.name} - BLOXPOP`,
    description: `Cek pilihan paket ${config.currencyName} ${config.name} di BLOXPOP. Alur pemesanan jelas tanpa password akun, pembayaran via QRIS dan Transfer Bank.`,
  };
}

export default async function TopupGamePage({ params, searchParams }: PageProps) {
  const { game } = await params;
  const { package: initialPackageId } = await searchParams;

  const gameConfig = getGameConfig(game);
  if (!gameConfig) {
    notFound();
  }

  const defaultPackages = getDefaultPackagesForGame(gameConfig.id);
  const [rawPackages, rekeningList, qrImageUrl, adminWhatsapp] = await Promise.all([
    getConfigValue<any[]>(gameConfig.configKey, defaultPackages),
    getConfigValue<RekeningItem[]>("rekening", DEFAULT_REKENING),
    getConfigValue<string>("qr_image_url", ""),
    getConfigValue<string>("admin_whatsapp", DEFAULT_ADMIN_WHATSAPP),
  ]);

  const packages: UniversalGamePackage[] = (rawPackages && rawPackages.length > 0 ? rawPackages : defaultPackages).map(
    (p: any, idx: number) => {
      const amount = Number(p.amount ?? p.robux ?? 0);
      const isRoblox = gameConfig.id === "roblox";
      const defaultId = isRoblox ? `rbx-${amount}` : `${gameConfig.id}-${amount || idx}`;
      const defaultName = isRoblox
        ? `${amount.toLocaleString("id-ID")} Robux`
        : `${amount.toLocaleString("id-ID")} ${gameConfig.currencyName}`;

      return {
        id: String(p.id || defaultId),
        name: String(p.name || defaultName),
        amount,
        price: Number(p.price) || 0,
        popular: Boolean(p.popular || Number(p.price) === 100000 || (isRoblox && amount === 6500)),
      };
    }
  );

  return (
    <div className="flex min-h-screen w-full max-w-full min-w-0 flex-col overflow-x-hidden bg-[#FFF8EF]">
      <Navbar />
      <GameComicBanner gameConfig={gameConfig} />

      <main className="flex-1 w-full min-w-0 max-w-full overflow-x-hidden px-3 sm:px-6 py-5 sm:py-8 pb-28 lg:pb-12">
        <div className="mx-auto max-w-6xl">
          {/* 5-Step Checkout Wizard */}
          <DynamicCheckoutWizard
            gameConfig={gameConfig}
            packages={packages && packages.length > 0 ? packages : defaultPackages}
            rekeningList={rekeningList}
            qrImageUrl={qrImageUrl}
            initialPackageId={initialPackageId}
            adminWhatsapp={adminWhatsapp}
          />

          {/* Neo-Brutalist Trust Strip */}
          <BloxpopTrustBar className="mt-8 sm:mt-10" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
