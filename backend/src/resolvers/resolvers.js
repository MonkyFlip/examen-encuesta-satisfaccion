// src/resolvers/resolvers.js
// ------------------------------------------------------------
// Resolvers GraphQL para Servicios y Encuestas.
// Toda la lógica SQL vive en los models; aquí solo coordinamos.
// ------------------------------------------------------------

import { getAllServicios }                    from '../models/servicio.model.js';
import { getAllEncuestas, getEncuestaById,
         createEncuesta }                     from '../models/encuesta.model.js';

export const resolvers = {
  Query: {
    // Servicios activos (para el dropdown del formulario)
    servicios: () => getAllServicios(),

    // Todas las encuestas registradas
    encuestas: () => getAllEncuestas(),

    // Una encuesta específica por ID
    encuesta: (_parent, { id }) => getEncuestaById(id),
  },

  Mutation: {
    // Registra una nueva encuesta
    crearEncuesta: (_parent, { input }) => createEncuesta(input),
  },
};
