# Voting API

REST API para la gestión de un sistema de votaciones, desarrollada con **Node.js, Express y PostgreSQL**. Permite administrar votantes y candidatos, registrar votos y consultar resultados electorales.

## Tecnologías utilizadas

- **Node.js:** entorno de ejecución.
- **Express.js:** framework para la construcción de la API REST.
- **PostgreSQL:** sistema de gestión de bases de datos relacional.
- **pg:** cliente para conectar Node.js con PostgreSQL.
- **Swagger:** documentación interactiva de los endpoints.
- **dotenv:** gestión de variables de entorno.
- **Nodemon:** reinicio automático durante el desarrollo.

## Características

- Registro, consulta, actualización y eliminación de votantes.
- Registro, consulta, actualización y eliminación de candidatos.
- Registro de votos.
- Restricción para evitar que un votante registre más de un voto.
- Validación de relaciones entre votantes, candidatos y votos.
- Restricción de registro simultáneo como candidato y votante por coincidencia de nombre.
- Consulta de resultados electorales.
- Documentación interactiva mediante Swagger.

## Arquitectura del proyecto

```text
voting.api/
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── candidate.controller.js
│   │   ├── vote.controller.js
│   │   └── voter.controller.js
│   │
│   ├── middlewares/
│   │   └── error.middleware.js
│   │
│   ├── routes/
│   │   ├── candidate.routes.js
│   │   ├── vote.routes.js
│   │   └── voter.routes.js
│   │
│   ├── services/
│   │   ├── candidate.service.js
│   │   ├── vote.service.js
│   │   └── voter.service.js
│   │
│   ├── docs/
│   │   └── swagger.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Requisitos

Antes de ejecutar el proyecto, necesitas:

- Node.js.
- npm.
- Una instancia de PostgreSQL.
- Git.

## Instalación

Clona el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresa al directorio:

```bash
cd voting-api
```

Instala las dependencias:

```bash
npm install
```

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
PORT=3000
DATABASE_URL=tu_url_de_conexion_postgresql
```

**Importante:** No compartas las credenciales de la base de datos ni publiques el archivo `.env`.

## Base de datos

El proyecto utiliza PostgreSQL con las siguientes tablas:

### Voters

| Campo | Tipo |
|---|---|
| id | SERIAL PRIMARY KEY |
| name | VARCHAR(150) |
| document | VARCHAR(30) UNIQUE |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

### Candidates

| Campo | Tipo |
|---|---|
| id | SERIAL PRIMARY KEY |
| name | VARCHAR(150) |
| party | VARCHAR(150) |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

### Votes

| Campo | Tipo |
|---|---|
| id | SERIAL PRIMARY KEY |
| voter_id | INTEGER |
| candidate_id | INTEGER |
| created_at | TIMESTAMP |

La tabla `votes` utiliza claves foráneas para relacionar votantes y candidatos. Además, cuenta con una restricción UNIQUE sobre `voter_id` para impedir que una persona vote más de una vez.

## Ejecución

Modo desarrollo:

```bash
npm run dev
```

El servidor estará disponible en:

```text
http://localhost:3000
```

## Endpoints

Todos los endpoints utilizan el prefijo `/api`.

### Votantes

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/voters` | Consultar todos los votantes |
| GET | `/api/voters/:id` | Consultar un votante |
| POST | `/api/voters` | Registrar un votante |
| PUT | `/api/voters/:id` | Actualizar un votante |
| DELETE | `/api/voters/:id` | Eliminar un votante |

Ejemplo de registro:

```json
{
  "name": "Juan Perez",
  "document": "1000000001"
}
```

### Candidatos

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/candidates` | Consultar candidatos |
| GET | `/api/candidates/:id` | Consultar un candidato |
| POST | `/api/candidates` | Registrar un candidato |
| PUT | `/api/candidates/:id` | Actualizar un candidato |
| DELETE | `/api/candidates/:id` | Eliminar un candidato |

Ejemplo de registro:

```json
{
  "name": "Carlos Rodriguez",
  "party": "Partido Nacional"
}
```

### Votaciones

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/votes` | Consultar votos registrados |
| POST | `/api/votes` | Registrar un voto |
| GET | `/api/votes/results` | Consultar resultados electorales |

Ejemplo de registro:

```json
{
  "voter_id": 1,
  "candidate_id": 1
}
```

## Documentación Swagger

El proyecto cuenta con documentación interactiva mediante Swagger UI.

Con el servidor en ejecución, accede a:

```text
http://localhost:3000/api-docs
```

Desde esta interfaz puedes consultar los endpoints, visualizar los parámetros y probar las operaciones HTTP.

## Base de datos en producción

El proyecto está preparado para conectarse a PostgreSQL mediante una URL de conexión almacenada en la variable de entorno `DATABASE_URL`.

La configuración permite utilizar servicios administrados como Render PostgreSQL.

## Autor

**Jhon Faber Noreña**

Desarrollador de Software

Tecnología en Análisis y Desarrollo de Software – SENA