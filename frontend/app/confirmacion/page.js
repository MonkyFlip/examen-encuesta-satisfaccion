// app/confirmacion/page.js
// ------------------------------------------------------------
// Página de confirmación mostrada tras enviar la encuesta.
// Lee los query params: ?id=...&nombre=... para personalizar.
// Es un Client Component porque usa useSearchParams().
// ------------------------------------------------------------

'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';

// ── Contenido de confirmación ─────────────────────────────────
function ConfirmacionContent() {
  const params  = useSearchParams();
  const nombre  = params.get('nombre') || 'usuario';
  const id      = params.get('id')     || '—';

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16">

      {/* Fondo decorativo */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #f0f7ff 0%, #f8fafc 60%, #e0effe 100%)' }}
        aria-hidden="true"
      />

      <div className="max-w-md w-full animate-scale-in">

        {/* Tarjeta de éxito */}
        <div className="form-card p-8 text-center">

          {/* Ícono de éxito animado */}
          <div className="flex justify-center mb-6">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #059669, #10b981)' }}
            >
              <svg
                className="w-10 h-10 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
          </div>

          {/* Mensaje principal */}
          <h1
            className="text-slate-800 mb-2"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.75rem',
              fontWeight: 500,
            }}
          >
            ¡Muchas gracias, {decodeURIComponent(nombre)}!
          </h1>

          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            Tu encuesta fue registrada correctamente. Tu opinión nos ayuda a
            mejorar nuestros servicios día a día.
          </p>

          {/* ID de referencia */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-50 border border-slate-100 mb-8">
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">
              Referencia:
            </span>
            <span className="text-xs text-slate-600 font-mono font-bold">
              #{id.toString().padStart(6, '0')}
            </span>
          </div>

          {/* Acciones */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-primary">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Volver al inicio
            </Link>
            <button
              onClick={() => window.print()}
              className="btn-outline"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Imprimir comprobante
            </button>
          </div>

        </div>

        {/* Mensaje adicional */}
        <p className="text-center text-xs text-slate-400 mt-6">
          Recibirás un correo de confirmación en la dirección proporcionada.
        </p>

      </div>
    </main>
  );
}

// ── Wrapper con Suspense (requerido por Next.js para useSearchParams) ──
export default function ConfirmacionPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-slate-400 text-sm">Cargando confirmación…</div>
        </div>
      }
    >
      <ConfirmacionContent />
    </Suspense>
  );
}
