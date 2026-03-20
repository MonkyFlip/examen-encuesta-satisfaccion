// src/database/init.js
// ------------------------------------------------------------
// Inicializador de base de datos.
// Se ejecuta UNA VEZ al arrancar el servidor.
// Crea la base de datos y la tabla si no existen.
// Es idempotente: puede ejecutarse N veces sin romper nada.
// ------------------------------------------------------------

import mysql from 'mysql2/promise';
import { dbConfig } from '../config/env.js';

export async function initDatabase() {
  // Conectar SIN especificar base de datos todavía,
  // porque puede que aún no exista.
  const conn = await mysql.createConnection({
    host:     dbConfig.host,
    port:     dbConfig.port,
    user:     dbConfig.user,
    password: dbConfig.password,
    charset:  'utf8mb4',
  });

  try {
    // 1. Crear base de datos si no existe
    await conn.query(`
      CREATE DATABASE IF NOT EXISTS \`${dbConfig.name}\`
      CHARACTER SET utf8mb4
      COLLATE utf8mb4_unicode_ci
    `);
    console.log(`✅  Base de datos "${dbConfig.name}" lista.`);

    // 2. Seleccionar la base de datos
    await conn.query(`USE \`${dbConfig.name}\``);

    // 3. Crear tabla si no existe
    await conn.query(`
      CREATE TABLE IF NOT EXISTS encuestas (
        id                      INT UNSIGNED      NOT NULL AUTO_INCREMENT,

        nombre                  VARCHAR(120)      NOT NULL,
        correo                  VARCHAR(180)      NOT NULL,
        telefono                VARCHAR(20)       NOT NULL,

        servicio_utilizado      VARCHAR(200)      NOT NULL,
        fecha_servicio          DATE              NOT NULL,

        calidad_servicio        TINYINT UNSIGNED  NOT NULL,
        tiempo_atencion         TINYINT UNSIGNED  NOT NULL,
        amabilidad_personal     TINYINT UNSIGNED  NOT NULL,
        facilidad_uso           TINYINT UNSIGNED  NOT NULL,
        probabilidad_recomendar TINYINT UNSIGNED  NOT NULL,

        comentarios             TEXT              NULL,
        sugerencias             TEXT              NULL,

        creado_en               DATETIME          NOT NULL DEFAULT CURRENT_TIMESTAMP,

        PRIMARY KEY (id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log(`✅  Tabla "encuestas" lista.`);

    // 4. Crear índice en correo (ignora si ya existe)
    await conn.query(`
      CREATE INDEX IF NOT EXISTS idx_encuestas_correo ON encuestas (correo)
    `).catch(() => {
      // MySQL < 8 no soporta IF NOT EXISTS en índices — ignorar error silenciosamente
    });

  } finally {
    await conn.end();
  }
}
