import type { CSSProperties } from "react";
import { identity } from "@/lib/content";
import { storyChapters } from "@/lib/story";

const chapter = storyChapters[1];

export function AboutChapter() {
  return (
    <section
      id="about"
      data-chapter-index={chapter.index}
      className="chapter chapter--model-left"
      style={{ "--chapter-accent": chapter.state.color } as CSSProperties}
      aria-labelledby="about-title"
    >
      <div className="container chapter__inner">
        <div className="chapter__content">
          <p className="chapter-kicker" data-reveal>
            Chapter {chapter.state.index}
            <span> — {chapter.state.label}</span>
          </p>
          <h2 id="about-title" className="chapter-title" data-reveal>
            Full-stack depth.
            <br />
            <em>Editorial instinct.</em>
          </h2>
          <p className="chapter-lead" data-reveal>
            {identity.philosophy}
          </p>
          <p className="about-bio" data-reveal>
            {identity.bio}
          </p>

          <div className="about-facts" data-reveal>
            <div>
              <span className="mono">Based in</span>
              <strong>{identity.location}</strong>
            </div>
            <div>
              <span className="mono">Experience</span>
              <strong>{identity.experience}</strong>
            </div>
            <div>
              <span className="mono">Focus</span>
              <strong>Full-stack · 3D · Leadership</strong>
            </div>
          </div>

          <dl className="about-stats">
            {identity.highlightStats.map((stat, index) => (
              <div
                key={stat.label}
                data-reveal
                data-reveal-delay={index * 0.06}
              >
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="about-areas" data-reveal>
            <p className="eyebrow mono">Core areas</p>
            <ul>
              {identity.coreAreas.map((area) => (
                <li key={area}>
                  <i aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
