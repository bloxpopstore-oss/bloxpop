import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { ComicTicker } from "@/components/ComicTicker";
import { RobloxSpotlightSection } from "@/components/RobloxSpotlightSection";
import { GameCatalogGrid } from "@/components/GameCatalogGrid";
import { HowItWorksComic } from "@/components/HowItWorksComic";
import { Testimonials, Testimonial } from "@/components/Testimonials";
import { HelpAndPaymentBento } from "@/components/HelpAndPaymentBento";
import { getConfigValue, RekeningItem } from "@/services/config";
import {
  DEFAULT_PRICING,
  DEFAULT_REKENING,
  DEFAULT_ADMIN_WHATSAPP,
  DEFAULT_SERVICE_HOURS,
  DEFAULT_TESTIMONIALS,
  UniversalGamePackage,
} from "@/services/defaults";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [rawPricing, testimonials, adminWhatsapp, bannerUrl, rekeningList, serviceHours] =
    await Promise.all([
      getConfigValue<any[]>("pricing", DEFAULT_PRICING),
      getConfigValue<Testimonial[]>("testimonials", DEFAULT_TESTIMONIALS),
      getConfigValue<string>("admin_whatsapp", DEFAULT_ADMIN_WHATSAPP),
      getConfigValue<string>("banner_image_url", ""),
      getConfigValue<RekeningItem[]>("rekening", DEFAULT_REKENING),
      getConfigValue<string>("service_hours", DEFAULT_SERVICE_HOURS),
    ]);

  const pricingSource =
    rawPricing && rawPricing.length > 0 ? rawPricing : DEFAULT_PRICING;

  const robloxPackages: UniversalGamePackage[] = pricingSource.map((p: any) => {
    const amount = Number(p.amount ?? p.robux ?? 0);
    return {
      id: String(p.id || `rbx-${amount}`),
      name: String(p.name || `${amount.toLocaleString("id-ID")} Robux`),
      amount,
      price: Number(p.price) || 0,
      popular: Boolean(p.popular || Number(p.price) === 100000 || amount === 6500),
    };
  });

  const activeTestimonials =
    testimonials && testimonials.length > 0 ? testimonials : DEFAULT_TESTIMONIALS;

  return (
    <div className="flex min-h-screen w-full max-w-full min-w-0 flex-col overflow-x-hidden bp-paper-dots">
      <Navbar />
      <main className="flex-1 w-full min-w-0 max-w-full overflow-x-hidden pb-12 sm:pb-0">
        <HeroSection bannerUrl={bannerUrl} />
        <ComicTicker />
        <RobloxSpotlightSection packages={robloxPackages} />
        <GameCatalogGrid />
        <HowItWorksComic />
        <Testimonials items={activeTestimonials} />
        <HelpAndPaymentBento
          rekeningList={rekeningList}
          whatsapp={adminWhatsapp}
          serviceHours={serviceHours}
        />
      </main>
      <Footer />
    </div>
  );
}
