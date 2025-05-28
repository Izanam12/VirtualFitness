"use client";

import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

interface LoginResponse {
  user: { id: number; name: string; email: string; role: string };
  token: string;
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  useEffect(() => {
    const token = Cookies.get("token");
    if (token) {
      router.push("/");
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Error desconocido");
      }

      const data = (await res.json()) as LoginResponse;

      Cookies.set("token", data.token, {
        expires: 2 / 24,
        secure: true,
        sameSite: "lax",
      });
      router.push("/");
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    Cookies.remove("token");
    router.push("/");
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-[#121212] px-4">
      {/* Botón de salir */}
      <button
        onClick={handleLogout}
        className="absolute top-4 right-4 flex items-center gap-2 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 shadow-lg transition-all"
      >
        <LogOut size={20} />
        <span>Salir</span>
      </button>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-[#1a1a1a] border border-red-700 p-8 rounded-3xl shadow-[0_8px_30px_rgba(255,0,0,0.3)] space-y-6 text-white"
      >
        <h2 className="text-3xl font-extrabold text-center text-white tracking-wide uppercase">
          Iniciar Sesión
        </h2>

        {error && (
          <p className="text-center text-red-400 font-medium animate-pulse">
            {error}
          </p>
        )}

        <div className="space-y-1">
          <label htmlFor="email" className="text-sm text-red-400 font-semibold">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-white"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="password"
            className="text-sm text-red-400 font-semibold"
          >
            Contraseña
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-white"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-lg transition"
        >
          Entrar
        </button>
        <div className="text-center text-sm text-gray-400">
          ¿Olvidaste tu contraseña?{" "}
          <span
            onClick={() => router.push("/forgot-password")}
            className="text-red-500 hover:underline cursor-pointer"
          >
            Recuperar acceso
          </span>
        </div>

        <div className="text-center text-sm text-gray-400">
          ¿No tienes cuenta?{" "}
          <span
            onClick={() => router.push("/register")}
            className="text-red-500 hover:underline cursor-pointer"
          >
            Regístrate aquí
          </span>
        </div>
      </form>
    </div>
  );
}
