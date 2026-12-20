# Application architecture

ONEDAY uses the existing Next.js App Router application. The ordered roadmap, projects, resources and lesson rooms are public. Account routes use Supabase SSR cookies. The request proxy refreshes sessions. The data API validates the signed-in owner independently of route redirects.

- `src/data/curriculum.ts` composes the published lessons and their existing source phases. `src/data/learning-path.ts` defines the nine-phase sequence, categories, ordered lesson IDs, prerequisites, merge targets and three learning depths.
- `scripts/build-manifest.ts` derives the client index, active IDs, historical migration maps and deterministic route redirects.
- `src/lib/progress.ts` reads the generated index and the focused stages for dashboard continuation, numbering and previous/next lesson links. Original source IDs remain available for reference and historical lookups.
- `src/lib/state.ts` validates active and historical IDs. `LearningProvider` keeps the existing local preview and cloud-save paths.
- The base SQL migration creates owner-scoped tables and read/save RPCs. The additive planner archive migration preserves the optional version 1 planner payload. V5 practice and checkpoint records use the existing revision-protected progress table.
- The resource index and earlier deep links preserve known entry points. The projects retain their old positional milestone values and add new keys for distinct portfolio requirements. Earlier project and milestone keys remain valid in saved state.

The curriculum uses Python and backend-first projects. The learning site's React interface and its authentication and persistence implementation remain separate from the technologies taught by the roadmap.

Related details live in [curriculum](curriculum.md), [progress](progress.md), [database](database.md) and [authentication](authentication.md).
