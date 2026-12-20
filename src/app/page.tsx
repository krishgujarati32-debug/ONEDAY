import Link from "next/link";
import { ArrowRight, BookOpen, Flag, Map } from "lucide-react";
import { learningStages } from "@/data/learning-path";
import { portfolioProjects } from "@/data/projects";

export default function Home() {
  return (
    <div className="home-page focused-home">
      <section className="content-card focused-home-hero">
        <span className="eyebrow">ONEDAY</span>
        <h1>Become an AI Systems Engineer</h1>
        <p>
          Start with Python and strong software foundations, then learn backend
          development, machine learning, LLM engineering and production systems.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/dashboard">
            Start or continue learning <ArrowRight size={17} />
          </Link>
          <Link className="button button-secondary" href="/roadmap">
            See the learning path <Map size={17} />
          </Link>
        </div>
      </section>

      <section className="home-section" id="career">
        <div className="section-heading compact">
          <div>
            <h2>Your learning path</h2>
            <p>
              Build software and backend engineering skills alongside the ML and
              LLM knowledge needed for reliable AI applications.
            </p>
          </div>
        </div>
        <div className="home-level-grid">
          {learningStages.map((stage, i) => (
            <Link
              className="content-card"
              key={stage.id}
              href={"/roadmap#" + stage.id}
            >
              <span className="eyebrow">Phase {i + 1}</span>
              <h3>{stage.title}</h3>
              <p>{stage.purpose}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section" id="how-it-works">
        <div className="section-heading compact">
          <div>
            <h2>Learn by building</h2>
            <p>
              Work through each topic, practise independently and use what you
              learn in four progressively more complete systems.
            </p>
          </div>
          <Link className="text-link" href="/projects">
            View projects <ArrowRight size={15} />
          </Link>
        </div>
        <div className="home-project-list content-card">
          {portfolioProjects.map((project, index) => (
            <Link
              href={`/projects/${project.slug}`}
              key={project.id}
              className="home-project-row"
            >
              <span className="phase-icon">
                <Flag size={20} />
              </span>
              <span>
                <small>Project {index + 1}</small>
                <strong>{project.title}</strong>
              </span>
              <ArrowRight size={18} />
            </Link>
          ))}
        </div>
        <p className="learning-method">
          <BookOpen size={17} /> Follow recommended resources, track lesson
          completion and record your practical evidence as you learn.
        </p>
      </section>
    </div>
  );
}
