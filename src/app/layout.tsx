import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import { Toaster } from "sonner";
import { getConfigValue } from "@/services/config";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFCC00",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://bloxpopstore1.com"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "BLOXPOP",
    title: "BLOXPOP — Top Up. Pop Off! | Top Up Robux & Game",
    description:
      "Siap lanjut main? Cek pilihan top up Robux, Mobile Legends, Free Fire, PUBG Mobile, dan FC Mobile di BLOXPOP. Alur jelas, tanpa password akun, dan mudah dilacak.",
  },
  title: "BLOXPOP — Top Up. Pop Off! | Top Up Robux & Game",
  description:
    "Siap lanjut main? Cek pilihan top up Robux, Mobile Legends, Free Fire, PUBG Mobile, dan FC Mobile di BLOXPOP. Alur jelas, tanpa password akun, dan mudah dilacak.",
  keywords: [
    "bloxpop",
    "top up robux",
    "beli robux",
    "roblox indonesia",
    "top up game",
    "mobile legends",
    "free fire",
    "pubg mobile",
    "fc mobile",
  ],
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

// Layout baca config dari DB — paksa render per-request supaya nomor WA terbaru selalu ikut.
export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adminWhatsapp = await getConfigValue<string>("admin_whatsapp", "");

  return (
    <html lang="id" className={lato.variable}>
      <body className="min-h-screen w-full max-w-full min-w-0 overflow-x-hidden bg-background text-foreground antialiased selection:bg-[#FFCC00] selection:text-[#161616]">
        {children}
        <FloatingWhatsApp whatsapp={adminWhatsapp} />
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
