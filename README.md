# Advanced To-Do List Application

This workspace contains a full-stack To-Do application with:

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: SQLite via Sequelize (SQL database)
- Authentication: JWT-based login/register
- Features: CRUD tasks, pagination, filter, sorting, task workflow statuses

## Setup

1. Backend
   - `cd backend`
   - `npm install`
   - copy `.env.example` to `.env`
   - update `JWT_SECRET` if desired
   - `npm run dev`

2. Frontend
   - `cd frontend`
   - `npm install`
   - `npm run dev`

## API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/tasks`
- `POST /api/tasks`
- `GET /api/tasks/:id`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Notes

- The backend uses SQLite by default, so no external SQL server is required.
- JWT token is stored in browser `localStorage` for the React client.
