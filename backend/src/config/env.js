// src/config/env.js
// ------------------------------------------------------------
// Lee y valida las variables de entorno definidas en .env
// Centraliza la configuración para evitar accesos directos
// a process.env dispersos por el código.
// ------------------------------------------------------------

import 'dotenv/config';

// ── Servidor ────────────────────────────────────────────────
export const serverConfig = {
  port: parseInt(process.env.PORT || '4000', 10),
  env:  process.env.NODE_ENV || 'development',
};

// ── Base de datos ────────────────────────────────────────────
export const dbConfig = {
  host:     process.env.DB_HOST     || 'localhost',
  port:     parseInt(process.env.DB_PORT || '3306', 10),
  user:     process.env.DB_USER     || 'root',
  password: process.env.DB_PASSWORD || '',
  name:     process.env.DB_NAME     || 'encuesta_db',
};

// Validación mínima al arrancar
if (!process.env.DB_PASSWORD && serverConfig.env === 'production') {
  console.warn('⚠️  DB_PASSWORD no definida. Revisa tu archivo .env en producción.');
}
