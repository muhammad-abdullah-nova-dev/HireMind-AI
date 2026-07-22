# HireMind AI

[![Build Status](https://img.shields.io/github/actions/workflow/status/hiremind-ai/hiremind-ai/ci.yml?branch=main&style=flat-square&logo=github)](https://github.com/hiremind-ai/hiremind-ai/actions)
[![License](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-green.svg?style=flat-square&logo=node.js)](https://nodejs.org/)
[![Code Style: Prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg?style=flat-square&logo=prettier)](https://prettier.io)
[![ESLint](https://img.shields.io/badge/eslint-enabled-4B32C3.svg?style=flat-square&logo=eslint)](https://eslint.org)
[![GitHub Stars](https://img.shields.io/github/stars/hiremind-ai/hiremind-ai?style=flat-square&logo=github)](https://github.com/hiremind-ai/hiremind-ai)

HireMind AI is a professional, enterprise-ready AI-powered mock interview platform designed to help job seekers practice and refine their interviewing skills. By combining Next.js, Tailwind CSS, Google Gemini, and Drizzle ORM, HireMind AI simulates realistic interview environments, parses speech in real-time, and provides detailed feedback and performance metrics.

---

## Features

- **Dynamic AI Interview Generator**: Tailors interview questions dynamically based on the job role, description, and years of experience.
- **Speech-to-Text Integration**: Transcribes user audio responses in real-time for subsequent parsing and evaluation.
- **Personalized Feedback Engine**: Evaluates answers against industry best practices and provides a score, list of improvements, and correct answers.
- **Detailed Analytics Dashboard**: Visualizes previous mock interviews, overall performance, and tracks course progress.
- **Secure Authentication**: Built-in authentication powered by Clerk.
- **Modern Responsive Design**: Fully responsive dark/light themed interface with fluid transitions.

---

## Tech Stack

- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [PostgreSQL](https://www.postgresql.org/)
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **AI Core**: [Google Gemini Pro API](https://ai.google.dev/)
- **Authentication**: [Clerk](https://clerk.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/)

---

## Getting Started

### 1. Prerequisites

Ensure you have the following tools installed locally:

- Node.js (v18.0.0 or higher)
- npm or yarn
- PostgreSQL (installed locally or running via Docker)

### 2. Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/your-username/hiremind-ai.git
cd hiremind-ai
npm install
```

### 3. Environment Setup

Create a `.env.local` file by copying the template:

```bash
cp .env.example .env.local
```

Open `.env.local` and configure your credentials:

- `DATABASE_URL`: Your PostgreSQL connection string.
- `GEMINI_API_KEY`: Your Google Generative AI API key.
- Clerk Auth variables (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, etc.).

### 4. Database Setup

Make sure your PostgreSQL instance is running. Then, push the Drizzle schema into the database:

```bash
npm run db:push
```

To explore the database through a web dashboard:

```bash
npm run db:studio
```

For more details, see the [PostgreSQL Setup Guide](docs/postgresql-setup.md).

---

## Running Locally

To run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

---

## Project Structure

```text
├── .github/             # GitHub Actions configurations (CI Pipeline)
├── .husky/              # Git hooks for pre-commit validation
├── actions/             # Server actions for business logic
├── app/                 # Next.js App Router (pages and API endpoints)
├── components/          # Reusable UI component library (Shadcn/UI)
├── docs/                # Project documentation (PostgreSQL config guide, etc.)
├── lib/                 # Core library helpers and shared utilities
├── public/              # Static assets (images, icons, etc.)
├── utils/               # Database initialization, schemas, and AI modals
├── drizzle.config.js    # Drizzle ORM generation settings
├── tailwind.config.js   # Tailwind CSS theme setup
└── tsconfig.json        # TypeScript compiler configurations
```

---

## Documentation

Comprehensive documentation is available in the [`docs/`](docs/) directory:

- [System Architecture](docs/architecture.md)
- [Database Schema & Design](docs/database.md)
- [API Route Reference](docs/api.md)
- [Deployment Guide (Vercel & Docker)](docs/deployment.md)
- [Local PostgreSQL Setup](docs/postgresql-setup.md)
- [Folder Structure Reference](docs/folder-structure.md)
- [Product Roadmap](docs/roadmap.md)

---

## Script Reference

Here is a list of commands available in the project:

- `npm run dev`: Runs the Next.js app in development mode.
- `npm run build`: Compiles the application for production.
- `npm run start`: Starts the Next.js production build server.
- `npm run lint`: Performs static analysis of code via ESLint.
- `npm run lint:fix`: Fixes linting errors automatically where possible.
- `npm run format`: Validates file formatting using Prettier.
- `npm run format:fix`: Automatically formats files using Prettier.
- `npm run type-check`: Validates TypeScript types across files without compiling.
- `npm run db:push`: Applies database schema definitions directly to the database.
- `npm run db:studio`: Starts Drizzle Studio web administration interface.

---

## Developer Experience (DX) & Pre-commit Hooks

To maintain high code quality, we enforce standard formats and static check rules prior to checking in code:

- **Husky & Linting**: ESLint, Prettier formatting, and TypeScript compiling checks run automatically on every commit. Commits fail if any check fails.
- **CI Pipeline**: A GitHub actions validation flow builds the codebase and runs checks on every push or pull request to the `main` or `master` branches.

---

## Future Roadmap

- [ ] **AI-Powered Mock Behavioral Interviews**: Real-time behavioral prompt analysis.
- [ ] **Speech Analysis / Tone Analytics**: Track speaking pace and hesitation words.
- [ ] **Resume Parsing Integration**: Auto-generate custom job interviews by uploading a PDF resume.
- [ ] **Mock Coding Challenges**: In-browser code runner integrated with AI interviewers.
