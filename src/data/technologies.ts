import { phaseByNumber, topicById } from "./curriculum";
import type { TechnologyCategory } from "./technology-card-types";
import { foundationCategories } from "./technology-foundations";
import { modelCategories } from "./technology-models";
import { serviceCategories } from "./technology-services";
import { operationCategories } from "./technology-operations";
import { releases } from "./technology-releases";
import { learningStages, planById } from "./learning-path";

const categories: readonly TechnologyCategory[] = [
  ...foundationCategories,
  ...modelCategories,
  ...serviceCategories,
  ...operationCategories,
];

// The full catalog preserves old resource links. Only these tools are taught.
const primaryIds = new Set([
  "linux",
  "bash",
  "git",
  "python",
  "pytest",
  "docker-compose",
  "postgresql",

  "numpy",
  "pandas",
  "scikit-learn",
  "pytorch",
  "hugging-face",
  "fastapi",
  "pydantic",
  "openai-api",
  "gemini-api",

  "pgvector",
  "redis",
  "celery",
  "docker",
  "github-actions",
  "aws",
]);

function learningStatus(id: string) {
  return id === "kafka"
    ? ("advanced" as const)
    : primaryIds.has(id)
      ? ("core" as const)
      : ("supporting" as const);
}

function learningLink(id: string) {
  const topic = topicById[id];
  const required = topic?.subtopics.filter((item) => item.priority === "core");
  const lessons = required?.length ? required : topic?.subtopics;
  const lesson = lessons?.find((item) => item.workedExample) ?? lessons?.[0];
  const phase = topic && phaseByNumber[topic.phase];
  const stageNumber =
    learningStages.findIndex((stage) => stage.id === topic?.stageId) + 1;
  const stage = learningStages[stageNumber - 1];
  if (!topic || !lesson || !phase) {
    throw new Error("Technology catalog has an invalid learning topic: " + id);
  }
  return {
    phaseId: phase.id,
    phaseNumber: phase.number,
    phaseTitle: phase.title,
    phaseHref: "/roadmap/" + phase.slug,
    stageNumber,
    stageTitle: stage?.title ?? phase.shortTitle,
    stageHref: stage ? "/roadmap#" + stage.id : "/roadmap",
    topicId: topic.id,
    topicTitle: planById.get(id)?.title ?? topic.title,
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    href: "/learn/" + topic.slug + "#" + lesson.id,
  };
}

function monogram(name: string) {
  return name
    .split(/[\s-]+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export const technologyGroups = categories.map(([categoryId, label, rows]) => ({
  id: categoryId,
  label,
  cards: rows.map(
    (
      [
        id,
        name,
        ,
        depthLevel,
        topic,
        prerequisite,
        description,
        purpose,
        requiredDepth,
        firstTask,
        officialUrl,
        options,
      ],
      index,
    ) => ({
      id,
      name,
      categoryId,
      sequence: index + 1,
      status: learningStatus(id),
      depthLevel,
      description,
      purpose,
      requiredDepth,
      firstTask,
      officialUrl,
      release: releases[id],
      iconKey: monogram(name),
      start: learningLink(topic),
      prerequisites: prerequisite ? [learningLink(prerequisite)] : [],
      revisit: (options?.revisit ?? []).map(learningLink),
      practice: options?.practice ?? false,
      related: options?.related ?? [],
      names: options?.names ?? [],
      anchors: options?.anchors ?? [],
      supportingUrl: options?.supportingUrl,
      compatibility: options?.compatibility,
    }),
  ),
}));

export const technologies = technologyGroups.flatMap(
  (category) => category.cards,
);
export type StackTechnology = (typeof technologies)[number];
export const technologyByName = new Map(
  technologies.flatMap((card) =>
    [card.name, ...card.names].map((name) => [name, card] as const),
  ),
);
