import { test } from "node:test";
import assert from "node:assert/strict";
import { validateCurriculum } from "../scripts/validate-curriculum";
import {
  emptyState,
  mergeStates,
  parseImport,
  stateSchema,
} from "../src/lib/state";
import {
  continueTopic,
  lessonNeighbors,
  nextLesson,
  orderedLessons,
  formatPercent,
  progress,
  recommend,
  requiredOrderedLessons,
  requiredSubtopicIndex,
  requiredTopicIndex,
  subtopicIndex,
  topicEvidenceId,
  topicIndex,
  topicNeighbors,
  topicStatus,
  weeklyActivity,
} from "../src/lib/progress";
import { safeNextPath } from "../src/lib/slug";
test("all master topics, lesson order, educational content and references are valid", () => {
  const counts = validateCurriculum();
  assert.equal(counts.phases, 9);
  assert.equal(counts.lessons, requiredOrderedLessons.length);
  assert.equal(counts.sourceLessons, orderedLessons.length);
});
test("new learners start at a real zero and the first topic", () => {
  const state = emptyState();
  assert.equal(progress(requiredSubtopicIndex, state).percent, 0);
  assert.equal(recommend(state)?.id, "1.1");
  assert.equal(state.sessions.length, 0);
});
test("progress has the requested fractional precision and revision is not completion", () => {
  const state = emptyState();
  const items = subtopicIndex.slice(0, 8);
  for (const s of items.slice(0, 5))
    state.progress[s.id] = {
      status: "completed",
      completedAt: new Date().toISOString(),
    };
  state.progress[items[5].id] = { status: "needs_revision", completedAt: null };
  const actual = progress(items, state);
  assert.equal(actual.percent, 62.5);
  assert.equal(actual.remaining, 3);
  assert.equal(actual.revision, 1);
  assert.equal(formatPercent(actual.percent), "62.5%");
});
test("retired completions remain in state and receive no new credit", () => {
  const state = emptyState();
  state.progress["1.6-javascript.1"] = {
    status: "completed",
    completedAt: "2026-11-01T05:00:00.000Z",
  };
  state.progress["0.1.1"] = {
    status: "completed",
    completedAt: "2026-11-01T06:00:00.000Z",
  };
  assert.deepEqual(stateSchema.parse(state), state);
  assert.equal(progress(subtopicIndex, state).completed, 1);
  assert.equal(nextLesson(state)?.lesson.id, "1.1.1");
  assert.equal(state.progress["v2-http-contract"], undefined);
});
test("topic completion requires every actual lesson; revision takes precedence", () => {
  const state = emptyState();
  const t = requiredTopicIndex[0];
  for (const s of t.subtopics)
    state.progress[s.id] = {
      status: "completed",
      completedAt: new Date().toISOString(),
    };
  assert.equal(topicStatus(t.subtopics, state), "completed");
  assert.equal(recommend(state)?.id, t.id);
  state.progress[topicEvidenceId(t.id)!] = {
    status: "completed",
    completedAt: "2026-11-01T06:00:00.000Z",
  };
  assert.notEqual(recommend(state)?.id, t.id);
  state.progress[t.subtopics[0].id] = {
    status: "needs_revision",
    completedAt: null,
  };
  assert.equal(topicStatus(t.subtopics, state), "needs_revision");
});
test("continue follows the fixed sequence even after a later topic was visited", () => {
  const state = emptyState();
  state.lastTopic = requiredTopicIndex[2].id;
  assert.equal(continueTopic(state)?.id, requiredTopicIndex[0].id);
  const current = nextLesson(state)!;
  assert.equal(current.number, "01.01.01");
  assert.equal(lessonNeighbors(current.lesson.id)?.previous, undefined);
  const next = lessonNeighbors(current.lesson.id)?.next;
  state.progress[current.lesson.id] = {
    status: "completed",
    completedAt: "2026-11-01T05:00:00.000Z",
  };
  assert.deepEqual(nextLesson(state), next);
  assert.equal(nextLesson(state, []), null);
  assert.equal(progress([], state).percent, 0);
  for (const [index, { lesson }] of requiredOrderedLessons.entries()) {
    assert.equal(
      lessonNeighbors(lesson.id)?.next?.href,
      requiredOrderedLessons[index + 1]?.href,
    );
  }
});
test("completing the required curriculum ends the recommendation and keeps earlier records accessible", () => {
  const state = emptyState();
  for (const s of requiredSubtopicIndex)
    state.progress[s.id] = {
      status: "completed",
      completedAt: new Date().toISOString(),
    };
  for (const topic of requiredTopicIndex) {
    const id = topicEvidenceId(topic.id);
    if (id)
      state.progress[id] = {
        status: "completed",
        completedAt: "2026-11-01T06:00:00.000Z",
      };
  }
  assert.equal(recommend(state), null);
  assert.equal(progress(requiredSubtopicIndex, state).percent, 100);
  assert.ok(progress(subtopicIndex, state).percent < 100);
  const reference = topicIndex.find((topic) => topic.priority === "optional")!;
  assert.ok(lessonNeighbors(reference.subtopics[0].id));
  const referenceNext = topicNeighbors(reference.id)?.next;
  if (referenceNext)
    assert.fail("History must not become a separate learning path");
});
test("the focused sequence, archived lesson data and bookmarks coexist in version 1 state", () => {
  const state = emptyState();
  const completed = {
    status: "completed",
    completedAt: "2026-11-01T06:00:00.000Z",
  } as const;
  const required = new Set(requiredTopicIndex.map((topic) => topic.id));
  assert.ok(required.size < topicIndex.length);
  for (const topic of topicIndex) {
    assert.ok(topicNeighbors(topic.id));
    assert.equal(required.has(topic.id), topic.priority === "core");
    state.notes["topic:" + topic.id] = "Study history";
    state.bookmarks.push("topic:" + topic.id);
    const evidence = topicEvidenceId(topic.id);
    if (evidence) state.progress[evidence] = completed;
    for (const lesson of topic.subtopics) {
      assert.ok(lessonNeighbors(lesson.id));
      state.progress[lesson.id] = completed;
    }
  }
  assert.deepEqual(
    parseImport(
      JSON.stringify({
        version: 1,
        exportedAt: completed.completedAt,
        data: state,
      }),
    ),
    state,
  );
});
test("optional practice within a required topic is retained without blocking the required sequence", () => {
  const state = emptyState();
  const completed = {
    status: "completed",
    completedAt: "2026-11-01T06:00:00.000Z",
  } as const;
  const mixed = requiredTopicIndex.find((topic) =>
    topic.subtopics.some((lesson) => lesson.priority === "optional"),
  );
  assert.ok(mixed, "The focused curriculum includes optional lesson practice");
  const optional = mixed.subtopics.find(
    (lesson) => lesson.priority === "optional",
  )!;
  const required = mixed.subtopics.filter(
    (lesson) => lesson.priority === "core",
  );
  assert.ok(required.length > 0);
  for (const lesson of required) state.progress[lesson.id] = completed;
  const evidence = topicEvidenceId(mixed.id);
  if (evidence) state.progress[evidence] = completed;
  assert.equal(topicStatus(mixed.subtopics, state, mixed.id), "completed");
  assert.equal(state.progress[optional.id], undefined);
  assert.ok(lessonNeighbors(optional.id));
  assert.ok(
    requiredOrderedLessons.every(({ lesson }) => lesson.id !== optional.id),
  );
  state.progress[optional.id] = completed;
  assert.equal(
    progress(requiredSubtopicIndex, state).completed,
    required.length,
  );
  assert.deepEqual(stateSchema.parse(state), state);
});
test("weekly activity includes only real records in the local Monday-to-Sunday week", () => {
  const state = emptyState();
  state.sessions = [
    {
      id: crypto.randomUUID(),
      topicId: "0.1",
      minutes: 45,
      date: "2026-10-26",
      notes: "",
    },
    {
      id: crypto.randomUUID(),
      topicId: "0.1",
      minutes: 60,
      date: "2026-10-25",
      notes: "",
    },
  ];
  const week = weeklyActivity(state, new Date(2026, 10, 1, 12));
  assert.equal(week[0].date, "2026-10-26");
  assert.equal(week[6].date, "2026-11-01");
  assert.equal(
    week.reduce((n, d) => n + d.minutes, 0),
    45,
  );
});
test("exports round-trip progress, private notes, bookmarks and checklists", () => {
  const state = emptyState();
  state.notes["topic:0.1"] = "A useful note with Unicode: समझना";
  state.bookmarks = ["topic:0.1"];
  state.projectChecks["project-1.0"] = true;
  state.progress["0.1.1"] = {
    status: "completed",
    completedAt: "2026-11-01T05:00:00.000Z",
  };
  const text = JSON.stringify({
    version: 1,
    exportedAt: new Date().toISOString(),
    data: state,
  });
  assert.deepEqual(parseImport(text), state);
});
test("imports reject unknown IDs, malformed values, duplicates and excess privileges", () => {
  const bad = [
    {
      ...emptyState(),
      progress: {
        unknown: { status: "completed", completedAt: new Date().toISOString() },
      },
    },
    { ...emptyState(), settings: { ...emptyState().settings, dailyGoal: -1 } },
    { ...emptyState(), bookmarks: ["topic:0.1", "topic:0.1"] },
    { ...emptyState(), admin: true },
    { ...emptyState(), projectChecks: { "project-1.999": true } },
    {
      ...emptyState(),
      progress: { "0.1.1": { status: "completed", completedAt: null } },
    },
  ];
  for (const state of bad)
    assert.equal(stateSchema.safeParse(state).success, false);
  assert.throws(() => parseImport("{broken"));
  assert.throws(() => parseImport(" ".repeat(5_000_001)));
});
test("confirmed merging deduplicates sessions and preserves unrelated records", () => {
  const a = emptyState(),
    b = emptyState();
  const session = {
    id: crypto.randomUUID(),
    topicId: "0.1",
    minutes: 30,
    date: "2026-11-01",
    notes: "",
  };
  a.sessions = [session];
  b.sessions = [{ ...session, minutes: 45 }];
  a.notes["topic:0.1"] = "older";
  b.notes["topic:0.1"] = "newer";
  a.notes["topic:0.2"] = "keep";
  a.bookmarks = ["topic:0.1"];
  b.bookmarks = ["topic:0.1"];
  const merged = mergeStates(a, b);
  assert.equal(merged.sessions.length, 1);
  assert.equal(merged.sessions[0].minutes, 45);
  assert.equal(merged.notes["topic:0.2"], "keep");
  assert.equal(merged.notes["topic:0.1"], "newer");
  assert.deepEqual(merged.bookmarks, ["topic:0.1"]);
});
test("auth redirects reject external and backslash-based destinations", () => {
  for (const path of [
    "https://evil.example",
    "//evil.example",
    "/\\evil.example",
    "/foo\\bar",
    "/\n/evil.example",
    "/\t/evil.example",
    null,
  ])
    assert.equal(safeNextPath(path), "/dashboard");
  assert.equal(safeNextPath("/settings#study-goal"), "/settings#study-goal");
});
