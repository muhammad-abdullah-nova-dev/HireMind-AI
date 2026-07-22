# API Reference

HireMind AI exposes server-side Next.js route handlers under `/app/api/`.

## Endpoints Summary

### 1. `POST /api/questions`

Generates interview questions using the Google Gemini AI model.

- **Request Body**:
  ```json
  {
    "jobPosition": "Software Engineer",
    "jobDesc": "React, Node.js, Next.js",
    "jobExperience": "3"
  }
  ```
- **Response**: Returns generated JSON array of interview questions and answers.

### 2. `POST /api/transcribe`

Parses and transcribes speech audio inputs for question responses.

### 3. `GET /api/interviews`

Lists previous mock interview sessions for the authenticated user.

### 4. `GET /api/interviews/[id]`

Retrieves interview details, question responses, and feedback for a specific `mockId`.

### 5. `POST /api/interviews/[id]/answer`

Saves user answer and triggers AI evaluation for score rating and improvement feedback.
