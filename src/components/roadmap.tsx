"use client";
import Link from "next/link";
import { useEffect } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import {
  learningDepthLabels,
  learningStages,
  type LearningDepth,
} from "@/data/learning-path";
import {
  phaseIndex,
  topicIndex,
  topicStatus,
  progress,
  nextLearningStep,
} from "@/lib/progress";
import { useLearning } from "./learning-provider";
import { LiveProgress, Pill, Time } from "./ui";
export type PhaseSummary = (typeof phaseIndex)[number];
export type TopicSummary = PhaseSummary["topics"][number];

export function TopicCard({
  topic,
  number,
  compact = false,
}: {
  topic: TopicSummary;
  number?: number;
  compact?: boolean;
}) {
  const { state } = useLearning();
  const lessonItems =
    topic.priority === "core"
      ? topic.subtopics.filter((lesson) => lesson.priority === "core")
      : topic.subtopics;
  const status = topicStatus(lessonItems, state, topic.id);
  return (
    <article className={`topic-card ${compact ? "focused-topic-card" : ""}`}>
      <div className="topic-order">
        {status === "completed" ? (
          <CheckCircle2 size={19} />
        ) : number !== undefined ? (
          String(number).padStart(2, "0")
        ) : (
          <BookOpen size={19} />
        )}
      </div>
      <div className="topic-card-content">
        <div className="topic-card-top">
          <span className="tiny-text capitalize">
            {status.replaceAll("_", " ")}
          </span>
          <Pill tone="purple">
            {topic.learningDepth} ·{" "}
            {learningDepthLabels[topic.learningDepth as LearningDepth]}
          </Pill>
        </div>
        <h3>
          <Link href={"/learn/" + topic.slug}>{topic.title}</Link>
        </h3>
        {!compact && <p>{topic.description}</p>}
        <div className="topic-meta">
          <span>
            {lessonItems.length}{" "}
            {lessonItems.length === 1 ? "lesson" : "lessons"}
          </span>
          <span>·</span>
          <Time
            hours={
              lessonItems.reduce((total, lesson) => total + lesson.minutes, 0) /
              60
            }
          />
          <span>·</span>
          <span>
            {topic.resources.length
              ? `${topic.resources.length} resource`
              : "Resource Needed"}
          </span>
          {!compact && <span>· {topic.category}</span>}
        </div>
        <LiveProgress items={lessonItems} />
      </div>
      <Link
        className="topic-arrow"
        href={"/learn/" + topic.slug}
        aria-label={"Learn " + topic.title}
      >
        <ChevronRight size={21} />
      </Link>
    </article>
  );
}

const topicById = new Map(topicIndex.map((topic) => [topic.id, topic]));
type Stage = (typeof learningStages)[number];

function topicsFor(category: Stage["categories"][number]) {
  return category.topics.map(({ id }) => topicById.get(id)!);
}

function LearningStage({ stage, open }: { stage: Stage; open: boolean }) {
  const { state } = useLearning();
  const number = learningStages.indexOf(stage) + 1;
  const currentTopic = nextLearningStep(state)?.topic.id;
  const topics = stage.categories.flatMap(topicsFor);
  const result = progress(
    topics.flatMap((topic) =>
      topic.priority === "core"
        ? topic.subtopics.filter((lesson) => lesson.priority === "core")
        : topic.subtopics,
    ),
    state,
  );
  return (
    <details id={stage.id} className="focused-stage" open={open || undefined}>
      <summary>
        <span className="stage-number">{number}</span>
        <span className="stage-title">
          <strong>{stage.title}</strong>
          <small>
            {topics.length} topics · {result.completed}/{result.total} lessons
            complete
          </small>
        </span>
        <ChevronDown className="stage-chevron" size={21} />
      </summary>
      <div className="focused-stage-body">
        <p>{stage.purpose}</p>
        {number > 1 && (
          <p className="muted">
            Before this phase, complete {learningStages[number - 2].title}.
          </p>
        )}
        {stage.categories.map((category) => (
          <details
            key={category.title}
            className="focused-category"
            open={open && category.topics.some((t) => t.id === currentTopic)}
          >
            <summary>
              {category.title} · {category.topics.length} topics
            </summary>
            <div className="topic-list">
              {topicsFor(category).map((topic) => (
                <TopicCard
                  key={topic.id}
                  topic={topic}
                  number={topics.indexOf(topic) + 1}
                  compact
                />
              ))}
            </div>
          </details>
        ))}
      </div>
    </details>
  );
}

export function RoadmapExplorer() {
  const { state } = useLearning();
  const current = nextLearningStep(state);
  useEffect(() => {
    const revealStage = () => {
      const id = location.hash.slice(1);
      if (!learningStages.some((stage) => stage.id === id)) return;
      const element = document.getElementById(id);
      if (!(element instanceof HTMLDetailsElement)) return;
      element.open = true;
      element.scrollIntoView({ block: "start" });
    };
    const timer = setTimeout(revealStage, 60);
    window.addEventListener("hashchange", revealStage);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", revealStage);
    };
  }, []);
  return (
    <div className="focused-roadmap">
      {learningStages.map((stage) => (
        <LearningStage
          key={stage.id}
          stage={stage}
          open={stage.id === current?.topic.stageId}
        />
      ))}
      <Link
        className="text-link"
        href="/roadmap/production-security-mlops#job-ready-foundation"
      >
        Review your practical evidence <ChevronRight size={16} />
      </Link>
    </div>
  );
}
