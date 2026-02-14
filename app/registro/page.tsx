"use client";

import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabase } from "@/lib/supabase";

export default function RegistroPage() {
  if (!supabase) {
    return <main className="flex min-h-screen items-center justify-center px-4"><div className="rounded-2xl bg-white p-6 shadow-sm">Configure as variáveis NEXT_PUBLIC_SUPABASE_* para habilitar autenticação.</div></main>;
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="mb-4 text-center text-2xl font-bold">Criar conta</h1>
        <Auth view="sign_up" supabaseClient={supabase} appearance={{ theme: ThemeSupa }} providers={[]} />
      </div>
    </main>
  );
}
