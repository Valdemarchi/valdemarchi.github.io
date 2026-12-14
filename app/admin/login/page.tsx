"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

const supabase =
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    ? createClient()
    : null;

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!supabase) {
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (!error) {
      router.replace("/admin");
      router.refresh();
    } else {
      alert("Ошибка входа");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B1220] text-white">
      <div className="w-80 p-6 rounded-xl border border-white/10 bg-white/5">
        <h1 className="text-xl mb-4">Вход в админ-панель</h1>

        {!supabase && (
          <div className="mb-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm leading-6 text-amber-200">
            <p className="font-medium">Supabase не подключён</p>
            <p className="mt-1">
              Добавьте переменные окружения в настройках Vercel и
              перезапустите деплой:
            </p>
            <code className="mt-2 block break-all text-xs leading-5 text-amber-100">
              NEXT_PUBLIC_SUPABASE_URL
              <br />
              NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
            </code>
          </div>
        )}

        <input
          className="w-full p-3 mb-3 bg-black/30 border border-white/10 rounded"
          placeholder="Email"
          value={email}
          disabled={!supabase}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full p-3 mb-3 bg-black/30 border border-white/10 rounded"
          placeholder="Password"
          type="password"
          value={password}
          disabled={!supabase}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          disabled={loading || !supabase}
          className="w-full bg-red-600 hover:bg-red-700 p-3 rounded disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Вход..." : "Войти"}
        </button>
      </div>
    </div>
  );
}