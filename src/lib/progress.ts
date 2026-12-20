import index from "@/data/index.json";
import ids from "@/data/ids.json";
import { learningStages } from "@/data/learning-path";
import type { LearningState } from "./state";
export const phaseIndex = index;
export const topicIndex = index.flatMap((p) => p.topics);
export const subtopicIndex = topicIndex.flatMap((t) => t.subtopics);
const topicById = new Map(topicIndex.map((topic) => [topic.id, topic]));
const sourcePhaseByNumber = new Map(
  phaseIndex.map((phase) => [phase.number, phase]),
);
const stageTopics = learningStages.map((stage) =>
  stage.categories.flatMap((category) =>
    category.topics.map(({ id }) => {
      const topic = topicById.get(id);
      if (!topic) throw new Error(`Unknown learning path topic: ${id}`);
      return topic;
    }),
  ),
);
export const requiredTopicIndex = stageTopics.flatMap((topics) =>
  topics.filter((topic) => topic.priority === "core"),
);
export const requiredSubtopicIndex = requiredTopicIndex.flatMap((topic) =>
  topic.subtopics.filter((lesson) => lesson.priority === "core"),
);
export type TrackItem = { id: string; priority?: string };
export function progress(items: TrackItem[], state: LearningState) {
  const completed = items.filter(
    (s) => state.progress[s.id]?.status === "completed",
  ).length;
  const inProgress = items.filter(
    (s) => state.progress[s.id]?.status === "in_progress",
  ).length;
  const revision = items.filter(
    (s) => state.progress[s.id]?.status === "needs_revision",
  ).length;
  return {
    total: items.length,
    completed,
    inProgress,
    revision,
    remaining: items.length - completed,
    percent: items.length ? (completed / items.length) * 100 : 0,
  };
}
export function topicEvidenceId(id: string): string | undefined {
  return (ids.topicEvidence as Record<string, string>)[id];
}
export function topicStatus(
  items: TrackItem[],
  state: LearningState,
  topicId?: string,
) {
  const required = items.filter((item) => item.priority === "core");
  const p = progress(required.length ? required : items, state);
  const evidence = topicId ? topicEvidenceId(topicId) : undefined;
  const evidenceStatus = evidence
    ? state.progress[evidence]?.status
    : undefined;
  return p.completed === p.total &&
    p.total > 0 &&
    (!evidence || evidenceStatus === "completed")
    ? "completed"
    : p.revision || evidenceStatus === "needs_revision"
      ? "needs_revision"
      : p.inProgress ||
          p.completed ||
          evidenceStatus === "completed" ||
          evidenceStatus === "in_progress"
        ? "in_progress"
        : "not_started";
}
// The original source order is used by historical reference lookups and validators.
export const orderedLessons = phaseIndex.flatMap((phase) =>
  phase.topics.flatMap((topic, topicIndex) =>
    topic.subtopics.map((lesson, lessonIndex) => ({
      lesson,
      topic,
      phase,
      number: [phase.number, topicIndex + 1, lessonIndex + 1]
        .map((part) => String(part).padStart(2, "0"))
        .join("."),
      href: "/learn/" + topic.slug + "#" + lesson.id,
    })),
  ),
);
type IndexedTopic = (typeof topicIndex)[number];
type OrderedLesson = (typeof orderedLessons)[number];
function lessonsInStage(
  topics: IndexedTopic[],
  stageNumber: number,
  priority: string,
): OrderedLesson[] {
  return topics.flatMap((topic, topicPosition) =>
    topic.subtopics
      .filter((lesson) => lesson.priority === priority)
      .map((lesson, lessonPosition) => ({
        lesson,
        topic,
        phase: sourcePhaseByNumber.get(topic.phase)!,
        number: [stageNumber, topicPosition + 1, lessonPosition + 1]
          .map((part) => String(part).padStart(2, "0"))
          .join("."),
        href: "/learn/" + topic.slug + "#" + lesson.id,
      })),
  );
}
export const requiredOrderedLessons = stageTopics.flatMap((topics, index) =>
  lessonsInStage(
    topics.filter((topic) => topic.priority === "core"),
    index + 1,
    "core",
  ),
);
function buildNeighbors<T>(sequences: T[][], id: (item: T) => string) {
  return new Map(
    sequences.flatMap((sequence) =>
      sequence.map(
        (current, index) =>
          [
            id(current),
            {
              current,
              previous: sequence[index - 1],
              next: sequence[index + 1],
            },
          ] as const,
      ),
    ),
  );
}
const lessonNavigation = buildNeighbors(
  [
    requiredOrderedLessons,
    ...orderedLessons
      .filter((item) => item.lesson.priority !== "core")
      .map((item) => [item]),
  ],
  (item) => item.lesson.id,
);
const topicNavigation = buildNeighbors(
  [
    requiredTopicIndex,
    ...topicIndex
      .filter((topic) => topic.priority !== "core")
      .map((topic) => [topic]),
  ],
  (topic) => topic.id,
);

export function lessonNeighbors(id: string) {
  return lessonNavigation.get(id) ?? null;
}
export function topicNeighbors(id: string) {
  return topicNavigation.get(id) ?? null;
}
export function nextLesson(
  state: LearningState,
  sequence = requiredOrderedLessons,
) {
  return (
    sequence.find(
      ({ lesson }) => state.progress[lesson.id]?.status !== "completed",
    ) ?? null
  );
}
export function nextLearningStep(state: LearningState) {
  for (const [i, current] of requiredOrderedLessons.entries()) {
    if (state.progress[current.lesson.id]?.status !== "completed")
      return { ...current, kind: "lesson" as const };
    if (current.topic.id === requiredOrderedLessons[i + 1]?.topic.id) continue;
    const evidence = topicEvidenceId(current.topic.id);
    if (evidence && state.progress[evidence]?.status !== "completed") {
      return {
        ...current,
        kind: "practice" as const,
        href: "/learn/" + current.topic.slug + "#assignment",
      };
    }
  }
  return null;
}
export function recommend(state: LearningState) {
  return nextLearningStep(state)?.topic ?? null;
}
export function continueTopic(state: LearningState) {
  return recommend(state);
}
export function formatPercent(n: number) {
  return `${Number(n.toFixed(1))}%`;
}
export function weeklyActivity(state: LearningState, now = new Date()) {
  const day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  day.setDate(day.getDate() - ((day.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(day);
    d.setDate(d.getDate() + i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return {
      date: key,
      label: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
      minutes: state.sessions
        .filter((s) => s.date === key)
        .reduce((n, s) => n + s.minutes, 0),
      completed: Object.values(state.progress).filter(
        (s) =>
          s.completedAt &&
          new Date(s.completedAt).toLocaleDateString("en-CA") ===
            d.toLocaleDateString("en-CA"),
      ).length,
    };
  });
}
