-- ============================================================
--  Script SQL: Encuesta de Satisfacción
--  Base de datos: MariaDB / MySQL
--  Descripción: Crea la base de datos y tabla principal
-- ============================================================

-- 1. Crear base de datos (si no existe)
CREATE DATABASE IF NOT EXISTS encuesta_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE encuesta_db;

-- 2. Crear tabla de encuestas
CREATE TABLE IF NOT EXISTS encuestas (
  id                      INT UNSIGNED      NOT NULL AUTO_INCREMENT,

  -- Datos personales
  nombre                  VARCHAR(120)      NOT NULL,
  correo                  VARCHAR(180)      NOT NULL,
  telefono                VARCHAR(20)       NOT NULL,

  -- Datos del servicio
  servicio_utilizado      VARCHAR(200)      NOT NULL,
  fecha_servicio          DATE              NOT NULL,

  -- Calificaciones (escala 1-5)
  calidad_servicio        TINYINT UNSIGNED  NOT NULL CHECK (calidad_servicio        BETWEEN 1 AND 5),
  tiempo_atencion         TINYINT UNSIGNED  NOT NULL CHECK (tiempo_atencion         BETWEEN 1 AND 5),
  amabilidad_personal     TINYINT UNSIGNED  NOT NULL CHECK (amabilidad_personal     BETWEEN 1 AND 5),
  facilidad_uso           TINYINT UNSIGNED  NOT NULL CHECK (facilidad_uso           BETWEEN 1 AND 5),
  probabilidad_recomendar TINYINT UNSIGNED  NOT NULL CHECK (probabilidad_recomendar BETWEEN 1 AND 5),

  -- Texto libre
  comentarios             TEXT              NULL,
  sugerencias             TEXT              NULL,

  -- Auditoría
  creado_en               DATETIME          NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Índice para búsquedas por correo
CREATE INDEX idx_encuestas_correo ON encuestas (correo);

-- 4. Datos de prueba (opcional — comentar en producción)
INSERT INTO encuestas (
  nombre, correo, telefono, servicio_utilizado, fecha_servicio,
  calidad_servicio, tiempo_atencion, amabilidad_personal, facilidad_uso,
  probabilidad_recomendar, comentarios, sugerencias
) VALUES (
  'María López', 'maria@ejemplo.com', '5551234567', 'Soporte Técnico', '2024-06-01',
  5, 4, 5, 4, 5,
  'Excelente atención, resolvieron mi problema rápidamente.',
  'Podrían agregar más canales de comunicación.'
);
