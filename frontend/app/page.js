// app/page.js
// ------------------------------------------------------------
// Página principal (ruta "/").
// Renderiza el formulario de encuesta dentro de un layout
// con encabezado de hero y footer informativo.
// ------------------------------------------------------------

import EncuestaForm from '../components/EncuestaForm';

export const metadata = {
  title:       'Encuesta de Satisfacción | Tu opinión nos importa',
  description: 'Comparte tu experiencia con nuestro servicio. ¡Tu feedback es invaluable!',
};

export default function HomePage() {
  return (
    <main className="min-h-screen">

      {/* ── Fondo decorativo superior ── */}
      <div
        className="w-full h-48 absolute top-0 left-0 -z-10"
        style={{ background: 'var(--hero-gradient)' }}
        aria-hidden="true"
      />

      {/* ── Contenedor principal ── */}
      <div className="max-w-2xl mx-auto px-4 py-12">

        {/* Logo / Marca */}
        <div className="flex items-center gap-2 mb-8 animate-fade-up">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          <span
            className="font-semibold text-slate-700 text-sm tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Sistema de Evaluación
          </span>
        </div>

        {/* Formulario principal */}
        <div className="animate-fade-up delay-100">
          <EncuestaForm />
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center animate-fade-up delay-200">
          <p className="text-xs text-slate-400">
            Tus respuestas son confidenciales y solo se usan para mejorar nuestro servicio.
          </p>
          <p className="text-xs text-slate-300 mt-1">
            © {new Date().getFullYear()} Sistema de Encuestas · Todos los derechos reservados
          </p>
        </footer>

      </div>
    </main>
  );
}
