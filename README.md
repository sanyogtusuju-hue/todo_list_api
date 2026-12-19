<<<<<<< HEAD
# Taskboard: Full-Stack Task Manager (React + Express + MongoDB + JWT)

```
/backend   Express REST API, Mongoose models, JWT auth
/frontend  React (Vite) client
```

## Prerequisites
- Node.js 18+
- MongoDB running locally (default `mongodb://127.0.0.1:27017`) or a MongoDB Atlas URI
- MongoDB Compass (optional, to inspect data)

## 1. Backend setup
```bash
cd backend
npm install
cp .env.example .env        # Windows: copy .env.example .env
```
Edit `.env`:

| Variable | Purpose | Example |
|---|---|---|
| `PORT` | API port | `5000` |
| `MONGO_URI` | Database connection string | `mongodb://127.0.0.1:27017/taskboard` |
| `JWT_SECRET` | Key used to sign and verify tokens (keep private, never commit) | output of the command below |
| `JWT_EXPIRES_IN` | Token lifetime | `2h` |
| `CLIENT_ORIGIN` | Allowed frontend origin for CORS | `http://localhost:5173` |

Generate a strong secret:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```
Start the API:
```bash
npm start
```
Expected output (this is your database connection proof):
```
MongoDB connected: taskboard
API listening on http://localhost:5000
```

## 2. Database initialisation proof
MongoDB creates the `taskboard` database and the `users` and `tasks` collections automatically on first write.
1. Open MongoDB Compass and connect to `mongodb://127.0.0.1:27017`.
2. Sign up once from the app (or `POST /api/auth/signup`).
3. Refresh Compass: `taskboard` now contains `users` (password stored as a bcrypt hash) and `tasks`.
4. Take a screenshot of the terminal message above and of the Compass collections for the report.

## 3. Frontend setup
```bash
cd frontend
npm install
cp .env.example .env        # VITE_API_URL=http://localhost:5000/api
npm run dev
```
Open http://localhost:5173.

## 4. API reference
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | No | Create account, returns `{ token, user }` |
| POST | `/api/auth/login` | No | Returns `{ token, user }` |
| GET | `/api/auth/me` | Bearer | Current user |
| GET | `/api/tasks` | Bearer | List the user's tasks |
| POST | `/api/tasks` | Bearer | Create task (`title`, `description`, `dueDate`) |
| GET | `/api/tasks/:id` | Bearer | Read one task |
| PUT / PATCH | `/api/tasks/:id` | Bearer | Update fields, including `isCompleted` |
| DELETE | `/api/tasks/:id` | Bearer | Delete task |

Errors always return `{ "message": "..." }` with a suitable status code (400, 401, 404, 409, 500).

## 5. How the requirements are met
- **JWT:** the login and signup responses return a token. The client sends `Authorization: Bearer <token>` on every request (`frontend/src/api/client.js`). The token is kept in memory and in `sessionStorage` so a refresh keeps the session. For stronger protection against XSS, you could switch to an HttpOnly cookie.
- **Route protection:** `ProtectedRoute` redirects unauthenticated visitors to `/login`. An expired or invalid token (HTTP 401) signs the user out automatically.
- **CRUD:** create, edit, complete and delete controls on each task card. A delete removes the card only after the server returns success.
- **Loading and errors:** skeleton cards while loading, and dismissible error banners for failed requests, including network failures.
- **Ownership:** every task query is filtered by the authenticated user's id, so users cannot read or change each other's tasks.

## 6. Publishing to GitHub
```bash
git init
git add .
git commit -m "Taskboard full-stack app"
git branch -M main
git remote add origin https://github.com/<your-username>/taskboard.git
git push -u origin main
```
Then set the repository to **Public** in Settings. Check that `.env` is not committed.
=======
# todo_list_api
api
>>>>>>> 8980f5c861f4042d0cc967562d50acb90d8bb678
