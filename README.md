# 📋 Encuesta de Satisfacción — Full Stack

Aplicación web completa para registrar encuestas de satisfacción.  
**Backend:** Node.js + Apollo Server (GraphQL) + MariaDB  
**Frontend:** Next.js 14 + React + Tailwind CSS

---

## ⚡ Requisitos previos

Asegúrate de tener instalado:

| Herramienta | Versión mínima | Verificar con |
|---|---|---|
| Node.js | 18+ | `node -v` |
| npm | 9+ | `npm -v` |
| MariaDB o MySQL | 10.5+ / 8.0+ | `mysql --version` |

> MariaDB/MySQL debe estar **corriendo** antes de iniciar el backend.

---

## 🚀 Configuración rápida

### 1 — Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/encuesta-satisfaccion.git
cd encuesta-satisfaccion
```

---

### 2 — Configurar el Backend

```bash
cd backend
```

**Instalar dependencias:**
```bash
npm install
```

**Crear el archivo de entorno:**
```bash
cp .env.example .env
```

**Editar `.env` con tus credenciales de base de datos:**
```env
PORT=4000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password_aqui
DB_NAME=encuesta_db
NODE_ENV=development
```

**Iniciar el servidor:**
```bash
npm run dev
```

✅ El servidor crea la base de datos y la tabla automáticamente al arrancar.  
✅ API GraphQL disponible en: `http://localhost:4000`

---

### 3 — Configurar el Frontend

Abre una **nueva terminal** y desde la raíz del proyecto:

```bash
cd frontend
```

**Instalar dependencias:**
```bash
npm install
```

**Crear el archivo de entorno:**
```bash
cp .env.example .env.local
```

El archivo `.env.local` ya viene configurado para desarrollo local:
```env
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:4000/
```

> Solo cambia esta URL si el backend corre en un puerto o host diferente.

**Iniciar la aplicación:**
```bash
npm run dev
```

✅ Frontend disponible en: `http://localhost:3000`

---

## 📁 Estructura del proyecto

```
encuesta-satisfaccion/
├── backend/
│   ├── src/
│   │   ├── config/         → Variables de entorno
│   │   ├── database/       → Conexión e inicialización de MariaDB
│   │   ├── models/         → Queries SQL y validaciones
│   │   ├── resolvers/      → Resolvers GraphQL
│   │   └── schema/         → TypeDefs GraphQL
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── app/                → Páginas (Next.js App Router)
    │   └── confirmacion/   → Página de éxito tras enviar encuesta
    ├── components/         → Formulario, campos, rating, progress bar
    ├── services/           → Cliente GraphQL
    ├── .env.example
    └── package.json
```

---

## 🔁 Flujo de la aplicación

```
Usuario llena el formulario (localhost:3000)
        ↓
Validación en el frontend
        ↓
Mutation GraphQL → Apollo Server (localhost:4000)
        ↓
Validación en el backend → INSERT en MariaDB
        ↓
Redirige a /confirmacion con número de referencia
```

---

## 🛠️ Scripts disponibles

### Backend
| Comando | Descripción |
|---|---|
| `npm run dev` | Modo desarrollo con hot-reload |
| `npm start` | Modo producción |

### Frontend
| Comando | Descripción |
|---|---|
| `npm run dev` | Modo desarrollo |
| `npm run build` | Compilar para producción |
| `npm start` | Servir build de producción |

---

## ❓ Problemas frecuentes

**`Error: connect ECONNREFUSED`**  
→ MariaDB/MySQL no está corriendo. Inícialo y vuelve a intentar.

**`Access denied for user`**  
→ Revisa `DB_USER` y `DB_PASSWORD` en `backend/.env`.

**`Failed to fetch` en el frontend**  
→ Verifica que el backend esté corriendo en el puerto indicado en `NEXT_PUBLIC_GRAPHQL_URL`.

**Puerto 4000 o 3000 ocupado**  
→ Cambia `PORT` en `backend/.env` y actualiza `NEXT_PUBLIC_GRAPHQL_URL` en `frontend/.env.local` según corresponda.