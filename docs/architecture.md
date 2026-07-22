# System Architecture

HireMind AI is built as a full-stack serverless web application powered by Next.js 14, Tailwind CSS, PostgreSQL, and Google Generative AI (Gemini).

```mermaid
flowchart TD
    User([User Browser]) -->|HTTPS| NextApp[Next.js App Router]
    NextApp -->|Authentication| Clerk[Clerk Auth Service]
    NextApp -->|Database Queries| Drizzle[Drizzle ORM]
    Drizzle -->|SQL Queries| Postgres[(PostgreSQL Database)]
    NextApp -->|Generative AI Prompting| Gemini[Google Gemini API]
    NextApp -->|Audio Processing| STT[Web Speech API / Audio Parser]
```

## Component Architecture

1. **Frontend Presentation**: Next.js App Router components styled with Tailwind CSS and Shadcn UI primitive components.
2. **Authentication Layer**: Managed user authentication and session security via `@clerk/nextjs` middleware and server helpers.
3. **API & Server Layer**: Next.js Route Handlers (`app/api/...`) and React Server Actions (`actions/...`).
4. **Data Persistence Layer**: PostgreSQL accessed via Drizzle ORM schemas (`utils/schema.js` and `utils/db.js`).
5. **AI Service Layer**: Google Generative AI SDK (`@google/generative-ai`) instances configured in `utils/GeminiAIModal.js`.
