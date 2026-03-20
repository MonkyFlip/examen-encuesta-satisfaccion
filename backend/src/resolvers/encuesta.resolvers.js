// src/resolvers/encuesta.resolvers.js
// ------------------------------------------------------------
// Resolvers de GraphQL: conectan el schema con los modelos.
// Toda la lógica de negocio/BD está en encuesta.model.js.
// Los resolvers solo coordinan; no escriben SQL.
// ------------------------------------------------------------

import {
  getAllEncuestas,
  getEncuestaById,
  createEncuesta,
} from '../models/encuesta.model.js';

export const resolvers = {
  // ── Queries ───────────────────────────────────────────────
  Query: {
    /**
     * Retorna la lista completa de encuestas.
     */
    encuestas: async () => {
      return getAllEncuestas();
    },

    /**
     * Retorna una sola encuesta por ID.
     * Si no existe, retorna null (GraphQL lo maneja bien).
     */
    encuesta: async (_parent, { id }) => {
      return getEncuestaById(id);
    },
  },

  // ── Mutations ─────────────────────────────────────────────
  Mutation: {
    /**
     * Crea y persiste una nueva encuesta.
     * Las validaciones ocurren en el model (createEncuesta).
     */
    crearEncuesta: async (_parent, { input }) => {
      return createEncuesta(input);
    },
  },
};
