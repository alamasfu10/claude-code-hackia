import { createClient } from "@supabase/supabase-js";

/**
 * Browser Supabase client.
 *
 * The URL and the *publishable* (anon) key are safe to ship in client code:
 * they're public by design and every write is gated by Row Level Security — the
 * `inscripciones` table only accepts validated INSERTs and has no public read
 * access. (The secret `service_role` key is never used here.)
 *
 * Env vars take precedence so the project can point at another Supabase project
 * without a code change; the baked-in defaults keep the deployed build working
 * even when no env vars are configured.
 */
const SUPABASE_URL_DEFAULT = "https://ltfejevreyvftbknqfql.supabase.co";
const SUPABASE_KEY_DEFAULT = "sb_publishable_X_uKnGDld5UkwgAPLaJEQg_tFMJ9Ucm";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || SUPABASE_URL_DEFAULT;
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || SUPABASE_KEY_DEFAULT;

export const supabase = createClient(supabaseUrl, supabaseKey);

/** Fila de inscripción tal y como se guarda en la tabla `inscripciones`. */
export type InscripcionInsert = {
  nombre: string;
  email: string;
  perfil: string;
  nivel: string;
  equipo: string;
};
