// src/schema/typeDefs.js
// ------------------------------------------------------------
// Define el contrato de la API GraphQL:
//  - Tipo Encuesta (respuesta)
//  - Input EncuestaInput (datos para crear)
//  - Query: listar y buscar encuestas
//  - Mutation: crear encuesta
// ------------------------------------------------------------

export const typeDefs = `#graphql

  # ── Tipo principal ─────────────────────────────────────────
  type Encuesta {
    id:                      ID!
    nombre:                  String!
    correo:                  String!
    telefono:                String!
    servicio_utilizado:      String!
    fecha_servicio:          String!

    # Calificaciones (escala 1-5)
    calidad_servicio:        Int!
    tiempo_atencion:         Int!
    amabilidad_personal:     Int!
    facilidad_uso:           Int!
    probabilidad_recomendar: Int!

    # Texto libre (opcionales)
    comentarios:             String
    sugerencias:             String

    # Auditoría
    creado_en:               String!
  }

  # ── Input para crear encuesta ───────────────────────────────
  input EncuestaInput {
    nombre:                  String!
    correo:                  String!
    telefono:                String!
    servicio_utilizado:      String!
    fecha_servicio:          String!

    calidad_servicio:        Int!
    tiempo_atencion:         Int!
    amabilidad_personal:     Int!
    facilidad_uso:           Int!
    probabilidad_recomendar: Int!

    comentarios:             String
    sugerencias:             String
  }

  # ── Queries ─────────────────────────────────────────────────
  type Query {
    # Devuelve todas las encuestas registradas
    encuestas: [Encuesta!]!

    # Devuelve una encuesta por ID (null si no existe)
    encuesta(id: ID!): Encuesta
  }

  # ── Mutations ───────────────────────────────────────────────
  type Mutation {
    # Registra una nueva encuesta y retorna el registro creado
    crearEncuesta(input: EncuestaInput!): Encuesta!
  }
`;
