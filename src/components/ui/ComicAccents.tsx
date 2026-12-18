import React from "react";
import { ShieldCheck, Lock, ClipboardCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * 3 playful yellow/black comic speed rays used around headers and steppers.
 */
export function ComicSparks({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 38 36"
      fill="none"
      aria-hidden="true"
      className={cn(
        "h-6 w-6 sm:h-7 sm:w-7 shrink-0 select-none",
        flip && "-scale-x-100",
        className
      )}
    >
      <path
        d="M4 14L22 4L25 10L6 18L4 14Z"
        fill="#FFCC00"
        stroke="#161616"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M8 24L31 15L32 21L10 28L8 24Z"
        fill="#FFCC00"
        stroke="#161616"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M15 32L32 27L31 32L17 35L15 32Z"
        fill="#FFCC00"
        stroke="#161616"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Clean blocky cartoon currency icons matching each game category.
 */
export function CurrencyIcon({
  gameId,
  size = "md",
  className = "",
}: {
  gameId: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const id = gameId.toLowerCase();
  const dim =
    size === "sm"
      ? "h-8 w-8"
      : size === "lg"
      ? "h-14 w-14 sm:h-16 sm:w-16"
      : "h-10 w-10 sm:h-11 sm:w-11";

  if (id === "mlbb" || id === "freefire") {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={cn(dim, "shrink-0", className)}
      >
        <polygon
          points="14,8 34,8 44,20 24,42 4,20"
          fill={id === "mlbb" ? "#38BDF8" : "#60A5FA"}
          stroke="#161616"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polygon
          points="14,8 34,8 29,20 19,20"
          fill="#E0F2FE"
          stroke="#161616"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon
          points="19,20 29,20 24,42"
          fill="#164BCB"
          stroke="#161616"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M4 20H44" stroke="#161616" strokeWidth="2.5" />
      </svg>
    );
  }

  if (id === "pubg") {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={cn(dim, "shrink-0", className)}
      >
        <rect
          x="6"
          y="10"
          width="36"
          height="28"
          rx="8"
          fill="#FFCC00"
          stroke="#161616"
          strokeWidth="3"
        />
        <rect
          x="11"
          y="15"
          width="26"
          height="18"
          rx="4"
          fill="#FFF0B3"
          stroke="#161616"
          strokeWidth="2"
        />
        <text
          x="24"
          y="28"
          textAnchor="middle"
          fill="#161616"
          fontSize="12"
          fontWeight="900"
          fontFamily="Arial, sans-serif"
        >
          UC
        </text>
      </svg>
    );
  }

  if (id === "fcmobile") {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={cn(dim, "shrink-0", className)}
      >
        <circle
          cx="24"
          cy="24"
          r="18"
          fill="#FFCC00"
          stroke="#161616"
          strokeWidth="3"
        />
        <circle
          cx="24"
          cy="24"
          r="12"
          fill="#FFFFFF"
          stroke="#161616"
          strokeWidth="2"
        />
        <polygon
          points="24,15 31,20 28,28 20,28 17,20"
          fill="#161616"
        />
      </svg>
    );
  }

  // Default: Roblox stacked golden blocky Robux coins with thick outline
  return (
    <svg
      viewBox="0 0 52 48"
      fill="none"
      aria-hidden="true"
      className={cn(dim, "shrink-0", className)}
    >
      {/* Back coin */}
      <g transform="translate(14, 2)">
        <polygon
          points="16,3 28,10 28,24 16,31 4,24 4,10"
          fill="#F0BE00"
          stroke="#161616"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <polygon
          points="16,9 22,12.5 22,21.5 16,25 10,21.5 10,12.5"
          fill="#FFF0B3"
          stroke="#161616"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="13.5" y="14.5" width="5" height="5" fill="#161616" rx="0.5" />
      </g>
      {/* Front coin */}
      <g transform="translate(2, 11)">
        <polygon
          points="16,3 28,10 28,24 16,31 4,24 4,10"
          fill="#FFCC00"
          stroke="#161616"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polygon
          points="16,8.5 23,12.5 23,21.5 16,25.5 9,21.5 9,12.5"
          fill="#FFF0B3"
          stroke="#161616"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="13" y="14" width="6" height="6" fill="#161616" rx="0.8" />
      </g>
    </svg>
  );
}

/**
 * Horizontal Neo-Brutalist trust strip matching the desktop reference bottom bar.
 * Strictly factual pillars without fabricated claims.
 */
export function BloxpopTrustBar({ className = "" }: { className?: string }) {
  const pillars = [
    {
      icon: ClipboardCheck,
      title: "Alur Jelas & Mudah",
      desc: "Pilih paket, isi ID akun, lalu selesaikan pembayaran.",
    },
    {
      icon: Lock,
      title: "Tanpa Password Akun",
      desc: "Privasi aman, cukup username atau User ID saja.",
    },
    {
      icon: ShieldCheck,
      title: "Pantau Status Order",
      desc: "Kirim Kode Cek ke Admin WA untuk mendapat Order ID pelacakan.",
    },
  ];

  return (
    <div
      className={cn(
        "bp-brutal-card relative overflow-hidden rounded-2xl px-4 py-4 sm:px-6 sm:py-4",
        className
      )}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Left Starburst + Crown + BLOXPOP TERPERCAYA badge */}
        <div className="flex items-center gap-3 shrink-0 pr-2">
          <div className="relative flex h-12 w-12 items-center justify-center shrink-0">
            <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <polygon
                points="32,2 40,15 56,10 50,25 63,34 48,40 53,55 37,49 30,62 24,48 8,54 14,39 1,31 15,24 10,9 26,15"
                fill="#FF3030"
                stroke="#161616"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </svg>
            <svg viewBox="0 0 28 24" className="relative z-10 h-6 w-6" aria-hidden="true">
              <path
                d="M3 19L1 6L9 12L14 3L19 12L27 6L25 19H3Z"
                fill="#FFCC00"
                stroke="#161616"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="leading-none">
            <span className="block text-sm sm:text-base font-black uppercase tracking-tight text-[#161616]">
              BLOXPOP
            </span>
            <span className="block text-xs sm:text-sm font-black uppercase tracking-tight text-[#FF3030]">
              TERPERCAYA
            </span>
          </div>
        </div>

        {/* 3 Factual Pillars with vertical dividers on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-0 sm:divide-x-2 sm:divide-[#161616]/20 flex-1">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3 sm:px-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#161616] bg-[#FFCC00] text-[#161616] shadow-[2px_2px_0_#161616]">
                <Icon className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-black text-[#161616] leading-tight">
                  {title}
                </p>
                <p className="text-[11px] sm:text-xs text-[#4A4A57] leading-snug mt-0.5">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right decorative checker pixel motif */}
        <div className="hidden xl:flex flex-col items-end justify-center gap-1 shrink-0 pl-2" aria-hidden="true">
          <div className="h-4 w-10 bp-checker border-2 border-[#161616] rounded-xs" />
          <div className="h-2.5 w-6 bg-[#FFCC00] border-2 border-[#161616] rounded-xs" />
        </div>
      </div>
    </div>
  );
}
