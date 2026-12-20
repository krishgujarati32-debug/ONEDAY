"use client";
import { BookmarkButton } from "./ui";
import { planById } from "@/data/learning-path";
import { resources, resourceById } from "@/data/resources";
import { topicResourceGroups } from "@/lib/resource-learning";
import { ResourceCard } from "./resource-card";
export function TopicResourcePanel({ topicId }: { topicId: string }) {
  const plan = planById.get(topicId);
  if (plan) {
    const source = resourceById[plan.resource];
    if (!source || source.verificationStatus !== "verified")
      return <p className="content-card">Resource Needed</p>;
    const visit = source.learningMoments.find(
      (moment) => moment.topicId === topicId,
    );
    return (
      <article className="content-card">
        <div className="between">
          <a
            className="text-link"
            href={source.url}
            target="_blank"
            rel="noreferrer"
          >
            {source.title} ↗
          </a>
          <BookmarkButton itemKey={"resource:" + source.id} small />
        </div>
        <p>{visit?.focusSections.join(" · ") ?? source.description}</p>
        {visit && (
          <details>
            <summary>Reading exercise</summary>
            <p>{visit.practicalTask}</p>
            <p>{visit.completionCriteria.join(" ")}</p>
          </details>
        )}
      </article>
    );
  }
  const groups = topicResourceGroups(resources, topicId);
  const verified = groups.some(([, entries]) =>
    entries.some(({ resource }) => resource.verificationStatus === "verified"),
  );
  return (
    <>
      {!verified && (
        <p className="content-card">
          Resource Needed · A verified learning resource has yet to be added for
          this topic.
        </p>
      )}
      {groups.map(([label, entries]) => (
        <section className="resource-topic-group" key={label}>
          <h3>{label}</h3>
          {label === "Read later" && (
            <p className="muted">
              These related guides become useful at the phase and prerequisites
              shown below. Keep them as references until then.
            </p>
          )}
          <div className="resources-grid compact-grid">
            {entries.map(({ resource, moments }) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                moments={moments}
                showUpcoming
              />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
