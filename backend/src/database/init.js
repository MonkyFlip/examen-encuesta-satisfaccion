// src/database/init.js
// ------------------------------------------------------------
// Inicializador automático de base de datos.
// Usa createDirectConnection para evitar conflictos con el pool.
// ------------------------------------------------------------

import { createDirectConnection, sql } from './connection.js';
import { dbConfig } from '../config/env.js';

export async function initDatabase() {
  let masterConn;

  // ── Paso 1: conectar a master para crear la BD ─────────────
  try {
    masterConn = await createDirectConnection('master');
  } catch (err) {
    throw new Error(
      `No se pudo conectar a SQL Server.\n` +
      `  Host: ${dbConfig.host}  Puerto: ${dbConfig.port}  Usuario: ${dbConfig.user}\n` +
      `  Detalle: ${err.message}\n\n` +
      `  Verifica:\n` +
      `  1. SQL Server está corriendo\n` +
      `  2. TCP/IP está habilitado (SQL Server Configuration Manager)\n` +
      `  3. Las credenciales en .env son correctas\n` +
      `  4. Si usas una instancia nombrada (ej: SQLEXPRESS), define DB_INSTANCE=SQLEXPRESS en .env`
    );
  }

  // Crear BD si no existe
  await masterConn.request().query(`
    IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = '${dbConfig.name}')
      CREATE DATABASE [${dbConfig.name}]
  `);
  console.log(`✅  Base de datos "${dbConfig.name}" lista.`);
  await masterConn.close();

  // ── Paso 2: conectar a la BD de la app ─────────────────────
  const appConn = await createDirectConnection(dbConfig.name);

  // ── Paso 3: tabla servicios ─────────────────────────────────
  await appConn.request().query(`
    IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='servicios' AND xtype='U')
    CREATE TABLE servicios (
      id_servicio     INT           NOT NULL IDENTITY(1,1),
      nombre_servicio VARCHAR(200)  NOT NULL,
      categoria       VARCHAR(100)  NOT NULL,
      responsable     VARCHAR(150)  NOT NULL,
      fecha_alta      DATE          NOT NULL DEFAULT CAST(GETDATE() AS DATE),
      activo          BIT           NOT NULL DEFAULT 1,
      CONSTRAINT PK_servicios PRIMARY KEY (id_servicio)
    )
  `);
  console.log('✅  Tabla "servicios" lista.');

  // ── Paso 4: tabla encuestas_satisfaccion ────────────────────
  await appConn.request().query(`
    IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='encuestas_satisfaccion' AND xtype='U')
    CREATE TABLE encuestas_satisfaccion (
      id                      INT           NOT NULL IDENTITY(1,1),
      id_servicio             INT           NOT NULL,
      nombre                  VARCHAR(120)  NOT NULL,
      correo                  VARCHAR(180)  NOT NULL,
      telefono                VARCHAR(20)   NOT NULL,
      fecha_servicio          DATE          NOT NULL,
      calidad_servicio        TINYINT       NOT NULL,
      tiempo_atencion         TINYINT       NOT NULL,
      amabilidad_personal     TINYINT       NOT NULL,
      facilidad_uso           TINYINT       NOT NULL,
      probabilidad_recomendar TINYINT       NOT NULL,
      comentarios             NVARCHAR(MAX) NULL,
      sugerencias             NVARCHAR(MAX) NULL,
      creado_en               DATETIME      NOT NULL DEFAULT GETDATE(),
      CONSTRAINT PK_encuestas          PRIMARY KEY (id),
      CONSTRAINT FK_encuestas_servicio FOREIGN KEY (id_servicio)
        REFERENCES servicios(id_servicio) ON UPDATE CASCADE ON DELETE NO ACTION,
      CONSTRAINT CHK_calidad    CHECK (calidad_servicio        BETWEEN 1 AND 5),
      CONSTRAINT CHK_tiempo     CHECK (tiempo_atencion         BETWEEN 1 AND 5),
      CONSTRAINT CHK_amabilidad CHECK (amabilidad_personal     BETWEEN 1 AND 5),
      CONSTRAINT CHK_facilidad  CHECK (facilidad_uso           BETWEEN 1 AND 5),
      CONSTRAINT CHK_recomendar CHECK (probabilidad_recomendar BETWEEN 1 AND 5)
    )
  `);
  console.log('✅  Tabla "encuestas_satisfaccion" lista.');

  // ── Paso 5: servicios de ejemplo (si la tabla está vacía) ───
  const { recordset } = await appConn.request()
    .query('SELECT COUNT(*) AS total FROM servicios');

  if (recordset[0].total === 0) {
    await appConn.request().query(`
      INSERT INTO servicios (nombre_servicio, categoria, responsable, fecha_alta, activo) VALUES
        ('Soporte Técnico',      'Tecnología',    'Depto. TI',        '2024-01-01', 1),
        ('Consultoría',          'Asesoría',      'Depto. Negocios',  '2024-01-01', 1),
        ('Atención al Cliente',  'Servicio',      'Depto. Servicio',  '2024-01-01', 1),
        ('Instalación',          'Operaciones',   'Depto. Operativo', '2024-01-01', 1),
        ('Capacitación',         'Formación',     'Depto. RH',        '2024-01-01', 1)
    `);
    console.log('✅  Servicios de ejemplo insertados.');
  }

  await appConn.close();
}
