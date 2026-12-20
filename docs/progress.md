# Learning progress and retained data

The dashboard counts 329 lessons in the nine-phase sequence. It recommends the first unfinished lesson, then the topic’s practical assignment. A topic requires its lessons and recorded practice. The lesson percentage and the topic count measure these separately. Visiting another topic does not change the recommendation. A narrower set of required IDs can change the percentage without changing any saved record.

Lesson states remain not started, in progress, completed and needs revision. Completing a lesson stores its UTC timestamp. The learner can undo the completion or explicitly mark it for revision. Opening a page never completes a lesson.

Retained lessons use their existing IDs. A moved or deferred lesson retains its saved state and timestamp through that ID. Historical completions remain accessible through their original lesson links and backups. Earlier retired IDs remain valid in version 1 exports. Project milestones retain their original positions. Additional requirements have new keys. Historical RAG and MCP checks remain in backups.

The existing Supabase revision checks, RLS and authenticated save transaction apply to both active and historical records. Browser preview keeps the original local storage key. The V5 evidence and checkpoint IDs use the current progress table. The planner archive uses the additive planner compatibility migration. To transfer preview progress to a cloud account, export JSON, sign in, then review and confirm the import through Account & data.

The [original migration map](../src/data/curriculum-migration-map.json) and the [V5 migration map](../src/data/v5-migration-map.json) record the two generations of curriculum changes. See [database schema](database.md) for the persistence boundary.
