# frontend/Dockerfile
# ---------------------------------------------------------------
# Imagen de producción para el frontend Next.js.
# Usa build standalone de Next.js para imagen más liviana.
# ---------------------------------------------------------------

FROM node:20-alpine AS base

# ── Etapa 1: instalar dependencias ─────────────────────────────
FROM base AS deps
WORKDIR /app
COPY package.json ./
RUN npm install

# ── Etapa 2: build de Next.js ──────────────────────────────────
FROM base AS builder
WORKDIR /app

# Recibe la URL del backend como argumento de build
ARG NEXT_PUBLIC_GRAPHQL_URL=http://localhost:4000/
ENV NEXT_PUBLIC_GRAPHQL_URL=$NEXT_PUBLIC_GRAPHQL_URL

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generar build de producción
RUN npm run build

# ── Etapa 3: imagen final (solo lo necesario) ──────────────────
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

# Copiar archivos del build
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
