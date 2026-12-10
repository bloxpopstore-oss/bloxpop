"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAdminAction } from "@/app/actions/auth";
import { BloxpopLogo } from "@/components/ui/BloxpopLogo";
import { LayoutDashboard, Settings, LogOut, ExternalLink } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AdminHeader() {
  const pathname = usePathname();

  const isOrdersActive = pathname === "/admin" || pathname.startsWith("/admin/order");
  const isSettingsActive = pathname.startsWith("/admin/settings");

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#161616] bg-[#292932] text-[#FFF8EF] shadow-sm">
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        {/* Desktop Header (md and up) */}
        <div className="hidden md:flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
              <BloxpopLogo variant="avatar" size="sm" />
              <div className="flex flex-col">
                <span className="font-heading text-sm font-black leading-tight tracking-tight text-white">Admin Portal</span>
                <span className="text-[10px] text-[#FFCC00] font-bold tracking-wider uppercase">BLOXPOP</span>
              </div>
            </Link>

            <div className="h-5 w-px bg-white/15" aria-hidden="true" />

            <nav className="flex items-center gap-1.5 text-sm" aria-label="Menu Admin Desktop">
              <Link
                href="/admin"
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-bold transition-colors duration-150",
                  isOrdersActive
                    ? "bg-[#FFCC00] text-[#161616] shadow-2xs"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                )}
              >
                <LayoutDashboard className="h-4 w-4" />
                Pesanan
              </Link>
              <Link
                href="/admin/settings"
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-bold transition-colors duration-150",
                  isSettingsActive
                    ? "bg-[#FFCC00] text-[#161616] shadow-2xs"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                )}
              >
                <Settings className="h-4 w-4" />
                Pengaturan
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "gap-1.5 text-white/85 hover:text-[#FFCC00] hover:bg-white/10")}
            >
              Lihat web <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <form action={logoutAdminAction}>
              <button
                type="submit"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "gap-1.5 border-white/25 bg-white/10 text-white hover:bg-[#FF3030] hover:border-[#FF3030] hover:text-white"
                )}
              >
                <LogOut className="h-3.5 w-3.5" /> Logout
              </button>
            </form>
          </div>
        </div>

        {/* Mobile Header (< md) */}
        <div className="flex md:hidden flex-col py-2.5 space-y-2.5">
          {/* Top Row: Brand & Actions */}
          <div className="flex items-center justify-between gap-2">
            <Link href="/admin" className="flex items-center gap-2 min-w-0">
              <BloxpopLogo variant="avatar" size="sm" className="shrink-0" />
              <span className="font-heading text-sm font-black truncate text-white">BLOXPOP Admin</span>
            </Link>

            <div className="flex items-center gap-1.5 shrink-0">
              <Link
                href="/"
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "h-8 px-2 text-xs text-white/85 hover:text-[#FFCC00] hover:bg-white/10 gap-1"
                )}
              >
                <span className="hidden xs:inline">Web</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
              <form action={logoutAdminAction}>
                <button
                  type="submit"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "h-8 px-2.5 text-xs border-white/25 bg-white/10 text-white hover:bg-[#FF3030] hover:border-[#FF3030] gap-1"
                  )}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Logout</span>
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Row: Navigation Tabs */}
          <nav className="grid grid-cols-2 gap-1.5 rounded-lg border border-white/15 bg-[#161616]/50 p-1" aria-label="Menu Admin Mobile">
            <Link
              href="/admin"
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-bold transition-all duration-150",
                isOrdersActive
                  ? "bg-[#FFCC00] text-[#161616] shadow-xs"
                  : "text-white/80 hover:text-white"
              )}
            >
              <LayoutDashboard className="h-3.5 w-3.5 shrink-0" />
              <span>Pesanan</span>
            </Link>
            <Link
              href="/admin/settings"
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-bold transition-all duration-150",
                isSettingsActive
                  ? "bg-[#FFCC00] text-[#161616] shadow-xs"
                  : "text-white/80 hover:text-white"
              )}
            >
              <Settings className="h-3.5 w-3.5 shrink-0" />
              <span>Pengaturan</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
