# Fitness Tracker Server

This repository contains a minimal, modular Express + MongoDB backend scaffold with clear separation of concerns (models -> repositories -> services -> controllers -> routes). It uses Mongoose for ODM, Joi for validation, and Winston for logging.

Quick start

1. Copy `.env.example` to `.env` and adjust `MONGODB_URI`.
2. Install dependencies:

```bash
npm install
```

3. Start in development mode (with nodemon):

```bash
npm run dev
```

API

- Health: GET /health
- Users: CRUD under `/api/users`

Design notes

- Layers: controller (http) -> service (business) -> repository (data) -> model (schema)
- Validation: Joi schemas in `src/validators`
- Errors: centralized handler at `src/middleware/errorHandler.js`

Next steps (suggested)

- Add authentication (JWT) and password handling for real users
- Add tests and CI
- Add pagination, filtering, and sorting helpers
