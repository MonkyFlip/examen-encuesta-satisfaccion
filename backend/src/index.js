// src/index.js
// ------------------------------------------------------------
// Punto de entrada del servidor Apollo GraphQL.
// Incluye lógica de reintento para esperar a SQL Server
// cuando corre dentro de Docker (puede tardar 30-60s).
// ------------------------------------------------------------

import { ApolloServer }          from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

import { typeDefs }       from './schema/typeDefs.js';
import { resolvers }      from './resolvers/resolvers.js';
import { initDatabase }   from './database/init.js';
import { testConnection } from './database/connection.js';
import { serverConfig }   from './config/env.js';

// ── Reintento con backoff ────────────────────────────────────
// SQL Server dentro de Docker tarda ~30-60s en estar listo.
// Reintentamos hasta MAX_RETRIES veces con pausa entre intentos.

const MAX_RETRIES  = 15;
const RETRY_DELAY  = 5000; // ms entre intentos

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function initWithRetry() {
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      await initDatabase();
      return; // éxito
    } catch (err) {
      const isLastAttempt = attempt === MAX_RETRIES;
      if (isLastAttempt) throw err;

      console.log(`⏳  SQL Server no está listo aún. Reintento ${attempt}/${MAX_RETRIES} en ${RETRY_DELAY / 1000}s...`);
      console.log(`    (${err.message.split('\n')[0]})`);
      await wait(RETRY_DELAY);
    }
  }
}

// ── Main ─────────────────────────────────────────────────────

async function main() {
  console.log('🔧  Iniciando servidor...\n');

  // 1. Crear BD y tablas (con reintentos si SQL Server aún no está listo)
  await initWithRetry();

  // 2. Verificar conexión del pool
  await testConnection();

  // 3. Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    formatError: (err) => {
      console.error('GraphQL Error:', err.message);
      return { message: err.message };
    },
  });

  // 4. Arrancar en el puerto configurado, escuchando en todas las interfaces
  const { url } = await startStandaloneServer(server, {
    listen: { port: serverConfig.port, host: '0.0.0.0' },
    context: async ({ req }) => ({ headers: req.headers }),
  });

  console.log(`\n🚀  GraphQL API lista en: ${url}`);
  console.log(`📋  Entorno: ${serverConfig.env}\n`);
}

main().catch((err) => {
  console.error('❌  Error fatal:', err.message);
  process.exit(1);
});
