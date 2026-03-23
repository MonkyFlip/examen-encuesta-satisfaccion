// components/EncuestaForm.jsx
// ------------------------------------------------------------
// Formulario principal de la Encuesta de Satisfacción.
// Diferencias con la versión MariaDB:
//   - Campo `id_servicio` (select dinámico desde API)
//   - Sin campo `servicio_utilizado` (texto libre)
//   - Carga la lista de servicios al montar el componente
// ------------------------------------------------------------

'use client';

import { useState, useEffect } from 'react';
import { useRouter }           from 'next/navigation';

import FormField    from './FormField';
import RatingInput  from './RatingInput';
import ProgressBar  from './ProgressBar';
import { fetchServicios, enviarEncuesta } from '../services/graphqlClient';

// ── Estado inicial del formulario ────────────────────────────
const INITIAL = {
  id_servicio:             '',
  nombre:                  '',
  correo:                  '',
  telefono:                '',
  fecha_servicio:          '',
  calidad_servicio:        0,
  tiempo_atencion:         0,
  amabilidad_personal:     0,
  facilidad_uso:           0,
  probabilidad_recomendar: 0,
  comentarios:             '',
  sugerencias:             '',
};

// ── Validaciones ─────────────────────────────────────────────
function validar(data) {
  const errs  = {};
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const tel   = /^[+\d\s\-()]{7,20}$/;

  if (!data.id_servicio)
    errs.id_servicio = 'Selecciona el servicio que evaluarás.';
  if (!data.nombre.trim())
    errs.nombre = 'El nombre es obligatorio.';
  if (!data.correo.trim())
    errs.correo = 'El correo es obligatorio.';
  else if (!email.test(data.correo))
    errs.correo = 'Ingresa un correo válido (ejemplo@dominio.com).';
  if (!data.telefono.trim())
    errs.telefono = 'El teléfono es obligatorio.';
  else if (!tel.test(data.telefono))
    errs.telefono = 'Ingresa un número de teléfono válido.';
  if (!data.fecha_servicio)
    errs.fecha_servicio = 'Indica la fecha en que recibiste el servicio.';
  if (!data.calidad_servicio)
    errs.calidad_servicio = 'Selecciona una calificación.';
  if (!data.tiempo_atencion)
    errs.tiempo_atencion = 'Selecciona una calificación.';
  if (!data.amabilidad_personal)
    errs.amabilidad_personal = 'Selecciona una calificación.';
  if (!data.facilidad_uso)
    errs.facilidad_uso = 'Selecciona una calificación.';
  if (!data.probabilidad_recomendar)
    errs.probabilidad_recomendar = 'Selecciona una calificación.';

  return errs;
}

const SECCIONES = ['Servicio & datos', 'Calificaciones', 'Comentarios'];

// ── Componente ───────────────────────────────────────────────
export default function EncuestaForm() {
  const router = useRouter();

  const [form,      setForm]      = useState(INITIAL);
  const [errors,    setErrors]    = useState({});
  const [loading,   setLoading]   = useState(false);
  const [apiError,  setApiError]  = useState('');
  const [servicios, setServicios] = useState([]);
  const [loadingSvc, setLoadingSvc] = useState(true);

  // ── Cargar servicios al montar ───────────────────────────
  useEffect(() => {
    fetchServicios()
      .then((data) => setServicios(data))
      .catch(() => setApiError('No se pudo cargar la lista de servicios. Verifica que el servidor esté activo.'))
      .finally(() => setLoadingSvc(false));
  }, []);

  // Progreso visual
  const seccion = form.fecha_servicio ? 3 : form.nombre ? 2 : 1;

  // ── Handlers ────────────────────────────────────────────
  function handleChange(e) {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
  }

  function handleRating(field, val) {
    setForm(p => ({ ...p, [field]: val }));
    if (errors[field]) setErrors(p => ({ ...p, [field]: '' }));
  }

  // ── Submit ──────────────────────────────────────────────
  async function handleSubmit(e) {
    e.preventDefault();
    setApiError('');

    const errs = validar(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }

    setLoading(true);
    try {
      const input = {
        id_servicio:             parseInt(form.id_servicio, 10),
        nombre:                  form.nombre.trim(),
        correo:                  form.correo.trim(),
        telefono:                form.telefono.trim(),
        fecha_servicio:          form.fecha_servicio,
        calidad_servicio:        Number(form.calidad_servicio),
        tiempo_atencion:         Number(form.tiempo_atencion),
        amabilidad_personal:     Number(form.amabilidad_personal),
        facilidad_uso:           Number(form.facilidad_uso),
        probabilidad_recomendar: Number(form.probabilidad_recomendar),
        comentarios:             form.comentarios.trim() || null,
        sugerencias:             form.sugerencias.trim() || null,
      };

      const result = await enviarEncuesta(input);
      router.push(
        `/confirmacion?id=${result.id}&nombre=${encodeURIComponent(result.nombre)}&servicio=${encodeURIComponent(result.nombre_servicio)}`
      );
    } catch (err) {
      setApiError(
        err?.response?.errors?.[0]?.message ||
        'Ocurrió un error al enviar tu encuesta. Intenta de nuevo más tarde.'
      );
    } finally {
      setLoading(false);
    }
  }

  // ── Render ──────────────────────────────────────────────
  return (
    <div className="form-card animate-scale-in">

      {/* ── Header ── */}
      <div className="px-8 pt-8 pb-7 bg-gradient-to-br from-brand-700 to-brand-950 relative overflow-hidden">
        {/* Decoración geométrica */}
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-brand-600/30 blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 w-64 h-16 bg-brand-500/10 blur-xl pointer-events-none" />

        <span className="relative inline-block text-brand-300 text-[11px] font-bold uppercase tracking-widest mb-3">
          Tu opinión nos importa
        </span>
        <h1
          className="relative text-white mb-1 leading-snug"
          style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 400 }}
        >
          Encuesta de Satisfacción
        </h1>
        <p className="relative text-brand-300 text-sm">
          Solo toma 2 minutos · Tus respuestas son confidenciales
        </p>
      </div>

      {/* ── Progreso ── */}
      <div className="px-8 pt-7">
        <ProgressBar current={seccion} total={3} labels={SECCIONES} />
      </div>

      {/* ── Formulario ── */}
      <form onSubmit={handleSubmit} noValidate className="px-8 pb-8 space-y-8">

        {/* ╔══ SECCIÓN 1: Servicio y datos personales ══╗ */}
        <fieldset className="form-divider space-y-5">
          <legend className="section-title">1. Servicio y datos personales</legend>

          {/* Selector de servicio — dato principal de la relación */}
          <FormField
            label="Servicio evaluado"
            id="id_servicio"
            required
            value={form.id_servicio}
            onChange={handleChange}
            error={errors.id_servicio}
            disabled={loading || loadingSvc}
            options={servicios.map((s) => ({
              value: s.id_servicio,
              label: `${s.nombre_servicio}${s.categoria ? ` — ${s.categoria}` : ''}`,
            }))}
          />

          {loadingSvc && (
            <p className="text-xs text-slate-400 -mt-2 flex items-center gap-1.5">
              <svg className="w-3 h-3 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" />
              </svg>
              Cargando servicios…
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Nombre completo" id="nombre" required
              value={form.nombre} onChange={handleChange}
              error={errors.nombre} placeholder="Ana García" disabled={loading}
            />
            <FormField
              label="Correo electrónico" id="correo" type="email" required
              value={form.correo} onChange={handleChange}
              error={errors.correo} placeholder="ana@ejemplo.com" disabled={loading}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Teléfono" id="telefono" type="tel" required
              value={form.telefono} onChange={handleChange}
              error={errors.telefono} placeholder="55 1234 5678" disabled={loading}
            />
            <FormField
              label="Fecha del servicio" id="fecha_servicio" type="date" required
              value={form.fecha_servicio} onChange={handleChange}
              error={errors.fecha_servicio} disabled={loading}
            />
          </div>
        </fieldset>

        {/* ╔══ SECCIÓN 2: Calificaciones ══╗ */}
        <fieldset className="form-divider space-y-5">
          <legend className="section-title">2. Calificaciones (1 = Muy malo · 5 = Excelente)</legend>

          {[
            { field: 'calidad_servicio',        label: 'Calidad del servicio' },
            { field: 'tiempo_atencion',          label: 'Tiempo de atención' },
            { field: 'amabilidad_personal',      label: 'Amabilidad del personal' },
            { field: 'facilidad_uso',            label: 'Facilidad de uso' },
            { field: 'probabilidad_recomendar',  label: 'Probabilidad de recomendar' },
          ].map(({ field, label }) => (
            <div key={field}>
              <label className="field-label">
                {label} <span className="text-red-400">*</span>
              </label>
              <RatingInput
                name={field}
                value={form[field]}
                onChange={(val) => handleRating(field, val)}
                error={!!errors[field]}
                disabled={loading}
              />
              {errors[field] && (
                <p className="field-error" role="alert">
                  <span aria-hidden="true">⚠</span> {errors[field]}
                </p>
              )}
            </div>
          ))}
        </fieldset>

        {/* ╔══ SECCIÓN 3: Comentarios ══╗ */}
        <fieldset className="space-y-4">
          <legend className="section-title">3. Tus comentarios</legend>

          <FormField
            label="Comentarios" id="comentarios" textarea
            value={form.comentarios} onChange={handleChange}
            error={errors.comentarios} disabled={loading}
            placeholder="¿Qué te gustó? ¿Hubo algo que no funcionó como esperabas?"
          />
          <FormField
            label="Sugerencias" id="sugerencias" textarea
            value={form.sugerencias} onChange={handleChange}
            error={errors.sugerencias} disabled={loading}
            placeholder="¿Cómo podríamos mejorar nuestro servicio?"
          />
        </fieldset>

        {/* ── Error API ── */}
        {apiError && (
          <div className="flex gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm" role="alert">
            <span className="text-base shrink-0 mt-0.5">⚠</span>
            <p>{apiError}</p>
          </div>
        )}

        {/* ── Botón enviar ── */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-400">
            <span className="text-red-400">*</span> Campos obligatorios
          </p>
          <button type="submit" disabled={loading || loadingSvc} className="btn-primary">
            {loading ? (
              <>
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" />
                </svg>
                Enviando…
              </>
            ) : (
              <>
                Enviar encuesta
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
