# 📋 Encuesta de Satisfacción — Full Stack con Docker

Backend GraphQL + Frontend Next.js + SQL Server 2022, todo en contenedores.
**Un solo comando levanta los 3 servicios.**

---

## ⚡ Requisito único

**Docker Desktop** instalado y corriendo.
- Windows/Mac: https://www.docker.com/products/docker-desktop

```bash
docker -v   # debe responder con la versión
```

---

## 🚀 Levantar el proyecto

Desde la raíz del proyecto (donde está docker-compose.yml):

```bash
docker-compose up --build
```

Primera vez: descarga imágenes y construye (~3-5 min).
Veces siguientes: solo unos segundos.

Cuando veas esto, todo está listo:

```
encuesta_backend  | ✅  Base de datos "encuesta_db" lista.
encuesta_backend  | ✅  Tabla "servicios" lista.
encuesta_backend  | ✅  Tabla "encuestas_satisfaccion" lista.
encuesta_backend  | 🚀  GraphQL API lista en: http://0.0.0.0:4000/
encuesta_frontend | ▲ Next.js ready on http://0.0.0.0:3000
```

### URLs de acceso

| Servicio | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend GraphQL | http://localhost:4000 |
| SQL Server | localhost:1433 · usuario: sa · pass: Encuesta@1234 |

---

## 🛑 Comandos esenciales

```bash
# Levantar en segundo plano
docker-compose up --build -d

# Ver logs
docker-compose logs -f

# Ver logs de un servicio
docker-compose logs -f backend

# Detener (datos conservados)
docker-compose down

# Detener y borrar datos de BD
docker-compose down -v

# Estado de los contenedores
docker-compose ps
```

---

## 📁 Estructura

```
encuesta-satisfaccion/
├── docker-compose.yml      ← orquesta los 3 contenedores
├── backend/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── src/
│       ├── config/         → variables de entorno
│       ├── database/       → conexión + inicialización automática
│       ├── models/         → queries SQL + validaciones
│       ├── resolvers/      → resolvers GraphQL
│       └── schema/         → typeDefs GraphQL
└── frontend/
    ├── Dockerfile
    ├── .dockerignore
    ├── next.config.mjs     → output: standalone (requerido para Docker)
    ├── app/                → páginas Next.js
    ├── components/         → formulario, rating, progreso
    └── services/           → cliente GraphQL
```

---

## ⚙️ Cómo se comunican los contenedores

```
  Navegador
    │
    ├─► localhost:3000 ──► [frontend]  Next.js
    │                           │ llama a localhost:4000 (desde el browser)
    └─► localhost:4000 ──► [backend]   Apollo Server
                                │ conecta a sqlserver:1433 (red interna Docker)
                           [sqlserver] SQL Server 2022
```

---

## ❓ Problemas frecuentes

**El backend dice "SQL Server no está listo aún"**
→ Normal. SQL Server tarda ~30-60s. El backend reintenta automáticamente hasta 15 veces.

**port 1433/3000/4000 already in use**
→ Otro proceso usa ese puerto. Cambia el puerto del host en docker-compose.yml:
  `"3001:3000"` sirve el frontend en localhost:3001.

**Quiero ver la BD con SSMS o Azure Data Studio**
→ Conecta a: localhost,1433 · usuario: sa · contraseña: Encuesta@1234
