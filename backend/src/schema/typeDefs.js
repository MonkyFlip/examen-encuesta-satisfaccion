// src/schema/typeDefs.js
// ------------------------------------------------------------
// Contrato de la API GraphQL.
// Incluye los dos tipos: Servicio y Encuesta.
// ------------------------------------------------------------

export const typeDefs = `#graphql

  # ── Tipo Servicio ───────────────────────────────────────────
  type Servicio {
    id_servicio:     ID!
    nombre_servicio: String!
    categoria:       String!
    responsable:     String!
    fecha_alta:      String!
    activo:          Boolean!
  }

  # ── Tipo Encuesta (incluye datos del servicio relacionado) ──
  type Encuesta {
    id:                      ID!
    id_servicio:             Int!
    nombre_servicio:         String!   # JOIN con tabla servicios

    nombre:                  String!
    correo:                  String!
    telefono:                String!
    fecha_servicio:          String!

    calidad_servicio:        Int!
    tiempo_atencion:         Int!
    amabilidad_personal:     Int!
    facilidad_uso:           Int!
    probabilidad_recomendar: Int!

    comentarios:             String
    sugerencias:             String
    creado_en:               String!
  }

  # ── Input para crear encuesta ───────────────────────────────
  input EncuestaInput {
    id_servicio:             Int!     # FK a tabla servicios

    nombre:                  String!
    correo:                  String!
    telefono:                String!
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
    servicios:            [Servicio!]!        # servicios activos
    encuestas:            [Encuesta!]!        # todas las encuestas
    encuesta(id: ID!):    Encuesta            # una encuesta por ID
  }

  # ── Mutations ───────────────────────────────────────────────
  type Mutation {
    crearEncuesta(input: EncuestaInput!): Encuesta!
  }
`;
