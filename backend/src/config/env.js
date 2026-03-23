// src/config/env.js
import 'dotenv/config';

export const serverConfig = {
  port: parseInt(process.env.PORT || '4000', 10),
  env:  process.env.NODE_ENV || 'development',
};

export const dbConfig = {
  host:        process.env.DB_HOST     || 'localhost',
  port:        parseInt(process.env.DB_PORT || '1433', 10),
  user:        process.env.DB_USER     || 'sa',
  password:    process.env.DB_PASSWORD || '',
  name:        process.env.DB_NAME     || 'encuesta_db',
  instance:    process.env.DB_INSTANCE || '',        // ej: SQLEXPRESS
  windowsAuth: process.env.DB_WINDOWS_AUTH === 'true',
};
