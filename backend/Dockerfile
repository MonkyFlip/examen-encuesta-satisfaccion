# backend/Dockerfile
# ---------------------------------------------------------------
# Imagen de producción para el backend GraphQL.
# Usa node:20-alpine para imagen ligera (~180MB).
# ---------------------------------------------------------------

FROM node:20-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar solo package.json primero (aprovecha caché de Docker)
COPY package.json ./

# Instalar dependencias
RUN npm install --omit=dev

# Copiar el resto del código fuente
COPY src/ ./src/

# Puerto que expone el contenedor
EXPOSE 4000

# Comando de inicio
CMD ["node", "src/index.js"]
