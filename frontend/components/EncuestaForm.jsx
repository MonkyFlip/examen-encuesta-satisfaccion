// components/EncuestaForm.jsx
// ------------------------------------------------------------
// Formulario principal de la Encuesta de Satisfacción.
// Divide el formulario en 3 secciones visuales:
//   1. Datos personales
//   2. Calificaciones (ratings 1-5)
//   3. Comentarios libres
// Maneja validación, estados y envío al backend GraphQL.
// ------------------------------------------------------------

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import FormField    from './FormField';
import RatingInput  from './RatingInput';
import ProgressBar  from './ProgressBar';
import { enviarEncuesta } from '../services/graphqlClient';

// ── Valores iniciales del formulario ─────────────────────────
const INITIAL_STATE = {
  nombre:                  '',
  correo:                  '',
  telefono:                '',
  servicio_utilizado:      '',
  fecha_servicio:          '',
  calidad_servicio:        0,
  tiempo_atencion:         0,
  amabilidad_personal:     0,
  facilidad_uso:           0,
  probabilidad_recomendar: 0,
  comentarios:             '',
  sugerencias:             '',
};

// ── Validaciones por campo ────────────────────────────────────
function validar(data) {
  const errors = {};
  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const telRx   = /^[+\d\s\-()]{7,20}$/;

  if (!data.nombre.trim())
    errors.nombre = 'El nombre es obligatorio.';

  if (!data.correo.trim())
    errors.correo = 'El correo es obligatorio.';
  else if (!emailRx.test(data.correo))
    errors.correo = 'Ingresa un correo válido (ejemplo@dominio.com).';

  if (!data.telefono.trim())
    errors.telefono = 'El teléfono es obligatorio.';
  else if (!telRx.test(data.telefono))
    errors.telefono = 'Ingresa un número de teléfono válido.';

  if (!data.servicio_utilizado.trim())
    errors.servicio_utilizado = 'El servicio utilizado es obligatorio.';

  if (!data.fecha_servicio)
    errors.fecha_servicio = 'Selecciona la fecha del servicio.';

  if (data.calidad_servicio === 0)
    errors.calidad_servicio = 'Selecciona una calificación.';
  if (data.tiempo_atencion === 0)
    errors.tiempo_atencion = 'Selecciona una calificación.';
  if (data.amabilidad_personal === 0)
    errors.amabilidad_personal = 'Selecciona una calificación.';
  if (data.facilidad_uso === 0)
    errors.facilidad_uso = 'Selecciona una calificación.';
  if (data.probabilidad_recomendar === 0)
    errors.probabilidad_recomendar = 'Selecciona una calificación.';

  return errors;
}

// ── Definición de secciones para el ProgressBar ──────────────
const SECCIONES = ['Datos personales', 'Calificaciones', 'Comentarios'];

// ── Componente ───────────────────────────────────────────────
export default function EncuestaForm() {
  const router = useRouter();

  const [form,    setForm]    = useState(INITIAL_STATE);
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  // Progreso visual según campos completados
  const seccion = form.fecha_servicio ? 3
    : form.nombre ? 2
    : 1;

  // ── Handlers genéricos ──────────────────────────────────────

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Limpiar error al escribir
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  }

  function handleRating(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  }

  // ── Submit ──────────────────────────────────────────────────

  async function handleSubmit(e) {
    e.preventDefault();
    setApiError('');

    // Validar todos los campos
    const errs = validar(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      // Hacer scroll al primer error
      const firstErrorId = Object.keys(errs)[0];
      document.getElementById(firstErrorId)?.focus();
      return;
    }

    setLoading(true);
    try {
      // Preparar input: convertir ratings a Int y limpiar strings
      const input = {
        nombre:                  form.nombre.trim(),
        correo:                  form.correo.trim(),
        telefono:                form.telefono.trim(),
        servicio_utilizado:      form.servicio_utilizado.trim(),
        fecha_servicio:          form.fecha_servicio,
        calidad_servicio:        Number(form.calidad_servicio),
        tiempo_atencion:         Number(form.tiempo_atencion),
        amabilidad_personal:     Number(form.amabilidad_personal),
        facilidad_uso:           Number(form.facilidad_uso),
        probabilidad_recomendar: Number(form.probabilidad_recomendar),
        comentarios:             form.comentarios.trim() || null,
        sugerencias:             form.sugerencias.trim() || null,
      };

      const resultado = await enviarEncuesta(input);

      // Redirigir a la página de confirmación con el ID de encuesta
      router.push(`/confirmacion?id=${resultado.id}&nombre=${encodeURIComponent(resultado.nombre)}`);
    } catch (err) {
      console.error('Error al enviar encuesta:', err);
      setApiError(
        err?.response?.errors?.[0]?.message ||
        'Ocurrió un error al enviar tu encuesta. Intenta de nuevo más tarde.'
      );
    } finally {
      setLoading(false);
    }
  }

  // ── Render ──────────────────────────────────────────────────

  return (
    <div className="form-card animate-scale-in">

      {/* ── Encabezado del formulario ── */}
      <div className="px-8 pt-8 pb-6 bg-gradient-to-br from-brand-600 to-brand-800">
        <span className="inline-block text-brand-200 text-xs font-semibold uppercase tracking-widest mb-2">
          Tu opinión nos importa
        </span>
        <h1
          className="text-white leading-tight mb-1"
          style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 500 }}
        >
          Encuesta de Satisfacción
        </h1>
        <p className="text-brand-200 text-sm">
          Completa los siguientes campos — solo toma 2 minutos.
        </p>
      </div>

      {/* ── Barra de progreso ── */}
      <div className="px-8 pt-6">
        <ProgressBar current={seccion} total={3} labels={SECCIONES} />
      </div>

      {/* ── Formulario ── */}
      <form onSubmit={handleSubmit} noValidate className="px-8 pb-8 space-y-8">

        {/* ╔══ SECCIÓN 1: Datos personales ══╗ */}
        <fieldset className="form-section space-y-4">
          <legend className="section-title">1. Datos personales</legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Nombre completo"
              id="nombre"
              required
              value={form.nombre}
              onChange={handleChange}
              error={errors.nombre}
              placeholder="Ana García"
              disabled={loading}
            />
            <FormField
              label="Correo electrónico"
              id="correo"
              type="email"
              required
              value={form.correo}
              onChange={handleChange}
              error={errors.correo}
              placeholder="ana@ejemplo.com"
              disabled={loading}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Teléfono"
              id="telefono"
              type="tel"
              required
              value={form.telefono}
              onChange={handleChange}
              error={errors.telefono}
              placeholder="55 1234 5678"
              disabled={loading}
            />
            <FormField
              label="Servicio utilizado"
              id="servicio_utilizado"
              required
              value={form.servicio_utilizado}
              onChange={handleChange}
              error={errors.servicio_utilizado}
              placeholder="Ej. Soporte técnico, Consultoría…"
              disabled={loading}
            />
          </div>

          <div className="max-w-xs">
            <FormField
              label="Fecha del servicio"
              id="fecha_servicio"
              type="date"
              required
              value={form.fecha_servicio}
              onChange={handleChange}
              error={errors.fecha_servicio}
              disabled={loading}
            />
          </div>
        </fieldset>

        {/* ╔══ SECCIÓN 2: Calificaciones ══╗ */}
        <fieldset className="form-section space-y-5">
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
                {label}
                <span className="ml-1 text-red-400" aria-hidden="true">*</span>
              </label>
              <RatingInput
                name={field}
                value={form[field]}
                onChange={(val) => handleRating(field, val)}
                error={!!errors[field]}
                disabled={loading}
              />
              {errors[field] && (
                <p className="field-error-msg" role="alert">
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
            label="Comentarios"
            id="comentarios"
            textarea
            value={form.comentarios}
            onChange={handleChange}
            error={errors.comentarios}
            placeholder="¿Qué te gustó? ¿Hubo algo que no funcionó como esperabas?"
            disabled={loading}
          />

          <FormField
            label="Sugerencias"
            id="sugerencias"
            textarea
            value={form.sugerencias}
            onChange={handleChange}
            error={errors.sugerencias}
            placeholder="¿Cómo podríamos mejorar nuestro servicio?"
            disabled={loading}
          />
        </fieldset>

        {/* ── Error de API ── */}
        {apiError && (
          <div
            className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm"
            role="alert"
          >
            <span className="text-lg leading-none mt-0.5">⚠</span>
            <p>{apiError}</p>
          </div>
        )}

        {/* ── Botón de envío ── */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-400">
            <span className="text-red-400">*</span> Campos obligatorios
          </p>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary min-w-[160px]"
          >
            {loading ? (
              <>
                <svg
                  className="w-4 h-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
                Enviando…
              </>
            ) : (
              <>
                Enviar encuesta
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
