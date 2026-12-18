"use client";

import { useEffect, useState } from "react";
import { Search, Loader2, UserCheck, CheckCircle2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { QrisDisplay } from "@/components/ui/QrisDisplay";
import { ComicSparks } from "@/components/ui/ComicAccents";

interface OrderTrackerProps {
  initialCode?: string;
  initialOrder?: any;
  adminWhatsapp?: string;
  qrImageUrl?: string;
}

interface VerifiedRobloxAccount {
  username: string;
  nickname: string;
  avatarUrl?: string;
}

const statusMap: Record<string, { label: string; className: string; desc: string }> = {
  pending: {
    label: "Pending",
    className: "border-amber-500/40 bg-amber-50 text-amber-800 font-semibold",
    desc: "Pesanan berstatus pending. Butuh aktivasi senilai Rp. 99,123 untuk melanjutkan proses.",
  },
  pending_payment: {
    label: "Menunggu pembayaran",
    className: "border-amber-500/40 bg-amber-50 text-amber-800",
    desc: "Silakan selesaikan pembayaran dan unggah bukti transfer.",
  },
  waiting_verify: {
    label: "Menunggu verifikasi",
    className: "border-blue-500/40 bg-blue-50 text-blue-800",
    desc: "Bukti transfer diterima. Tim BLOXPOP sedang memverifikasi pembayaran Anda.",
  },
  approved: {
    label: "Pembayaran disetujui",
    className: "border-emerald-500/40 bg-emerald-50 text-emerald-800",
    desc: "Pembayaran terverifikasi. Pesanan masuk antrean pengiriman.",
  },
  processing: {
    label: "Sedang dikirim",
    className: "border-cyan-500/40 bg-cyan-50 text-cyan-800",
    desc: "Item pesanan sedang diproses dan dikirim langsung ke akun Anda.",
  },
  completed: {
    label: "Pesanan selesai",
    className: "border-[#00b869]/50 bg-emerald-50 text-emerald-700 font-semibold",
    desc: "Pesanan berhasil dikirim ke akun Anda. Terima kasih telah top up di BLOXPOP!",
  },
  rejected: {
    label: "Pesanan ditolak",
    className: "border-[#FF3030]/40 bg-[#FF3030]/10 text-[#FF3030]",
    desc: "Pesanan dibatalkan atau bukti transfer tidak valid.",
  },
  expired: {
    label: "Kedaluwarsa",
    className: "border-[#E6DAC6] bg-[#FFF8EF] text-[#4A4A57]",
    desc: "Batas waktu transfer 24 jam telah habis.",
  },
};

export function OrderTracker({
  initialCode,
  initialOrder,
  adminWhatsapp = "",
  qrImageUrl = "",
}: OrderTrackerProps) {
  const [robloxUsername, setRobloxUsername] = useState("");
  const [verifiedAccount, setVerifiedAccount] = useState<VerifiedRobloxAccount | null>(null);
  const [verifyingUser, setVerifyingUser] = useState(false);

  const [query, setQuery] = useState(initialCode || "");
  const [order, setOrder] = useState<any>(initialOrder || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialCode) return;
    const codeFromUrl = new URLSearchParams(window.location.search).get("code")?.trim();
    if (codeFromUrl) {
      setQuery(codeFromUrl.toUpperCase());
    }
  }, [initialCode]);

  const fetchOrderStatus = async (codeToCheck: string, validUsername: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `/api/order/check?q=${encodeURIComponent(codeToCheck)}&username=${encodeURIComponent(validUsername)}`
      );
      const data = await res.json();
      if (!res.ok || !data.order) {
        setError(data.error || "Order ID tidak ditemukan. Pastikan Anda memasukkan Order ID dari Admin WhatsApp.");
        setOrder(null);
      } else {
        setOrder(data.order);
      }
    } catch {
      setError("Gagal menghubungkan ke server.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyUsername = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = robloxUsername.trim();
    if (!trimmed) {
      setError("Masukkan Username Roblox Anda terlebih dahulu.");
      return;
    }

    setVerifyingUser(true);
    setError("");
    try {
      const res = await fetch("/api/game/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ game: "roblox", userId: trimmed }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || "Gagal memverifikasi Username Roblox. Coba lagi sebentar.");
        return;
      }

      if (data.status === "not_found") {
        setError(data.message || "Username Roblox tidak ditemukan. Periksa kembali ejaan Anda.");
        setVerifiedAccount(null);
        return;
      }

      const canonical = data.username || trimmed;
      const account: VerifiedRobloxAccount = {
        username: canonical,
        nickname: data.nickname || canonical,
        avatarUrl: data.avatarUrl,
      };
      setVerifiedAccount(account);
      setRobloxUsername(canonical);

      if (query.trim()) {
        await fetchOrderStatus(query.trim(), canonical);
      }
    } catch {
      setError("Gagal menghubungkan ke server verifikasi Roblox.");
    } finally {
      setVerifyingUser(false);
    }
  };

  const handleResetUsername = () => {
    setVerifiedAccount(null);
    setOrder(null);
    setError("");
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifiedAccount) {
      setError("Verifikasi Username Roblox Anda terlebih dahulu.");
      return;
    }
    if (!query.trim()) return;
    await fetchOrderStatus(query.trim(), verifiedAccount.username);
  };

  const currentStatus = order ? statusMap[order.status] || statusMap.pending_payment : null;

  return (
    <Card className="mx-auto max-w-xl p-5 sm:p-8 rounded-3xl bp-brutal-card text-[#161616]">
      <div className="flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="bp-ribbon-red rounded-full px-3.5 py-1 text-[11px] font-black uppercase tracking-wider">
            Lacak Pesanan BLOXPOP
          </span>
          <ComicSparks className="h-5 w-5" />
        </div>
        <div className="bp-ribbon-yellow inline-block rounded-xl px-4 py-1.5">
          <h2 className="text-xl sm:text-2xl text-[#161616] font-black tracking-tight skew-x-[6deg]">
            Status Pesanan
          </h2>
        </div>
        <p className="mt-3 text-sm font-medium text-[#4A4A57]">
          {verifiedAccount
            ? "Masukkan Order ID resmi yang diberikan oleh Admin WhatsApp."
            : "Langkah 1: Verifikasi Username Roblox Anda sebelum mengecek Order ID."}
        </p>
      </div>

      {/* STEP 1: Verifikasi Username Roblox */}
      {!verifiedAccount ? (
        <form onSubmit={handleVerifyUsername} className="mt-6 space-y-3">
          <div>
            <label htmlFor="roblox-track-username" className="block text-xs font-black uppercase tracking-wider text-[#161616] mb-1.5">
              Username Roblox <span className="text-[#FF3030]">*</span>
            </label>
            <div className="flex gap-2.5">
              <Input
                id="roblox-track-username"
                type="text"
                value={robloxUsername}
                onChange={(e) => setRobloxUsername(e.target.value)}
                placeholder="Contoh: GamerSejati123"
                aria-label="Username Roblox"
                autoComplete="off"
                className="min-w-0 bg-[#FFF8EF] border-2 border-[#161616]/25 text-[#161616] placeholder:text-[#4A4A57]/60 focus-visible:ring-[#164BCB] font-bold"
              />
              <Button
                type="submit"
                disabled={verifyingUser || !robloxUsername.trim()}
                className="bp-brutal-btn-yellow rounded-xl px-5 font-black shrink-0"
              >
                {verifyingUser ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserCheck className="h-4 w-4" strokeWidth={2.5} />}
                Verifikasi
              </Button>
            </div>
          </div>
          {query && (
            <p className="text-xs font-bold text-[#4A4A57]">
              Order ID <strong className="font-mono text-[#161616]">{query}</strong> tersimpan dan akan otomatis dicek setelah username terverifikasi.
            </p>
          )}
        </form>
      ) : (
        <>
          {/* Verified Account Badge */}
          <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border-2 border-[#161616] bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm text-[#161616] shadow-[3px_3px_0_#161616]">
            <div className="flex items-center gap-2.5 min-w-0">
              {verifiedAccount.avatarUrl && (
                <img
                  src={verifiedAccount.avatarUrl}
                  alt={`Avatar ${verifiedAccount.nickname}`}
                  className="h-9 w-9 rounded-full border-2 border-[#161616] bg-white object-cover shrink-0"
                />
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 font-black text-emerald-800 truncate">
                  <span className="truncate">{verifiedAccount.nickname}</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                </div>
                <span className="block text-xs font-bold text-[#4A4A57] truncate">@{verifiedAccount.username}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleResetUsername}
              className="inline-flex items-center gap-1 rounded-lg border-2 border-[#161616] bg-white px-2.5 py-1 text-xs font-black text-[#161616] hover:bg-[#FFF0B3] transition-colors shrink-0 cursor-pointer"
            >
              <RefreshCw className="h-3 w-3" />
              Ganti
            </button>
          </div>

          {/* STEP 2: Input Order ID */}
          <form onSubmit={handleSearch} className="mt-4">
            <label htmlFor="order-code-input" className="block text-xs font-black uppercase tracking-wider text-[#161616] mb-1.5">
              Order ID dari Admin WA <span className="text-[#FF3030]">*</span>
            </label>
            <div className="flex gap-2.5">
              <Input
                id="order-code-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value.toUpperCase())}
                placeholder="Masukkan Order ID dari Admin WA"
                aria-label="Order ID dari Admin WA"
                className="min-w-0 uppercase bg-[#FFF8EF] border-2 border-[#161616]/25 text-[#161616] placeholder:text-[#4A4A57]/60 focus-visible:ring-[#164BCB] font-bold"
              />
              <Button
                type="submit"
                disabled={loading || !query.trim()}
                className="bp-brutal-btn-yellow rounded-xl px-5 font-black shrink-0"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" strokeWidth={2.5} />}
                Cari
              </Button>
            </div>
          </form>
        </>
      )}

      {error && (
        <p className="mt-4 rounded-xl border-2 border-[#FF3030] bg-[#FF3030]/10 p-3 text-sm text-[#FF3030] font-bold" role="alert">
          {error}
        </p>
      )}

      {verifiedAccount && order && currentStatus ? (
        <div className="mt-6 border-t-2 border-[#161616]/15 pt-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold text-[#4A4A57]">Status pesanan</span>
            <Badge variant="outline" className={currentStatus.className}>{currentStatus.label}</Badge>
          </div>
          <p className="mt-3 rounded-xl bg-[#FFF8EF] border-2 border-[#161616]/20 p-3.5 text-sm leading-6 text-[#161616] font-medium">
            {currentStatus.desc}
          </p>

          {order.adminNote && (
            <p className="mt-3 rounded-xl border-2 border-amber-500/60 bg-amber-50 p-3 text-sm text-amber-900">
              <strong className="text-amber-700">Catatan admin:</strong> {order.adminNote}
            </p>
          )}

          {order.requiresActivation && qrImageUrl && (
            <QrisDisplay
              src={qrImageUrl}
              alt="QRIS Aktivasi BLOXPOP"
              title={`QRIS Aktivasi ${order.activationAmountText ? `(${order.activationAmountText})` : ""}`}
              downloadFilename={`qris-aktivasi-${order.orderId}.png`}
              caption={
                <>
                  Scan QRIS di atas untuk melakukan aktivasi senilai{" "}
                  <strong className="text-[#161616]">{order.activationAmountText || "Rp. 99,123"}</strong>.
                </>
              }
            />
          )}

          <dl className="mt-4 divide-y divide-[#161616]/10 rounded-xl border-2 border-[#161616]/20 bg-[#FFF8EF] px-4 text-sm">
            {[
              ["Order ID", order.orderId],
              ["Game", (order.game ? order.game.toUpperCase() : "ROBLOX")],
              ["Username Roblox", `@${verifiedAccount.username}`],
            ].map(([label, value]) => (
              <div key={label as string} className="flex justify-between gap-4 py-2.5">
                <dt className="text-[#4A4A57] font-medium">{label}</dt>
                <dd className="text-right font-black text-[#161616]">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 text-center">
            {adminWhatsapp && (
              <a
                href={`https://wa.me/${adminWhatsapp}?text=${encodeURIComponent(`Halo Admin BLOXPOP, saya (@${verifiedAccount.username}) ingin menanyakan status pesanan saya dengan Order ID: ${order.orderId} (Kode: ${order.code})`)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-black text-[#164BCB] underline underline-offset-4 transition-colors duration-150 hover:text-[#FF3030]"
              >
                Butuh bantuan? Hubungi admin via WhatsApp
              </a>
            )}
          </div>
        </div>
      ) : (
        <p className="mt-5 rounded-xl bg-[#FFF8EF] border-2 border-[#161616]/20 p-3.5 text-sm text-[#4A4A57] font-medium">
          {verifiedAccount
            ? "Akun Roblox berhasil diverifikasi. Masukkan Order ID yang Anda terima dari Admin WhatsApp di atas."
            : "Masukkan Username Roblox Anda terlebih dahulu. Setelah pembayaran, kirimkan Kode Cek ke Admin WhatsApp untuk mendapatkan Order ID."}
        </p>
      )}
    </Card>
  );
}
