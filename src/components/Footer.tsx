import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { BloxpopLogo } from "@/components/ui/BloxpopLogo";

const gameLinks = [
  { href: "/topup/roblox", label: "Top Up Robux" },
  { href: "/topup/mlbb", label: "Mobile Legends" },
  { href: "/topup/freefire", label: "Free Fire" },
  { href: "/topup/pubg", label: "PUBG Mobile" },
  { href: "/topup/fcmobile", label: "FC Mobile" },
];

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/#cara-order", label: "Cara Order" },
  { href: "/cek-order", label: "Lacak Pesanan" },
  { href: "/#faq", label: "Bantuan & FAQ" },
];

export function Footer() {
  return (
    <footer className="w-full max-w-full min-w-0 overflow-hidden border-t-[3px] border-[#161616] bg-[#292932] text-[#FFF8EF]">
      <div className="h-2.5 w-full bp-checker opacity-95" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-9 sm:py-12">
        {/* 3-Column Comic Pop-Art Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Col 1 */}
          <div className="md:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <BloxpopLogo variant="wordmark" size="md" />
              <span className="rounded-full border-2 border-[#161616] bg-[#FFCC00] px-2.5 py-0.5 text-[10px] font-black tracking-wider uppercase text-[#161616]">
                TOP UP. POP OFF!
              </span>
            </div>
            <p className="mt-3.5 max-w-sm text-sm text-[#FFF8EF]/80 leading-relaxed font-medium">
              BLOXPOP menghadirkan pilihan top up Roblox-first serta Mobile Legends, Free Fire, PUBG Mobile, dan FC Mobile dengan alur order yang jelas dan mudah dilacak.
            </p>
          </div>

          {/* Col 2: Katalog Game */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-[#FFCC00] mb-3">
              Katalog Game
            </h3>
            <ul className="space-y-2 text-sm font-bold">
              {gameLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    prefetch={false}
                    className="text-[#FFF8EF]/85 transition-colors duration-150 hover:text-[#FFCC00]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigasi & Bantuan + Highlight Card */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <h3 className="text-xs font-black uppercase tracking-wider text-[#FFCC00] mb-3">
                Navigasi &amp; Bantuan
              </h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      prefetch={false}
                      className="text-[#FFF8EF]/85 transition-colors duration-150 hover:text-[#FFCC00]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-[#161616] bg-[#161616]/60 px-3.5 py-2.5 flex items-center gap-2.5 text-xs font-bold text-[#FFF8EF]">
              <ShieldCheck className="h-4 w-4 text-[#FFCC00] shrink-0" strokeWidth={2.5} />
              <span>Layanan independen — tanpa password akun</span>
            </div>
          </div>
        </div>

        {/* Bottom Legal Disclaimer */}
        <div className="mt-8 border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF8EF]/65">
          <p>
            © {new Date().getFullYear()} BLOXPOP. Layanan top up independen, tidak berafiliasi resmi dengan Roblox Corporation maupun penerbit game terkait.
          </p>
          <p className="shrink-0 font-bold text-[#FFCC00]/90">
            Tanpa Password Akun • Lacak Order Real-Time
          </p>
        </div>
      </div>
    </footer>
  );
}
