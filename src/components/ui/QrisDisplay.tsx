"use client";

import { useEffect, useState } from "react";
import { Download, Maximize2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface QrisDisplayProps {
  src: string;
  alt?: string;
  title?: string;
  caption?: React.ReactNode;
  downloadFilename?: string;
}

export function QrisDisplay({
  src,
  alt = "QRIS BLOXPOP",
  title,
  caption,
  downloadFilename = "qris-bloxpop.png",
}: QrisDisplayProps) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomOpen]);

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      if (src.startsWith("data:")) {
        const a = document.createElement("a");
        a.href = src;
        a.download = downloadFilename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        toast.success("QRIS berhasil diunduh");
        return;
      }

      const res = await fetch(src);
      if (!res.ok) throw new Error("Fetch failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = downloadFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success("QRIS berhasil diunduh");
    } catch {
      window.open(src, "_blank", "noopener,noreferrer");
      toast.info("QRIS dibuka di tab baru untuk disimpan");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <>
      <figure className="mt-3 rounded-xl border border-[#E6DAC6] bg-[#FFF8EF] p-4 text-center">
        {title && (
          <p className="mb-3 text-xs font-black uppercase tracking-wider text-[#161616]">
            {title}
          </p>
        )}

        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label="Perbesar gambar QRIS"
          className="group relative mx-auto block w-full max-w-xs cursor-zoom-in overflow-hidden rounded-lg border border-[#E6DAC6] bg-white p-2 transition-colors hover:border-[#161616]"
        >
          <img
            src={src}
            alt={alt}
            className="mx-auto max-h-80 w-full object-contain"
          />
          <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#4A4A57] group-hover:text-[#161616]">
            <Maximize2 className="h-3 w-3" /> Ketuk untuk perbesar
          </span>
        </button>

        {caption && <figcaption className="mt-2.5 text-xs sm:text-sm text-[#4A4A57]">{caption}</figcaption>}

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setZoomOpen(true)}
            className="border-[#D8C9B0] bg-white text-[#161616] hover:bg-[#FFF0B3]"
          >
            <Maximize2 className="h-3.5 w-3.5" /> Perbesar QRIS
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={downloading}
            onClick={handleDownload}
            className="border-2 border-[#161616] bg-[#FFCC00] text-[#161616] font-bold hover:bg-[#F0BE00]"
          >
            <Download className="h-3.5 w-3.5" /> {downloading ? "Mengunduh..." : "Download QRIS"}
          </Button>
        </div>
      </figure>

      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau QRIS diperbesar"
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border-2 border-[#161616] bg-white p-4 sm:p-5 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-[#161616]">{title || alt}</span>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Tutup pratinjau QRIS"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8C9B0] bg-[#FFF8EF] text-[#161616] hover:bg-[#FFF0B3] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-xl border border-[#E6DAC6] bg-white p-3">
              <img
                src={src}
                alt={alt}
                className="mx-auto max-h-[70vh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setZoomOpen(false)}
                className="border-[#D8C9B0] bg-white text-[#161616] hover:bg-[#FFF0B3]"
              >
                Tutup
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={downloading}
                onClick={handleDownload}
                className="border-2 border-[#161616] bg-[#FFCC00] hover:bg-[#F0BE00] text-[#161616] font-bold"
              >
                <Download className="h-3.5 w-3.5" /> {downloading ? "Mengunduh..." : "Download QRIS"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
