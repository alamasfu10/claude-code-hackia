import { createClient } from "@supabase/supabase-js";

/**
 * Browser Supabase client. Uses the project's publishable (anon) key, which is
 * safe to expose: writes are gated by Row Level Security — the `inscripciones`
 * table only allows validated INSERTs and has no public read access.
 */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Faltan las variables NEXT_PUBLIC_SUPABASE_URL y/o NEXT_PUBLIC_SUPABASE_ANON_KEY. Copia .env.example a .env.local."
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);

/** Fila de inscripción tal y como se guarda en la tabla `inscripciones`. */
export type InscripcionInsert = {
  nombre: string;
  email: string;
  perfil: string;
  nivel: string;
  equipo: string;
};
