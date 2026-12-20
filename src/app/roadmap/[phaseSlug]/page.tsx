import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  phases,
  phaseBySlug,
  topicById,
  phaseByNumber,
} from "@/data/curriculum";
import { legacyPhaseAliases } from "@/data/curriculum-legacy-links";
import { portfolioProjects, requiredProjectMilestones } from "@/data/projects";
import { learningStages } from "@/data/learning-path";
import { jobReadyCriteria } from "@/data/job-ready";
import { JobReadyCheckpoint } from "@/components/job-ready-checkpoint";
import { requiredTopicIndex } from "@/lib/progress";
import { TopicCard } from "@/components/roadmap";
import { PageHeading } from "@/components/ui";

// Source slugs remain valid entry points into the nine current phases.
const phaseDestinations = [
  "foundation",
  "python",
  "foundation",
  "backend",
  "data",
  "ml",
  "ml",
  "llm",
  "backend",
  "retrieval",
  "systems",
  "production",
  "llm",
  "production",
];
function destination(number: number) {
  return learningStages.find(
    (stage) => stage.id === phaseDestinations[number - 1],
  )!;
}
export function generateStaticParams() {
  return phases.map((p) => ({ phaseSlug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ phaseSlug: string }>;
}) {
  const p = phaseBySlug[(await params).phaseSlug];
  return { title: p ? destination(p.number).title : "Phase not found" };
}
export default async function PhasePage({
  params,
}: {
  params: Promise<{ phaseSlug: string }>;
}) {
  const { phaseSlug } = await params;
  const phase = phaseBySlug[phaseSlug];
  if (!phase) {
    const alias = legacyPhaseAliases[phaseSlug];
    if (alias) redirect("/roadmap/" + phaseByNumber[alias].slug);
    notFound();
  }
  const stage = destination(phase.number);
  const topics = requiredTopicIndex.filter(
    (topic) => topic.stageId === stage.id,
  );
  return (
    <>
      <Link href={"/roadmap#" + stage.id} className="back-link">
        Back to the roadmap
      </Link>
      <PageHeading title={stage.title} description={stage.purpose} />
      <div className="topic-list">
        {topics.map((topic, i) => (
          <TopicCard key={topic.id} topic={topic} number={i + 1} compact />
        ))}
      </div>
      {phase.number === 12 && (
        <JobReadyCheckpoint
          foundations={requiredTopicIndex}
          criteria={jobReadyCriteria.map(({ id, text, topicId }) => ({
            id,
            text,
            href: "/learn/" + topicById[topicId].slug,
          }))}
          projects={portfolioProjects.map((project) => ({
            id: project.id,
            title: project.title,
            href: "/projects/" + project.slug,
            milestoneIndices: requiredProjectMilestones(project).map(
              ({ index }) => index,
            ),
          }))}
        />
      )}
    </>
  );
}
