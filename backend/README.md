# 🖥️ Backend — Encuesta de Satisfacción (GraphQL API)

## Stack
| Tecnología | Uso |
|---|---|
| Node.js 18+ | Runtime |
| Apollo Server 4 | Servidor GraphQL |
| mysql2 | Driver para MariaDB/MySQL |
| dotenv | Variables de entorno |

## Estructura de carpetas

```
backend/
├── sql/
│   └── create_table.sql      # Script para crear la BD y tabla
├── src/
│   ├── config/
│   │   └── env.js            # Lee y valida variables de entorno
│   ├── database/
│   │   └── connection.js     # Pool de conexiones a MariaDB
│   ├── models/
│   │   └── encuesta.model.js # Queries SQL + validaciones
│   ├── resolvers/
│   │   └── encuesta.resolvers.js  # Resolvers GraphQL
│   ├── schema/
│   │   └── typeDefs.js       # Schema GraphQL (tipos, queries, mutations)
│   └── index.js              # Punto de entrada
├── .env.example              # Plantilla de variables de entorno
└── package.json
```

## Instalación y uso

```bash
# 1. Instalar dependencias
npm install

# 2. Copiar y configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de BD

# 3. Crear la base de datos y tabla
mysql -u root -p < sql/create_table.sql

# 4. Iniciar en modo desarrollo
npm run dev

# 5. Iniciar en producción
npm start
```

El servidor estará disponible en: `http://localhost:4000/`

## Ejemplos de operaciones GraphQL

### Query — Listar encuestas
```graphql
query {
  encuestas {
    id nombre correo fecha_servicio
    calidad_servicio probabilidad_recomendar
  }
}
```

### Mutation — Crear encuesta
```graphql
mutation {
  crearEncuesta(input: {
    nombre: "Ana García"
    correo: "ana@ejemplo.com"
    telefono: "5559876543"
    servicio_utilizado: "Consultoría"
    fecha_servicio: "2024-07-15"
    calidad_servicio: 5
    tiempo_atencion: 4
    amabilidad_personal: 5
    facilidad_uso: 4
    probabilidad_recomendar: 5
    comentarios: "Excelente servicio"
    sugerencias: "Más horarios disponibles"
  }) {
    id creado_en
  }
}
```
