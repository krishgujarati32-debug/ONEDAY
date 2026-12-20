import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Clock3, Flag } from "lucide-react";
import {
  topics,
  topicBySlug,
  topicById,
  v5TopicRedirects,
} from "@/data/curriculum";
import {
  learningDepthLabels,
  planById,
  learningStages,
} from "@/data/learning-path";
import { legacyTopicSlugs } from "@/data/curriculum-legacy-links";
import { portfolioProjects } from "@/data/projects";
import { topicNeighbors } from "@/lib/progress";
import { BookmarkButton, PageHeading, Pill } from "@/components/ui";
import { LessonRoom } from "@/components/lesson-room";
export function generateStaticParams() {
  return topics.map((t) => ({ topicSlug: t.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ topicSlug: string }>;
}) {
  const t = topicBySlug[(await params).topicSlug];
  return {
    title: planById.get(t?.id)?.title ?? t?.title ?? "Topic not found",
    description: t?.explanation,
  };
}
export default async function TopicPage({
  params,
}: {
  params: Promise<{ topicSlug: string }>;
}) {
  const { topicSlug } = await params;
  const source = topicBySlug[topicSlug];
  const plan = planById.get(source?.id);
  const topic = plan ? { ...source, title: plan.title } : source;
  if (!topic) {
    if (Object.hasOwn(v5TopicRedirects, topicSlug))
      redirect("/learn/" + v5TopicRedirects[topicSlug]);
    if (legacyTopicSlugs.has(topicSlug)) redirect("/roadmap");
    notFound();
  }
  const stage = learningStages.find((entry) => entry.id === topic.stageId);
  const stageNumber = stage ? learningStages.indexOf(stage) + 1 : undefined;
  const { previous: prev, next } = topicNeighbors(topic.id) ?? {};
  const requiredLessons =
    topic.priority === "core"
      ? topic.subtopics.filter((lesson) => lesson.priority === "core")
      : topic.subtopics;
  const relevantProjects = portfolioProjects.filter((project) =>
    project.learningStageId
      ? project.learningStageId === topic.stageId
      : project.phases.includes(topic.phase),
  );
  return (
    <>
      <Link
        className="back-link"
        href={stage ? `/roadmap#${stage.id}` : "/roadmap"}
      >
        <ArrowLeft size={14} />
        {stage ? `Phase ${stageNumber} · ${stage.title}` : "Learning roadmap"}
      </Link>
      <PageHeading
        eyebrow={stage ? undefined : "Saved learning history"}
        title={topic.title}
        description={topic.category ?? ""}
        action={<BookmarkButton itemKey={"topic:" + topic.id} />}
      />
      <div className="topic-page-meta">
        {topic.learningDepth && (
          <Pill tone="purple">
            {topic.learningDepth} · {learningDepthLabels[topic.learningDepth]}
          </Pill>
        )}
        <span>
          <Clock3 size={14} />
          {Number(
            (
              requiredLessons.reduce(
                (total, lesson) => total + lesson.minutes,
                0,
              ) / 60
            ).toFixed(1),
          )}
          h suggested study
        </span>
        <span>
          <BookOpen size={14} />
          {requiredLessons.length} lessons
        </span>
        <span>
          <Flag size={14} />
          {requiredLessons.length + 1} practical tasks
        </span>
      </div>
      <div className="prerequisite-banner">
        <strong>{stage ? "Prerequisites" : "Earlier curriculum"}</strong>
        {stage && !topic.prerequisites.length && (
          <span>Start here. No prior topics required.</span>
        )}
        {topic.prerequisites.map((id) => (
          <Link href={"/learn/" + topicById[id].slug} key={id}>
            {planById.get(id)?.title ?? topicById[id].title}
            <ArrowRight size={13} />
          </Link>
        ))}
      </div>
      {topic.mergedInto && (
        <div className="prerequisite-banner">
          <strong>Related core topic</strong>
          <Link href={`/learn/${topicById[topic.mergedInto].slug}`}>
            {topicById[topic.mergedInto].title}
            <ArrowRight size={13} />
          </Link>
          <small>
            These lessons remain available for review and saved progress.
          </small>
        </div>
      )}
      <LessonRoom topic={topic} />
      {relevantProjects.length > 0 && (
        <section className="content-card top-space">
          <h3>Build with these skills</h3>
          <div className="related-links">
            {relevantProjects.slice(0, 3).map((p) => (
              <Link href={"/projects/" + p.slug} key={p.id}>
                <Flag size={17} />
                <span>{p.title}</span>
                <ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </section>
      )}
      <nav className="prev-next" aria-label="Topic navigation">
        {prev ? (
          <Link href={"/learn/" + prev.slug}>
            <ArrowLeft size={17} />
            <span>
              <small>PREVIOUS TOPIC</small>
              {prev.title}
            </span>
          </Link>
        ) : (
          <Link href="/roadmap">Back to the roadmap</Link>
        )}
        {next ? (
          <Link href={"/learn/" + next.slug}>
            <span>
              <small>NEXT TOPIC</small>
              {next.title}
            </span>
            <ArrowRight size={17} />
          </Link>
        ) : (
          <Link href={topic.priority === "core" ? "/projects" : "/roadmap"}>
            {topic.priority === "core"
              ? "Review portfolio projects"
              : "Return to the learning path"}
            <ArrowRight size={17} />
          </Link>
        )}
      </nav>
    </>
  );
}
