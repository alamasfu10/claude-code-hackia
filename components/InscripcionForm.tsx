"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { Eyebrow } from "./Eyebrow";
import { supabase } from "@/lib/supabaseClient";

type Field = "nombre" | "email" | "perfil" | "nivel" | "equipo";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const EMPTY: Values = {
  nombre: "",
  email: "",
  perfil: "",
  nivel: "",
  equipo: "",
};

const ORDER: Field[] = ["nombre", "email", "perfil", "nivel", "equipo"];

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (!v.nombre || v.nombre.trim().length < 2)
    errors.nombre = "Dinos cómo te llamas.";
  if (!v.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    errors.email = "Introduce un email válido.";
  if (!v.perfil) errors.perfil = "Elige tu perfil.";
  if (!v.nivel) errors.nivel = "Indica tu nivel.";
  if (!v.equipo) errors.equipo = "Cuéntanos sobre tu equipo.";
  return errors;
}

const labelStyle: CSSProperties = {
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: ".875rem",
  color: "var(--ebis-navy)",
};

const errorStyle: CSSProperties = {
  fontSize: ".8125rem",
  color: "var(--status-danger)",
};

const fieldWrap: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 7,
};

/** 3 · Inscription form — client-side validation + success confirmation. */
export function InscripcionForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((s) => ({ ...s, [name]: value }));
    setErrors((s) => {
      const next = { ...s };
      delete next[name as Field];
      return next;
    });
    setSubmitError(null);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const found = validate(values);
    if (Object.keys(found).length) {
      setErrors(found);
      const first = ORDER.find((k) => found[k]);
      if (first) document.getElementById("f-" + first)?.focus();
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    const { error } = await supabase.from("inscripciones").insert({
      nombre: values.nombre.trim(),
      email: values.email.trim(),
      perfil: values.perfil,
      nivel: values.nivel,
      equipo: values.equipo,
    });
    setSubmitting(false);

    if (error) {
      setSubmitError(
        "No hemos podido guardar tu inscripción. Inténtalo de nuevo en unos segundos."
      );
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setValues(EMPTY);
    setErrors({});
    setSubmitted(false);
    setSubmitError(null);
  };

  return (
    <section
      id="inscripcion"
      style={{
        position: "relative",
        background: "var(--grad-navy)",
        overflow: "hidden",
        scrollMarginTop: 8,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -160,
          left: "50%",
          transform: "translateX(-50%)",
          width: 680,
          height: 420,
          background:
            "radial-gradient(ellipse,rgba(50,152,179,.3) 0%,rgba(50,152,179,0) 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        data-reveal
        style={{
          position: "relative",
          maxWidth: 720,
          margin: "0 auto",
          padding: "clamp(60px,8vw,96px) clamp(18px,5vw,40px)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ display: "inline-flex" }}>
            <Eyebrow onDark>Reserva tu plaza</Eyebrow>
          </div>
          <h2
            style={{
              margin: "18px 0 0",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              letterSpacing: "-.02em",
              lineHeight: 1.08,
              color: "#fff",
              fontSize: "clamp(2rem,4.4vw,3rem)",
            }}
          >
            Reserva tu plaza
          </h2>
          <p
            style={{
              margin: "16px auto 0",
              maxWidth: "46ch",
              fontSize: "1.0625rem",
              lineHeight: 1.55,
              color: "var(--text-on-dark-muted)",
            }}
          >
            Las plazas son limitadas a 60 participantes. Completa el formulario y
            te confirmamos por email.
          </p>
        </div>

        <div
          style={{
            marginTop: "clamp(34px,5vw,48px)",
            background: "#fff",
            borderRadius: 18,
            boxShadow: "var(--shadow-lg)",
            overflow: "hidden",
          }}
        >
          <div style={{ height: 6, background: "var(--grad-teal)" }} />

          {!submitted ? (
            <form
              onSubmit={submit}
              noValidate
              style={{
                padding: "clamp(26px,4.5vw,44px)",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div style={fieldWrap}>
                <label htmlFor="f-nombre" style={labelStyle}>
                  Nombre completo
                </label>
                <input
                  id="f-nombre"
                  name="nombre"
                  type="text"
                  className="hk-field"
                  value={values.nombre}
                  onChange={handleChange}
                  autoComplete="name"
                  placeholder="Tu nombre y apellidos"
                  aria-invalid={!!errors.nombre}
                />
                {errors.nombre && <span style={errorStyle}>{errors.nombre}</span>}
              </div>

              <div style={fieldWrap}>
                <label htmlFor="f-email" style={labelStyle}>
                  Email
                </label>
                <input
                  id="f-email"
                  name="email"
                  type="email"
                  className="hk-field"
                  value={values.email}
                  onChange={handleChange}
                  autoComplete="email"
                  placeholder="tucorreo@ejemplo.com"
                  aria-invalid={!!errors.email}
                />
                {errors.email && <span style={errorStyle}>{errors.email}</span>}
              </div>

              <div className="form2-grid">
                <div style={fieldWrap}>
                  <label htmlFor="f-perfil" style={labelStyle}>
                    Tu perfil
                  </label>
                  <select
                    id="f-perfil"
                    name="perfil"
                    className="hk-field"
                    value={values.perfil}
                    onChange={handleChange}
                    data-empty={values.perfil === ""}
                    aria-invalid={!!errors.perfil}
                  >
                    <option value="" disabled>
                      Selecciona…
                    </option>
                    <option value="dev">Desarrollo</option>
                    <option value="diseno">Diseño</option>
                    <option value="negocio">Negocio</option>
                    <option value="estudiante">Estudiante</option>
                    <option value="otro">Otro</option>
                  </select>
                  {errors.perfil && (
                    <span style={errorStyle}>{errors.perfil}</span>
                  )}
                </div>

                <div style={fieldWrap}>
                  <label htmlFor="f-nivel" style={labelStyle}>
                    Nivel con IA
                  </label>
                  <select
                    id="f-nivel"
                    name="nivel"
                    className="hk-field"
                    value={values.nivel}
                    onChange={handleChange}
                    data-empty={values.nivel === ""}
                    aria-invalid={!!errors.nivel}
                  >
                    <option value="" disabled>
                      Selecciona…
                    </option>
                    <option value="principiante">Principiante</option>
                    <option value="intermedio">Intermedio</option>
                    <option value="avanzado">Avanzado</option>
                  </select>
                  {errors.nivel && (
                    <span style={errorStyle}>{errors.nivel}</span>
                  )}
                </div>
              </div>

              <div style={fieldWrap}>
                <label htmlFor="f-equipo" style={labelStyle}>
                  ¿Vienes con equipo o buscas uno?
                </label>
                <select
                  id="f-equipo"
                  name="equipo"
                  className="hk-field"
                  value={values.equipo}
                  onChange={handleChange}
                  data-empty={values.equipo === ""}
                  aria-invalid={!!errors.equipo}
                >
                  <option value="" disabled>
                    Selecciona…
                  </option>
                  <option value="con-equipo">Vengo con mi equipo</option>
                  <option value="busco-equipo">Busco equipo en el evento</option>
                  <option value="indiferente">Aún no lo sé</option>
                </select>
                {errors.equipo && <span style={errorStyle}>{errors.equipo}</span>}
              </div>

              <button
                type="submit"
                className="hk-cta hk-cta--submit"
                disabled={submitting}
                aria-busy={submitting}
                style={submitting ? { opacity: 0.7, cursor: "wait" } : undefined}
              >
                {submitting ? "Enviando…" : "Quiero participar"}
              </button>
              {submitError && (
                <p
                  role="alert"
                  style={{
                    margin: 0,
                    textAlign: "center",
                    fontSize: ".875rem",
                    color: "var(--status-danger)",
                  }}
                >
                  {submitError}
                </p>
              )}
              <p
                style={{
                  margin: 0,
                  textAlign: "center",
                  fontSize: ".8125rem",
                  color: "var(--text-muted)",
                }}
              >
                Al enviar aceptas que te contactemos sobre HackIA Madrid. Sin
                spam.
              </p>
            </form>
          ) : (
            <div
              style={{
                padding: "clamp(40px,6vw,64px) clamp(26px,4.5vw,44px)",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
              }}
              role="status"
              aria-live="polite"
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  background: "var(--ebis-mint-100)",
                  color: "var(--ebis-teal-600)",
                  display: "grid",
                  placeItems: "center",
                  fontSize: "2rem",
                  fontWeight: 800,
                }}
              >
                ✓
              </div>
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "clamp(1.4rem,3vw,1.9rem)",
                  color: "var(--ebis-navy)",
                }}
              >
                ¡Listo! Hemos recibido tu inscripción
              </h3>
              <p
                style={{
                  margin: 0,
                  maxWidth: "42ch",
                  fontSize: "1.0625rem",
                  lineHeight: 1.55,
                  color: "var(--text-body)",
                }}
              >
                Te enviaremos los detalles a tu correo. Nos vemos en HackIA
                Madrid 🚀
              </p>
              <button
                type="button"
                onClick={resetForm}
                style={{
                  marginTop: 6,
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: ".9rem",
                  color: "var(--ebis-teal)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Inscribir a otra persona
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
