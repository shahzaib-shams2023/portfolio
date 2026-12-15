import type { CSSProperties } from "react";
import { education, experiences } from "@/lib/content";
import { storyChapters } from "@/lib/story";

const chapter = storyChapters[6];

export function ExperienceChapter() {
  return (
    <section
      id="experience"
      data-chapter-index={chapter.index}
      className="chapter chapter--model-right"
      style={{ "--chapter-accent": chapter.state.color } as CSSProperties}
      aria-labelledby="experience-title"
    >
      <div className="container chapter__inner">
        <div className="chapter__content">
          <p className="chapter-kicker" data-reveal>
            Chapter {chapter.state.index}
            <span> — {chapter.state.label}</span>
          </p>
          <h2 id="experience-title" className="chapter-title" data-reveal>
            Built across stacks
            <br />
            <em>and teams.</em>
          </h2>
          <p className="chapter-lead" data-reveal>
            Six years of steady, compounding craft — shipping products, leading
            teams, and teaching the next wave of developers.
          </p>

          <ol className="timeline">
            {experiences.map((role, index) => (
              <li
                key={`${role.company}-${role.period}`}
                className="timeline__item"
                data-reveal
                data-reveal-delay={index * 0.04}
              >
                <div className="timeline__head">
                  <span className="timeline__period mono">{role.period}</span>
                  <span className="timeline__location mono">{role.location}</span>
                </div>
                <h3 className="timeline__role">{role.role}</h3>
                <p className="timeline__company">{role.company}</p>
                {role.responsibilities ? (
                  <ul className="timeline__list">
                    {role.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {role.tech ? (
                  <div className="tags" aria-label={`Technologies at ${role.company}`}>
                    {role.tech.map((technology) => (
                      <span className="tag" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>
                ) : null}
              </li>
            ))}
          </ol>

          <div className="education" data-reveal>
            <p className="eyebrow mono">Education</p>
            <div className="education__grid">
              {education.map((item) => (
                <div key={item.degree} className="education__item">
                  <span className="mono">{item.period}</span>
                  <strong>{item.degree}</strong>
                  <p>
                    {item.institution} · {item.location}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
