// components/RatingInput.jsx
// ------------------------------------------------------------
// Componente de calificación con estrellas / escala 1-5.
// Controlado: recibe valor y onChange del componente padre.
// Accesible: usa role="radiogroup" y navegación por teclado.
// ------------------------------------------------------------

'use client';

const LABELS = {
  1: 'Muy malo',
  2: 'Malo',
  3: 'Regular',
  4: 'Bueno',
  5: 'Excelente',
};

/**
 * @param {Object}   props
 * @param {string}   props.name        — Nombre del campo (para accesibilidad)
 * @param {number}   props.value       — Valor seleccionado (1-5), 0 = sin selección
 * @param {Function} props.onChange    — Callback(value: number)
 * @param {boolean}  [props.error]     — Mostrar estado de error
 * @param {boolean}  [props.disabled]  — Deshabilitar interacción
 */
export default function RatingInput({ name, value, onChange, error, disabled }) {
  return (
    <div
      role="radiogroup"
      aria-label={name}
      className="flex items-center gap-1 select-none"
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const isSelected = value >= star;
        const isActive   = value === star;

        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={`${star} — ${LABELS[star]}`}
            disabled={disabled}
            onClick={() => !disabled && onChange(star)}
            onKeyDown={(e) => {
              // Navegación con flechas del teclado
              if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                e.preventDefault();
                onChange(Math.min(5, value + 1));
              }
              if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                e.preventDefault();
                onChange(Math.max(1, value - 1));
              }
            }}
            className={[
              'w-9 h-9 rounded-lg text-xl transition-all duration-150',
              'focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-1',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              isSelected
                ? 'text-amber-400 scale-110'
                : error
                  ? 'text-red-200 hover:text-amber-300'
                  : 'text-slate-200 hover:text-amber-300',
            ].join(' ')}
          >
            ★
          </button>
        );
      })}

      {/* Etiqueta del valor seleccionado */}
      {value > 0 && (
        <span className="ml-2 text-xs font-medium text-slate-500">
          {LABELS[value]}
        </span>
      )}
    </div>
  );
}
