# VehicleCare Backend (Node.js + PostgreSQL)

This repository has been bootstrapped as a Node.js backend that uses PostgreSQL.

## Tech stack

- Node.js + Express
- PostgreSQL via `pg`
- Docker Compose for local Postgres

## Quick start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment variables:

   ```bash
   cp .env.example .env
   ```

3. Start Postgres:

   ```bash
   docker compose up -d
   ```

4. Initialize schema:

   ```bash
   npm run db:init
   ```

5. Start API:

   ```bash
   npm run dev
   ```

API will run on `http://localhost:3000`.

## Endpoints

- `GET /health`
- `GET /api/vehicles`
- `GET /api/vehicles/:id`
- `POST /api/vehicles`
- `PUT /api/vehicles/:id`
- `DELETE /api/vehicles/:id`

### POST / PUT payload

```json
{
  "ownerName": "John Doe",
  "make": "Toyota",
  "model": "Camry",
  "plateNumber": "ABC-123",
  "year": 2020
}
```

## Note on the provided Swagger URL

I could not automatically import the hosted Swagger spec in this environment due network restrictions reaching the Render host. Once the spec JSON is available, route and model alignment can be updated quickly.
