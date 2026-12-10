import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Verificación de correo desactivada",
  description: "Delaterra no requiere verificación de correo para esta versión.",
};

export default function VerifyEmailPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f6f5ed]">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-14 sm:px-6">
        <div className="w-full max-w-md rounded-[2rem] border border-[#dce3d3] bg-white p-8 text-center">
          <h1 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#183b2b]">
            Tu cuenta no necesita verificación
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#647364]">
            Puedes iniciar sesión directamente con el correo y la contraseña que registraste.
          </p>
          <a href="/login" className="mt-6 inline-flex rounded-xl bg-[#244d36] px-5 py-3 text-sm font-semibold text-white">
            Ir a iniciar sesión
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
