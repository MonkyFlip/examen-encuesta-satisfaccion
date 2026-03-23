// src/database/connection.js
// ------------------------------------------------------------
// Pool de conexiones a SQL Server usando mssql.
// Configurado para funcionar con SQL Server local.
// ------------------------------------------------------------

import sql from 'mssql';
import { dbConfig } from '../config/env.js';

function buildConfig(database = 'master') {
  const opts = {
    encrypt:                false,  // false para SQL Server local sin SSL
    trustServerCertificate: true,   // requerido en entornos locales/dev
    enableArithAbort:       true,
    connectTimeout:         30000,
    requestTimeout:         30000,
  };

  // Si se especificó instancia (ej: SQLEXPRESS), agregarla
  if (dbConfig.instance) {
    opts.instanceName = dbConfig.instance;
  }

  const base = {
    server:   dbConfig.host,
    database,
    options:  opts,
    pool: {
      max: 10,
      min: 0,
      idleTimeoutMillis:    30000,
      acquireTimeoutMillis: 30000,
    },
  };

  if (dbConfig.windowsAuth) {
    // Autenticación Windows (Integrated Security)
    return { ...base, options: { ...opts, trustedConnection: true } };
  }

  // Autenticación SQL (usuario + contraseña)
  return { ...base, user: dbConfig.user, password: dbConfig.password, port: dbConfig.port };
}

// Singleton del pool (apunta a la BD de la app)
let pool = null;

export async function getPool() {
  if (pool) return pool;

  pool = await new sql.ConnectionPool(buildConfig(dbConfig.name)).connect();

  pool.on('error', (err) => {
    console.error('Pool error:', err.message);
    pool = null;
  });

  return pool;
}

export async function testConnection() {
  try {
    const p = await getPool();
    await p.request().query('SELECT 1 AS ok');
    console.log('✅  Conexión a SQL Server verificada.');
  } catch (err) {
    console.error('❌  Error al conectar con SQL Server:', err.message);
    process.exit(1);
  }
}

// Helper: crear conexión directa (sin pool) a una BD específica
export async function createDirectConnection(database) {
  return sql.connect(buildConfig(database));
}

export { sql };
