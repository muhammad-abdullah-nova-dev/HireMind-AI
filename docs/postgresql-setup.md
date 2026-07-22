# Local PostgreSQL Setup and Configuration Guide

This guide explains how to configure and run a PostgreSQL database locally for development with HireMind AI.

## Prerequisites

Before beginning, ensure you have:

1. **Node.js** (v18+ recommended)
2. **npm** or another package manager
3. **PostgreSQL** installed locally or running via Docker

---

## Step 1: Spin up PostgreSQL

Choose one of the following methods to run PostgreSQL locally:

### Option A: Running with Docker Compose (Recommended)

If you have Docker installed, the easiest way is to use a `docker-compose` or `compose.yaml` setup. An example configuration is provided in the project root:

```bash
docker compose up -d
```

This spins up a background PostgreSQL instance with the configured credentials.

### Option B: Local Native Installation

If you prefer installing it directly on your OS:

- **Windows**: Download the installer from [PostgreSQL Official Website](https://www.postgresql.org/download/windows/) and run it.
- **macOS**: Use Homebrew:
  ```bash
  brew install postgresql@15
  brew services start postgresql@15
  ```
- **Linux (Ubuntu/Debian)**:
  ```bash
  sudo apt update
  sudo apt install postgresql postgresql-contrib
  sudo systemctl start postgresql
  ```

Once installed, create a new database called `hiremind`:

```bash
createdb hiremind
```

---

## Step 2: Configure Environment Variables

1. Copy the template `.env.example` into a new file named `.env.local` (or `.env`):
   ```bash
   cp .env.example .env.local
   ```
2. Open `.env.local` and configure your `DATABASE_URL`:
   ```env
   DATABASE_URL="postgresql://<username>:<password>@localhost:5432/hiremind?sslmode=disable"
   ```
   _Replace `<username>` and `<password>` with your database details. (For local development, `sslmode=disable` is standard)._

---

## Step 3: Run Database Migrations (Schema Push)

HireMind AI uses Drizzle ORM. You don't need raw SQL files to generate tables. Instead, you can push the current schema defined in code directly to your local database.

Run the following command in the root folder:

```bash
npm run db:push
```

This generates and applies the tables (like `mockInterview`, `userAnswer`, `userProgress`, `courses`, etc.) to your local database automatically.

---

## Step 4: Explore the Database (Drizzle Studio)

To inspect database records via a visual user interface, start Drizzle Studio:

```bash
npm run db:studio
```

Open `http://localhost:4983` in your browser. This gives you a database administrator interface where you can add, view, edit, or delete database rows locally.

---

## Troubleshooting

### 1. Connection Refused

Ensure the PostgreSQL service is active and listening on port `5432`.
Check status:

- macOS: `brew services list`
- Linux: `sudo systemctl status postgresql`

### 2. SSL/TLS Negotiation Error

If you are developing locally and receive an SSL error, make sure your connection string suffix is set to:
`?sslmode=disable` (for local PG) or `?sslmode=require` (for cloud PG like Neon).
