import { PageHeading, Pill } from "@/components/ui";
import { RoadmapExplorer } from "@/components/roadmap";
import { learningStages } from "@/data/learning-path";
import { requiredTopicIndex, requiredSubtopicIndex } from "@/lib/progress";
import { Compass } from "lucide-react";
export const metadata = { title: "The complete roadmap" };
export default function Roadmap() {
  return (
    <>
      <PageHeading
        title="Learning roadmap"
        description="Start with Python and follow the phases in order. Open a category to see its topics and your progress."
        action={
          <Pill tone="purple">
            <Compass size={13} />
            {learningStages.length} phases · {requiredTopicIndex.length} topics
            · {requiredSubtopicIndex.length} lessons
          </Pill>
        }
      />
      <div
        className="roadmap-depth-key"
        aria-label="Learning depth definitions"
      >
        <span>
          <strong>L1</strong> Understand
        </span>
        <span>
          <strong>L2</strong> Implement
        </span>
        <span>
          <strong>L3</strong> Project Application
        </span>
      </div>
      <RoadmapExplorer />
    </>
  );
}
