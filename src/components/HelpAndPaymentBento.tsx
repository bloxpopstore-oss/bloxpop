"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ShieldCheck, MessageCircle, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RekeningItem } from "@/services/config";
import { PaymentBadge } from "@/components/ui/PaymentLogos";
import { ComicSparks } from "@/components/ui/ComicAccents";

const faqs = [
  {
    q: "Bagaimana cara top up Robux dan game lain di BLOXPOP?",
    a: "Pilih game di katalog, tentukan paket nominal yang kamu mau, isi username Roblox atau User ID game tanpa password, lalu lakukan pembayaran dan unggah bukti transfer di halaman checkout.",
  },
  {
    q: "Metode pengiriman apa yang dipakai untuk Robux?",
    a: "Pengiriman Robux diproses via Game Pass atau Group Payout sesuai metode paket yang tersedia pada akun Roblox tujuan.",
  },
  {
    q: "Apakah BLOXPOP meminta password akun game?",
    a: "Tidak pernah. BLOXPOP hanya membutuhkan username Roblox atau User ID / Zone ID game kamu. Jangan pernah bagikan password akun ke siapa pun.",
  },
  {
    q: "Bagaimana cara melacak status pesanan saya?",
    a: "Setelah pembayaran dan unggah bukti transfer, kamu otomatis mendapatkan Kode Cek Status 8 karakter. Kirimkan kode tersebut ke Admin WhatsApp untuk mendapatkan Order ID yang bisa dicek di halaman Lacak Order.",
  },
];

export function HelpAndPaymentBento({
  rekeningList,
  whatsapp,
  serviceHours,
}: {
  rekeningList: RekeningItem[];
  whatsapp: string;
  serviceHours: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const rawList = [
    "QRIS",
    ...(rekeningList && rekeningList.length > 0
      ? rekeningList.map((r) => r.bank)
      : ["BCA", "BRI", "DANA", "GoPay"]),
  ];

  const uniqueMethods = Array.from(
    new Set(
      rawList.map((m) => {
        const u = m.toUpperCase().trim();
        if (u.includes("GOPAY")) return "GoPay";
        if (u.includes("QRIS")) return "QRIS";
        if (u.includes("BCA")) return "BCA";
        if (u.includes("BRI")) return "BRI";
        if (u.includes("DANA")) return "DANA";
        if (u.includes("MANDIRI")) return "Mandiri";
        if (u.includes("SHOPEE")) return "ShopeePay";
        return m.trim();
      })
    )
  );

  return (
    <section
      id="faq"
      className="w-full max-w-full min-w-0 overflow-hidden py-12 sm:py-16 scroll-mt-18"
      aria-label="Pembayaran dan Bantuan FAQ"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Left Column (lg:col-span-5): Payment Card + Mascot Support Card */}
          <div className="lg:col-span-5 space-y-5">
            {/* Card 1: Pilihan Pembayaran */}
            <div className="bp-brutal-card rounded-3xl overflow-hidden">
              <div className="border-b-[2.5px] border-[#161616] bg-[#FFCC00] px-5 py-3.5 flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#161616] shrink-0" strokeWidth={2.5} />
                <h2 className="text-sm sm:text-base font-black uppercase tracking-wider text-[#161616]">
                  Pilihan Pembayaran
                </h2>
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-2">
                  {uniqueMethods.map((method) => (
                    <PaymentBadge key={method} method={method} />
                  ))}
                </div>
                <p className="mt-3.5 text-xs font-medium text-[#4A4A57] leading-relaxed">
                  QRIS, transfer bank, dan e-wallet sesuai metode yang tersedia saat checkout.
                </p>
              </div>
            </div>

            {/* Card 2: Mascot Support Card */}
            <div className="rounded-3xl border-[3px] border-[#161616] bg-[#164BCB] text-white shadow-[5px_5px_0_#161616] p-5">
              <div className="flex items-start gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-[#161616] bg-[#FFCC00] shadow-[2px_2px_0_#161616]">
                  <Image
                    src="/brand/bloxpop-avatar.png"
                    alt="BLOXPOP Support"
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-full border border-[#161616] bg-[#FF3030] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                    CS ADMIN
                  </span>
                  <h3 className="mt-1.5 text-lg font-black text-white leading-tight">
                    Butuh Bantuan Order?
                  </h3>
                  <p className="mt-1 text-xs text-white/90 font-medium">
                    Jam operasional: {serviceHours}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                {whatsapp ? (
                  <a
                    href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Halo BLOXPOP, saya ingin bertanya soal pilihan top up game.")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bp-brutal-btn-yellow w-full inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-black"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
                    <span>Tanya Admin via WhatsApp →</span>
                  </a>
                ) : (
                  <Link
                    href="/cek-order"
                    prefetch={false}
                    className="bp-brutal-btn-yellow w-full inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-black"
                  >
                    <Search className="h-4 w-4" strokeWidth={2.5} />
                    <span>Lacak Status Pesanan →</span>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Right Column (lg:col-span-7): Numbered Comic FAQ Panel */}
          <div className="lg:col-span-7 bp-brutal-card rounded-3xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="bp-ribbon-red rounded-full px-3.5 py-1 text-[11px] font-black uppercase tracking-wider">
                Bantuan &amp; FAQ
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#161616]">
                Pertanyaan Umum
              </h2>
              <ComicSparks className="h-5 w-5" />
            </div>

            <div className="divide-y-2 divide-[#161616]/15">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 py-4 text-left text-sm font-black text-[#161616] transition-colors duration-150 hover:text-[#164BCB]"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#161616] bg-[#FFCC00] text-[11px] font-black text-[#161616]">
                          Q{idx + 1}
                        </span>
                        <span className="min-w-0">{faq.q}</span>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        strokeWidth={2.5}
                        className={cn(
                          "h-4 w-4 shrink-0 text-[#161616] transition-transform duration-200",
                          isOpen && "rotate-180 text-[#FF3030]"
                        )}
                      />
                    </button>
                    <div className="accordion" data-open={isOpen}>
                      <div>
                        <p className="pb-4 pl-9.5 pr-4 text-sm leading-6 text-[#4A4A57] font-medium">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
