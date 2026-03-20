// components/ProgressBar.jsx
// ------------------------------------------------------------
// Barra de progreso visual para el formulario de encuesta.
// Muestra en qué sección va el usuario (1 de 3, etc.)
// ------------------------------------------------------------

'use client';

/**
 * @param {Object}  props
 * @param {number}  props.current  — Paso actual (1-based)
 * @param {number}  props.total    — Total de pasos
 * @param {string[]} props.labels  — Etiquetas de cada paso
 */
export default function ProgressBar({ current, total, labels }) {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="mb-8">
      {/* Indicador textual */}
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Sección {current} de {total}
        </span>
        <span className="text-xs font-bold text-brand-600">{pct}%</span>
      </div>

      {/* Barra de progreso */}
      <div
        className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-label={`Progreso: ${pct}%`}
      >
        <div
          className="h-full bg-brand-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Etiquetas de pasos */}
      {labels && (
        <div className="flex justify-between mt-2">
          {labels.map((label, i) => (
            <span
              key={label}
              className={[
                'text-[10px] font-medium transition-colors',
                i + 1 === current
                  ? 'text-brand-600'
                  : i + 1 < current
                    ? 'text-slate-400'
                    : 'text-slate-300',
              ].join(' ')}
            >
              {label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
