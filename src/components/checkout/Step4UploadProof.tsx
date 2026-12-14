"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UploadCloud, Loader2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface Step4Props {
  orderId: string;
  proofToken: string;
  onSubmitProof: (orderId: string, proofUrl: string, proofToken?: string) => Promise<{ ok: boolean; error?: string }>;
  onSuccess: () => void;
}

const MAX_BYTES = 4 * 1024 * 1024; // 4MB aman untuk Vercel Serverless (limit payload 4.5MB)
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function Step4UploadProof({ orderId, proofToken, onSubmitProof, onSuccess }: Step4Props) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;

    if (!ALLOWED_TYPES.includes(f.type)) {
      setError("Format file harus JPG, PNG, atau WEBP.");
      setFile(null);
      setPreview(null);
      return;
    }

    if (f.size > MAX_BYTES) {
      setError("Ukuran file maksimal 4MB.");
      setFile(null);
      setPreview(null);
      return;
    }

    setError(null);
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleUploadAndSubmit = async () => {
    if (!file) {
      setError("Pilih file bukti transfer terlebih dahulu.");
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const form = new FormData();
      form.append("file", file);
      form.append("orderId", orderId);
      form.append("proofToken", proofToken);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: form,
      });

      const json = await res.json();
      if (!res.ok || !json.url) {
        throw new Error(json.error || "Gagal mengunggah bukti.");
      }

      const submitRes = await onSubmitProof(orderId, json.url, proofToken);
      if (!submitRes.ok) {
        throw new Error(submitRes.error || "Gagal menyimpan konfirmasi.");
      }

      toast.success("Bukti transfer berhasil dikirim!");
      onSuccess();
    } catch (err: any) {
      setError(err?.message || "Terjadi kesalahan saat mengunggah.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h3 className="text-lg font-black text-[#161616]">Unggah bukti transfer</h3>
      <p className="mt-1 text-sm text-[#4A4A57]">
        Kirimkan screenshot struk transfer bank atau e-wallet Anda.
      </p>

      {error && (
        <p className="mt-4 flex items-center gap-2 rounded-md border border-[#FF3030]/40 bg-[#FF3030]/10 px-3 py-2 text-sm text-[#FF3030] font-semibold" role="alert">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#FF3030]" aria-hidden="true" />
          {error}
        </p>
      )}

      <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#D8C9B0] bg-[#FFF8EF] p-8 text-center transition-colors duration-150 hover:border-[#161616] hover:bg-[#FFF0B3]/50">
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={handleFileChange}
        />
        {preview ? (
          <>
            <img
              src={preview}
              alt="Preview bukti transfer"
              className="max-h-56 rounded-md border border-[#E6DAC6] object-contain bg-white"
            />
            <span className="mt-3 text-sm text-[#4A4A57]">
              Klik untuk mengganti gambar
            </span>
          </>
        ) : (
          <>
            <UploadCloud className="h-8 w-8 text-[#164BCB]" aria-hidden="true" />
            <span className="mt-3 text-sm font-bold text-[#161616]">
              Klik untuk memilih screenshot bukti transfer
            </span>
            <span className="mt-1 text-xs text-[#4A4A57]">
              JPG, PNG, atau WEBP, maksimal 4MB
            </span>
          </>
        )}
      </label>

      <div className="mt-6 flex justify-end">
        <Button
          type="button"
          disabled={!file || uploading}
          onClick={handleUploadAndSubmit}
          className="bp-brutal-btn-hero w-full sm:w-auto rounded-2xl px-6 h-11 font-black disabled:opacity-50"
        >
          {uploading && <Loader2 className="h-4 w-4 animate-spin" />}
          {uploading ? "Mengirim bukti..." : "Konfirmasi pembayaran"}
        </Button>
      </div>
    </div>
  );
}
