import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Alumna {
  id: string;
  nombre: string;
  email: string;
  telefono?: string;
  created_at: string;
}

export interface Horario {
  id: string;
  dia_semana: string; // "Lunes", "Martes", etc.
  hora_inicio: string; // "08:00"
  hora_fin: string;   // "09:00"
  modalidad: string;  // "Mat", "Reformer", "Mixto"
  nivel: string;      // "Principiante", "Intermedio", "Avanzado"
  cupo_maximo: number;
  activo: boolean;
  created_at: string;
}

export interface Inscripcion {
  id: string;
  alumna_id: string;
  horario_id: string;
  fecha_inscripcion: string;
  estado: "activa" | "cancelada";
  alumna?: Alumna;
  horario?: Horario;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export async function getHorariosConCupos() {
  const { data: horarios, error: hError } = await supabase
    .from("horarios")
    .select("*")
    .eq("activo", true)
    .order("dia_semana")
    .order("hora_inicio");

  if (hError) throw hError;

  const { data: inscripciones, error: iError } = await supabase
    .from("inscripciones")
    .select("horario_id")
    .eq("estado", "activa");

  if (iError) throw iError;

  const conteo: Record<string, number> = {};
  inscripciones?.forEach((i) => {
    conteo[i.horario_id] = (conteo[i.horario_id] || 0) + 1;
  });

  return horarios?.map((h) => ({
    ...h,
    inscriptos: conteo[h.id] || 0,
    disponible: (conteo[h.id] || 0) < h.cupo_maximo,
  }));
}

export async function inscribirAlumna(alumnaId: string, horarioId: string) {
  // Verificar que no esté ya inscripta
  const { data: exist } = await supabase
    .from("inscripciones")
    .select("id")
    .eq("alumna_id", alumnaId)
    .eq("horario_id", horarioId)
    .eq("estado", "activa")
    .single();

  if (exist) return { error: "Ya estás inscripta en este horario." };

  const { error } = await supabase.from("inscripciones").insert({
    alumna_id: alumnaId,
    horario_id: horarioId,
    estado: "activa",
  });

  return { error: error?.message };
}

export async function cancelarInscripcion(inscripcionId: string) {
  const { error } = await supabase
    .from("inscripciones")
    .update({ estado: "cancelada" })
    .eq("id", inscripcionId);

  return { error: error?.message };
}
