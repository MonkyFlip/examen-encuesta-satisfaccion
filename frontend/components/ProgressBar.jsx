// components/ProgressBar.jsx
'use client';

export default function ProgressBar({ current, total, labels }) {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">
          Sección {current} de {total}
        </span>
        <span className="text-xs font-bold text-brand-600">{pct}%</span>
      </div>

      <div
        className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={1}
        aria-valuemax={total}
      >
        <div
          className="h-full bg-gradient-to-r from-brand-500 to-brand-400 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      {labels && (
        <div className="flex justify-between mt-2">
          {labels.map((label, i) => (
            <span
              key={label}
              className={[
                'text-[10px] font-semibold transition-colors',
                i + 1 === current ? 'text-brand-600'
                  : i + 1 < current ? 'text-slate-400'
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
