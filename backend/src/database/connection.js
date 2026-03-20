// src/database/connection.js
// ------------------------------------------------------------
// Crea y exporta un pool de conexiones a MariaDB/MySQL
// usando mysql2 con soporte de Promesas.
// El pool reutiliza conexiones para mejor rendimiento.
// ------------------------------------------------------------

import mysql from 'mysql2/promise';
import { dbConfig } from '../config/env.js';

// createPool crea hasta `connectionLimit` conexiones simultáneas
const pool = mysql.createPool({
  host:            dbConfig.host,
  port:            dbConfig.port,
  user:            dbConfig.user,
  password:        dbConfig.password,
  database:        dbConfig.name,
  connectionLimit: 10,          // máximo de conexiones simultáneas
  waitForConnections: true,     // espera si el pool está lleno
  queueLimit: 0,                // cola ilimitada
  charset: 'utf8mb4',
});

// Verificar la conexión al arrancar el servidor
export async function testConnection() {
  try {
    const conn = await pool.getConnection();
    console.log('✅  Conexión a MariaDB/MySQL establecida correctamente.');
    conn.release();
  } catch (err) {
    console.error('❌  Error al conectar con la base de datos:', err.message);
    process.exit(1); // Detener el proceso si no hay BD
  }
}

export default pool;
