-- ============================================================
--  Script SQL de referencia — Encuesta de Satisfacción
--  Base de datos: SQL Server (MSSQL)
--  NOTA: El backend crea esto automáticamente al iniciar.
--        Este script es solo para referencia o restauración.
-- ============================================================

-- Crear base de datos
CREATE DATABASE [encuesta_db];
GO

USE [encuesta_db];
GO

-- ── Tabla: servicios ──────────────────────────────────────────
CREATE TABLE servicios (
  id_servicio     INT           NOT NULL IDENTITY(1,1),
  nombre_servicio VARCHAR(200)  NOT NULL,
  categoria       VARCHAR(100)  NOT NULL,
  responsable     VARCHAR(150)  NOT NULL,
  fecha_alta      DATE          NOT NULL DEFAULT CAST(GETDATE() AS DATE),
  activo          BIT           NOT NULL DEFAULT 1,
  CONSTRAINT PK_servicios PRIMARY KEY (id_servicio)
);
GO

-- ── Tabla: encuestas_satisfaccion ─────────────────────────────
CREATE TABLE encuestas_satisfaccion (
  id                      INT           NOT NULL IDENTITY(1,1),
  id_servicio             INT           NOT NULL,

  nombre                  VARCHAR(120)  NOT NULL,
  correo                  VARCHAR(180)  NOT NULL,
  telefono                VARCHAR(20)   NOT NULL,

  fecha_servicio          DATE          NOT NULL,

  calidad_servicio        TINYINT       NOT NULL,
  tiempo_atencion         TINYINT       NOT NULL,
  amabilidad_personal     TINYINT       NOT NULL,
  facilidad_uso           TINYINT       NOT NULL,
  probabilidad_recomendar TINYINT       NOT NULL,

  comentarios             NVARCHAR(MAX) NULL,
  sugerencias             NVARCHAR(MAX) NULL,

  creado_en               DATETIME      NOT NULL DEFAULT GETDATE(),

  CONSTRAINT PK_encuestas          PRIMARY KEY (id),
  CONSTRAINT FK_encuestas_servicio FOREIGN KEY (id_servicio)
    REFERENCES servicios (id_servicio)
    ON UPDATE CASCADE ON DELETE NO ACTION,
  CONSTRAINT CHK_calidad    CHECK (calidad_servicio        BETWEEN 1 AND 5),
  CONSTRAINT CHK_tiempo     CHECK (tiempo_atencion         BETWEEN 1 AND 5),
  CONSTRAINT CHK_amabilidad CHECK (amabilidad_personal     BETWEEN 1 AND 5),
  CONSTRAINT CHK_facilidad  CHECK (facilidad_uso           BETWEEN 1 AND 5),
  CONSTRAINT CHK_recomendar CHECK (probabilidad_recomendar BETWEEN 1 AND 5)
);
GO

-- ── Datos de ejemplo ──────────────────────────────────────────
INSERT INTO servicios (nombre_servicio, categoria, responsable, fecha_alta, activo)
VALUES
  ('Soporte Técnico',     'Tecnología',  'Depto. TI',       '2024-01-01', 1),
  ('Consultoría',         'Asesoría',    'Depto. Negocios', '2024-01-01', 1),
  ('Atención al Cliente', 'Servicio',    'Depto. Servicio', '2024-01-01', 1),
  ('Instalación',         'Operaciones', 'Depto. Operativo','2024-01-01', 1),
  ('Capacitación',        'Formación',   'Depto. RH',       '2024-01-01', 1);
GO
