import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ComicSparks, CurrencyIcon } from "@/components/ui/ComicAccents";

const OTHER_GAMES = [
  {
    id: "mlbb",
    name: "Mobile Legends",
    currency: "Diamonds & WDP",
    art: "/games/art/mlbb.png",
    topBand: "bg-[#164BCB] text-white",
    tag: "MOBA POPULER",
  },
  {
    id: "freefire",
    name: "Free Fire",
    currency: "Diamonds & Member",
    art: "/games/art/freefire.webp",
    topBand: "bg-[#FF3030] text-white",
    tag: "BATTLE ROYALE",
  },
  {
    id: "pubg",
    name: "PUBG Mobile",
    currency: "Unknown Cash (UC)",
    art: "/games/art/pubg.jpg",
    topBand: "bg-[#FFCC00] text-[#161616]",
    tag: "DIRECT UID",
  },
  {
    id: "fcmobile",
    name: "FC Mobile",
    currency: "FC Points / Silver",
    art: "/games/art/fcmobile.jpg",
    topBand: "bg-[#292932] text-[#FFCC00]",
    tag: "SPORTS",
  },
];

export function GameCatalogGrid() {
  return (
    <section
      id="katalog"
      className="py-10 sm:py-14 scroll-mt-18"
      aria-label="Top Up Game Lainnya"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="bp-ribbon-red rounded-full px-3.5 py-1 text-[11px] font-black uppercase tracking-wider">
                GAME LAINNYA
              </span>
              <ComicSparks className="h-5 w-5" />
            </div>
            <div className="flex items-center gap-2.5">
              <div className="bp-ribbon-yellow inline-block rounded-xl px-4 py-1.5">
                <h2 className="text-xl sm:text-3xl text-[#161616] font-black tracking-tight skew-x-[6deg]">
                  Top Up Game Lainnya
                </h2>
              </div>
              <ComicSparks className="hidden sm:block" />
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#4A4A57] font-bold max-w-md">
            Selain Robux, kamu juga bisa top up game mobile populer lainnya di BLOXPOP.
          </p>
        </div>

        {/* Clean 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {OTHER_GAMES.map((game) => (
            <Link
              key={game.id}
              href={`/topup/${game.id}`}
              prefetch={false}
              className="group rounded-3xl border-[3px] border-[#161616] bg-white shadow-[5px_5px_0_#161616] hover:-translate-y-1 hover:shadow-[7px_7px_0_#161616] transition-all overflow-hidden flex flex-col justify-between cursor-pointer"
            >
              {/* Color-coded Comic Header Band */}
              <div className={`px-4 py-2.5 border-b-[2.5px] border-[#161616] flex items-center justify-between gap-2 ${game.topBand}`}>
                <span className="text-[10px] font-black uppercase tracking-wider truncate">
                  {game.tag}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} />
              </div>

              {/* Clean White Body */}
              <div className="p-4 flex items-center gap-3.5 flex-1">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-[#161616] bg-[#292932] shadow-[2px_2px_0_#161616]">
                  <img
                    src={game.art}
                    alt={game.name}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <CurrencyIcon gameId={game.id} size="sm" className="h-5 w-5" />
                    <span className="text-[11px] font-bold text-[#4A4A57] truncate">
                      {game.currency}
                    </span>
                  </div>
                  <h3 className="mt-1 text-base font-black text-[#161616] truncate group-hover:text-[#164BCB] transition-colors">
                    {game.name}
                  </h3>
                  <span className="mt-1.5 inline-block rounded-full border border-[#161616] bg-[#FFF0B3] px-2.5 py-0.5 text-[10px] font-black text-[#161616] group-hover:bg-[#FFCC00]">
                    Top Up →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
