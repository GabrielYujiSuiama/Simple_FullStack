# Fullstack REST API — Next.js + Node.js + Express + Prisma + PostgreSQL

A fullstack application built with Next.js on the frontend and a REST API using Node.js, Express, Prisma ORM and PostgreSQL on the backend. The entire stack runs in Docker containers.

> 📺 Based on the YouTube video: **Next.js, JavaScript, Docker: Build a fullstack REST API using Node.js, Express, Prisma, PostgreSQL**

---

## 🗂️ Project Structure

```
FullStack_Simples/
├── frontend/               # Next.js application
│   ├── frontend.dockerfile
│   └── ...
├── backend/                # Node.js + Express REST API
│   ├── backend.dockerfile
│   ├── prisma/
│   │   └── schema.prisma
│   ├── prisma.config.ts
│   ├── index.js
│   └── ...
└── compose.yaml            # Docker Compose for the full stack
```

---

## 🛠️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | Next.js 16, TypeScript            |
| Backend   | Node.js, Express                  |
| ORM       | Prisma 7                          |
| Database  | PostgreSQL 12                     |
| Container | Docker + Docker Compose           |

---

## ⚙️ Prerequisites

- [Docker](https://www.docker.com/) and Docker Compose
- [Node.js](https://nodejs.org/) v20+ (for running Prisma CLI locally)
- [Git](https://git-scm.com/)

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/GabrielYujiSuiama/FullStack_Simples.git
cd FullStack_Simples
```

### 2. Configure environment variables

Inside the `backend/` folder, create or update the `.env` file:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/postgres?schema=public"
```

> **Note:** Port `5433` is used for external access (Prisma CLI). Inside Docker, the backend connects to the `db` service on port `5432`.

### 3. Start the database

```bash
docker compose up -d db
```

### 4. Run database migrations

```bash
cd backend
npm install
npx prisma migrate dev --name init
```

### 5. Run the full stack

```bash
# From the project root
docker compose up -d --build
```

| Service  | URL                   |
|----------|-----------------------|
| Frontend | http://localhost:3000 |
| Backend  | http://localhost:4000 |

---

## 📡 API Endpoints

Base URL: `http://localhost:4000`

| Method | Endpoint      | Description        |
|--------|---------------|--------------------|
| GET    | `/test`       | Health check       |
| GET    | `/users`      | List all users     |
| GET    | `/users/:id`  | Get user by ID     |
| POST   | `/users`      | Create a new user  |
| PUT    | `/users/:id`  | Update a user      |
| DELETE | `/users/:id`  | Delete a user      |

### Example request body (POST / PUT)

```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

---

## 🗄️ Database Schema

```prisma
model User {
  id    Int     @id @default(autoincrement())
  name  String?
  email String  @unique
}
```

---

## 🐳 Docker Services

| Service  | Image         | Port mapping  |
|----------|---------------|---------------|
| frontend | custom build  | 3000 → 3000   |
| backend  | custom build  | 4000 → 4000   |
| db       | postgres:12   | 5433 → 5432   |

---

## 🧹 Useful Commands

```bash
# Stop all containers
docker compose down

# Stop and remove volumes (resets the database)
docker compose down -v

# Rebuild images
docker compose up -d --build

# View backend logs
docker logs backend

# Access the database directly
docker exec -it db psql -U postgres -d postgres

# Open Prisma Studio (database GUI)
cd backend && npx prisma studio
```

---

## 📝 Notes

- This project uses **Prisma 7**, which requires a driver adapter (`@prisma/adapter-pg`) instead of the `url` field in `schema.prisma`.
- The `DATABASE_URL` differs depending on the context:
  - **Prisma CLI (Windows):** `localhost:5433`
  - **Backend container → DB container:** `db:5432`
- The Next.js frontend uses `output: 'standalone'` mode for optimized Docker builds.
