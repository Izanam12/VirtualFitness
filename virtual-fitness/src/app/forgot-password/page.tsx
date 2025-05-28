"use client";

import { useState } from "react";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const API_URL = process.env.NEXT_PUBLIC_API_URL!;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Error al solicitar recuperación.");
      }

      setSubmitted(true);
      toast.success("Correo de recuperación enviado.");
    } catch (err: any) {
      toast.error(err.message || "No se pudo enviar el correo.");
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
          Recuperar Contraseña
        </h2>

        {submitted ? (
          <p className="text-center text-green-400 font-medium text-lg">
            Si el correo existe, te hemos enviado un enlace para restablecer tu
            contraseña.
          </p>
        ) : (
          <>
            <div className="space-y-1">
              <label
                htmlFor="email"
                className="text-sm text-red-400 font-semibold"
              >
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 bg-black border border-red-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                placeholder="tucorreo@ejemplo.com"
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
              {loading ? "Enviando..." : "Enviar enlace de recuperación"}
            </button>
          </>
        )}

        <div className="text-center text-sm text-gray-400 pt-2">
          ¿Ya tienes acceso?{" "}
          <a
            href="/login"
            className="text-red-500 hover:underline cursor-pointer font-medium"
          >
            Inicia sesión aquí
          </a>
        </div>
      </form>
    </div>
  );
}
