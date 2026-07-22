# Database Design & Schema Guide

HireMind AI uses **PostgreSQL** paired with **Drizzle ORM** for type-safe database queries and migrations.

## Key Schemas (`utils/schema.js`)

### 1. `mockInterview`

Stores generated mock interview sessions.

- `id` (Serial, Primary Key)
- `jsonMockResp` (Text, AI generated JSON questions)
- `jobPosition` (Varchar)
- `jobDesc` (Varchar)
- `jobExperience` (Varchar)
- `createdBy` (Varchar, Clerk User ID)
- `createdAt` (Varchar)
- `mockId` (Varchar, UUID)

### 2. `userAnswer`

Stores user responses and AI feedback.

- `id` (Serial, Primary Key)
- `mockIdRef` (Varchar, foreign reference to mockInterview)
- `question` (Varchar)
- `correctAns` (Text)
- `userAns` (Text)
- `feedback` (Text)
- `rating` (Varchar)
- `userEmail` (Varchar)
- `createdAt` (Varchar)

### 3. `userProgress` & `courses`

Tracks learning courses and practice progression.

---

## Schema Workflow

1. Edit schema definitions in [`utils/schema.js`](file:///c:/Users/NCS/Desktop/Ai-mock-Interview-main/utils/schema.js).
2. Sync changes with your database using Drizzle Kit:
   ```bash
   npm run db:push
   ```
3. Inspect and manage database tables via Drizzle Studio UI:
   ```bash
   npm run db:studio
   ```
