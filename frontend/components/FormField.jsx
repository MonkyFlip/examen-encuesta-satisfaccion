// components/FormField.jsx
'use client';

/**
 * Campo de formulario reutilizable: input, select o textarea.
 *
 * @param {string}   label
 * @param {string}   id
 * @param {string}   [type]       — input type (default: "text")
 * @param {string}   [error]      — mensaje de error
 * @param {boolean}  [required]
 * @param {boolean}  [textarea]   — renderiza <textarea>
 * @param {boolean}  [disabled]
 * @param {string}   [placeholder]
 * @param {*}        value
 * @param {Function} onChange
 * @param {Array}    [options]    — [{value, label}] para <select>
 */
export default function FormField({
  label, id, type = 'text', error, required,
  textarea, disabled, placeholder, value, onChange, options,
}) {
  const cls = ['field-input', error ? 'field-input-error' : ''].join(' ');

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span className="ml-1 text-red-400">*</span>}
      </label>

      {options ? (
        // ── Select ──────────────────────────────────────────
        <select
          id={id} name={id} value={value} onChange={onChange}
          disabled={disabled}
          aria-invalid={!!error}
          className={cls}
        >
          <option value="">— Selecciona una opción —</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : textarea ? (
        // ── Textarea ─────────────────────────────────────────
        <textarea
          id={id} name={id} value={value} onChange={onChange}
          disabled={disabled} placeholder={placeholder} rows={4}
          aria-invalid={!!error}
          className={`${cls} resize-none`}
        />
      ) : (
        // ── Input ─────────────────────────────────────────────
        <input
          id={id} name={id} type={type} value={value}
          onChange={onChange} disabled={disabled} placeholder={placeholder}
          aria-invalid={!!error}
          className={cls}
        />
      )}

      {error && (
        <p className="field-error" role="alert">
          <span aria-hidden="true">⚠</span> {error}
        </p>
      )}
    </div>
  );
}
