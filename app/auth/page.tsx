"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");

  // Login
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  // Register
  const [nombre, setNombre] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [regPass, setRegPass] = useState("");
  const [regPass2, setRegPass2] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error: err } = await supabase
      .from("alumnas")
      .select("*")
      .eq("email", email.toLowerCase().trim())
      .single();

    if (err || !data) {
      setError("Email no encontrado.");
      setLoading(false);
      return;
    }

    if (data.password_hash && data.password_hash !== pass) {
      setError("Contraseña incorrecta.");
      setLoading(false);
      return;
    }

    localStorage.setItem("alumna_session", JSON.stringify(data));
    window.location.href = "/horarios";
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (regPass !== regPass2) {
      setError("Las contraseñas no coinciden.");
      setLoading(false);
      return;
    }
    if (regPass.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      setLoading(false);
      return;
    }

    const { error: err } = await supabase.from("alumnas").insert({
      nombre: nombre.trim(),
      email: regEmail.toLowerCase().trim(),
      telefono: telefono.trim() || null,
      password_hash: regPass,
    });

    if (err) {
      if (err.message.includes("unique")) {
        setError("Este email ya está registrado.");
      } else {
        setError("Error al registrarse: " + err.message);
      }
      setLoading(false);
      return;
    }

    setSuccess("¡Cuenta creada! Ya podés iniciar sesión y reservar tus clases 🌿");
    setMode("login");
    setEmail(regEmail);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center p-4">
      {/* Background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-sage-100/50 blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-cream-300/40 blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/">
            <p className="text-4xl text-sage-700" style={{ fontFamily: "var(--font-cormorant)", fontWeight: 600 }}>
              Zen Pilates
            </p>
            <p className="font-body text-xs text-sage-400 tracking-[0.25em] uppercase">Studio</p>
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl border border-sage-100">
          {/* Toggle */}
          <div className="flex bg-cream-100 rounded-xl p-1 mb-6">
            {(["login", "register"] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(""); setSuccess(""); }}
                className={`flex-1 py-2 rounded-lg font-body text-sm transition-all ${
                  mode === m ? "bg-white text-sage-700 font-medium shadow-sm" : "text-sage-500"
                }`}
              >
                {m === "login" ? "Iniciar sesión" : "Registrarme"}
              </button>
            ))}
          </div>

          {success && (
            <div className="bg-sage-50 text-sage-700 text-sm font-body px-4 py-3 rounded-xl mb-4 border border-sage-200">
              {success}
            </div>
          )}

          {/* LOGIN FORM */}
          {mode === "login" && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block font-body text-xs text-sage-500 mb-1.5 tracking-wide uppercase">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="tu@email.com"
                  className="w-full border border-sage-200 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-sage-400 bg-cream-50 transition-colors"
                />
              </div>
              <div>
                <label className="block font-body text-xs text-sage-500 mb-1.5 tracking-wide uppercase">Contraseña</label>
                <input
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-sage-200 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-sage-400 bg-cream-50 transition-colors"
                />
              </div>

              {error && <p className="font-body text-red-500 text-xs bg-red-50 rounded-lg px-3 py-2">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-sage-600 text-white py-3 rounded-xl font-body font-medium hover:bg-sage-700 transition-colors disabled:opacity-60 mt-2"
              >
                {loading ? "Ingresando..." : "Ingresar →"}
              </button>
            </form>
          )}

          {/* REGISTER FORM */}
          {mode === "register" && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block font-body text-xs text-sage-500 mb-1.5 tracking-wide uppercase">Nombre completo</label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                  placeholder="Ana García"
                  className="w-full border border-sage-200 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-sage-400 bg-cream-50"
                />
              </div>
              <div>
                <label className="block font-body text-xs text-sage-500 mb-1.5 tracking-wide uppercase">Email</label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  required
                  placeholder="tu@email.com"
                  className="w-full border border-sage-200 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-sage-400 bg-cream-50"
                />
              </div>
              <div>
                <label className="block font-body text-xs text-sage-500 mb-1.5 tracking-wide uppercase">Teléfono (opcional)</label>
                <input
                  type="tel"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  placeholder="11 1234-5678"
                  className="w-full border border-sage-200 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-sage-400 bg-cream-50"
                />
              </div>
              <div>
                <label className="block font-body text-xs text-sage-500 mb-1.5 tracking-wide uppercase">Contraseña</label>
                <input
                  type="password"
                  value={regPass}
                  onChange={(e) => setRegPass(e.target.value)}
                  required
                  placeholder="Mínimo 6 caracteres"
                  className="w-full border border-sage-200 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-sage-400 bg-cream-50"
                />
              </div>
              <div>
                <label className="block font-body text-xs text-sage-500 mb-1.5 tracking-wide uppercase">Repetir contraseña</label>
                <input
                  type="password"
                  value={regPass2}
                  onChange={(e) => setRegPass2(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full border border-sage-200 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-sage-400 bg-cream-50"
                />
              </div>

              {error && <p className="font-body text-red-500 text-xs bg-red-50 rounded-lg px-3 py-2">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-sage-600 text-white py-3 rounded-xl font-body font-medium hover:bg-sage-700 transition-colors disabled:opacity-60"
              >
                {loading ? "Creando cuenta..." : "Crear cuenta →"}
              </button>
            </form>
          )}

          <p className="font-body text-sage-400 text-xs mt-5 text-center">
            <Link href="/horarios" className="hover:text-sage-600 transition-colors">← Ver horarios</Link>
            {" · "}
            <Link href="/" className="hover:text-sage-600 transition-colors">Inicio</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
