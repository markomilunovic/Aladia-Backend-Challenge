# Aladia Backend Challenge – NestJS Monorepo

This repository contains the solution for the **Aladia Backend Technical Challenge**.

The project is implemented as a **NestJS monorepo** with a **Gateway API** and an **Authentication microservice**, communicating internally via **TCP using NestJS Microservices**. It focuses on clarity, modularity, and maintainability while following the requested Controller → Service → Repository pattern.


## High-Level Architecture

```text
apps/
├── gateway          # Public HTTP API
├── authentication   # Internal microservice
├── common           # Shared DTOs, RTOs, patterns, filters
├── core             # Cross-cutting concerns (JWT strategy)
├── config           # Configuration loaders
```

### Responsibilities

| Component      | Responsibility                                                  |
| -------------- | --------------------------------------------------------------- |
| Gateway        | HTTP API, validation, Swagger, JWT auth, rate limiting, caching |
| Authentication | Business logic, user persistence, password hashing              |
| Common         | Shared DTOs, RTOs, message patterns                             |
| Communication  | Internal TCP messaging via `@nestjs/microservices`              |


---

## Features Implemented

- NestJS monorepo (`apps/` structure)
- Gateway + Authentication microservice
- TCP-based microservice communication
- MongoDB persistence (Mongoose)
- DTO / RTO request–response patterns
- Validation with `class-validator`
- JWT-based authentication
- Swagger API documentation
- Caching (`@nestjs/cache-manager`)
- Rate limiting (`@nestjs/throttler`)
- Centralized exception mapping
- Health checks
- Docker & Docker Compose setup
- Example E2E test (Gateway)


## Authentication Flow

1. **Register** (`POST /auth/register`)

   * Gateway validates request
   * Payload forwarded to authentication microservice via TCP
   * User stored in MongoDB with bcrypt-hashed password

2. **Login** (`POST /auth/login`)

   * Credentials validated by authentication service
   * Gateway issues JWT access token

3. **Protected Endpoint** (`GET /auth/users`)

   * Requires `Authorization: Bearer <token>`
   * Response cached for 30 seconds


## Microservice Communication

* Transport: **TCP**
* Implemented using `@nestjs/microservices`
* Centralized message patterns in `common/patterns`

Example:

```ts
export const AUTH_PATTERNS = {
  REGISTER: 'auth.register',
  LOGIN: 'auth.login',
  LIST_USERS: 'auth.listUsers',
  HEALTH: 'health',
};
```

The Gateway communicates with the authentication service through a dedicated `NetworkingService`.

## Database

* **MongoDB**
* ODM: **Mongoose**
* User schema:

  * `email` (unique)
  * `passwordHash`
  * `createdAt`, `updatedAt`


## Environment Variables

### Gateway (`apps/gateway/.env`)

```env
PORT=3000

JWT_SECRET=your_secret_here
JWT_EXPIRES_IN=1h

AUTH_TCP_HOST=authentication
AUTH_TCP_PORT=4000
```

### Authentication (`apps/authentication/.env`)

```env
MONGO_URI=mongodb://localhost:27017/authdb

AUTH_TCP_HOST=127.0.0.1
AUTH_TCP_PORT=4000
```

When running via Docker Compose, MongoDB is available under the hostname `mongo`.

## Running with Docker

```bash
docker-compose up --build
```

### Available Services

| Service      | URL                                                      |
| ------------ | -------------------------------------------------------- |
| Gateway API  | [http://localhost:3000](http://localhost:3000)           |
| Swagger Docs | [http://localhost:3000/docs](http://localhost:3000/docs) |
| MongoDB      | localhost:27017                                          |

## Tests

Example Gateway E2E test:

```bash
npm run test:e2e
```

The authentication microservice is mocked to validate Gateway behavior in isolation.

## Swagger Documentation

Swagger UI is available at:

```
GET http://localhost:3000/docs
```

Includes request/response schemas and JWT authentication support.

## Health Checks

```http
GET /health
```

Response:

```json
{
  "status": "ok",
  "dependencies": {
    "authentication": { "status": "ok" }
  }
}
```

The Gateway health endpoint also verifies TCP connectivity to the authentication microservice.

## Design Decisions

* Monorepo structure for consistency and code sharing
* Explicit TCP microservice communication
* Clear separation between HTTP and business logic
* Shared `common` package for contracts
* Docker-first setup for easy local evaluation

## Video Walkthrough

A recorded walkthrough accompanies this submission and covers:

* Project structure
* Architectural decisions
* Core code walkthrough
* API demo via Swagger/Postman
* Docker setup

## 👤 Author

**Marko Milunović**
Backend Developer
