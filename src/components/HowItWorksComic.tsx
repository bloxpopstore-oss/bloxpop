import { Gamepad2, UserCheck, QrCode, Search } from "lucide-react";
import { ComicSparks } from "@/components/ui/ComicAccents";

const COMIC_PANELS = [
  {
    step: "PANEL 01",
    band: "bg-[#FFCC00] text-[#161616]",
    icon: Gamepad2,
    title: "Pilih Game & Paket",
    desc: "Pilih Robux atau game lain sesuai nominal yang tersedia.",
  },
  {
    step: "PANEL 02",
    band: "bg-[#164BCB] text-white",
    icon: UserCheck,
    title: "Isi ID Akun",
    desc: "Cukup masukkan Username Roblox atau User ID tanpa password.",
  },
  {
    step: "PANEL 03",
    band: "bg-[#FF3030] text-white",
    icon: QrCode,
    title: "Bayar & Unggah Bukti",
    desc: "Transfer atau scan QRIS, lalu kirim screenshot bukti bayar.",
  },
  {
    step: "PANEL 04",
    band: "bg-[#292932] text-[#FFCC00]",
    icon: Search,
    title: "Lacak Status Order",
    desc: "Gunakan Order ID atau kode cek 8 karakter kapan saja.",
  },
];

export function HowItWorksComic() {
  return (
    <section
      id="cara-order"
      className="py-10 sm:py-14 border-y-[3px] border-[#161616] bg-[#F5ECD9]/65 scroll-mt-18"
      aria-label="Cara Top Up di BLOXPOP"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="bp-ribbon-red rounded-full px-3.5 py-1 text-[11px] font-black uppercase tracking-wider">
                ALUR ORDER
              </span>
              <ComicSparks className="h-5 w-5" />
            </div>
            <div className="flex items-center gap-2.5">
              <div className="bp-ribbon-yellow inline-block rounded-xl px-4 py-1.5">
                <h2 className="text-xl sm:text-3xl text-[#161616] font-black tracking-tight skew-x-[6deg]">
                  4 Langkah Mudah Top Up
                </h2>
              </div>
              <ComicSparks className="hidden sm:block" />
            </div>
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#4A4A57] max-w-md">
            Alur jelas dari pilih paket sampai lacak status pesanan tanpa perlu login akun game.
          </p>
        </div>

        {/* 4-Panel Comic Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {COMIC_PANELS.map(({ step, band, icon: Icon, title, desc }) => (
            <article
              key={step}
              className="rounded-2xl border-[3px] border-[#161616] bg-white shadow-[5px_5px_0_#161616] overflow-hidden flex flex-col"
            >
              <div className={`px-4 py-2 border-b-[2.5px] border-[#161616] flex items-center justify-between ${band}`}>
                <span className="text-xs font-black tracking-wider uppercase">{step}</span>
                <Icon className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              </div>
              <div className="p-4 sm:p-5 flex-1">
                <h3 className="text-base font-black text-[#161616] leading-snug">
                  {title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4A4A57] font-medium leading-relaxed">
                  {desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
