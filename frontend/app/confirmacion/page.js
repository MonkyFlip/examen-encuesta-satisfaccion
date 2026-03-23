// app/confirmacion/page.js
// Página de éxito. Lee ?id=...&nombre=...&servicio=... de la URL.
'use client';

import { useSearchParams } from 'next/navigation';
import Link                from 'next/link';
import { Suspense }        from 'react';

function ConfirmacionContent() {
  const params   = useSearchParams();
  const nombre   = params.get('nombre')   || 'usuario';
  const id       = params.get('id')       || '—';
  const servicio = params.get('servicio') || 'el servicio';

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16">
      {/* Franja superior */}
      <div
        className="fixed top-0 left-0 w-full h-1.5 z-50"
        style={{ background: 'linear-gradient(90deg, #1a38f0, #5b7bff, #1a38f0)' }}
        aria-hidden="true"
      />

      {/* Fondo decorativo */}
      <div
        className="fixed inset-0 -z-10"
        style={{ background: 'radial-gradient(ellipse at top, #e0e9ff 0%, #f5f6fa 55%)' }}
        aria-hidden="true"
      />

      <div className="max-w-md w-full animate-scale-in">
        <div className="form-card p-10 text-center">

          {/* Ícono animado */}
          <div className="flex justify-center mb-7">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center animate-pop shadow-lg"
              style={{ background: 'linear-gradient(135deg, #16a34a, #22c55e)' }}
            >
              <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
          </div>

          {/* Mensaje */}
          <h1
            className="text-slate-800 mb-2 leading-snug"
            style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 400 }}
          >
            ¡Gracias, {decodeURIComponent(nombre)}!
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed mb-2">
            Tu encuesta sobre <span className="font-semibold text-slate-700">
              {decodeURIComponent(servicio)}
            </span> fue registrada exitosamente.
          </p>
          <p className="text-slate-400 text-sm leading-relaxed mb-7">
            Tu opinión nos ayuda a mejorar la calidad de nuestros servicios.
          </p>

          {/* Número de referencia */}
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-brand-50 border border-brand-100 mb-8">
            <span className="text-xs text-brand-500 font-bold uppercase tracking-widest">
              Folio
            </span>
            <span className="text-sm text-brand-800 font-mono font-bold tracking-wider">
              #{String(id).padStart(6, '0')}
            </span>
          </div>

          {/* Acciones */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-primary">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12l9-9 9 9M5 10v9a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1v-9" />
              </svg>
              Nueva encuesta
            </Link>
            <button onClick={() => window.print()} className="btn-ghost">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Imprimir comprobante
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Guarda tu número de folio como comprobante de tu participación.
        </p>
      </div>
    </main>
  );
}

export default function ConfirmacionPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-400 text-sm">Cargando…</p>
      </div>
    }>
      <ConfirmacionContent />
    </Suspense>
  );
}
