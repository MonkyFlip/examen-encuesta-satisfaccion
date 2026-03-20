// src/models/encuesta.model.js
// ------------------------------------------------------------
// Capa de acceso a datos (Model).
// Toda lógica SQL vive aquí; los resolvers llaman estos métodos.
// Principio: los resolvers NO escriben SQL directamente.
// ------------------------------------------------------------

import pool from '../database/connection.js';

// ── Helpers internos ─────────────────────────────────────────

/**
 * Valida que un valor numérico esté en el rango [1, 5].
 * Lanza un error descriptivo si no cumple.
 */
function validarEscala(valor, campo) {
  const n = Number(valor);
  if (!Number.isInteger(n) || n < 1 || n > 5) {
    throw new Error(`El campo "${campo}" debe ser un número entero entre 1 y 5. Recibido: ${valor}`);
  }
  return n;
}

/**
 * Valida que un string no esté vacío.
 */
function validarRequerido(valor, campo) {
  if (!valor || String(valor).trim() === '') {
    throw new Error(`El campo "${campo}" es obligatorio y no puede estar vacío.`);
  }
  return String(valor).trim();
}

// ── Métodos exportados ───────────────────────────────────────

/**
 * Obtiene todas las encuestas ordenadas por fecha de creación (más reciente primero).
 */
export async function getAllEncuestas() {
  const [rows] = await pool.query(
    'SELECT * FROM encuestas ORDER BY creado_en DESC'
  );
  return rows;
}

/**
 * Obtiene una encuesta por su ID.
 * Retorna null si no existe.
 */
export async function getEncuestaById(id) {
  const [rows] = await pool.query(
    'SELECT * FROM encuestas WHERE id = ?',
    [id]
  );
  return rows[0] ?? null;
}

/**
 * Inserta una nueva encuesta en la base de datos.
 * Aplica validaciones antes de ejecutar el INSERT.
 * Retorna el registro recién creado.
 */
export async function createEncuesta(input) {
  // ── Validaciones ─────────────────────────────────────────
  const nombre             = validarRequerido(input.nombre,             'nombre');
  const correo             = validarRequerido(input.correo,             'correo');
  const telefono           = validarRequerido(input.telefono,           'telefono');
  const servicio_utilizado = validarRequerido(input.servicio_utilizado, 'servicio_utilizado');
  const fecha_servicio     = validarRequerido(input.fecha_servicio,     'fecha_servicio');

  // Validar formato de correo
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(correo)) {
    throw new Error(`El correo "${correo}" no tiene un formato válido.`);
  }

  // Validar escalas 1-5
  const calidad_servicio        = validarEscala(input.calidad_servicio,        'calidad_servicio');
  const tiempo_atencion         = validarEscala(input.tiempo_atencion,         'tiempo_atencion');
  const amabilidad_personal     = validarEscala(input.amabilidad_personal,     'amabilidad_personal');
  const facilidad_uso           = validarEscala(input.facilidad_uso,           'facilidad_uso');
  const probabilidad_recomendar = validarEscala(input.probabilidad_recomendar, 'probabilidad_recomendar');

  // Campos opcionales
  const comentarios  = input.comentarios  ? String(input.comentarios).trim()  : null;
  const sugerencias  = input.sugerencias  ? String(input.sugerencias).trim()  : null;

  // ── INSERT ───────────────────────────────────────────────
  const [result] = await pool.query(
    `INSERT INTO encuestas
       (nombre, correo, telefono, servicio_utilizado, fecha_servicio,
        calidad_servicio, tiempo_atencion, amabilidad_personal,
        facilidad_uso, probabilidad_recomendar, comentarios, sugerencias)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      nombre, correo, telefono, servicio_utilizado, fecha_servicio,
      calidad_servicio, tiempo_atencion, amabilidad_personal,
      facilidad_uso, probabilidad_recomendar, comentarios, sugerencias,
    ]
  );

  // Retorna el registro recién creado
  return getEncuestaById(result.insertId);
}
