# Services API

Backend API for managing services with user authentication and admin management.

## Getting Started

### Prerequisites
- Docker
- Docker Compose

### Installation & Running the Project

Follow these steps to build and run the project:

1. **Build Docker images**
   ```bash
   docker compose build
   ```

2. **Push Prisma database schema**
   ```bash
   docker compose run --rm services_api npx prisma db push
   ```

3. **Seed the database**
   ```bash
   docker compose run --rm services_api node prisma/seed.js
   ```

4. **Start the application**
   ```bash
   docker compose up
   ```

The API will be available at `http://localhost:5000`

## Project Structure

```
.
├── src/
│   ├── app.js                 # Express app setup
│   ├── server.js              # Server entry point
│   ├── swagger.js             # Swagger configuration
│   ├── openapi.yaml           # OpenAPI specification
│   ├── config/                # Configuration files
│   ├── middlewares/           # Express middlewares
│   └── modules/               # Feature modules (auth, service, etc.)
├── prisma/
│   ├── schema.prisma          # Prisma database schema
│   └── seed.js                # Database seeding script
├── docker-compose.yml         # Docker Compose configuration
└── Dockerfile                 # Docker image definition
```

## API Documentation

API documentation is available via Swagger UI at `http://localhost:5000/api-docs`

## Modules

- **Auth Module** - User registration and login
- **Service Module** - Service management
