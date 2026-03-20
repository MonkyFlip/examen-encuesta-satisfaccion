// src/index.js
// ------------------------------------------------------------
// Punto de entrada del servidor Apollo GraphQL.
// Inicializa la conexión a BD y arranca el servidor HTTP.
// ------------------------------------------------------------

import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

import { typeDefs }       from './schema/typeDefs.js';
import { resolvers }      from './resolvers/encuesta.resolvers.js';
import { testConnection } from './database/connection.js';
import { initDatabase }   from './database/init.js';
import { serverConfig }   from './config/env.js';

async function main() {
  console.log('🔧  Iniciando servidor...\n');

  // 1. Crear BD y tabla automáticamente si no existen
  await initDatabase();

  // 2. Verificar pool de conexiones
  await testConnection();

  // 3. Crear instancia de Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    // Formato de errores: muestra mensaje limpio al cliente
    formatError: (formattedError) => {
      console.error('GraphQL Error:', formattedError.message);
      return {
        message: formattedError.message,
        code:    formattedError.extensions?.code ?? 'INTERNAL_ERROR',
      };
    },
  });

  // 4. Iniciar servidor HTTP en el puerto configurado
  const { url } = await startStandaloneServer(server, {
    listen: { port: serverConfig.port },
    // CORS: permite requests desde el frontend Next.js
    context: async ({ req }) => ({
      headers: req.headers,
    }),
  });

  console.log(`🚀  Servidor GraphQL listo en: ${url}`);
  console.log(`📋  Entorno: ${serverConfig.env}`);
}

main().catch((err) => {
  console.error('Error fatal al iniciar el servidor:', err);
  process.exit(1);
});
