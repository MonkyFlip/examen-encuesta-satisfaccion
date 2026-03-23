// services/graphqlClient.js
// ------------------------------------------------------------
// Cliente GraphQL centralizado.
// Incluye queries y mutations para Servicios y Encuestas.
// ------------------------------------------------------------

import { GraphQLClient, gql } from 'graphql-request';

const GRAPHQL_URL =
  process.env.NEXT_PUBLIC_GRAPHQL_URL || 'http://localhost:4000/';

const client = new GraphQLClient(GRAPHQL_URL);

// ── Queries ──────────────────────────────────────────────────

export const QUERY_SERVICIOS = gql`
  query ObtenerServicios {
    servicios {
      id_servicio
      nombre_servicio
      categoria
    }
  }
`;

export const QUERY_ENCUESTAS = gql`
  query ObtenerEncuestas {
    encuestas {
      id nombre correo nombre_servicio
      fecha_servicio calidad_servicio
      probabilidad_recomendar creado_en
    }
  }
`;

// ── Mutations ────────────────────────────────────────────────

export const MUTATION_CREAR_ENCUESTA = gql`
  mutation CrearEncuesta($input: EncuestaInput!) {
    crearEncuesta(input: $input) {
      id
      nombre
      nombre_servicio
      creado_en
    }
  }
`;

// ── Funciones helper ─────────────────────────────────────────

/**
 * Obtiene la lista de servicios activos para el dropdown.
 */
export async function fetchServicios() {
  const data = await client.request(QUERY_SERVICIOS);
  return data.servicios;
}

/**
 * Envía la encuesta al backend y retorna el registro creado.
 */
export async function enviarEncuesta(input) {
  const data = await client.request(MUTATION_CREAR_ENCUESTA, { input });
  return data.crearEncuesta;
}
