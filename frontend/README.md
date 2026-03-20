# 🌐 Frontend — Encuesta de Satisfacción (Next.js)

## Stack
| Tecnología | Uso |
|---|---|
| Next.js 14 (App Router) | Framework React |
| Tailwind CSS | Estilos utilitarios |
| graphql-request | Cliente GraphQL ligero |
| Google Fonts | Tipografía (DM Sans + Fraunces) |

## Estructura de carpetas

```
frontend/
├── app/
│   ├── globals.css          # Estilos globales + clases Tailwind custom
│   ├── layout.js            # Layout raíz (html, body, metadata)
│   ├── page.js              # Página principal "/" con el formulario
│   └── confirmacion/
│       ├── layout.js        # Sub-layout de confirmación
│       └── page.js          # Página de éxito tras enviar la encuesta
├── components/
│   ├── EncuestaForm.jsx     # Formulario principal (lógica + UI)
│   ├── FormField.jsx        # Input/Textarea reutilizable con validación
│   ├── RatingInput.jsx      # Estrellas interactivas (escala 1-5)
│   └── ProgressBar.jsx      # Barra de progreso de secciones
├── services/
│   └── graphqlClient.js     # Cliente GraphQL, queries y mutations
├── public/                  # Archivos estáticos
├── .env.example             # Plantilla de variables de entorno
├── next.config.mjs
├── tailwind.config.mjs
└── postcss.config.mjs
```

## Instalación y uso

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env.local
# Editar NEXT_PUBLIC_GRAPHQL_URL si el backend corre en otro puerto

# 3. Iniciar en modo desarrollo
npm run dev

# 4. Build de producción
npm run build && npm start
```

El frontend estará en: `http://localhost:3000`

## Flujo de usuario

1. Usuario llena el formulario en `/` (3 secciones)
2. Se valida localmente antes de enviar
3. Se ejecuta la mutation `crearEncuesta` contra el backend GraphQL
4. Si hay éxito → redirige a `/confirmacion?id=...&nombre=...`
5. Si hay error → muestra mensaje descriptivo en el formulario

## Componentes principales

| Componente | Responsabilidad |
|---|---|
| `EncuestaForm` | Orquesta el formulario completo, validación y submit |
| `FormField` | Input/Textarea genérico con label y mensaje de error |
| `RatingInput` | Calificación de estrellas accesible (keyboard-friendly) |
| `ProgressBar` | Barra visual de progreso entre secciones |
