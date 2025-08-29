# Superhero DB — Frontend (React + Vite + TS)

A minimalist frontend for Superhero DB using React 18, Vite, TypeScript, Tailwind CSS, React Router, React Hook Form + Zod, and TanStack Query. Works against the REST contract described below.

## Requirements & Setup

- Node.js 18+
- Install deps: `npm i`
- Env: optionally set `VITE_API_URL` (defaults to `/`). Example: `VITE_API_URL=http://localhost:3000`

## Scripts

- `npm run dev` — start dev server
- `npm run build` — type-check and build
- `npm run preview` — preview production build
- `npm run lint` — run ESLint
- `npm run test` — run Vitest + RTL

## Pages & Routing

- `/` — list of superheroes with pagination (5 per page)
- `/hero/:id` — details with images gallery and delete image
- `/hero/new` — creation form
- `/hero/:id/edit` — edit form + image management

## Forms & Validation

- react-hook-form + zod via `zodResolver`
- Schema: nickname(2–50), realName(2–50), originDescription(10–5000), superpowers[min 1, each ≥2], catchPhrase(optional, ≤200)
- Superpowers input uses a tag-like UI with add/remove

## API Contract

- GET `/api/superheroes?page=1&limit=5` → `{ items:[{id,nickname,previewImageUrl|null}], page, limit, total, totalPages }`
- GET `/api/superheroes/:id` → full object + `images:[{id,url,filename}]`
- POST `/api/superheroes`
- PATCH `/api/superheroes/:id`
- DELETE `/api/superheroes/:id`
- POST `/api/superheroes/:id/images` (multipart/form-data, `files[]`)
- DELETE `/api/superheroes/:id/images/:imageId`

## UI/UX

- Tailwind-based minimal styling
- Components: Navbar, Container, Button, Input, Textarea, ConfirmDialog
- Heroes: SuperheroCard, SuperheroForm, ImageUploader, Gallery, Pagination
- States for loading, empty, errors, and confirm delete
- Simple toast notifications on create/update/delete and image ops

## Tests (Vitest + RTL)

- HomePage: rendering & pagination request
- HeroCreatePage: validation errors and POST on success
- HeroDetailsPage: load images and delete image
- SuperheroForm: add/remove tag and submit

## How image upload works

- `ImageUploader` supports drag-and-drop and multi-select, validates `image/*` and ≤5MB per file, shows previews, allows clearing selection, and posts files as `files[]` to `/api/superheroes/:id/images`.
