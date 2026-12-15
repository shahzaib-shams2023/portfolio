import type { CSSProperties } from "react";
import { clientWebsites, identity, marqueeItems } from "@/lib/content";
import { storyChapters } from "@/lib/story";

const chapter = storyChapters[0];

export function HeroChapter() {
  return (
    <section
      id="top"
      data-chapter-index={chapter.index}
      className="chapter chapter--hero chapter--model-right"
      style={{ "--chapter-accent": chapter.state.color } as CSSProperties}
      aria-labelledby="hero-title"
    >
      <div className="container chapter__inner">
        <div className="chapter__content hero-copy">
          <p className="chapter-kicker" data-reveal>
            Chapter {chapter.state.index}
            <span> — {chapter.state.label}</span>
          </p>
          <h1
            id="hero-title"
            className="hero-title"
            data-reveal
            data-reveal-delay="0.05"
          >
            <span>Shahzaib</span>
            <span>
              Shams<i className="hero-title__dot">.</i>
            </span>
          </h1>
          <p className="hero-role" data-reveal data-reveal-delay="0.1">
            {identity.role}
          </p>
          <p className="hero-status" data-reveal data-reveal-delay="0.12">
            <i aria-hidden="true" />
            Open for new collaborations
          </p>
          <p className="chapter-lead" data-reveal data-reveal-delay="0.15">
            Scalable systems, built with <em>interactive craft</em>.
          </p>
          <p className="hero-intro" data-reveal data-reveal-delay="0.2">
            {identity.positioning} Based in {identity.location}.
          </p>
          <div className="hero-actions" data-reveal data-reveal-delay="0.25">
            <a className="btn" href="#work">
              See the work <span className="btn__arrow">↗</span>
            </a>
            <a className="btn btn--ghost" href="#contact">
              Start a conversation
            </a>
          </div>
          <p className="hero-meta mono" data-reveal data-reveal-delay="0.3">
            <span>{identity.experience} experience</span>
            <span>{identity.location}</span>
            <span>{clientWebsites.length} live client sites</span>
          </p>
        </div>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`}>
              {item}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll to chapter 02">
        <span className="mono">Scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
