"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Clock3, Plus } from "lucide-react";
import { learningStages } from "@/data/learning-path";
import { portfolioProjects, requiredProjectMilestones } from "@/data/projects";
import { personalSessionTopic } from "@/lib/planner-archive";
import { useLearning } from "./learning-provider";
import {
  formatPercent,
  nextLearningStep,
  progress,
  requiredOrderedLessons,
  requiredSubtopicIndex,
  requiredTopicIndex,
  topicIndex,
  topicStatus,
  weeklyActivity,
} from "@/lib/progress";
import { Modal, ProgressBar } from "./ui";

function today() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function sessionId() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function Dashboard() {
  const { state, ready, pending, mode, mutate } = useLearning();
  const [logOpen, setLogOpen] = useState(false);
  if (!ready)
    return (
      <section className="content-card" aria-busy="true">
        <h1>Your dashboard</h1>
        <p>Loading your progress…</p>
      </section>
    );
  const current = nextLearningStep(state);
  const stagePosition = learningStages.findIndex(
    (stage) => stage.id === current?.topic.stageId,
  );
  const stage = learningStages[stagePosition];
  const overall = progress(requiredSubtopicIndex, state);
  const completedTopics = requiredTopicIndex.filter(
    (topic) => topicStatus(topic.subtopics, state, topic.id) === "completed",
  ).length;
  const weekMinutes = weeklyActivity(state).reduce(
    (total, day) => total + day.minutes,
    0,
  );
  const latest = [...state.sessions]
    .reverse()
    .sort((a, b) => b.date.localeCompare(a.date))[0];
  const recent = requiredOrderedLessons
    .filter(({ lesson }) => state.progress[lesson.id]?.completedAt)
    .sort(
      (a, b) =>
        Date.parse(state.progress[b.lesson.id].completedAt!) -
        Date.parse(state.progress[a.lesson.id].completedAt!),
    )
    .slice(0, 3);
  const recentTopic = topicIndex.find((topic) => topic.id === state.lastTopic);
  const sessionTopics = [
    ...new Map(
      [current?.topic, recentTopic]
        .filter((topic) => topic !== undefined)
        .map((topic) => [topic.id, topic]),
    ).values(),
  ];
  const project = portfolioProjects.find(
    (item) =>
      (!stage ||
        learningStages.findIndex(
          (entry) => entry.id === item.learningStageId,
        ) <= stagePosition) &&
      requiredProjectMilestones(item).some(
        ({ index }) => !state.projectChecks[item.id + "." + index],
      ),
  );
  const milestone =
    project &&
    requiredProjectMilestones(project).find(
      ({ index }) => !state.projectChecks[project.id + "." + index],
    );

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <h1>
            {state.settings.name
              ? "Welcome back, " + state.settings.name.split(" ")[0]
              : "Your learning dashboard"}
          </h1>
          <p>Follow your learning path from Python to production AI systems.</p>
        </div>
        <Link className="button button-secondary" href="/roadmap">
          View roadmap <ArrowRight size={16} />
        </Link>
      </div>

      <div className="focused-dashboard">
        <section className="content-card current-learning">
          <span className="eyebrow">YOUR NEXT STEP</span>
          {current && stage ? (
            <>
              <p className="current-stage">
                Phase {stagePosition + 1} · {stage.title}
              </p>
              <h2>
                {current.kind === "practice"
                  ? "Complete topic practice"
                  : current.lesson.title}
              </h2>
              <p>
                {current.topic.category} · {current.topic.title}
              </p>
              {current.kind === "lesson" && (
                <p className="current-lesson-meta">
                  <Clock3 size={15} /> {current.lesson.minutes} min · Lesson{" "}
                  {current.number}
                </p>
              )}
              <Link href={current.href} className="button button-primary">
                {current.kind === "practice"
                  ? "Open practice"
                  : "Continue learning"}{" "}
                <ArrowRight size={17} />
              </Link>
            </>
          ) : (
            <>
              <h2>Main learning path complete</h2>
              <p>Review your portfolio and revisit completed work.</p>
              <Link href="/projects" className="button button-primary">
                Review projects <ArrowRight size={17} />
              </Link>
            </>
          )}
        </section>
        <section className="content-card focused-progress">
          <h2>Learning progress</h2>
          <strong className="progress-figure">
            {formatPercent(overall.percent)}
          </strong>
          <ProgressBar value={overall.percent} label="Lesson completion" />
          <dl className="dashboard-metrics">
            <div>
              <dt>Topics complete</dt>
              <dd>
                {completedTopics} <span>/ {requiredTopicIndex.length}</span>
              </dd>
            </div>
            <div>
              <dt>Lessons complete</dt>
              <dd>
                {overall.completed} <span>/ {overall.total}</span>
              </dd>
            </div>
          </dl>
        </section>
        <section className="content-card dashboard-activity">
          <div className="between">
            <h2>Study activity</h2>
            <button
              type="button"
              className="button button-secondary button-small"
              disabled={pending || mode === "error" || mode === "guest"}
              onClick={() => setLogOpen(true)}
            >
              <Plus size={15} /> Log study
            </button>
          </div>
          <p>
            <strong>{weekMinutes} minutes</strong> studied this week
          </p>
          {latest ? (
            <p>
              Last session · {latest.date} · {latest.minutes} min
            </p>
          ) : (
            <p>No study sessions recorded yet.</p>
          )}
          {recent.length > 0 && (
            <>
              <h3>Recently completed</h3>
              <ul className="plain-list">
                {recent.map(({ lesson, href }) => (
                  <li key={lesson.id}>
                    <Link className="text-link" href={href}>
                      {lesson.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <Link className="text-link" href="/settings#sessions">
            Study history <ArrowRight size={14} />
          </Link>
        </section>
        <section className="content-card dashboard-next-project">
          <h2>Portfolio</h2>
          {project && milestone ? (
            <>
              <h3>{project.title}</h3>
              <p>{milestone.text}</p>
              <Link className="text-link" href={`/projects/${project.slug}`}>
                Open project <ArrowRight size={14} />
              </Link>
            </>
          ) : (
            <>
              <p>
                {stage
                  ? "Keep building your foundations before your next portfolio project."
                  : "Review your four portfolio projects and practice evidence."}
              </p>
              <Link className="text-link" href="/projects">
                Explore the project sequence <ArrowRight size={14} />
              </Link>
            </>
          )}
        </section>
      </div>
      <Modal
        open={logOpen}
        onClose={() => setLogOpen(false)}
        title="Log a study session"
      >
        <form
          className="study-session-form"
          onSubmit={async (event) => {
            event.preventDefault();
            const values = new FormData(event.currentTarget);
            const session = {
              id: sessionId(),
              topicId: String(values.get("topic")),
              date: String(values.get("date")),
              minutes: Number(values.get("minutes")),
              notes: String(values.get("notes")),
            };
            const saved = await mutate(
              (previous) => ({
                ...previous,
                sessions: [...previous.sessions, session],
              }),
              "Study session recorded.",
            );
            if (saved) setLogOpen(false);
          }}
        >
          <label>
            Study topic
            <select
              name="topic"
              defaultValue={sessionTopics[0]?.id ?? personalSessionTopic}
            >
              {sessionTopics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.title}
                </option>
              ))}
              <option value={personalSessionTopic}>Personal study</option>
            </select>
          </label>
          <label>
            Date{" "}
            <input type="date" name="date" required defaultValue={today()} />
          </label>
          <label>
            Minutes{" "}
            <input
              type="number"
              name="minutes"
              min={1}
              max={1440}
              defaultValue={state.settings.dailyGoal}
              required
            />
          </label>
          <label>
            Notes (optional) <textarea name="notes" rows={3} maxLength={2000} />
          </label>
          <button
            type="submit"
            className="button button-primary"
            disabled={pending}
          >
            Save session
          </button>
        </form>
      </Modal>
    </>
  );
}
