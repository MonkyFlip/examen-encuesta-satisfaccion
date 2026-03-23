// src/models/servicio.model.js
// ------------------------------------------------------------
// Modelo para la tabla `servicios`.
// Expone métodos para leer servicios disponibles.
// Los resolvers llaman estos métodos; no escriben SQL directo.
// ------------------------------------------------------------

import { getPool, sql } from '../database/connection.js';

/**
 * Retorna todos los servicios activos ordenados por nombre.
 */
export async function getAllServicios() {
  const pool = await getPool();
  const result = await pool.request().query(`
    SELECT
      id_servicio,
      nombre_servicio,
      categoria,
      responsable,
      CONVERT(VARCHAR(10), fecha_alta, 23) AS fecha_alta,
      activo
    FROM servicios
    WHERE activo = 1
    ORDER BY nombre_servicio ASC
  `);
  return result.recordset;
}

/**
 * Retorna todos los servicios (activos e inactivos).
 */
export async function getAllServiciosAdmin() {
  const pool = await getPool();
  const result = await pool.request().query(`
    SELECT
      id_servicio,
      nombre_servicio,
      categoria,
      responsable,
      CONVERT(VARCHAR(10), fecha_alta, 23) AS fecha_alta,
      activo
    FROM servicios
    ORDER BY nombre_servicio ASC
  `);
  return result.recordset;
}

/**
 * Retorna un servicio por su ID.
 */
export async function getServicioById(id) {
  const pool = await getPool();
  const result = await pool
    .request()
    .input('id', sql.Int, id)
    .query(`
      SELECT
        id_servicio,
        nombre_servicio,
        categoria,
        responsable,
        CONVERT(VARCHAR(10), fecha_alta, 23) AS fecha_alta,
        activo
      FROM servicios
      WHERE id_servicio = @id
    `);
  return result.recordset[0] ?? null;
}
