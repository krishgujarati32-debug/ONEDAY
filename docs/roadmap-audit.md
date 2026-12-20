# ONEDAY roadmap audit and focused-path design

## Before the upgrade

The repository's V5 curriculum defines 14 source phases, 485 published topics, 1,707 lessons, 40 active references, 84 technology cards and five portfolio projects. Every published topic and lesson was marked core. The figures below come from the runtime curriculum and generated index, rather than earlier roadmap descriptions.

| Source phase | Topics | Lessons |
| --- | ---: | ---: |
| Computer science and foundations | 24 | 103 |
| Python and concurrency | 47 | 148 |
| Data structures and software engineering | 26 | 99 |
| SQL and databases | 25 | 71 |
| Mathematics and data analysis | 35 | 158 |
| Machine learning | 30 | 95 |
| Deep learning | 25 | 90 |
| NLP and transformer engineering | 31 | 116 |
| Python backend engineering | 38 | 95 |
| AI applications, retrieval, agents and safety | 75 | 275 |
| System design and distributed systems | 44 | 209 |
| Production engineering and cloud | 58 | 204 |
| Model serving and GPU infrastructure | 26 | 43 |
| Portfolio capstone | 1 | 1 |
| **Total** | **485** | **1,707** |

### Application and persistence

- Next.js 16.4.3 App Router, React 19.3.1, TypeScript, Tailwind CSS, Lucide icons and Zod. Teaching content is static TypeScript and generated JSON. The application uses shared cards, buttons, pills, progress bars and responsive navigation, with light, dark and system themes.
- Public routes include `/`, `/roadmap`, `/roadmap/[phaseSlug]`, `/learn/[topicSlug]`, `/resources`, `/projects`, `/projects/[projectSlug]`, and `/technology-stack`. Personal routes include `/dashboard`, `/saved` and `/settings`. Account forms and callback/confirmation endpoints use Supabase SSR; `/api/state` handles validated owner snapshots and `/api/search` exposes curriculum and reference entry points.
- Local preview stores version 1 learning state in `engineer-learning-preview-v1`. Cloud mode uses revision-protected Supabase RPCs, RLS and atomic writes to progress, notes, bookmarks, study sessions, project checklists, settings and the planner archive compatibility layer.
- Lesson status and completion timestamps, topic practice evidence, job-ready evidence, notes, bookmarks, project checks, preferences, session history and previous planner snapshots already have persisted identities. Earlier curriculum generations have ID manifests and route mappings.
- Deployment is the existing Next.js/Vercel configuration with optional Supabase credentials and SQL migrations. The learner's preferred Python/AWS stack is curricular content; the site itself benefits from retaining its established framework and deployment architecture.

### Scope and sequence problems

- The mandatory path included Kubernetes, advanced Kafka, CUDA, distributed training and serving, extensive MCP and agent infrastructure, along with every intermediate exercise. These are valuable reference or specialization material but make entry-level progress unnecessarily long.
- Related lessons were spread across overlapping Git collaboration, Python concurrency, HTTP/REST, SQL query plans, validation, retrieval, authentication, CI and monitoring topics. Technology cards also treated many supporting tools as primary learning responsibilities.
- The roadmap exposed all topics through a source-phase hierarchy. Topic profiles had useful study scope and practice criteria, but their former L1–L5 depth model often exceeded the stated beginner goal. The dashboard was driven by every published lesson, and archived content was difficult to discover through the interface.
- Practical gaps were mostly in emphasis and sequence. The roadmap needs backend skills earlier, a bounded queue implementation, a standalone multi-model router, a complete beginner-friendly ML prediction service, clearer priorities and a shorter progression through real projects.

### Migration risks

Lesson, topic, topic-evidence, resource and project IDs are keys in persisted records. Project milestone IDs are derived from their original positions. Deleting keys, changing their meaning, renumbering source phases or changing a saved link can invalidate existing data or give credit for different work. The upgrade therefore retains historical source phases and topic routes, keeps the published lesson corpus addressable, and uses explicit learning-path metadata to choose which items contribute to the required sequence.

## Comparison and cleanup decisions

The earlier proposal divided the material into core, professional and advanced tracks. The revised brief replaces those tracks with one ordered path. The counts below compare the original application with the revised path. Old links and saved records are excluded from the current learning totals.

| Measure | Original V5 | Current path |
| --- | ---: | ---: |
| Phases | 14 | 9 |
| Curriculum categories | No separate layer | 31 |
| Topics | 485 | 139 |
| Lessons | 1,707 | 329 |
| Portfolio projects | 5 | 4 |
| Technology cards | 84 | 22 |
| Learning references | 40 | 26 |

V5 grouped its technology cards into 21 catalog categories. Those groups were separate from the curriculum. The new curriculum has 31 categories within nine phases.

| Phase | Categories | Topics | Lessons | Scope and changes |
| --- | ---: | ---: | ---: | --- |
| 1. Python Programming Foundations | 3 | 20 | 47 | Start with installing Python and running a program. Keep data types, control flow, functions, collections, files, classes, errors, generators and environments together. |
| 2. Computer Science and Developer Foundations | 4 | 14 | 41 | Group Git, GitHub, Linux and Bash with practical data structures, cost, networks, OS and HTTP. |
| 3. SQL, Databases and Backend Engineering | 3 | 19 | 41 | Move the API material forward. Teach relationships, joins, validation, permissions and persistence once in PostgreSQL and FastAPI. |
| 4. Mathematics and Data Processing | 3 | 11 | 28 | Limit algebra, matrices, probability and statistics to the data preparation needed for ML. |
| 5. Machine Learning and Deep Learning | 4 | 20 | 39 | Combine the ML and neural network phases. Train, evaluate and save a model for the prediction API. |
| 6. LLM Engineering | 3 | 13 | 30 | Consolidate embeddings, attention, inference, prompts, tool calls and validated responses. |
| 7. RAG and AI Applications | 3 | 9 | 20 | Follow one document-to-answer pipeline with pgvector, citations and evaluation. |
| 8. AI Systems and Backend Infrastructure | 5 | 21 | 50 | Bring async, shared quotas, background work, routing, retries and cost accounting into the same phase. |
| 9. Production and Deployment | 3 | 12 | 33 | Tie tests, secrets, containers, deployment, monitoring and optimization to the production backend. |
| **Total** | **31** | **139** | **329** | |

The path removes 1,378 lessons from the required sequence, about 81%. Its three targets are L1 Understand, L2 Implement and L3 Project Application. With the math/data, ML and LLM phases grouped together, 97 of the 329 lessons cover those foundations. The other 232 cover software, systems, applied retrieval and production work. This describes lesson counts, not study hours.

### Item-level decisions

[The ordered plan](../src/data/learning-path.ts) lists every chosen topic, depth, resource and lesson ID. [The generated manifest](../src/data/index.json) keeps the original hierarchy and records active and historical assignments. These rules give each ID a disposition.

- **Keep** the IDs listed in the plan. Follow their ordered lesson lists and use the preceding topic as a prerequisite.
- **Reorder** by the nine-phase table above, including the moves of Python to the start, API development before ML, and concurrency to the systems phase.
- **Simplify** topics with a shorter lesson selection. Focus practice criteria on the assigned task. For example, a learner can verify a fixed-window limit with a sixth request and a window reset.
- **Merge** overlapping sources using the 21 entries in `mergedTopicInto`. These include Git collaboration, Python classes and packages, HTTP and REST, schema design, query plans, model evaluation, attention, chunking, similarity search, asynchronous work, logging, secrets and API tests.
- **Remove** other IDs from normal navigation, recommendations, search and completion totals. GPU programming, distributed training, specialist model serving, Kafka, Kubernetes, advanced agents, graph retrieval, frontend alternatives and infrastructure automation add work outside the four projects. Historical IDs remain addressable for saved work.

### Stack and projects

Use Python, Git/GitHub, Linux and Bash, PostgreSQL, FastAPI, Pydantic, NumPy, Pandas, scikit-learn, PyTorch, Hugging Face and LLM APIs. PostgreSQL with pgvector handles retrieval. Redis handles the cache, quotas and Celery broker. pytest, Docker Compose, GitHub Actions and AWS cover delivery. Two API examples support the routing project.

1. **ML Prediction API** reuses the pipeline and adds a prediction endpoint.
2. **RAG AI Assistant** keeps ingestion, retrieval and grounded answers. Prior MCP work keeps its saved key.
3. **Multi-LLM Router** has its own progress record for selection, fallback, token usage, cost, caching and limits.
4. **Production AI Backend** reuses the capstone record for the secured, tested and deployed service.

The two previous foundation builds retain their routes and checks for existing learners. They are excluded from the portfolio sequence.

### Records and references

The ID comparison against the original manifest preserved all 485 topic IDs, 1,707 lesson IDs, 40 resource IDs, five existing project IDs and all topic evidence mappings. Existing milestone positions are retained. New requirements use appended positions. Merging a topic links the old record to the new topic without awarding credit for a different lesson. The dashboard percentage can change because it uses the 329 selected lessons. No database writes, migrations or account changes are required for the upgrade.

The reference registry has 44 entries, including four restored from earlier releases (Celery, MDN, Khan Academy mathematics and OpenAI prompt engineering). The current path uses 26. Earlier links and bookmarks remain valid. Thirteen topics have no assigned verified reference and display **Resource Needed**. The exercises and completion checks remain available.

| Phase | Topics without an assigned external reference |
| --- | --- |
| 6 | Calling an LLM API from Python, function and tool calling |
| 7 | Parsing documents, chunking, grounded responses, evaluating answers and retrieval |
| 8 | Connecting two providers, routing, token counting, budgets, structured logging, monitoring, throughput |

The URL checker reached 39 of 44 addresses directly. HTTP 429 responses affected two current references ([Celery](https://docs.celeryq.dev/en/stable/) and [pytest](https://docs.pytest.org/en/stable/)) and three historical links ([Locust](https://docs.locust.io/en/stable/quickstart.html), [vLLM](https://docs.vllm.ai/en/latest/) and [pypdf](https://pypdf.readthedocs.io/en/stable/user/extract-text.html)). Separate page checks returned documentation for all five.

See [progress and retained records](progress.md) for backup and cloud behavior.

## Verification of the production build

| Check | Result |
| --- | --- |
| Curriculum and generated data | Both validators passed, including all 484 original V5 profiles and the retained capstone in the source library. |
| Engineering | Lint, TypeScript, all 30 automated tests, whitespace checks and the production build passed. Next.js ignored a lockfile outside the Git repository. |
| Navigation | 517/517 page routes passed. Search, redirects, missing pages and the state endpoint were checked. |
| Internal reference links | 320 checks, 191 distinct targets across 101 pages and 47 lesson fragments. No failures. |
| Isolated Chrome profile | Completed both first-topic lessons and practice, reloaded, and confirmed the next recommendation. Study minutes, bookmarks, notes and a milestone in each project persisted. Historical lesson, technology and reference fragments opened individually. |
| Layout | Ten pages at 320, 390, 768 and 1366 CSS pixels. No horizontal overflow or browser errors observed. |
| Cloud | Local database tests covered RLS, revision conflicts and rollback. Live Supabase authentication, cross-device sync and a hosted deployment were outside the local test environment. |
