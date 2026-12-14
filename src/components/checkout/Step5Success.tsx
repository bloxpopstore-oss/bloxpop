import Link from "next/link";
import { CheckCircle, Search, Home, MessageCircle } from "lucide-react";
import { formatRupiah, cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface Step5Props {
  order: {
    orderId: string;
    code: string;
    game?: string;
    itemName?: string;
    gameUserId?: string;
    gameZoneId?: string;
    robuxAmount?: number;
    totalPrice: number;
    robloxUsername?: string;
  };
  adminWhatsapp?: string;
}

export function Step5Success({ order, adminWhatsapp = "" }: Step5Props) {
  const accountText = order.gameZoneId
    ? `${order.gameUserId || order.robloxUsername} (Zone: ${order.gameZoneId})`
    : (order.gameUserId || order.robloxUsername || "-");

  const itemText = order.itemName || (order.robuxAmount ? `${order.robuxAmount.toLocaleString("id-ID")} Robux` : "-");
  const gameLabel = order.game ? order.game.toUpperCase() : "ROBLOX";

  const normalizedWa = adminWhatsapp.replace(/[^\d]/g, "").replace(/^0/, "62");
  const waMessage = [
    "Halo Admin BLOXPOP, saya mau konfirmasi pembayaran pesanan saya:",
    "",
    `• Order ID: ${order.orderId}`,
    `• Kode Cek: ${order.code}`,
    `• Game: ${gameLabel}`,
    `• ID Akun: ${accountText}`,
    `• Paket: ${itemText}`,
    `• Total Bayar: ${formatRupiah(order.totalPrice)}`,
    "",
    "Bukti transfer sudah saya unggah di website. Mohon segera diproses ya Min, terima kasih!",
  ].join("\n");

  const waHref = normalizedWa
    ? `https://wa.me/${normalizedWa}?text=${encodeURIComponent(waMessage)}`
    : "";

  const rows = [
    { label: "Order ID", value: order.orderId, mono: true },
    { label: "Kode cek status", value: order.code, mono: true, accent: true },
    { label: "Game", value: gameLabel },
    { label: "Akun / Player ID", value: accountText },
    { label: "Paket Item", value: itemText },
    { label: "Total dibayar", value: formatRupiah(order.totalPrice) },
  ];

  return (
    <div className="py-4 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFCC00] border-2 border-[#161616] text-[#161616] shadow-[2px_2px_0_#161616]">
        <CheckCircle className="h-8 w-8" aria-hidden="true" />
      </span>

      <h3 className="mt-4 text-2xl font-black tracking-tight text-[#161616] font-heading">Pesanan Berhasil Dibuat</h3>
      <p className="mt-1 text-sm text-[#4A4A57]">
        Bukti transfer telah diterima tim <span className="text-[#161616] font-bold">BLOXPOP</span> dan sedang diverifikasi.
      </p>

      <dl className="mx-auto mt-6 max-w-md divide-y divide-[#E6DAC6] rounded-xl border border-[#E6DAC6] bg-[#FFF8EF] px-4 text-left">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-4 py-2.5 text-sm">
            <dt className="text-[#4A4A57]">{r.label}</dt>
            <dd className={`text-right ${r.accent ? "font-mono font-black text-[#164BCB]" : "font-bold text-[#161616]"}`}>
              {r.value}
            </dd>
          </div>
        ))}
      </dl>

      {waHref && (
        <div className="mx-auto mt-5 max-w-md rounded-2xl border-2 border-[#161616] bg-[#FFF8EF] p-4 text-center shadow-[3px_3px_0_#161616]">
          <p className="text-xs sm:text-sm text-[#161616] font-bold leading-relaxed">
            Silakan chat admin via WhatsApp untuk konfirmasi pembayaran agar pesanan Anda segera diproses.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants(),
              "bp-brutal-btn-hero mt-3 w-full sm:w-auto rounded-2xl px-6 h-11 font-black"
            )}
          >
            <MessageCircle className="h-4 w-4" /> Chat Admin via WhatsApp
          </a>
        </div>
      )}

      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href={`/cek-order?code=${order.code}`}
          prefetch={false}
          className={cn(
            buttonVariants({ variant: waHref ? "outline" : "default" }),
            waHref
              ? "border-2 border-[#161616] bg-white text-[#161616] font-black rounded-xl shadow-[2px_2px_0_#161616] hover:bg-[#FFF0B3]"
              : "bp-brutal-btn-hero rounded-2xl px-6 h-11 font-black"
          )}
        >
          <Search className="h-4 w-4" /> Cek status pesanan
        </Link>
        <Link
          href="/"
          prefetch={false}
          className={cn(buttonVariants({ variant: "outline" }), "border-2 border-[#161616] bg-white text-[#161616] font-black rounded-xl shadow-[2px_2px_0_#161616] hover:bg-[#FFF0B3]")}
        >
          <Home className="h-4 w-4" /> Kembali ke beranda
        </Link>
      </div>
    </div>
  );
}
