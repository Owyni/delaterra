"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, EnvelopeSimple, LockKey, WarningCircle } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signIn } from "@/lib/auth-client";

function getSafeRedirectPath(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/dashboard";
  return raw;
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = getSafeRedirectPath(searchParams.get("next"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    try {
      const { error } = await signIn.email({ email: email.trim().toLowerCase(), password, callbackURL: nextPath });
      if (error) {
        setErrorMessage(error.message || "Correo electrónico o contraseña incorrectos.");
        return;
      }
      router.push(nextPath);
      router.refresh();
    } catch {
      setErrorMessage("Error de conexión al intentar iniciar sesión.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-[2rem] border border-[#dce3d3] bg-white p-7 shadow-[0_24px_60px_-30px_rgba(24,59,43,0.28)] sm:p-9">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dce6d2]/80 px-3 py-1 text-xs font-semibold text-[#244d36]">Acceso a tu cuenta</span>
        <h1 className="mt-3 font-[family-name:var(--font-fraunces)] text-3xl font-semibold tracking-tight text-[#183b2b]">Inicia sesión en Delaterra</h1>
        <p className="mt-2 text-sm text-[#647364]">Ingresa tus credenciales para acceder a tu panel de agricultor o negocio comprador.</p>
      </div>
      {errorMessage && <div role="alert" className="mb-5 flex items-start gap-2 rounded-2xl border border-[#e6c4bf] bg-[#fdf2f0] p-3.5 text-xs leading-relaxed text-[#8f2d21]"><WarningCircle className="mt-0.5 size-4 shrink-0" weight="fill" /><span>{errorMessage}</span></div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="login-email" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#3e5240]"><EnvelopeSimple className="size-3.5 text-[#71864f]" />Correo electrónico</label>
          <Input id="login-email" type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="ejemplo@huerta-michoacan.mx" />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="login-password" className="flex items-center gap-1.5 text-xs font-semibold text-[#3e5240]"><LockKey className="size-3.5 text-[#71864f]" />Contraseña</label>
            <Link href="/forgot-password" className="text-xs font-medium text-[#244d36] hover:underline">¿Olvidaste tu contraseña?</Link>
          </div>
          <Input id="login-password" type="password" required autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
        </div>
        <Button type="submit" size="lg" disabled={submitting} className="mt-2 w-full rounded-2xl">{submitting ? "Verificando acceso..." : "Iniciar sesión"}<ArrowRight className="size-4" /></Button>
      </form>
      <p className="mt-6 border-t border-[#eef1e7] pt-5 text-center text-sm text-[#647364]">¿Aún no tienes cuenta? <Link href="/register" className="font-semibold text-[#244d36] hover:underline">Regístrate aquí</Link></p>
    </div>
  );
}
