"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp({ whatsapp }: { whatsapp: string }) {
  const pathname = usePathname();

  // Di panel admin tidak perlu tombol "hubungi admin".
  if (!whatsapp || pathname.startsWith("/admin")) return null;

  const isTopup = pathname.startsWith("/topup/");

  return (
    <a
      href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Halo BLOXPOP, saya ingin bertanya soal pilihan top up game.")}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat admin via WhatsApp"
      className={`fixed right-4 sm:right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border-[2.5px] border-[#161616] bg-[#25D366] text-white shadow-[3px_3px_0_#161616] transition-transform duration-150 hover:scale-105 ${
        isTopup ? "bottom-24 lg:bottom-5" : "bottom-5"
      }`}
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
