# Smart Notes Management System

A full-stack MERN application for personal notes with JWT authentication, rich text editing, categories, tags, favorites, pinned notes, profile management, dark mode, and a deployment-ready folder structure.

## Folder Structure

```text
SmartNote/
  backend/
    src/
      config/          MongoDB connection
      controllers/     Auth, user, note, category logic
      middleware/      JWT protection, validation, uploads, errors
      models/          User, Note, Category schemas
      routes/          Express route modules
      utils/           Token helpers
      app.js
      server.js
    .env.example
    package.json
  frontend/
    src/
      api/             Axios instance
      components/      Reusable UI and note/editor components
      context/         Auth and theme Context API providers
      layouts/         Protected app shell
      pages/           Login, register, dashboard, editor, profile
      styles/          Tailwind CSS entry
      utils/           Date, tag, content helpers
    .env.example
    package.json
  package.json
```

## Features

- User registration, login, logout, JWT auth, bcrypt password hashing, protected routes, and persistent localStorage login.
- Dashboard with note cards, creation date, content preview, search, category filter, tag search, and latest/oldest/alphabetical sorting.
- Create, view, edit, delete notes with confirmation modal, autosaved drafts, pin/unpin, and favorite marking.
- React Quill editor with bold, italic, underline, headings, lists, colors, images, links, code blocks, undo, and redo.
- Categories and comma-separated tags.
- Dark mode toggle with persisted theme preference.
- Profile updates for username, email, password, and avatar upload.
- Loading, empty, toast, and basic error states.

## API Endpoints

### Authentication

- `POST /api/auth/register`
- `POST /api/auth/login`

### User

- `GET /api/user/profile`
- `PUT /api/user/profile`

### Notes

- `GET /api/notes`
- `GET /api/notes/:id`
- `POST /api/notes`
- `PUT /api/notes/:id`
- `DELETE /api/notes/:id`
- `GET /api/notes/search?q=`

### Categories

- `GET /api/categories`
- `POST /api/categories`

## Environment Setup

Create `backend/.env` from `backend/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smart_notes
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Create `frontend/.env` from `frontend/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_ASSET_URL=http://localhost:5000
```

## Installation

```bash
cd D:\SmartNote
npm install
npm run install:all
```

Start MongoDB locally, then run both apps:

```bash
npm run dev
```

Frontend: `http://localhost:5173`
Backend: `http://localhost:5000`

## Deployment Notes

- Set production `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` on the backend host.
- Set `VITE_API_URL` and `VITE_ASSET_URL` before building the frontend.
- Run `npm run build --prefix frontend` for the React production build.
- Serve uploaded avatars from the backend `/uploads` path or replace local storage with a cloud storage provider for production.
