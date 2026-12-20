# ONEDAY

ONEDAY helps a beginning Python programmer learn to build, test, and deploy AI services. The dashboard resumes the first unfinished lesson or the topic's practical assignment. The learning path contains **9 phases, 31 categories, 139 topics and 329 lessons**.

## Learning sequence

1. Python Programming Foundations
2. Computer Science and Developer Foundations
3. SQL, Databases and Backend Engineering
4. Mathematics and Data Processing
5. Machine Learning and Deep Learning
6. LLM Engineering
7. RAG and AI Applications
8. AI Systems and Backend Infrastructure
9. Production and Deployment

Each topic has one target depth. At L1 (Understand), explain the idea. At L2 (Implement), write the code independently. At L3 (Project Application), use the skill in a working project.

## Portfolio

| Project | Phase | Deliverable |
| --- | ---: | --- |
| ML Prediction API | 5 | Train, evaluate and reload a model behind a FastAPI endpoint. |
| RAG AI Assistant | 7 | Retrieve document passages with pgvector and generate a grounded answer. |
| Multi-LLM Router | 8 | Select a provider, handle failures, track usage and enforce limits with Redis. |
| Production AI Backend | 9 | Secure, test and deploy the service with PostgreSQL, Celery, Docker and AWS. |

The [roadmap audit](docs/roadmap-audit.md) explains the selection, resource coverage, earlier links and saved data. ONEDAY itself runs on Next.js, React, TypeScript and Supabase.

## Run locally

Use Node.js compatible with the installed Next.js version and npm. From the repository root:

```powershell
npm ci
npm run dev
```

Open [the local app](http://localhost:3000). With no Supabase configuration, learning state stays in this browser and origin. Account forms describe preview mode.

For cloud sync, copy `.env.example` to `.env.local` and set the public Supabase URL and publishable key for your own project. Follow [authentication](docs/authentication.md) and [deployment](docs/deployment.md) for recovery redirects, environment separation and verification. For a fresh Supabase project, review and apply `supabase/migrations/202611010001_learning_platform.sql` first, followed by `supabase/migrations/202611080001_preserve_planner_archive.sql` for planner archive compatibility. The focused roadmap uses the existing progress schema.

Use **Account & data** to export or import version 1 JSON. Existing notes, bookmarks, study sessions, lesson timestamps and legacy project checks remain part of the backup. Only active lessons count in the dashboard. See [progress and retained records](docs/progress.md).

## Curriculum and checks

`src/data/learning-path.ts` defines the recommended sequence and topic classification. `src/data/curriculum.ts` assembles the authored profiles and retained lesson definitions. The exact historical V5 topic contract is in `src/data/v5-targets.json`. Regenerate the index, IDs and migration maps together. The frozen historical manifests track earlier IDs.

```powershell
npm run curriculum:index
npm run check:curriculum
npm run check:curriculum:v5
npm run typecheck
npm run lint
npm test
npm run build
npm start
```

With the server running, use `npm run test:routes` and `npm run check:resource-internal-links`. Set `SMOKE_BASE_URL` for a different local port. `npm run check:resource-links` performs a live URL check. See [testing](docs/testing.md) for scope and external checks.

Deployment uses the existing Next.js build and Supabase configuration. See the [Vercel setup guide](docs/deployment.md). Live email, cross-device sync, provider credentials, deployment and actual capstone scale measurements require verification in the learner's own environment.
