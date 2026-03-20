// services/graphqlClient.js
// ------------------------------------------------------------
// Cliente GraphQL usando graphql-request.
// Centraliza el endpoint y las operaciones disponibles.
// ------------------------------------------------------------

import { GraphQLClient, gql } from 'graphql-request';

// URL del backend GraphQL — usa variable de entorno en producción
const GRAPHQL_ENDPOINT =
  process.env.NEXT_PUBLIC_GRAPHQL_URL || 'http://localhost:4000/';

// Instancia del cliente (reutilizable)
const client = new GraphQLClient(GRAPHQL_ENDPOINT, {
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Mutations ────────────────────────────────────────────────

/**
 * CREAR_ENCUESTA — Mutation para registrar una nueva encuesta.
 */
export const CREAR_ENCUESTA = gql`
  mutation CrearEncuesta($input: EncuestaInput!) {
    crearEncuesta(input: $input) {
      id
      nombre
      correo
      creado_en
    }
  }
`;

// ── Queries ──────────────────────────────────────────────────

/**
 * LISTAR_ENCUESTAS — Query para obtener todas las encuestas.
 */
export const LISTAR_ENCUESTAS = gql`
  query ListarEncuestas {
    encuestas {
      id
      nombre
      correo
      servicio_utilizado
      fecha_servicio
      calidad_servicio
      probabilidad_recomendar
      creado_en
    }
  }
`;

// ── Funciones helper ─────────────────────────────────────────

/**
 * Envía una nueva encuesta al backend GraphQL.
 * @param {Object} input — Datos del formulario
 * @returns {Object} — Encuesta creada con id y creado_en
 * @throws {Error} — Si el servidor retorna errores
 */
export async function enviarEncuesta(input) {
  const data = await client.request(CREAR_ENCUESTA, { input });
  return data.crearEncuesta;
}

/**
 * Obtiene todas las encuestas registradas.
 * @returns {Array} — Lista de encuestas
 */
export async function listarEncuestas() {
  const data = await client.request(LISTAR_ENCUESTAS);
  return data.encuestas;
}
