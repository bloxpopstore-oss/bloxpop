"use client";

import { useState, useEffect } from "react";
import { formatRupiah, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Step3Payment } from "./Step3Payment";
import { Step4UploadProof } from "./Step4UploadProof";
import { Step5Success } from "./Step5Success";
import { ComicSparks, CurrencyIcon } from "@/components/ui/ComicAccents";
import { createOrderAction, submitPaymentProofAction } from "@/app/actions/order";
import {
  Check,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Info,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Box,
  User,
  Flame,
} from "lucide-react";
import type { GameConfig } from "@/lib/games";

type AccountValidationState =
  | { state: "idle" }
  | { state: "loading" }
  | {
      state: "valid";
      nickname: string;
      username?: string;
      region?: string;
      avatarUrl?: string;
      source: "official" | "community";
    }
  | { state: "not_found"; message: string; source: "official" | "community" | "format" }
  | { state: "unavailable" | "format_only"; message: string };

interface DynamicCheckoutWizardProps {
  gameConfig: GameConfig;
  packages?: Array<{ id: string; name: string; price: number; amount?: number; popular?: boolean }>;
  rekeningList: Array<{ bank: string; nomor: string; atasNama: string }>;
  qrImageUrl?: string;
  initialPackageId?: string;
  defaultPackages?: Array<{ id: string; name: string; price: number; amount?: number; popular?: boolean }>;
  adminWhatsapp?: string;
}

export function DynamicCheckoutWizard({
  gameConfig,
  packages,
  rekeningList,
  qrImageUrl,
  initialPackageId,
  defaultPackages,
  adminWhatsapp,
}: DynamicCheckoutWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  const availablePackages =
    packages && packages.length > 0
      ? packages
      : defaultPackages && defaultPackages.length > 0
      ? defaultPackages
      : [];

  const initialPkg = initialPackageId
    ? availablePackages.find((p) => p.id === initialPackageId) || availablePackages[0]
    : availablePackages[0];

  const [selectedPackage, setSelectedPackage] = useState(
    initialPkg || { id: "", name: "", price: 0, amount: 0 }
  );

  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    gameUserId: "",
    gameZoneId: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [createdOrder, setCreatedOrder] = useState<any>(null);
  const [proofToken, setProofToken] = useState("");
  const [validation, setValidation] = useState<AccountValidationState>({ state: "idle" });
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    if (initialPackageId) return;
    const pkgFromUrl = new URLSearchParams(window.location.search).get("package")?.trim();
    if (!pkgFromUrl) return;
    const matched = availablePackages.find((p) => p.id === pkgFromUrl);
    if (matched) {
      setSelectedPackage(matched);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (step !== 2) return;

    const userId = formData.gameUserId.trim();
    const zoneId = formData.gameZoneId.trim();

    const meetsThreshold =
      gameConfig.id === "roblox"
        ? userId.length >= 3
        : gameConfig.id === "mlbb"
        ? userId.length >= 5 && zoneId.length >= 3
        : userId.length >= 5;

    if (!meetsThreshold) {
      setValidation({ state: "idle" });
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setValidation({ state: "loading" });
      try {
        const res = await fetch("/api/game/validate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ game: gameConfig.id, userId, zoneId }),
          signal: controller.signal,
        });

        const data = await res.json();
        if (controller.signal.aborted) return;

        if (!res.ok) {
          setValidation({
            state: "unavailable",
            message: data?.error || "Gagal memeriksa akun. Anda tetap bisa melanjutkan pesanan.",
          });
          return;
        }

        if (data.status === "valid" && data.nickname) {
          setValidation({
            state: "valid",
            nickname: data.nickname,
            username: data.username,
            region: data.region,
            avatarUrl: data.avatarUrl,
            source: data.source === "official" ? "official" : "community",
          });
        } else if (data.status === "not_found") {
          setValidation({
            state: "not_found",
            message: data.message || "Akun tidak ditemukan.",
            source: data.source || "community",
          });
        } else if (data.status === "format_only") {
          setValidation({
            state: "format_only",
            message: data.message || "Format ID valid.",
          });
        } else {
          setValidation({
            state: "unavailable",
            message:
              data.message || "Verifikasi otomatis belum tersedia. Anda tetap bisa melanjutkan pesanan.",
          });
        }
      } catch (err: any) {
        if (err?.name === "AbortError") return;
        setValidation({
          state: "unavailable",
          message: "Gagal memeriksa akun. Anda tetap bisa melanjutkan pesanan.",
        });
      }
    }, 700);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [step, gameConfig.id, formData.gameUserId, formData.gameZoneId, retryKey]);

  const steps = [
    `Pilih ${gameConfig.shortName}`,
    "Data Akun",
    "Bayar",
    "Upload Bukti",
    "Selesai",
  ];

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!selectedPackage.id || selectedPackage.price <= 0) {
      setError("Silakan pilih paket item terlebih dahulu.");
      return;
    }

    if (!formData.name.trim() || !formData.whatsapp.trim()) {
      setError("Nama pemesan dan Nomor WhatsApp wajib diisi.");
      return;
    }

    if (!formData.gameUserId.trim()) {
      setError(`${gameConfig.fields[0]?.label || "ID Akun"} wajib diisi.`);
      return;
    }

    if (
      gameConfig.id === "roblox" &&
      validation.state === "not_found" &&
      validation.source === "official"
    ) {
      setError("Username Roblox tidak ditemukan. Periksa kembali ejaan username Anda.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await createOrderAction({
        game: gameConfig.id,
        packageId: selectedPackage.id,
        itemName: selectedPackage.name,
        robuxAmount: selectedPackage.amount || 0,
        price: selectedPackage.price,
        gameUserId: formData.gameUserId.trim(),
        gameZoneId: formData.gameZoneId ? formData.gameZoneId.trim() : undefined,
        name: formData.name.trim(),
        whatsapp: formData.whatsapp.trim(),
      });

      if (!res.success) {
        setError(res.error || "Gagal membuat pesanan.");
        return;
      }

      setCreatedOrder(res.order);
      setProofToken(res.proofToken);
      setStep(3);
    } catch (err: any) {
      setError(`Terjadi kesalahan sistem: ${err?.message || "Coba lagi nanti."}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* === 5-STEP CONNECTED COMIC STEPPER === */}
      <div className="mb-6 sm:mb-7" aria-label="Progres pemesanan">
        {/* Desktop Stepper (>= sm) */}
        <div className="hidden sm:flex items-center justify-center gap-2 max-w-4xl mx-auto">
          <ComicSparks flip />
          <div className="relative flex-1 flex items-center justify-between">
            <div className="pointer-events-none absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[2.5px] bg-[#161616]" />
            {steps.map((label, index) => {
              const stepNum = index + 1;
              const isCurrent = step === stepNum;
              const isDone = step > stepNum;
              return (
                <div
                  key={label}
                  className={cn(
                    "relative z-10 inline-flex items-center gap-2 rounded-full border-[2.5px] border-[#161616] px-3 py-1.5 text-xs font-black transition-all",
                    isCurrent
                      ? "bg-[#FFCC00] text-[#161616] shadow-[3px_3px_0_#161616] scale-105"
                      : isDone
                      ? "bg-[#FFF0B3] text-[#161616]"
                      : "bg-white text-[#161616]"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#161616] text-[10px] font-black",
                      isCurrent
                        ? "bg-[#FF3030] text-white"
                        : isDone
                        ? "bg-[#00b869] text-white"
                        : "bg-[#FFF8EF] text-[#161616]"
                    )}
                  >
                    {isDone ? <Check className="h-3 w-3" strokeWidth={3} /> : stepNum}
                  </span>
                  <span className="whitespace-nowrap">{label}</span>
                </div>
              );
            })}
          </div>
          <ComicSparks />
        </div>

        {/* Mobile Stepper (< sm) */}
        <div className="sm:hidden relative px-1">
          <div className="pointer-events-none absolute left-8 right-8 top-4 h-[2px] bg-[#161616]/35" />
          <ol className="relative z-10 grid grid-cols-5 gap-1">
            {steps.map((label, index) => {
              const stepNum = index + 1;
              const isCurrent = step === stepNum;
              const isDone = step > stepNum;
              return (
                <li key={label} className="flex flex-col items-center gap-1.5">
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#161616] text-xs font-black transition-all",
                      isCurrent
                        ? "bg-[#FFCC00] text-[#161616] shadow-[2px_2px_0_#161616]"
                        : isDone
                        ? "bg-[#00b869] text-white"
                        : "bg-white text-[#161616]"
                    )}
                  >
                    {isDone ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : stepNum}
                  </span>
                  <span
                    className={cn(
                      "w-full rounded-lg px-1 py-0.5 text-center text-[10px] leading-tight font-bold",
                      isCurrent
                        ? "bg-[#FFCC00] text-[#161616] border border-[#161616] font-black"
                        : "bg-[#F5ECD9] text-[#4A4A57]"
                    )}
                  >
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* === 2-COLUMN DESKTOP GRID (Steps 1–4) OR CENTERED SUCCESS (Step 5) === */}
      <div
        className={cn(
          step === 5
            ? "mx-auto max-w-2xl"
            : "grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start"
        )}
      >
        {/* Main Left Panel */}
        <Card
          className={cn(
            "rounded-3xl p-4 sm:p-6 bp-brutal-card text-[#161616] w-full max-w-full min-w-0 overflow-hidden",
            step !== 5 && "lg:col-span-8"
          )}
        >
          {/* STEP 1: Package Selection */}
          {step === 1 && (
            <div>
              {/* Desktop Header Ribbon */}
              <div className="hidden sm:flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <div className="bp-ribbon-red inline-flex items-center rounded-full px-4 py-1.5 text-sm font-black">
                    1. Pilih Paket {gameConfig.currencyName}
                  </div>
                  <ComicSparks className="h-6 w-6" />
                </div>
                <span className="rounded-full border-2 border-[#161616] bg-[#FFF0B3] px-3 py-1 text-xs font-black text-[#161616]">
                  {gameConfig.name}
                </span>
              </div>

              {/* Mobile Centered Tilted Ribbon Header */}
              <div className="sm:hidden flex items-center justify-center gap-2 mb-4">
                <ComicSparks flip className="h-5 w-5" />
                <div className="bp-ribbon-yellow rounded-xl px-4 py-1.5 text-center">
                  <h3 className="text-base font-black text-[#161616] skew-x-[6deg]">
                    Pilih Paket {gameConfig.currencyName}
                  </h3>
                </div>
                <ComicSparks className="h-5 w-5" />
              </div>

              {/* Nominal Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-4 sm:gap-x-3.5 sm:gap-y-4 pt-1">
                {availablePackages.map((item) => {
                  const isSelected = selectedPackage.id === item.id;
                  const isBestSeller = Boolean(item.popular || item.price === 100000);
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setSelectedPackage(item)}
                      aria-pressed={isSelected}
                      className={cn(
                        "relative rounded-2xl border-[2.5px] border-[#161616] p-3 pt-4 text-center transition-all duration-150 cursor-pointer flex flex-col items-center justify-between min-w-0",
                        isSelected
                          ? cn("bg-[#FFCC00] shadow-[4px_4px_0_#161616] -translate-y-0.5", isBestSeller && "ring-2 ring-[#164BCB]")
                          : isBestSeller
                            ? "bg-[#FFF0B3] ring-2 ring-[#FFCC00] shadow-[4px_4px_0_#161616] hover:bg-[#FFE680]"
                            : "bg-white hover:bg-[#FFF8EF] hover:shadow-[3px_3px_0_#161616]"
                      )}
                    >
                      {isBestSeller && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1 whitespace-nowrap rounded-full border-2 border-[#161616] bg-[#164BCB] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white shadow-[2px_2px_0_#161616]">
                          <Flame className="h-3 w-3 text-[#FFCC00] fill-[#FFCC00]" aria-hidden="true" />
                          Best Seller
                        </span>
                      )}

                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute -top-2 -right-2 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#161616] bg-[#FF3030] text-white shadow-[1px_1px_0_#161616]"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                      )}

                      <div className="mt-0.5 mb-1.5 flex items-center justify-center">
                        <CurrencyIcon gameId={gameConfig.id} size="md" />
                      </div>

                      <div className="text-sm sm:text-base font-black tracking-tight text-[#161616] leading-tight line-clamp-2">
                        {item.name}
                      </div>

                      {/* Signature Red Price Pill */}
                      <div className="mt-2.5 w-full rounded-full border-[2px] border-[#161616] bg-[#FF3030] px-2 py-1 text-xs sm:text-sm font-black text-white">
                        {formatRupiah(item.price)}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Tablet Inline Continue CTA (visible sm–md, hidden on lg where right summary handles it and < sm where sticky bar handles it) */}
              <div className="hidden sm:flex lg:hidden mt-6 items-center justify-between gap-3 pt-4 border-t-2 border-[#161616]/15">
                <div>
                  <span className="text-xs font-bold text-[#4A4A57] block">Total</span>
                  <span className="text-xl font-black text-[#FF3030]">
                    {selectedPackage.price ? formatRupiah(selectedPackage.price) : "Pilih paket"}
                  </span>
                </div>
                <Button
                  type="button"
                  disabled={!selectedPackage || !selectedPackage.price}
                  onClick={() => setStep(2)}
                  className="bp-brutal-btn-hero rounded-2xl px-6 h-12 text-sm font-black cursor-pointer disabled:opacity-50"
                >
                  Lanjut ke Data Akun <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: Account & Buyer Data Form */}
          {step === 2 && (
            <form onSubmit={handleCreateOrder}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <div className="bp-ribbon-red inline-flex items-center rounded-full px-4 py-1.5 text-sm font-black">
                    2. Data Akun {gameConfig.shortName}
                  </div>
                  <ComicSparks className="h-5 w-5" />
                </div>
                <span className="rounded-full border-2 border-[#161616] bg-[#FFF0B3] px-3 py-0.5 text-xs font-black text-[#161616]">
                  Langkah 2 dari 5
                </span>
              </div>
              <p className="text-sm font-medium text-[#4A4A57]">
                Isi identitas akun game tempat item akan dikirimkan. Kami tidak pernah meminta password.
              </p>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl border-2 border-[#161616]/25 bg-[#FFF8EF] p-3 text-xs font-bold text-[#161616]">
                <Info className="h-4 w-4 shrink-0 text-[#164BCB] mt-0.5" strokeWidth={2.5} />
                <span>{gameConfig.idGuide}</span>
              </div>

              {error && (
                <p className="mt-4 rounded-xl border-2 border-[#FF3030] bg-[#FF3030]/10 px-3 py-2 text-sm text-[#FF3030] font-bold" role="alert">
                  {error}
                </p>
              )}

              <div className="mt-5 space-y-4">
                <div
                  className={cn(
                    gameConfig.fields.length === 2
                      ? "grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                      : "space-y-4"
                  )}
                >
                  {gameConfig.fields.map((field) => (
                    <div key={field.key}>
                      <label htmlFor={field.key} className="block text-sm font-black text-[#161616]">
                        {field.label} <span className="text-[#FF3030]">*</span>
                      </label>
                      <Input
                        id={field.key}
                        type={field.type || "text"}
                        required={field.required}
                        value={field.key === "gameZoneId" ? formData.gameZoneId : formData.gameUserId}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            [field.key === "gameZoneId" ? "gameZoneId" : "gameUserId"]: e.target.value,
                          }))
                        }
                        placeholder={field.placeholder}
                        className="mt-1.5 bg-[#FFF8EF] border-2 border-[#161616]/25 text-[#161616] placeholder:text-[#4A4A57]/60 focus-visible:ring-[#164BCB] focus-visible:border-[#161616] font-bold"
                      />
                      {field.helperText && (
                        <p className="mt-1 text-xs text-[#4A4A57]">{field.helperText}</p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Live Account Validation Banner */}
                {validation.state === "loading" && (
                  <div
                    aria-live="polite"
                    className="flex items-center gap-2.5 rounded-xl border-2 border-[#161616]/20 bg-[#FFF8EF] px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#161616]"
                  >
                    <Loader2 className="h-4 w-4 animate-spin text-[#164BCB] shrink-0" />
                    <span>Memeriksa data akun...</span>
                  </div>
                )}

                {validation.state === "valid" && (
                  <div
                    aria-live="polite"
                    className="flex items-center gap-3 rounded-xl border-2 border-[#161616] bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-900 shadow-[2px_2px_0_#161616]"
                  >
                    {validation.avatarUrl && (
                      <img
                        src={validation.avatarUrl}
                        alt={`Avatar ${validation.nickname}`}
                        className="h-10 w-10 rounded-full border-2 border-[#161616] bg-white object-cover shrink-0"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 font-medium">
                        <span>Akun ditemukan:</span>
                        <strong className="font-black text-emerald-800">{validation.nickname}</strong>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                        {validation.username && validation.username !== validation.nickname && (
                          <span className="text-xs text-emerald-800/80">(@{validation.username})</span>
                        )}
                        {validation.region && (
                          <span className="text-emerald-800">
                            dari <strong className="font-bold">{validation.region}</strong>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {validation.state === "not_found" && (
                  <div
                    role="alert"
                    className={cn(
                      "flex items-center justify-between gap-2.5 rounded-xl border-2 px-3.5 py-2.5 text-xs sm:text-sm font-bold",
                      validation.source === "official"
                        ? "border-[#FF3030] bg-[#FF3030]/10 text-[#FF3030]"
                        : "border-amber-600 bg-amber-50 text-amber-900"
                    )}
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{validation.message}</span>
                    </div>
                    {validation.source !== "official" && (
                      <button
                        type="button"
                        onClick={() => setRetryKey((k) => k + 1)}
                        className="inline-flex items-center gap-1 shrink-0 rounded-lg border-2 border-[#161616] bg-white px-2.5 py-1 text-xs font-black text-[#161616] hover:bg-amber-100 cursor-pointer"
                      >
                        <RefreshCw className="h-3 w-3" /> Cek ulang
                      </button>
                    )}
                  </div>
                )}

                {(validation.state === "unavailable" || validation.state === "format_only") && (
                  <div
                    aria-live="polite"
                    className="flex items-center justify-between gap-2.5 rounded-xl border-2 border-[#161616]/20 bg-[#FFF8EF] px-3.5 py-2.5 text-xs sm:text-sm text-[#4A4A57] font-medium"
                  >
                    <div className="flex items-start gap-2">
                      <Info className="h-4 w-4 shrink-0 text-[#164BCB] mt-0.5" aria-hidden="true" />
                      <span>{validation.message}</span>
                    </div>
                    {validation.state === "unavailable" && (
                      <button
                        type="button"
                        onClick={() => setRetryKey((k) => k + 1)}
                        className="inline-flex items-center gap-1 shrink-0 rounded-lg border-2 border-[#161616]/30 bg-white px-2.5 py-1 text-xs font-black text-[#161616] hover:bg-[#FFF0B3] cursor-pointer"
                      >
                        <RefreshCw className="h-3 w-3" /> Cek ulang
                      </button>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="buyerName" className="block text-sm font-black text-[#161616]">
                    Nama Pemesan <span className="text-[#FF3030]">*</span>
                  </label>
                  <Input
                    id="buyerName"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Contoh: Budi Santoso"
                    className="mt-1.5 bg-[#FFF8EF] border-2 border-[#161616]/25 text-[#161616] placeholder:text-[#4A4A57]/60 focus-visible:ring-[#164BCB] focus-visible:border-[#161616] font-bold"
                  />
                </div>

                <div>
                  <label htmlFor="waNumber" className="block text-sm font-black text-[#161616]">
                    Nomor WhatsApp Aktif <span className="text-[#FF3030]">*</span>
                  </label>
                  <Input
                    id="waNumber"
                    type="tel"
                    required
                    value={formData.whatsapp}
                    onChange={(e) => setFormData((prev) => ({ ...prev, whatsapp: e.target.value }))}
                    placeholder="Contoh: 081234567890"
                    className="mt-1.5 bg-[#FFF8EF] border-2 border-[#161616]/25 text-[#161616] placeholder:text-[#4A4A57]/60 focus-visible:ring-[#164BCB] focus-visible:border-[#161616] font-bold"
                  />
                  <p className="mt-1 text-xs text-[#4A4A57]">
                    Digunakan untuk notifikasi status pesanan atau jika ada kendala akun.
                  </p>
                </div>
              </div>

              {/* Mobile Summary Preview inside Step 2 */}
              <div className="lg:hidden mt-6 rounded-xl border-2 border-[#161616] bg-[#FFF0B3] p-3.5 flex items-center justify-between text-sm">
                <div>
                  <span className="text-xs text-[#4A4A57] font-bold block">Paket Terpilih:</span>
                  <span className="font-black text-[#161616]">{selectedPackage.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#4A4A57] font-bold block">Harga:</span>
                  <span className="font-black text-[#FF3030]">{formatRupiah(selectedPackage.price)}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(1)}
                  disabled={submitting}
                  className="w-full sm:w-auto border-2 border-[#161616] bg-white text-[#161616] font-black rounded-xl shadow-[2px_2px_0_#161616] hover:bg-[#FFF0B3]"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2.5} /> Ganti Paket
                </Button>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="bp-brutal-btn-hero w-full sm:w-auto rounded-2xl px-6 h-11 font-black"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Memproses...
                    </>
                  ) : (
                    <>
                      Lanjut ke Pembayaran <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}

          {/* STEP 3: Payment Details */}
          {step === 3 && createdOrder && (
            <Step3Payment
              order={createdOrder}
              rekeningList={rekeningList}
              qrImageUrl={qrImageUrl}
              onNext={() => setStep(4)}
            />
          )}

          {/* STEP 4: Upload Payment Proof */}
          {step === 4 && createdOrder && (
            <Step4UploadProof
              orderId={createdOrder.orderId}
              proofToken={proofToken}
              onSubmitProof={async (orderId, _proofUrl, token) => {
                const res = await submitPaymentProofAction(orderId, token || proofToken);
                return { ok: res.success, error: res.error };
              }}
              onSuccess={() => setStep(5)}
            />
          )}

          {/* STEP 5: Success Summary */}
          {step === 5 && createdOrder && <Step5Success order={createdOrder} adminWhatsapp={adminWhatsapp} />}
        </Card>

        {/* === RIGHT STICKY SUMMARY PANEL (Desktop >= lg, Steps 1–4) === */}
        {step !== 5 && (
          <aside className="hidden lg:block lg:col-span-4 sticky top-24">
            <Card className="bp-brutal-card rounded-3xl p-5 text-[#161616]">
              {/* Header */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="bp-ribbon-red inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-black">
                  <Box className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                  <span>Ringkasan Pesanan</span>
                </div>
                <ComicSparks className="h-6 w-6" />
              </div>

              {/* Selected Package Row */}
              <div className="rounded-2xl border-2 border-[#161616]/20 bg-[#FFF8EF] p-3.5 flex items-center gap-3">
                <CurrencyIcon gameId={gameConfig.id} size="md" />
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#4A4A57]">
                    Paket {gameConfig.currencyName}
                  </span>
                  <span className="block text-base font-black text-[#161616] truncate">
                    {selectedPackage.name || "Belum dipilih"}
                  </span>
                </div>
              </div>

              {/* Yellow Total Strip */}
              <div className="mt-3.5 rounded-2xl border-[2.5px] border-[#161616] bg-[#FFF0B3] px-4 py-3 flex items-center justify-between">
                <span className="text-sm font-black text-[#161616]">Total:</span>
                <span className="text-2xl font-black text-[#FF3030] tracking-tight">
                  {selectedPackage.price ? formatRupiah(createdOrder?.totalPrice || selectedPackage.price) : "-"}
                </span>
              </div>

              {/* Account Data Preview */}
              <div className="mt-4 rounded-2xl border-2 border-[#161616]/20 bg-white p-3.5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#161616]">
                  <User className="h-3.5 w-3.5 text-[#164BCB]" strokeWidth={2.5} />
                  <span>Data Akun {gameConfig.shortName}</span>
                </div>

                {formData.gameUserId.trim() ? (
                  <div className="text-sm font-black text-[#161616] break-all">
                    {formData.gameZoneId.trim()
                      ? `${formData.gameUserId.trim()} (${formData.gameZoneId.trim()})`
                      : formData.gameUserId.trim()}
                    {validation.state === "valid" && (
                      <span className="mt-1 flex items-center gap-1 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        {validation.nickname}
                      </span>
                    )}
                  </div>
                ) : (
                  <p className="text-xs font-medium text-[#4A4A57] leading-relaxed">
                    Tanpa password akun • Cukup masukkan Username / User ID pada langkah berikutnya.
                  </p>
                )}

                {createdOrder && (
                  <div className="mt-2 pt-2 border-t border-[#E6DAC6] space-y-1 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#4A4A57] font-bold">Order ID:</span>
                      <code className="font-mono font-black text-[#161616]">{createdOrder.orderId}</code>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#4A4A57] font-bold">Kode Cek:</span>
                      <code className="font-mono font-black text-[#164BCB]">{createdOrder.code}</code>
                    </div>
                  </div>
                )}
              </div>

              {/* Step 1 Primary Desktop CTA */}
              {step === 1 && (
                <div className="mt-5">
                  <Button
                    type="button"
                    disabled={!selectedPackage || !selectedPackage.price}
                    onClick={() => setStep(2)}
                    className="bp-brutal-btn-hero w-full h-12 rounded-2xl text-sm font-black cursor-pointer disabled:opacity-50"
                  >
                    <span>Lanjut ke Data Akun</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                  </Button>
                </div>
              )}
            </Card>
          </aside>
        )}
      </div>

      {/* === MOBILE STICKY BOTTOM SUMMARY BAR (Step 1 only, < lg) === */}
      {step === 1 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFCC00] border-t-[3px] border-[#161616] px-3 py-2.5">
          <div className="mx-auto max-w-xl rounded-2xl border-[2.5px] border-[#161616] bg-white px-3.5 py-2 flex items-center justify-between gap-3 shadow-[2px_2px_0_#161616]">
            <div className="min-w-0">
              <span className="block text-[11px] font-bold text-[#161616]">Total</span>
              <span className="block text-base sm:text-lg font-black text-[#FF3030] leading-tight truncate">
                {selectedPackage.price ? formatRupiah(selectedPackage.price) : "Pilih paket"}
              </span>
            </div>
            <Button
              type="button"
              disabled={!selectedPackage || !selectedPackage.price}
              onClick={() => setStep(2)}
              className="bp-brutal-btn-red rounded-xl px-3.5 sm:px-4 h-10 text-xs sm:text-sm font-black shrink-0 disabled:opacity-50"
            >
              <span className="hidden min-[380px]:inline">Lanjut ke Data Akun</span>
              <span className="min-[380px]:hidden">Lanjut</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.5} />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
