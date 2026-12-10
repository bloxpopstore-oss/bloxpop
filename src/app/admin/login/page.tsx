import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { Card } from "@/components/ui/card";
import { BloxpopLogo } from "@/components/ui/BloxpopLogo";

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFF8EF] px-4 py-10">
      <Card className="w-full max-w-md p-6 sm:p-8 bg-white border-2 border-[#161616] shadow-[4px_4px_0_#161616]">
        <div className="text-center flex flex-col items-center">
          <div className="mb-4 rounded-2xl border-2 border-[#161616] bg-[#292932] px-4 py-2 shadow-[2px_2px_0_#161616]">
            <BloxpopLogo variant="wordmark" size="lg" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-[#161616] font-heading">Login Admin</h1>
          <p className="mt-1.5 text-sm text-[#4A4A57]">
            Masuk untuk mengelola pesanan, rekening, dan pengaturan toko.
          </p>
        </div>

        <AdminLoginForm />
      </Card>
    </div>
  );
}
