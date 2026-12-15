"use client";

import { useState, type CSSProperties } from "react";
import { skillCategories } from "@/lib/content";
import { storyChapters } from "@/lib/story";

const chapter = storyChapters[2];

export function ExpertiseChapter() {
  const [openId, setOpenId] = useState(skillCategories[0].id);

  return (
    <section
      id="expertise"
      data-chapter-index={chapter.index}
      className="chapter chapter--model-right"
      style={{ "--chapter-accent": chapter.state.color } as CSSProperties}
      aria-labelledby="expertise-title"
    >
      <div className="container chapter__inner">
        <div className="chapter__content">
          <p className="chapter-kicker" data-reveal>
            Chapter {chapter.state.index}
            <span> — {chapter.state.label}</span>
          </p>
          <h2 id="expertise-title" className="chapter-title" data-reveal>
            A polyglot toolkit,
            <br />
            <em>deliberately organized.</em>
          </h2>
          <p className="chapter-lead" data-reveal>
            Seven disciplines that move from the first pixel to production
            infrastructure. Open a row to see the working set.
          </p>

          <div className="skill-index" data-reveal>
            {skillCategories.map((category) => {
              const isOpen = category.id === openId;
              const panelId = `skills-${category.id}`;
              const buttonId = `category-${category.id}`;
              return (
                <div
                  key={category.id}
                  className={`skill-group ${isOpen ? "is-open" : ""}`}
                  style={
                    { "--group-accent": category.color } as CSSProperties
                  }
                >
                  <button
                    type="button"
                    id={buttonId}
                    className="skill-group__toggle"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenId((current) =>
                        current === category.id ? "" : category.id,
                      )
                    }
                  >
                    <span className="skill-group__index mono">
                      {category.index}
                    </span>
                    <span className="skill-group__name">{category.name}</span>
                    <span className="skill-group__count mono">
                      {category.skills.length}
                    </span>
                    <span className="skill-group__icon" aria-hidden="true">
                      {isOpen ? "–" : "+"}
                    </span>
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="skill-group__panel"
                    hidden={!isOpen}
                  >
                    <p className="skill-group__tagline">{category.tagline}</p>
                    <ul className="skill-chips">
                      {category.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
