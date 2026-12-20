import { resourceSearchText } from "@/lib/resource-learning";
import { NextRequest, NextResponse } from "next/server";
import { topicById } from "@/data/curriculum";
import { learningStages, plans } from "@/data/learning-path";
import { portfolioProjects } from "@/data/projects";
import { technologies } from "@/data/technologies";
import { resources } from "@/data/resources";
const topics = plans.map((plan) => ({
  ...topicById[plan.id],
  title: plan.title,
}));
const records = [
  ...learningStages.map((stage) => ({
    label: stage.title,
    type: "Phase",
    description: stage.purpose,
    href: "/roadmap#" + stage.id,
    priority: "core",
  })),
  ...topics.map((t) => ({
    label: t.title,
    type: "Topic",
    description: t.explanation,
    href: "/learn/" + t.slug,
    priority: t.priority,
  })),
  ...topics.flatMap((t) =>
    t.subtopics
      .filter((lesson) => lesson.priority === "core")
      .map((s) => ({
        label: s.title,
        type: "Lesson",
        description: t.title + " · " + s.explanation,
        href: "/learn/" + t.slug + "#" + s.id,
        priority: s.priority,
      })),
  ),
  ...portfolioProjects.map((p) => ({
    label: p.title,
    type: "Project",
    description: p.purpose,
    href: "/projects/" + p.slug,
    priority: "core",
  })),
  ...technologies
    .filter((t) => t.status === "core")
    .map((t) => ({
      label: t.name,
      type: "Technology",
      description: t.description,
      href: "/technology-stack#" + t.id,
      searchText: t.names.join(" "),
      priority: t.status,
    })),
  ...resources
    .filter((r) => r.priority === "core")
    .map((r) => ({
      label: r.title,
      type: "Resource",
      description: r.provider + " · " + r.description,
      href: "/resources#" + r.id,
      searchText: resourceSearchText(r),
      priority: r.priority,
    })),
];
export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "")
    .trim()
    .toLowerCase()
    .slice(0, 100);
  if (!q)
    return NextResponse.json({
      results: records
        .filter((r) => r.type === "Phase" && r.priority === "core")
        .slice(0, 6),
    });
  const words = q.split(/\s+/);
  const results = records
    .filter((r) =>
      words.every((w) =>
        (
          r.label +
          " " +
          r.description +
          " " +
          ("searchText" in r ? r.searchText : "")
        )
          .toLowerCase()
          .includes(w),
      ),
    )
    .sort(
      (a, b) =>
        Number(b.label.toLowerCase().includes(q)) -
          Number(a.label.toLowerCase().includes(q)) ||
        Number(b.priority === "core") - Number(a.priority === "core"),
    )
    .slice(0, 40);
  return NextResponse.json({
    results: results.map(({ label, type, description, href }) => ({
      label,
      type,
      description,
      href,
    })),
  });
}
