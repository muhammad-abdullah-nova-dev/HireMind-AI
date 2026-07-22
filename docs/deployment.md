# Deployment Guide

HireMind AI can be deployed on Vercel, Docker containers, or any Node.js production hosting provider.

## Option A: Vercel Deployment (Recommended)

1. Push your repository to GitHub.
2. Import the project into [Vercel](https://vercel.com).
3. Configure the environment variables in Vercel settings:
   - `DATABASE_URL`
   - `GEMINI_API_KEY`
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - `NEXT_PUBLIC_APP_URL`
4. Deploy. Vercel automatically detects Next.js 14.

---

## Option B: Docker Deployment

The repository includes a production `Dockerfile` and `compose.yaml`.

### Building and Running Containers

```bash
docker compose up --build -d
```

### Manual Docker Build

```bash
docker build -t hiremind-ai .
docker run -p 3000:3000 --env-file .env.local hiremind-ai
```
