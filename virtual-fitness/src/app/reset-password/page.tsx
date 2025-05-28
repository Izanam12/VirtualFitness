"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "sonner";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  useEffect(() => {
    const emailParam = searchParams.get("email");
    const tokenParam = searchParams.get("token");
    if (emailParam && tokenParam) {
      setEmail(emailParam);
      setToken(tokenParam);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      toast.error("Las contraseñas no coinciden.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          token,
          password,
          password_confirmation: confirm,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Error al restablecer contraseña.");
      }

      toast.success("Contraseña restablecida correctamente.");
      setTimeout(() => router.push("/login"), 1500);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#121212] px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-[#1a1a1a] border border-red-700 p-8 rounded-3xl shadow-[0_8px_30px_rgba(255,0,0,0.3)] space-y-6 text-white"
      >
        <h2 className="text-3xl font-extrabold text-center text-white tracking-wide uppercase">
          Nueva Contraseña
        </h2>

        <div className="space-y-1">
          <label className="text-sm text-red-400 font-semibold">
            Contraseña
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
            placeholder="Nueva contraseña"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm text-red-400 font-semibold">
            Confirmar contraseña
          </label>
          <input
            type="password"
            required
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
            placeholder="Confirmar contraseña"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 ${
            loading
              ? "bg-red-400 cursor-not-allowed"
              : "bg-red-600 hover:bg-red-700"
          } text-white font-semibold rounded-lg shadow-lg transition`}
        >
          {loading ? "Actualizando..." : "Restablecer contraseña"}
        </button>

        <div className="text-center text-sm text-gray-400 pt-2">
          ¿Ya la cambiaste?{" "}
          <a
            href="/login"
            className="text-red-500 hover:underline cursor-pointer font-medium"
          >
            Inicia sesión
          </a>
        </div>
      </form>
    </div>
  );
}
