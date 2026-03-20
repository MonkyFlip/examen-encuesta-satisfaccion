// components/FormField.jsx
// ------------------------------------------------------------
// Componente reutilizable para campos de formulario.
// Maneja: label, input/textarea, mensajes de error y estado.
// ------------------------------------------------------------

'use client';

/**
 * @param {Object}    props
 * @param {string}    props.label       — Etiqueta visible del campo
 * @param {string}    props.id          — ID único (vincula label con input)
 * @param {string}    [props.type]      — Tipo HTML del input (default: "text")
 * @param {string}    [props.error]     — Mensaje de error (vacío = sin error)
 * @param {boolean}   [props.required]  — Marca campo como requerido
 * @param {boolean}   [props.textarea]  — Renderiza textarea en lugar de input
 * @param {boolean}   [props.disabled]  — Deshabilita el campo
 * @param {string}    [props.placeholder]
 * @param {*}         props.value
 * @param {Function}  props.onChange
 */
export default function FormField({
  label,
  id,
  type = 'text',
  error,
  required,
  textarea,
  disabled,
  placeholder,
  value,
  onChange,
}) {
  const baseClass = [
    'field-input',
    error ? 'field-input-error' : '',
  ].join(' ');

  return (
    <div className="space-y-1">
      {/* Label */}
      <label htmlFor={id} className="field-label">
        {label}
        {required && (
          <span className="ml-1 text-red-400" aria-hidden="true">*</span>
        )}
      </label>

      {/* Input o Textarea */}
      {textarea ? (
        <textarea
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          rows={4}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${baseClass} resize-none`}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={baseClass}
        />
      )}

      {/* Mensaje de error con ícono */}
      {error && (
        <p id={`${id}-error`} className="field-error-msg" role="alert">
          <span aria-hidden="true">⚠</span>
          {error}
        </p>
      )}
    </div>
  );
}
