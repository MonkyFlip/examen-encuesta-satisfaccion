// components/RatingInput.jsx
'use client';

const LABELS = { 1: 'Muy malo', 2: 'Malo', 3: 'Regular', 4: 'Bueno', 5: 'Excelente' };

/**
 * Calificación interactiva con estrellas (1-5).
 * Accesible: navegación con teclado (flechas izq/der).
 */
export default function RatingInput({ name, value, onChange, error, disabled }) {
  return (
    <div role="radiogroup" aria-label={name} className="flex items-center gap-0.5 select-none">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} — ${LABELS[star]}`}
          disabled={disabled}
          onClick={() => !disabled && onChange(star)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
              e.preventDefault(); onChange(Math.min(5, value + 1));
            }
            if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
              e.preventDefault(); onChange(Math.max(1, value - 1));
            }
          }}
          className={[
            'w-9 h-9 text-2xl rounded-lg transition-all duration-100',
            'focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-1',
            'disabled:opacity-40 disabled:cursor-not-allowed',
            value >= star
              ? 'text-amber-400 scale-110 drop-shadow-sm'
              : error
                ? 'text-red-200 hover:text-amber-300'
                : 'text-slate-200 hover:text-amber-300 hover:scale-105',
          ].join(' ')}
        >
          ★
        </button>
      ))}

      {value > 0 && (
        <span className="ml-2 text-xs font-semibold text-slate-500 tabular-nums">
          {value}/5 — {LABELS[value]}
        </span>
      )}
    </div>
  );
}
