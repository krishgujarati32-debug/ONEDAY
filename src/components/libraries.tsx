"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Boxes, Braces, Search } from "lucide-react";
import { resources } from "@/data/resources";
import {
  portfolioProjects,
  projects,
  requiredProjectMilestones,
  type LearningProject,
} from "@/data/projects";
import legacyIndex from "@/data/legacy-index.json";
import legacyProjects from "@/data/projects-outline.json";
import { resources as previousResources } from "@/data/legacy-resources";
import { topicIndex, formatPercent } from "@/lib/progress";
import { useLearning } from "./learning-provider";
import {
  BookmarkButton,
  Empty,
  NotesEditor,
  PageHeading,
  Pill,
  ProgressBar,
} from "./ui";

const historicalProjectTitles: Record<string, string> = {
  ...Object.fromEntries(
    legacyProjects.map((p) => ["project-" + p.number, p.title]),
  ),
  "portfolio-rag-backend": "Production-Oriented LLM and RAG Backend",
  "portfolio-mcp-orchestration": "AI Orchestration and MCP Service",
};

const archivedTitles = new Map([
  ...legacyIndex.flatMap((phase) =>
    phase.topics.flatMap((topic) => [
      ["topic:" + topic.id, topic.title] as const,
      ...topic.subtopics.map(
        (lesson) => ["subtopic:" + lesson.id, lesson.title] as const,
      ),
    ]),
  ),
  ...Object.entries(historicalProjectTitles).map(
    ([id, title]) => ["project:" + id, title] as const,
  ),
  ...previousResources.map(
    (resource) => ["resource:" + resource.id, resource.title] as const,
  ),
]);

function ProjectCard({ project }: { project: LearningProject }) {
  const { state } = useLearning();
  const milestones = requiredProjectMilestones(project);
  const complete = milestones.filter(
    ({ index }) => state.projectChecks[`${project.id}.${index}`],
  ).length;
  const percent = (complete / milestones.length) * 100;

  return (
    <article className="build-card">
      <div className="build-card-visual">
        <span>{project.subtitle.toUpperCase()}</span>
        <div className="build-icon">
          {project.id === "portfolio-ccai" ? (
            <Braces size={42} strokeWidth={1.3} />
          ) : (
            <Boxes size={42} strokeWidth={1.3} />
          )}
        </div>
        <Pill tone="purple">{project.difficulty}</Pill>
      </div>
      <div className="build-card-body">
        <h2>
          <Link href={"/projects/" + project.slug}>{project.title}</Link>
        </h2>
        <p>{project.purpose}</p>
        <div className="tech-tags">
          {project.technologies.slice(0, 4).map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        <div className="build-progress">
          <div className="between">
            <span>
              {complete}/{milestones.length} milestones
            </span>
            <span>{formatPercent(percent)}</span>
          </div>
          <ProgressBar
            value={percent}
            label={project.title + " requirements"}
          />
        </div>
        <Link className="text-link" href={"/projects/" + project.slug}>
          Open the build plan <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}

export function ProjectLibrary() {
  const { state } = useLearning();
  const archivedChecks = Object.entries(state.projectChecks).filter(
    ([key]) => !portfolioProjects.some((p) => key.startsWith(p.id + ".")),
  );
  return (
    <>
      <PageHeading
        title="Build your portfolio"
        description="Four projects in learning order, from your first working model to a production-ready AI backend."
      />
      <div className="projects-grid">
        {portfolioProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {archivedChecks.length > 0 && (
        <details className="content-card top-space">
          <summary>Previous project checklist history</summary>
          <ul className="plain-list">
            {archivedChecks.map(([key, checked]) => {
              const [id, index] = key.split(".");
              const previous = projects.find((p) => p.id === id);
              const original = legacyProjects.find(
                (p) => "project-" + p.number === id,
              );
              return (
                <li key={key}>
                  {previous?.title ?? historicalProjectTitles[id] ?? id} ·{" "}
                  {previous?.requirements[Number(index)] ??
                    original?.requirements[Number(index)] ??
                    `Milestone ${Number(index) + 1}`}{" "}
                  · {checked ? "Completed" : "Unchecked"}
                </li>
              );
            })}
          </ul>
        </details>
      )}
    </>
  );
}
export function ProjectWorkspace({ project }: { project: LearningProject }) {
  const { state, ready, pending, mutate } = useLearning();
  const required = requiredProjectMilestones(project);
  const done = required.filter(
    ({ index }) => state.projectChecks[`${project.id}.${index}`],
  ).length;

  function checkbox(index: number, text: string) {
    const itemKey = `${project.id}.${index}`;
    return (
      <label
        key={itemKey}
        className={state.projectChecks[itemKey] ? "checked" : ""}
      >
        <input
          type="checkbox"
          checked={Boolean(state.projectChecks[itemKey])}
          disabled={!ready || pending}
          onChange={(event) => {
            const checked = event.currentTarget.checked;
            void mutate(
              (s) => ({
                ...s,
                projectChecks: { ...s.projectChecks, [itemKey]: checked },
              }),
              "Project checklist saved.",
            );
          }}
        />
        <span>{text}</span>
      </label>
    );
  }
  return (
    <>
      <section className="content-card">
        <div className="between">
          <h2>Your milestones</h2>
          <span className="muted">
            {done}/{required.length}
          </span>
        </div>
        <p>
          Check a requirement after you have built and verified it. This
          checklist tracks your self-assessment independently of curriculum
          lessons.
        </p>
        <ProgressBar
          value={(done / required.length) * 100}
          label="Project requirements"
        />
        <div className="project-checklist">
          {required.map(({ index, text }) => checkbox(index, text))}
        </div>
        {project.optionalRequirementIndices.some((index) =>
          Object.hasOwn(state.projectChecks, project.id + "." + index),
        ) && (
          <details className="top-space">
            <summary>Previous checklist records</summary>
            <div className="project-checklist">
              {project.optionalRequirementIndices
                .filter((index) =>
                  Object.hasOwn(state.projectChecks, project.id + "." + index),
                )
                .map((index) => checkbox(index, project.requirements[index]))}
            </div>
          </details>
        )}
      </section>
      <section className="content-card top-space">
        <NotesEditor
          itemKey={"project:" + project.id}
          label="Build journal & project notes"
        />
      </section>
    </>
  );
}
export function SavedLibrary() {
  const { state } = useLearning();
  const [tab, setTab] = useState("bookmarks"),
    [query, setQuery] = useState("");
  const records: {
    key: string;
    title: string;
    description: string;
    href?: string;
  }[] = [
    ...topicIndex.map((t) => ({
      key: "topic:" + t.id,
      title: t.title,
      description: t.category ? "Topic · " + t.category : "Previous topic",
      href: "/learn/" + t.slug,
    })),
    ...topicIndex.flatMap((t) =>
      t.subtopics.map((s) => ({
        key: "subtopic:" + s.id,
        title: s.title,
        description: "Lesson · " + t.title,
        href: "/learn/" + t.slug + "#" + s.id,
      })),
    ),
    ...projects.map((p) => ({
      key: "project:" + p.id,
      title: p.title,
      description: "Project",
      href: "/projects/" + p.slug,
    })),
    ...resources.map((r) => ({
      key: "resource:" + r.id,
      title: r.title,
      description: "Resource · " + r.provider,
      href: r.url,
    })),
  ];
  const activeKeys = new Set(records.map((record) => record.key));
  for (const key of new Set([
    ...state.bookmarks,
    ...Object.keys(state.notes),
  ])) {
    if (activeKeys.has(key)) continue;
    const [kind, id] = key.split(":");
    const previousResource =
      kind === "resource"
        ? previousResources.find(
            (item) => item.id === id && item.verificationStatus === "verified",
          )
        : undefined;
    records.push({
      key,
      title: archivedTitles.get(key) ?? id,
      description: "Archived " + (kind === "subtopic" ? "lesson" : kind),
      href: previousResource?.url,
    });
  }
  const list = records.filter(
    (r) =>
      (tab === "bookmarks"
        ? state.bookmarks.includes(r.key)
        : Boolean(state.notes[r.key]?.trim())) &&
      (
        r.title +
        " " +
        r.description +
        " " +
        (tab === "notes" ? state.notes[r.key] : "")
      )
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <>
      <PageHeading
        eyebrow="KEEP THE USEFUL THINGS CLOSE"
        title="A space for your future self."
        description="Your bookmarked lessons, resources and projects, alongside the notes you have written in your own words."
      />
      <div className="library-toolbar">
        <div className="view-tabs" role="tablist" aria-label="Saved content">
          <button
            role="tab"
            aria-selected={tab === "bookmarks"}
            onClick={() => setTab("bookmarks")}
          >
            Bookmarks<span>{state.bookmarks.length}</span>
          </button>
          <button
            role="tab"
            aria-selected={tab === "notes"}
            onClick={() => setTab("notes")}
          >
            My notes
            <span>
              {Object.values(state.notes).filter((x) => x.trim()).length}
            </span>
          </button>
        </div>
        <label className="search-field">
          <Search size={16} />
          <input
            aria-label="Search saved items"
            placeholder="Find something you saved…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      {list.length ? (
        <div className="saved-list">
          {list.map((r) => (
            <article className="saved-card" key={r.key}>
              <div>
                <span className="eyebrow">{r.description}</span>
                <h3>
                  {r.href ? (
                    <Link href={r.href}>
                      {r.title}
                      <ArrowUpRight size={16} />
                    </Link>
                  ) : (
                    r.title
                  )}
                </h3>
                {tab === "notes" &&
                  (r.href ? (
                    <p>{state.notes[r.key]}</p>
                  ) : (
                    <NotesEditor
                      key={r.key}
                      itemKey={r.key}
                      label="Archived personal notes"
                    />
                  ))}
              </div>
              {tab === "bookmarks" && <BookmarkButton itemKey={r.key} small />}
            </article>
          ))}
        </div>
      ) : (
        <Empty
          title={
            query
              ? "No saved items match"
              : "Your collection starts with a bookmark."
          }
          description={
            tab === "notes"
              ? "Write notes in any topic, lesson or project. They will be collected here."
              : "Save a useful concept or resource as you explore. Your future self will thank you."
          }
          href="/roadmap"
          label="Explore the roadmap"
        />
      )}
    </>
  );
}
