// src/models/encuesta.model.js
// ------------------------------------------------------------
// Modelo para la tabla `encuestas_satisfaccion`.
// Toda la lógica SQL y validaciones están aquí.
// ------------------------------------------------------------

import { getPool, sql } from '../database/connection.js';
import { getServicioById } from './servicio.model.js';

// ── Helpers de validación ─────────────────────────────────────

function validarEscala(valor, campo) {
  const n = Number(valor);
  if (!Number.isInteger(n) || n < 1 || n > 5) {
    throw new Error(
      `El campo "${campo}" debe ser un entero entre 1 y 5. Recibido: ${valor}`
    );
  }
  return n;
}

function validarRequerido(valor, campo) {
  if (!valor || String(valor).trim() === '') {
    throw new Error(`El campo "${campo}" es obligatorio.`);
  }
  return String(valor).trim();
}

// ── Queries ───────────────────────────────────────────────────

/**
 * Retorna todas las encuestas con el nombre del servicio evaluado.
 */
export async function getAllEncuestas() {
  const pool = await getPool();
  const result = await pool.request().query(`
    SELECT
      e.id,
      e.id_servicio,
      s.nombre_servicio,
      e.nombre,
      e.correo,
      e.telefono,
      CONVERT(VARCHAR(10), e.fecha_servicio, 23) AS fecha_servicio,
      e.calidad_servicio,
      e.tiempo_atencion,
      e.amabilidad_personal,
      e.facilidad_uso,
      e.probabilidad_recomendar,
      e.comentarios,
      e.sugerencias,
      CONVERT(VARCHAR(19), e.creado_en, 120) AS creado_en
    FROM encuestas_satisfaccion e
    INNER JOIN servicios s ON s.id_servicio = e.id_servicio
    ORDER BY e.creado_en DESC
  `);
  return result.recordset;
}

/**
 * Retorna una encuesta por ID.
 */
export async function getEncuestaById(id) {
  const pool = await getPool();
  const result = await pool
    .request()
    .input('id', sql.Int, id)
    .query(`
      SELECT
        e.id,
        e.id_servicio,
        s.nombre_servicio,
        e.nombre,
        e.correo,
        e.telefono,
        CONVERT(VARCHAR(10), e.fecha_servicio, 23) AS fecha_servicio,
        e.calidad_servicio,
        e.tiempo_atencion,
        e.amabilidad_personal,
        e.facilidad_uso,
        e.probabilidad_recomendar,
        e.comentarios,
        e.sugerencias,
        CONVERT(VARCHAR(19), e.creado_en, 120) AS creado_en
      FROM encuestas_satisfaccion e
      INNER JOIN servicios s ON s.id_servicio = e.id_servicio
      WHERE e.id = @id
    `);
  return result.recordset[0] ?? null;
}

/**
 * Inserta una nueva encuesta.
 * Valida datos y verifica que el servicio exista y esté activo.
 */
export async function createEncuesta(input) {
  // ── Validaciones básicas ────────────────────────────────────
  const nombre   = validarRequerido(input.nombre,   'nombre');
  const correo   = validarRequerido(input.correo,   'correo');
  const telefono = validarRequerido(input.telefono, 'telefono');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(correo)) {
    throw new Error(`El correo "${correo}" no tiene un formato válido.`);
  }

  const fecha_servicio = validarRequerido(input.fecha_servicio, 'fecha_servicio');

  const id_servicio = parseInt(input.id_servicio, 10);
  if (!id_servicio || isNaN(id_servicio)) {
    throw new Error('Debes seleccionar un servicio válido.');
  }

  // Verificar que el servicio existe
  const servicio = await getServicioById(id_servicio);
  if (!servicio) {
    throw new Error(`El servicio con ID ${id_servicio} no existe.`);
  }
  if (!servicio.activo) {
    throw new Error(`El servicio "${servicio.nombre_servicio}" está inactivo.`);
  }

  // Escalas 1-5
  const calidad_servicio        = validarEscala(input.calidad_servicio,        'calidad_servicio');
  const tiempo_atencion         = validarEscala(input.tiempo_atencion,         'tiempo_atencion');
  const amabilidad_personal     = validarEscala(input.amabilidad_personal,     'amabilidad_personal');
  const facilidad_uso           = validarEscala(input.facilidad_uso,           'facilidad_uso');
  const probabilidad_recomendar = validarEscala(input.probabilidad_recomendar, 'probabilidad_recomendar');

  const comentarios = input.comentarios ? String(input.comentarios).trim() : null;
  const sugerencias = input.sugerencias ? String(input.sugerencias).trim() : null;

  // ── INSERT ──────────────────────────────────────────────────
  const pool = await getPool();
  const result = await pool
    .request()
    .input('id_servicio',             sql.Int,         id_servicio)
    .input('nombre',                  sql.VarChar(120), nombre)
    .input('correo',                  sql.VarChar(180), correo)
    .input('telefono',                sql.VarChar(20),  telefono)
    .input('fecha_servicio',          sql.Date,         fecha_servicio)
    .input('calidad_servicio',        sql.TinyInt,      calidad_servicio)
    .input('tiempo_atencion',         sql.TinyInt,      tiempo_atencion)
    .input('amabilidad_personal',     sql.TinyInt,      amabilidad_personal)
    .input('facilidad_uso',           sql.TinyInt,      facilidad_uso)
    .input('probabilidad_recomendar', sql.TinyInt,      probabilidad_recomendar)
    .input('comentarios',             sql.NVarChar(sql.MAX), comentarios)
    .input('sugerencias',             sql.NVarChar(sql.MAX), sugerencias)
    .query(`
      INSERT INTO encuestas_satisfaccion (
        id_servicio, nombre, correo, telefono, fecha_servicio,
        calidad_servicio, tiempo_atencion, amabilidad_personal,
        facilidad_uso, probabilidad_recomendar, comentarios, sugerencias
      )
      OUTPUT INSERTED.id
      VALUES (
        @id_servicio, @nombre, @correo, @telefono, @fecha_servicio,
        @calidad_servicio, @tiempo_atencion, @amabilidad_personal,
        @facilidad_uso, @probabilidad_recomendar, @comentarios, @sugerencias
      )
    `);

  const newId = result.recordset[0].id;
  return getEncuestaById(newId);
}
