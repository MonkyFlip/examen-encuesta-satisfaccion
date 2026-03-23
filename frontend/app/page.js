// app/page.js
import EncuestaForm from '../components/EncuestaForm';

export const metadata = {
  title:       'Encuesta de Satisfacción',
  description: 'Comparte tu experiencia con nuestro servicio.',
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Franja decorativa superior */}
      <div
        className="fixed top-0 left-0 w-full h-1.5 z-50"
        style={{ background: 'linear-gradient(90deg, #1a38f0, #5b7bff, #1a38f0)' }}
        aria-hidden="true"
      />

      <div className="max-w-2xl mx-auto px-4 pt-14 pb-12">

        {/* Logo / Marca */}
        <div className="flex items-center gap-3 mb-8 animate-fade-up">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm"
            style={{ background: 'linear-gradient(135deg, #1a38f0, #5b7bff)' }}
          >
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-0.5">
              Sistema de Calidad
            </p>
            <p className="text-sm font-semibold text-slate-700" style={{ fontFamily: 'var(--font-display)' }}>
              Evaluación de Servicios
            </p>
          </div>
        </div>

        {/* Formulario */}
        <div className="animate-fade-up delay-100">
          <EncuestaForm />
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center animate-fade-up delay-200">
          <p className="text-xs text-slate-400">
            Tus respuestas son confidenciales y solo se usan para mejorar nuestros servicios.
          </p>
          <p className="text-xs text-slate-300 mt-1">
            © {new Date().getFullYear()} Sistema de Encuestas · Todos los derechos reservados
          </p>
        </footer>
      </div>
    </main>
  );
}
