import type { CSSProperties } from "react";
import Image from "next/image";
import { clientWebsites, projects, type Project } from "@/lib/content";
import { storyChapters } from "@/lib/story";

const chapter = storyChapters[3];

function PipelineDiagram({ accent }: { accent: string }) {
  const nodes = [
    { name: "Ingest", state: "PDF / scan / upload" },
    { name: "Extract", state: "Structured fields" },
    { name: "Validate", state: "Pydantic v2 schema" },
    { name: "Route", state: "Downstream workflow" },
  ];
  return (
    <div
      className="project-diagram"
      style={{ "--accent": accent } as CSSProperties}
      role="img"
      aria-label="DocuFlow pipeline diagram: ingest, extract, validate, and route structured document data."
    >
      <div className="project-diagram__head">
        <strong>DocuFlow / Pipeline</strong>
        <span>Python 3.11 · FastAPI</span>
      </div>
      <div className="pipeline">
        {nodes.map((node) => (
          <div className="pipeline__node" key={node.name}>
            <span className="pipeline__dot" />
            <span>{node.name}</span>
            <span className="pipeline__state">{node.state}</span>
          </div>
        ))}
      </div>
      <div className="code-snippet" aria-hidden="true">
        <span className="c">{"// validated document payload"}</span>
        <br />
        {"{ "}
        <span className="k">&quot;document_id&quot;</span>
        {": "}
        <span className="s">&quot;…&quot;</span>
        {", "}
        <span className="k">&quot;status&quot;</span>
        {": "}
        <span className="s">&quot;validated&quot;</span>
        {" }"}
      </div>
      <div className="project-diagram__foot">
        <span>Extraction → validation</span>
        <span>Typed contracts</span>
      </div>
    </div>
  );
}

function RubricDiagram({ accent }: { accent: string }) {
  const rows = [
    { criterion: "Technical depth", weight: "0.35", width: "100%" },
    { criterion: "Role alignment", weight: "0.25", width: "72%" },
    { criterion: "Evidence quality", weight: "0.25", width: "72%" },
    { criterion: "Communication", weight: "0.15", width: "44%" },
  ];
  return (
    <div
      className="project-diagram"
      style={{ "--accent": accent } as CSSProperties}
      role="img"
      aria-label="TalentMatch AI evaluation schema: weighted criteria for structured candidate assessment."
    >
      <div className="project-diagram__head">
        <strong>TalentMatch AI / Rubric</strong>
        <span>FastAPI · Pydantic v2</span>
      </div>
      <div className="rubric">
        {rows.map((row) => (
          <div className="rubric__row" key={row.criterion}>
            <span>{row.criterion}</span>
            <span className="rubric__bar">
              <i style={{ width: row.width }} />
            </span>
            <span className="rubric__weight">{row.weight}</span>
          </div>
        ))}
      </div>
      <div className="code-snippet" aria-hidden="true">
        <span className="c">{"// role-specific criterion"}</span>
        <br />
        {"{ "}
        <span className="k">&quot;criterion&quot;</span>
        {": "}
        <span className="s">&quot;technical_depth&quot;</span>
        {", "}
        <span className="k">&quot;evidence&quot;</span>
        {": ["}
        <span className="s">&quot;…&quot;</span>
        {"] }"}
      </div>
      <div className="project-diagram__foot">
        <span>Structured rubric</span>
        <span>Auditable scoring</span>
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.visual.kind === "image") {
    return (
      <div className="project__visual">
        <Image
          src={project.visual.src}
          alt={project.visual.alt}
          width={project.visual.width}
          height={project.visual.height}
          sizes="(max-width: 900px) 92vw, 640px"
          quality={75}
          loading="lazy"
        />
      </div>
    );
  }
  return (
    <div className="project__visual">
      {project.visual.variant === "pipeline" ? (
        <PipelineDiagram accent={project.accent} />
      ) : (
        <RubricDiagram accent={project.accent} />
      )}
    </div>
  );
}

export function WorkChapter() {
  return (
    <section
      id="work"
      data-chapter-index={chapter.index}
      className="chapter chapter--model-left"
      style={{ "--chapter-accent": chapter.state.color } as CSSProperties}
      aria-labelledby="work-title"
    >
      <div className="container chapter__inner">
        <div className="chapter__content">
          <p className="chapter-kicker" data-reveal>
            Chapter {chapter.state.index}
            <span> — {chapter.state.label}</span>
          </p>
          <h2 id="work-title" className="chapter-title" data-reveal>
            Six builds.
            <br />
            <em>One throughline.</em>
          </h2>
          <p className="chapter-lead" data-reveal>
            From cinematic 3D automotive storytelling to AI-powered backend
            pipelines — each project pairs strong systems thinking with careful,
            expressive execution.
          </p>

          <nav className="project-index" data-reveal aria-label="Jump to a project">
            <span className="eyebrow mono">Jump to a project</span>
            <ul>
              {projects.map((project) => (
                <li key={project.id}>
                  <a
                    href={`#project-${project.id}`}
                    style={
                      { "--chip-accent": project.accent } as CSSProperties
                    }
                  >
                    <span className="mono">{project.number}</span>
                    {project.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="projects">
            {projects.map((project, index) => (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="project"
                aria-labelledby={`project-${project.id}-title`}
                style={
                  { "--project-accent": project.accent } as CSSProperties
                }
                data-reveal
                data-reveal-delay={(index % 2) * 0.04}
              >
                <ProjectVisual project={project} />
                <div className="project__body">
                  <p className="project__number mono">
                    <span
                      aria-hidden="true"
                      style={{ background: project.accent }}
                    />
                    Project {project.number} / 06
                  </p>
                  <h3
                    id={`project-${project.id}-title`}
                    className="project__title"
                  >
                    {project.title}
                  </h3>
                  <p className="project__desc">{project.description}</p>
                  <div className="project__problem">
                    <span className="project__label mono">Problem</span>
                    <p>{project.problem}</p>
                  </div>
                  <div className="project__footer">
                    <div className="project__role">
                      <span className="mono">Role</span>
                      <strong>{project.role}</strong>
                    </div>
                    <div className="tags" aria-label="Technologies">
                      {project.technologies.map((technology) => (
                        <span className="tag" key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>
                    <a
                      className="text-link"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View live project <span aria-hidden="true">↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="chapter-foot" data-reveal>
            <p>
              Want proof in production? {clientWebsites.length} live client
              sites are one chapter down.
            </p>
            <a className="text-link" href="#clients">
              See live launches <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
