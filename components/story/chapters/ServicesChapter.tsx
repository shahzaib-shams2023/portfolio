import type { CSSProperties } from "react";
import { services } from "@/lib/content";
import { storyChapters } from "@/lib/story";
import { Swatches } from "@/components/Swatches";

const chapter = storyChapters[7];

export function ServicesChapter() {
  return (
    <section
      id="services"
      data-chapter-index={chapter.index}
      className="chapter chapter--model-left"
      style={{ "--chapter-accent": chapter.state.color } as CSSProperties}
      aria-labelledby="services-title"
    >
      <div className="container chapter__inner">
        <div className="chapter__content">
          <p className="chapter-kicker" data-reveal>
            Chapter {chapter.state.index}
            <span> — {chapter.state.label}</span>
          </p>
          <h2 id="services-title" className="chapter-title" data-reveal>
            From interface
            <br />
            <em>to infrastructure.</em>
          </h2>
          <p className="chapter-lead" data-reveal>
            Four ways I plug into a team — moving from the first pixel all the
            way to production infrastructure, in the same rhythm.
          </p>

          <div className="service-list">
            {services.map((service, index) => (
              <article
                key={service.number}
                className="service"
                style={
                  { "--service-accent": service.color } as CSSProperties
                }
                data-reveal
                data-reveal-delay={index * 0.04}
              >
                <div className="service__head">
                  <span className="service__number mono">
                    {service.number}
                  </span>
                  <h3 className="service__title">{service.title}</h3>
                </div>
                {service.description ? (
                  <p className="service__desc">{service.description}</p>
                ) : null}
                <ul className="service__capabilities">
                  {service.capabilities.map((capability) => (
                    <li key={capability}>
                      <i aria-hidden="true" />
                      {capability}
                    </li>
                  ))}
                </ul>
                <div className="tags" aria-label="Technologies">
                  {service.technologies.map((technology) => (
                    <span className="tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="chapter-foot" data-reveal>
            <p>
              Need a blend of these? Most engagements combine two or three.
            </p>
            <Swatches />
          </div>
        </div>
      </div>
    </section>
  );
}
