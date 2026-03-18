"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { supabase, getHorariosConCupos } from "@/lib/supabase";
import type { Alumna, Horario } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";

type HorarioConCupo = Horario & { inscriptos: number; disponible: boolean };

const DIAS_ORDEN = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

export default function HorariosPage() {
  const [horarios, setHorarios] = useState<HorarioConCupo[]>([]);
  const [loading, setLoading] = useState(true);
  const [alumna, setAlumna] = useState<Alumna | null>(null);
  const [misInscripciones, setMisInscripciones] = useState<string[]>([]);

  // Login modal
  const [showLogin, setShowLogin] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Success modal
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Selected horario for inscription
  const [selectedHorario, setSelectedHorario] = useState<string | null>(null);
  const [inscribiendo, setInscribiendo] = useState<string | null>(null);

  useEffect(() => {
    cargarHorarios();
    // Recuperar sesión guardada
    const saved = localStorage.getItem("alumna_session");
    if (saved) {
      const alumnaData = JSON.parse(saved);
      setAlumna(alumnaData);
      cargarMisInscripciones(alumnaData.id);
    }
  }, []);

  async function cargarHorarios() {
    try {
      const data = await getHorariosConCupos();
      setHorarios(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  async function cargarMisInscripciones(alumnaId: string) {
    const { data } = await supabase
      .from("inscripciones")
      .select("horario_id")
      .eq("alumna_id", alumnaId)
      .eq("estado", "activa");
    setMisInscripciones(data?.map((i) => i.horario_id) || []);
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");

    const { data, error } = await supabase
      .from("alumnas")
      .select("*")
      .eq("email", loginEmail.toLowerCase().trim())
      .single();

    if (error || !data) {
      setLoginError("Email no encontrado. Consultá a tu profesora para registrarte.");
      setLoginLoading(false);
      return;
    }

    // Auth simple: comparar contraseña (en producción usar Supabase Auth)
    if (data.password_hash && data.password_hash !== loginPass) {
      setLoginError("Contraseña incorrecta.");
      setLoginLoading(false);
      return;
    }

    setAlumna(data);
    localStorage.setItem("alumna_session", JSON.stringify(data));
    await cargarMisInscripciones(data.id);
    setShowLogin(false);
    setLoginEmail("");
    setLoginPass("");
    setLoginLoading(false);

    if (selectedHorario) {
      await inscribirse(data.id, selectedHorario);
      setSelectedHorario(null);
    }
  }

  async function inscribirse(alumnaId: string, horarioId: string) {
    setInscribiendo(horarioId);
    const { data: exist } = await supabase
      .from("inscripciones")
      .select("id")
      .eq("alumna_id", alumnaId)
      .eq("horario_id", horarioId)
      .eq("estado", "activa")
      .single();

    if (exist) {
      setErrorMsg("Ya estás inscripta en este horario.");
      setInscribiendo(null);
      return;
    }

    const { error } = await supabase.from("inscripciones").insert({
      alumna_id: alumnaId,
      horario_id: horarioId,
      estado: "activa",
    });

    if (error) {
      setErrorMsg("Error al inscribirse: " + error.message);
    } else {
      setSuccessMsg("¡Te inscribiste exitosamente! 🌿");
      setMisInscripciones((prev) => [...prev, horarioId]);
      cargarHorarios();
      setTimeout(() => setSuccessMsg(""), 4000);
    }
    setInscribiendo(null);
  }

  async function cancelarInscripcion(horarioId: string) {
    if (!alumna) return;
    const { error } = await supabase
      .from("inscripciones")
      .update({ estado: "cancelada" })
      .eq("alumna_id", alumna.id)
      .eq("horario_id", horarioId)
      .eq("estado", "activa");

    if (!error) {
      setMisInscripciones((prev) => prev.filter((id) => id !== horarioId));
      cargarHorarios();
      setSuccessMsg("Inscripción cancelada.");
      setTimeout(() => setSuccessMsg(""), 3000);
    }
  }

  function handleReservar(horarioId: string) {
    if (!alumna) {
      setSelectedHorario(horarioId);
      setShowLogin(true);
      return;
    }
    inscribirse(alumna.id, horarioId);
  }

  function cerrarSesion() {
    setAlumna(null);
    setMisInscripciones([]);
    localStorage.removeItem("alumna_session");
  }

  const horariosPorDia = DIAS_ORDEN.reduce((acc, dia) => {
    acc[dia] = horarios.filter((h) => h.dia_semana === dia);
    return acc;
  }, {} as Record<string, HorarioConCupo[]>);

  return (
    <main className="min-h-screen bg-cream-50">
      <Navbar />
      <WhatsAppButton />

      {/* Header */}
      <section className="pt-32 pb-12 max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-body text-sage-500 text-xs tracking-[0.3em] uppercase mb-2">
              <Link href="/" className="hover:text-sage-700 transition-colors">Inicio</Link>
              {" · "}Horarios
            </p>
            <h1
              className="text-5xl md:text-6xl text-sage-800"
              style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
            >
              Horarios disponibles
            </h1>
          </div>
          {/* Session */}
          {alumna ? (
            <div className="flex items-center gap-3 bg-white border border-sage-100 rounded-2xl px-4 py-3">
              <div className="w-8 h-8 bg-sage-200 rounded-full flex items-center justify-center text-sage-700 font-body font-medium text-sm">
                {alumna.nombre[0].toUpperCase()}
              </div>
              <div>
                <p className="font-body text-sage-800 text-sm font-medium">{alumna.nombre}</p>
                <button
                  onClick={cerrarSesion}
                  className="font-body text-sage-400 text-xs hover:text-sage-600 transition-colors"
                >
                  Cerrar sesión
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              className="bg-sage-600 text-white px-6 py-3 rounded-full font-body text-sm font-medium hover:bg-sage-700 transition-colors"
            >
              Iniciar sesión para reservar
            </button>
          )}
        </div>
      </section>

      {/* Toasts */}
      {successMsg && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-sage-600 text-white px-6 py-3 rounded-full font-body text-sm shadow-lg animate-slide-in">
          {successMsg}
        </div>
      )}
      {errorMsg && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-red-500 text-white px-6 py-3 rounded-full font-body text-sm shadow-lg">
          {errorMsg}
          <button className="ml-3 opacity-70 hover:opacity-100" onClick={() => setErrorMsg("")}>✕</button>
        </div>
      )}

      {/* Horarios grid */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-2 border-sage-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-10">
            {DIAS_ORDEN.map((dia) => {
              const clases = horariosPorDia[dia];
              if (!clases || clases.length === 0) return null;
              return (
                <div key={dia}>
                  <div className="flex items-center gap-3 mb-4">
                    <h2
                      className="text-3xl text-sage-800"
                      style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
                    >
                      {dia}
                    </h2>
                    <div className="flex-1 h-px bg-sage-100" />
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {clases.map((h) => {
                      const yaInscripta = misInscripciones.includes(h.id);
                      const lleno = !h.disponible;
                      const ocupacion = Math.round((h.inscriptos / h.cupo_maximo) * 100);

                      return (
                        <div
                          key={h.id}
                          className={`bg-white rounded-2xl p-5 border transition-all ${
                            yaInscripta
                              ? "border-sage-400 bg-sage-50"
                              : lleno
                              ? "border-stone-200 opacity-60"
                              : "border-sage-100 hover:border-sage-300 hover:shadow-sm"
                          }`}
                        >
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <p className="font-body font-semibold text-sage-800 text-lg">
                                {h.hora_inicio.slice(0, 5)} – {h.hora_fin.slice(0, 5)}
                              </p>
                              <p
                                className="text-xl text-sage-700"
                                style={{ fontFamily: "var(--font-cormorant)" }}
                              >
                                {h.modalidad}
                              </p>
                            </div>
                            {yaInscripta && (
                              <span className="bg-sage-100 text-sage-700 text-xs px-2 py-1 rounded-full font-body">
                                ✓ Inscripta
                              </span>
                            )}
                          </div>

                          <p className="font-body text-sage-500 text-xs mb-3 tracking-wide">
                            {h.nivel}
                          </p>

                          {/* Barra de cupos */}
                          <div className="mb-4">
                            <div className="flex justify-between font-body text-xs text-sage-400 mb-1">
                              <span>{h.inscriptos}/{h.cupo_maximo} inscriptas</span>
                              <span>{lleno ? "Completo" : `${h.cupo_maximo - h.inscriptos} disponibles`}</span>
                            </div>
                            <div className="h-1.5 bg-sage-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all ${
                                  ocupacion >= 100 ? "bg-red-400" : ocupacion >= 75 ? "bg-amber-400" : "bg-sage-400"
                                }`}
                                style={{ width: `${Math.min(ocupacion, 100)}%` }}
                              />
                            </div>
                          </div>

                          {/* Botón */}
                          {yaInscripta ? (
                            <button
                              onClick={() => cancelarInscripcion(h.id)}
                              className="w-full border border-sage-300 text-sage-600 py-2 rounded-xl font-body text-sm hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition-colors"
                            >
                              Cancelar inscripción
                            </button>
                          ) : lleno ? (
                            <button
                              disabled
                              className="w-full bg-stone-100 text-stone-400 py-2 rounded-xl font-body text-sm cursor-not-allowed"
                            >
                              Sin cupos
                            </button>
                          ) : (
                            <button
                              onClick={() => handleReservar(h.id)}
                              disabled={inscribiendo === h.id}
                              className="w-full bg-sage-600 text-white py-2 rounded-xl font-body text-sm hover:bg-sage-700 transition-colors disabled:opacity-60"
                            >
                              {inscribiendo === h.id ? "Reservando..." : "Reservar lugar"}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {horarios.length === 0 && (
              <div className="text-center py-16 text-sage-400 font-body">
                No hay horarios disponibles en este momento.
              </div>
            )}
          </div>
        )}
      </section>

      {/* ─── Login Modal ─────────────────────────────────────── */}
      {showLogin && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => { if (e.target === e.currentTarget) { setShowLogin(false); setSelectedHorario(null); }}}
        >
          <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl">
            <button
              className="float-right text-sage-400 hover:text-sage-700 font-body"
              onClick={() => { setShowLogin(false); setSelectedHorario(null); }}
            >
              ✕
            </button>
            <h3
              className="text-3xl text-sage-800 mb-1"
              style={{ fontFamily: "var(--font-cormorant)", fontWeight: 400 }}
            >
              Iniciar sesión
            </h3>
            <p className="font-body text-sage-500 text-sm mb-6 font-light">
              Ingresá con tu email para reservar tu lugar.
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block font-body text-xs text-sage-600 mb-1 tracking-wide uppercase">Email</label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                  placeholder="tu@email.com"
                  className="w-full border border-sage-200 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-sage-400 bg-cream-50"
                />
              </div>
              <div>
                <label className="block font-body text-xs text-sage-600 mb-1 tracking-wide uppercase">Contraseña</label>
                <input
                  type="password"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-sage-200 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-sage-400 bg-cream-50"
                />
              </div>

              {loginError && (
                <p className="font-body text-red-500 text-xs bg-red-50 rounded-lg px-3 py-2">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full bg-sage-600 text-white py-3 rounded-xl font-body font-medium hover:bg-sage-700 transition-colors disabled:opacity-60"
              >
                {loginLoading ? "Ingresando..." : "Ingresar"}
              </button>
            </form>

            <p className="font-body text-sage-400 text-xs mt-4 text-center">
              ¿No tenés cuenta?{" "}
              <a href="/auth" className="text-sage-600 hover:underline">
                Registrate acá
              </a>
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
