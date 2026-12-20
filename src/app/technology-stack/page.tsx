import { technologies, technologyGroups } from "@/data/technologies";
import { stackVerifiedAt } from "@/data/technology-releases";
import { TechnologyLibrary } from "./technology-library";
export const metadata = { title: "Technology stack" };
export default function Page() {
  const groups = technologyGroups
    .map((group) => ({
      ...group,
      cards: group.cards
        .filter((card) => card.status === "core")
        .map((card) => ({
          ...card,
          prerequisites: card.prerequisites.filter(
            (link) =>
              link.stageNumber > 0 &&
              link.stageNumber <= card.start.stageNumber,
          ),
          revisit: card.revisit.filter(
            (link) => link.stageNumber >= card.start.stageNumber,
          ),
        })),
    }))
    .filter((group) => group.cards.length);
  return (
    <>
      <TechnologyLibrary groups={groups} verifiedAt={stackVerifiedAt} />
      {technologies
        .filter((tool) => tool.status !== "core")
        .flatMap((tool) =>
          [tool.id, ...tool.anchors].map((id) => (
            <p key={id} id={id} className="historic-link content-card">
              Earlier reference ·{" "}
              <a
                className="text-link"
                href={tool.officialUrl}
                target="_blank"
                rel="noreferrer"
              >
                {tool.name}
              </a>
            </p>
          )),
        )}
    </>
  );
}
