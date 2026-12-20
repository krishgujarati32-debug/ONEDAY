"use client";

import Link from "next/link";
import { useLearning } from "./learning-provider";
import { jobReadyEvidenceId } from "@/data/job-ready";
import { topicStatus, type TrackItem } from "@/lib/progress";

type Props = {
  foundations: { id: string; subtopics: TrackItem[] }[];
  criteria: { id: string; text: string; href: string }[];
  projects: {
    id: string;
    title: string;
    href: string;
    milestoneIndices: number[];
  }[];
};

export function JobReadyCheckpoint({ foundations, criteria, projects }: Props) {
  const { state, ready, pending, mode, setStatus } = useLearning();
  const skillsDone = criteria.filter(
    ({ id }) => state.progress[jobReadyEvidenceId(id)]?.status === "completed",
  ).length;
  const foundationsDone = foundations.filter(
    (topic) => topicStatus(topic.subtopics, state, topic.id) === "completed",
  ).length;
  const finishedProjects = projects.filter(({ id, milestoneIndices }) =>
    milestoneIndices.every((index) => state.projectChecks[id + "." + index]),
  );
  const complete =
    foundationsDone === foundations.length &&
    skillsDone === criteria.length &&
    finishedProjects.length >= 2;

  return (
    <section className="content-card" id="job-ready-foundation">
      <h2>Job-Ready Foundation Checkpoint</h2>
      <p>
        Review your foundation skills and professional AI systems practice.
        Demonstrate two working portfolio projects and record your evidence as a
        self-assessment.
      </p>
      <ul className="plain-list">
        <li>
          {foundationsDone}/{foundations.length} core foundation topics complete
        </li>
        <li>
          {skillsDone}/{criteria.length} skill demonstrations recorded
        </li>
        <li>
          {finishedProjects.length} portfolio projects with all milestones
          recorded · 2 required
        </li>
      </ul>
      <div className="project-checklist">
        {criteria.map(({ id, text, href }) => {
          const key = jobReadyEvidenceId(id);
          return (
            <div key={id}>
              <label
                className={
                  state.progress[key]?.status === "completed" ? "checked" : ""
                }
              >
                <input
                  type="checkbox"
                  checked={state.progress[key]?.status === "completed"}
                  disabled={
                    !ready || pending || mode === "guest" || mode === "error"
                  }
                  onChange={(event) =>
                    void setStatus(
                      key,
                      event.currentTarget.checked ? "completed" : "not_started",
                    )
                  }
                />
                <span>{text}</span>
              </label>
              <Link className="text-link" href={href}>
                Review related topic
              </Link>
            </div>
          );
        })}
      </div>
      <h3>Project demonstrations</h3>
      <div className="related-links">
        {projects.map(({ id, title, href }) => (
          <Link key={id} href={href}>
            {title}
          </Link>
        ))}
      </div>
      <p>
        {complete
          ? "Foundation checkpoint recorded."
          : "Complete the foundation topics, skill demonstrations and two project builds to record the checkpoint."}
      </p>
    </section>
  );
}
