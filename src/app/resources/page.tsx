import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { resources } from "@/data/resources";
import { resources as previousResources } from "@/data/legacy-resources";
import { plans } from "@/data/learning-path";
import { topicById } from "@/data/curriculum";
import { BookmarkButton, PageHeading, Pill } from "@/components/ui";
import type { Resource } from "@/lib/types";

const publishedIds = new Set(resources.map((source) => source.id));
const publishedUrls = new Set(resources.map((source) => source.url));
const archivedResources = previousResources.filter(
  (source) => !publishedIds.has(source.id) && !publishedUrls.has(source.url),
);

function ReferenceList({
  sources,
  archived = false,
}: {
  sources: Resource[];
  archived?: boolean;
}) {
  return (
    <ul className="plain-list">
      {sources.map((source) => (
        <li
          id={source.id}
          key={source.id}
          className={
            archived ? "reference-entry historic-link" : "reference-entry"
          }
        >
          <div className="between">
            <a
              className="text-link"
              href={source.url}
              target="_blank"
              rel="noreferrer"
            >
              <strong>{source.title}</strong> <ArrowUpRight size={14} />
            </a>
            <BookmarkButton itemKey={"resource:" + source.id} small />
          </div>
          <p>{source.description}</p>
          {!archived ? (
            <div className="resource-topic-links">
              {plans
                .filter((plan) => plan.resource === source.id)
                .slice(0, 1)
                .map(({ id, title }) => (
                  <Link
                    className="text-link"
                    href={"/learn/" + topicById[id].slug + "#resources"}
                    key={id}
                  >
                    Start with {title}
                  </Link>
                ))}
            </div>
          ) : (
            <Pill
              tone={
                source.verificationStatus === "verified" ? "neutral" : "amber"
              }
            >
              {source.verificationStatus === "verified"
                ? "Earlier reference"
                : "Link needs review"}
            </Pill>
          )}
        </li>
      ))}
    </ul>
  );
}

export const metadata = { title: "Curriculum references" };
export default function ReferencesPage() {
  return (
    <>
      <PageHeading
        title="Curriculum references"
        description="Find resources for your learning path, open the original material, and save references to review later."
      />
      <section className="content-card">
        <h2>Recommended learning resources</h2>
        <ReferenceList
          sources={resources.filter((source) => source.priority === "core")}
        />
      </section>
      <ReferenceList
        sources={[
          ...resources.filter((source) => source.priority !== "core"),
          ...archivedResources,
        ]}
        archived
      />
    </>
  );
}
