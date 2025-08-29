Superhero DB API (NestJS + Prisma + SQLite)

Overview
- Simple REST API to manage superheroes and their images.
- Tech: NestJS, TypeScript, Prisma, SQLite, Multer, Swagger, Jest.

Requirements
- Node.js 18+

Setup
1) Install dependencies:
   npm install

2) Generate Prisma client and run migrations:
   npm run prisma:generate
   npm run prisma:migrate

3) (Optional) Seed demo data:
   npm run seed

4) Start dev:
   npm run start:dev

5) Swagger docs:
   http://localhost:3000/api/docs

Swagger
- All DTOs and responses are documented.
- Key models: `SuperheroDetailDto`, `SuperheroListItemDto`, `PaginatedSuperheroesDto`, `ImageDto`.
- Error responses: 400 (validation), 404 (not found), 415 (non-image upload).

Uploads
- Static files served from /uploads.
- Change the path by editing src/main.ts and multer config in src/config/multer.config.ts.
- Files are stored under project-root/uploads.

Change uploads directory
- In `src/main.ts` adjust `uploadsPath`.
- In `src/config/multer.config.ts` adjust `destination`.

Testing
- Unit tests: npm run test:unit
- E2E tests: npm run test:e2e

Docker
- Optional production-friendly setup.
- Build and run with Docker Compose:
  docker-compose up --build
- The app exposes port 3000 and mounts `uploads/` and `prisma/dev.db` as volumes.

API Endpoints
- POST /api/superheroes
- GET /api/superheroes?page=1&limit=5
- GET /api/superheroes/:id
- PATCH /api/superheroes/:id
- DELETE /api/superheroes/:id
- POST /api/superheroes/:id/images (multipart/form-data, field: files[])
- DELETE /api/superheroes/:id/images/:imageId

Security/Validation
- ValidationPipe with whitelist and forbidNonWhitelisted.
- File uploads limited to image/* and <= 5MB.

Docker (optional)
- You can add Dockerfile and docker-compose later for production build.
