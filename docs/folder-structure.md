# Folder Structure Guide

```text
hiremind-ai/
├── .github/                  # GitHub Actions CI workflow, templates, CODEOWNERS, Dependabot
│   ├── ISSUE_TEMPLATE/       # GitHub issue templates (bug, feature, question)
│   ├── workflows/            # CI pipeline definitions
│   ├── CODEOWNERS            # Code maintainer assignments
│   ├── dependabot.yml        # Automated dependency update configuration
│   └── PULL_REQUEST_TEMPLATE.md
├── .husky/                   # Pre-commit Git hooks (`lint-staged`)
├── .vscode/                  # VS Code workspace settings and extension recommendations
├── actions/                  # Next.js Server Actions
├── app/                      # Next.js App Router
│   ├── (auth)/               # Authentication routes (Sign In, Sign Up)
│   ├── api/                  # Server-side API endpoints
│   ├── dashboard/            # User interview dashboard & feedback pages
│   ├── globals.css           # Global Tailwind CSS styles
│   ├── layout.js             # Root application layout
│   └── page.js               # Main landing page
├── components/               # UI Component library (Shadcn primitives & custom widgets)
├── docs/                     # Project documentation (Architecture, Database, API, Deployment)
├── lib/                      # Helper libraries (clsx/tailwind-merge utility)
├── public/                   # Static media assets
├── utils/                    # Database client, schemas, and AI models
├── .editorconfig             # Cross-editor formatting specifications
├── .eslintrc.json            # ESLint rules configuration
├── .gitignore                # Git ignore patterns
├── .lintstagedrc.json        # Staged files formatting rules
├── .prettierrc               # Prettier code formatting rules
├── drizzle.config.js         # Drizzle ORM configuration
├── LICENSE                   # MIT License
├── README.md                 # Project README
├── SECURITY.md               # Vulnerability reporting policy
└── tsconfig.json             # TypeScript compiler settings
```
