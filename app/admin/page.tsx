"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import type { Horario, Alumna, Inscripcion } from "@/lib/supabase";
import Link from "next/link";

type HorarioConDetalle = Horario & { inscriptas: (Inscripcion & { alumna: Alumna })[] };

const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const MODALIDADES = ["Mat", "Reformer", "Mixto"];
const NIVELES = ["Principiante", "Intermedio", "Avanzado", "Todos"];

export default function AdminPage() {
  const [auth, setAuth] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [profesoraNombre, setProfesoraNombre] = useState("");

  const [tab, setTab] = useState<"horarios" | "alumnas" | "inscripciones">("horarios");
  const [horarios, setHorarios] = useState<HorarioConDetalle[]>([]);
  const [alumnas, setAlumnas] = useState<Alumna[]>([]);
  const [loading, setLoading] = useState(false);

  // Forms
  const [showHorarioForm, setShowHorarioForm] = useState(false);
  const [showAlumnaForm, setShowAlumnaForm] = useState(false);
  const [nuevoHorario, setNuevoHorario] = useState({ dia_semana: "Lunes", hora_inicio: "08:00", hora_fin: "09:00", modalidad: "Mat", nivel: "Principiante", cupo_maximo: 8 });
  const [nuevaAlumna, setNuevaAlumna] = useState({ nombre: "", email: "", telefono: "", password_hash: "" });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");


  async function handleLogin(e: React.FormEvent) {
  e.preventDefault();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: loginEmail,
    password: loginPass,
  });

  if (error) {
    setLoginError("Credenciales incorrectas.");
    return;
  }

  setAuth(true);
  setProfesoraNombre(data.user.email || "Admin");
  cargarDatos();
}

  async function cargarDatos() {
    setLoading(true);
    const { data: hs } = await supabase.from("horarios").select("*").order("dia_semana").order("hora_inicio");
    const { data: ins } = await supabase.from("inscripciones").select("*, alumna:alumnas(*)").eq("estado", "activa");
    const { data: als } = await supabase.from("alumnas").select("*").order("nombre");

    const horariosConDetalle: HorarioConDetalle[] = (hs || []).map((h) => ({
      ...h,
      inscriptas: (ins || []).filter((i: any) => i.horario_id === h.id),
    }));

    setHorarios(horariosConDetalle);
    setAlumnas(als || []);
    setLoading(false);
  }

  async function guardarHorario() {
    setSaving(true);
    const { error } = await supabase.from("horarios").insert({ ...nuevoHorario, activo: true });
    if (!error) {
      setMsg("Horario creado ✓");
      setShowHorarioForm(false);
      setNuevoHorario({ dia_semana: "Lunes", hora_inicio: "08:00", hora_fin: "09:00", modalidad: "Mat", nivel: "Principiante", cupo_maximo: 8 });
      cargarDatos();
    } else setMsg("Error: " + error.message);
    setSaving(false);
    setTimeout(() => setMsg(""), 3000);
  }

  async function toggleHorario(id: string, activo: boolean) {
    await supabase.from("horarios").update({ activo: !activo }).eq("id", id);
    cargarDatos();
  }

  async function eliminarHorario(id: string) {
    if (!confirm("¿Eliminar este horario?")) return;
    await supabase.from("horarios").delete().eq("id", id);
    cargarDatos();
  }

  async function guardarAlumna() {
    setSaving(true);
    const { error } = await supabase.from("alumnas").insert({
      nombre: nuevaAlumna.nombre,
      email: nuevaAlumna.email.toLowerCase(),
      telefono: nuevaAlumna.telefono,
      password_hash: nuevaAlumna.password_hash || "pilates123",
    });
    if (!error) {
      setMsg("Alumna registrada ✓");
      setShowAlumnaForm(false);
      setNuevaAlumna({ nombre: "", email: "", telefono: "", password_hash: "" });
      cargarDatos();
    } else setMsg("Error: " + error.message);
    setSaving(false);
    setTimeout(() => setMsg(""), 3000);
  }

  async function eliminarAlumna(id: string) {
    if (!confirm("¿Eliminar esta alumna y todas sus inscripciones?")) return;
    await supabase.from("inscripciones").delete().eq("alumna_id", id);
    await supabase.from("alumnas").delete().eq("id", id);
    cargarDatos();
  }

  useEffect(() => {
  checkUser();
}, []);

async function checkUser() {
  const { data } = await supabase.auth.getUser();

  if (data.user) {
    setAuth(true);
    setProfesoraNombre(data.user.email || "Admin");
    cargarDatos();
  }
}

async function handleLogout() {
  await supabase.auth.signOut();
  setAuth(false);
}

  if (!auth) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-10 w-full max-w-sm shadow-xl border border-sage-100">
          <p
            className="text-4xl text-sage-800 mb-1 text-center"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
          >
            Panel Admin
          </p>
          <p className="font-body text-sage-500 text-sm text-center mb-8 font-light">Zen Pilates Studio</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Email de profesora"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              className="w-full border border-sage-200 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-sage-400 bg-cream-50"
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={loginPass}
              onChange={(e) => setLoginPass(e.target.value)}
              className="w-full border border-sage-200 rounded-xl px-4 py-3 font-body text-sm focus:outline-none focus:border-sage-400 bg-cream-50"
            />
            {loginError && <p className="text-red-500 text-xs font-body">{loginError}</p>}
            <button className="w-full bg-sage-600 text-white py-3 rounded-xl font-body font-medium hover:bg-sage-700 transition-colors">
              Ingresar
            </button>
          </form>
          <div className="text-center mt-4">
            <Link href="/" className="font-body text-xs text-sage-400 hover:text-sage-600">← Volver al sitio</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <header className="bg-sage-700 text-white px-6 py-4 flex items-center justify-between">
        <div>
          <p className="text-xl" style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}>
            Panel de Profesora
          </p>
          <p className="text-sage-300 text-xs font-body">Bienvenida, {profesoraNombre}</p>
        </div>
        <div className="flex gap-3 items-center">
          <Link href="/" className="font-body text-xs text-sage-300 hover:text-white transition-colors">
            Ver sitio →
          </Link>
          <button onClick={handleLogout}>
  Salir
</button>
        </div>
      </header>

      {/* Toast */}
      {msg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-sage-600 text-white px-6 py-2 rounded-full font-body text-sm shadow-lg">
          {msg}
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-sage-100 bg-white px-6 flex gap-0">
        {(["horarios", "alumnas", "inscripciones"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`font-body text-sm px-5 py-4 capitalize border-b-2 transition-colors ${
              tab === t ? "border-sage-600 text-sage-700 font-medium" : "border-transparent text-sage-400 hover:text-sage-600"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-sage-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            {/* ─── TAB HORARIOS ─── */}
            {tab === "horarios" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl text-sage-800" style={{ fontFamily: "var(--font-cormorant)" }}>
                    Gestión de Horarios
                  </h2>
                  <button
                    onClick={() => setShowHorarioForm(!showHorarioForm)}
                    className="bg-sage-600 text-white px-5 py-2 rounded-full font-body text-sm hover:bg-sage-700 transition-colors"
                  >
                    + Nuevo horario
                  </button>
                </div>

                {/* Formulario nuevo horario */}
                {showHorarioForm && (
                  <div className="bg-white rounded-2xl p-6 border border-sage-200 mb-6 shadow-sm">
                    <h3 className="font-body font-medium text-sage-700 mb-4">Nuevo horario</h3>
                    <div className="grid sm:grid-cols-3 gap-4 mb-4">
                      {[
                        { label: "Día", key: "dia_semana", type: "select", opts: DIAS },
                        { label: "Hora inicio", key: "hora_inicio", type: "time" },
                        { label: "Hora fin", key: "hora_fin", type: "time" },
                        { label: "Modalidad", key: "modalidad", type: "select", opts: MODALIDADES },
                        { label: "Nivel", key: "nivel", type: "select", opts: NIVELES },
                        { label: "Cupo máximo", key: "cupo_maximo", type: "number" },
                      ].map((f: any) => (
                        <div key={f.key}>
                          <label className="block font-body text-xs text-sage-500 mb-1 uppercase tracking-wide">{f.label}</label>
                          {f.type === "select" ? (
                            <select
                              value={(nuevoHorario as any)[f.key]}
                              onChange={(e) => setNuevoHorario({ ...nuevoHorario, [f.key]: e.target.value })}
                              className="w-full border border-sage-200 rounded-lg px-3 py-2 font-body text-sm focus:outline-none focus:border-sage-400"
                            >
                              {f.opts.map((o: string) => <option key={o}>{o}</option>)}
                            </select>
                          ) : (
                            <input
                              type={f.type}
                              value={(nuevoHorario as any)[f.key]}
                              onChange={(e) => setNuevoHorario({ ...nuevoHorario, [f.key]: f.type === "number" ? +e.target.value : e.target.value })}
                              className="w-full border border-sage-200 rounded-lg px-3 py-2 font-body text-sm focus:outline-none focus:border-sage-400"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <button onClick={guardarHorario} disabled={saving} className="bg-sage-600 text-white px-5 py-2 rounded-lg font-body text-sm hover:bg-sage-700 disabled:opacity-60">
                        {saving ? "Guardando..." : "Guardar"}
                      </button>
                      <button onClick={() => setShowHorarioForm(false)} className="border border-sage-200 text-sage-600 px-5 py-2 rounded-lg font-body text-sm">
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}

                {/* Lista de horarios */}
                <div className="space-y-3">
                  {horarios.map((h) => (
                    <div key={h.id} className={`bg-white rounded-xl p-4 border flex flex-col sm:flex-row sm:items-center gap-4 ${h.activo ? "border-sage-100" : "border-stone-200 opacity-60"}`}>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-body font-semibold text-sage-800">{h.dia_semana}</span>
                          <span className="font-body text-sage-600 text-sm">{h.hora_inicio.slice(0,5)} – {h.hora_fin.slice(0,5)}</span>
                          <span className="bg-sage-100 text-sage-700 text-xs px-2 py-0.5 rounded-full font-body">{h.modalidad}</span>
                          <span className="bg-cream-100 text-sage-600 text-xs px-2 py-0.5 rounded-full font-body">{h.nivel}</span>
                          {!h.activo && <span className="bg-stone-100 text-stone-500 text-xs px-2 py-0.5 rounded-full font-body">Inactivo</span>}
                        </div>
                        <p className="font-body text-sage-500 text-xs mt-1">
                          {h.inscriptas.length}/{h.cupo_maximo} inscriptas
                          {h.inscriptas.length > 0 && ": "}
                          {h.inscriptas.map((i) => i.alumna?.nombre).join(", ")}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => toggleHorario(h.id, h.activo)}
                          className={`font-body text-xs px-3 py-1.5 rounded-lg border transition-colors ${h.activo ? "border-amber-300 text-amber-600 hover:bg-amber-50" : "border-sage-300 text-sage-600 hover:bg-sage-50"}`}
                        >
                          {h.activo ? "Desactivar" : "Activar"}
                        </button>
                        <button onClick={() => eliminarHorario(h.id)} className="font-body text-xs px-3 py-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors">
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ─── TAB ALUMNAS ─── */}
            {tab === "alumnas" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl text-sage-800" style={{ fontFamily: "var(--font-cormorant)" }}>
                    Alumnas ({alumnas.length})
                  </h2>
                  <button
                    onClick={() => setShowAlumnaForm(!showAlumnaForm)}
                    className="bg-sage-600 text-white px-5 py-2 rounded-full font-body text-sm hover:bg-sage-700 transition-colors"
                  >
                    + Agregar alumna
                  </button>
                </div>

                {showAlumnaForm && (
                  <div className="bg-white rounded-2xl p-6 border border-sage-200 mb-6 shadow-sm">
                    <h3 className="font-body font-medium text-sage-700 mb-4">Nueva alumna</h3>
                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      {[
                        { label: "Nombre completo", key: "nombre", type: "text", placeholder: "Ana García" },
                        { label: "Email", key: "email", type: "email", placeholder: "ana@email.com" },
                        { label: "Teléfono (opcional)", key: "telefono", type: "tel", placeholder: "11 1234-5678" },
                        { label: "Contraseña inicial", key: "password_hash", type: "text", placeholder: "pilates123" },
                      ].map((f) => (
                        <div key={f.key}>
                          <label className="block font-body text-xs text-sage-500 mb-1 uppercase tracking-wide">{f.label}</label>
                          <input
                            type={f.type}
                            placeholder={f.placeholder}
                            value={(nuevaAlumna as any)[f.key]}
                            onChange={(e) => setNuevaAlumna({ ...nuevaAlumna, [f.key]: e.target.value })}
                            className="w-full border border-sage-200 rounded-lg px-3 py-2 font-body text-sm focus:outline-none focus:border-sage-400"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <button onClick={guardarAlumna} disabled={saving} className="bg-sage-600 text-white px-5 py-2 rounded-lg font-body text-sm hover:bg-sage-700 disabled:opacity-60">
                        {saving ? "Guardando..." : "Registrar"}
                      </button>
                      <button onClick={() => setShowAlumnaForm(false)} className="border border-sage-200 text-sage-600 px-5 py-2 rounded-lg font-body text-sm">
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}

                <div className="bg-white rounded-2xl border border-sage-100 overflow-hidden">
                  <table className="w-full font-body text-sm">
                    <thead className="bg-sage-50">
                      <tr>
                        {["Nombre", "Email", "Teléfono", "Registrada", ""].map((h) => (
                          <th key={h} className="text-left px-5 py-3 text-sage-600 text-xs font-medium tracking-wide uppercase">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sage-50">
                      {alumnas.map((a) => (
                        <tr key={a.id} className="hover:bg-cream-50 transition-colors">
                          <td className="px-5 py-3 text-sage-800 font-medium">{a.nombre}</td>
                          <td className="px-5 py-3 text-sage-600">{a.email}</td>
                          <td className="px-5 py-3 text-sage-500">{a.telefono || "—"}</td>
                          <td className="px-5 py-3 text-sage-400 text-xs">{new Date(a.created_at).toLocaleDateString("es-AR")}</td>
                          <td className="px-5 py-3">
                            <button onClick={() => eliminarAlumna(a.id)} className="text-red-400 hover:text-red-600 text-xs font-body transition-colors">
                              Eliminar
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {alumnas.length === 0 && (
                    <p className="text-center py-10 text-sage-400 font-body text-sm">No hay alumnas registradas todavía.</p>
                  )}
                </div>
              </div>
            )}

            {/* ─── TAB INSCRIPCIONES ─── */}
            {tab === "inscripciones" && (
              <div>
                <h2 className="text-2xl text-sage-800 mb-6" style={{ fontFamily: "var(--font-cormorant)" }}>
                  Inscripciones activas
                </h2>
                <div className="space-y-6">
                  {horarios
                    .filter((h) => h.inscriptas.length > 0)
                    .map((h) => (
                      <div key={h.id} className="bg-white rounded-2xl border border-sage-100 overflow-hidden">
                        <div className="bg-sage-50 px-5 py-3 flex items-center justify-between">
                          <div className="flex items-center gap-3 flex-wrap">
                            <span className="font-body font-semibold text-sage-700">{h.dia_semana}</span>
                            <span className="font-body text-sage-600 text-sm">{h.hora_inicio.slice(0,5)} – {h.hora_fin.slice(0,5)}</span>
                            <span className="bg-sage-200 text-sage-700 text-xs px-2 py-0.5 rounded-full font-body">{h.modalidad}</span>
                          </div>
                          <span className="font-body text-sage-500 text-sm">{h.inscriptas.length}/{h.cupo_maximo}</span>
                        </div>
                        <ul className="divide-y divide-sage-50">
                          {h.inscriptas.map((i) => (
                            <li key={i.id} className="px-5 py-3 flex items-center justify-between font-body text-sm">
                              <div>
                                <p className="text-sage-800 font-medium">{i.alumna?.nombre}</p>
                                <p className="text-sage-400 text-xs">{i.alumna?.email}</p>
                              </div>
                              <p className="text-sage-400 text-xs">
                                {new Date(i.fecha_inscripcion).toLocaleDateString("es-AR")}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  {horarios.every((h) => h.inscriptas.length === 0) && (
                    <p className="text-center py-10 text-sage-400 font-body">No hay inscripciones activas.</p>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
