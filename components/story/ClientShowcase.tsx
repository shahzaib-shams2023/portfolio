"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { clientWebsites } from "@/lib/content";

const INITIAL_VISIBLE = 5;
const PAGE_STEP = 6;

const categories = [
  "All",
  ...Array.from(new Set(clientWebsites.map((site) => site.category))),
];

const cardColors = [
  "#ff6b4a",
  "#ffd23f",
  "#5b6dff",
  "#ff5fa8",
  "#3cc98a",
  "#7cc8ff",
];

function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ClientShowcase() {
  const [active, setActive] = useState<string>("All");
  const [limit, setLimit] = useState(INITIAL_VISIBLE);

  const filtered =
    active === "All"
      ? clientWebsites
      : clientWebsites.filter((site) => site.category === active);
  const visible = filtered.slice(0, limit);
  const remaining = filtered.length - visible.length;

  const selectCategory = (category: string) => {
    setActive(category);
    setLimit(INITIAL_VISIBLE);
  };

  return (
    <div className="client-showcase">
      <div className="client-toolbar">
        <div
          className="client-filters"
          role="group"
          aria-label="Filter client websites by category"
        >
          {categories.map((category) => {
            const count =
              category === "All"
                ? clientWebsites.length
                : clientWebsites.filter((site) => site.category === category)
                    .length;
            const isActive = active === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => selectCategory(category)}
                className={`client-filter ${isActive ? "is-active" : ""}`}
              >
                {category} <span>{count}</span>
              </button>
            );
          })}
        </div>
        <span className="client-count">
          Showing {visible.length} of {filtered.length} launches
        </span>
      </div>

      <div className="client-grid">
        {visible.map((site, index) => {
          const originalIndex = clientWebsites.findIndex(
            (item) => item.id === site.id,
          );
          return (
            <article
              key={site.id}
              className={`client-card ${index === 0 ? "client-card--spotlight" : ""}`}
              style={
                {
                  "--card-accent":
                    cardColors[
                      (originalIndex >= 0 ? originalIndex : index) %
                        cardColors.length
                    ],
                } as CSSProperties
              }
            >
              <a
                className="client-card__visual"
                href={site.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${site.name} live website`}
              >
                <span className="client-card__chrome">
                  <span className="client-card__dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="client-card__domain">
                    {hostname(site.liveUrl)}
                  </span>
                  <span className="client-card__open" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <span className="client-card__image">
                  <Image
                    src={site.imageUrl}
                    alt={`${site.name} website preview`}
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 860px) 92vw, (max-width: 1180px) 46vw, 720px"
                        : "(max-width: 860px) 92vw, (max-width: 1180px) 46vw, 400px"
                    }
                    quality={75}
                    loading="lazy"
                  />
                  <span className="client-card__badge">{site.category}</span>
                </span>
              </a>

              <div className="client-card__body">
                <div className="client-card__meta">
                  <span className="client-card__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="client-card__live">Live</span>
                </div>

                <a
                  className="client-card__name"
                  href={site.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{site.name}</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <p className="client-card__desc">{site.description}</p>

                <div className="client-card__foot">
                  <div className="tags">
                    {site.technologies.slice(0, 3).map((tech) => (
                      <span className="tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    className="client-card__cta"
                    href={site.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit site <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length > INITIAL_VISIBLE ? (
        <div className="client-more">
          {remaining > 0 ? (
            <button
              type="button"
              className="client-more__btn"
              onClick={() =>
                setLimit((current) => Math.min(filtered.length, current + PAGE_STEP))
              }
            >
              Show {Math.min(PAGE_STEP, remaining)} more{" "}
              {remaining <= PAGE_STEP && remaining === 1 ? "launch" : "launches"}
              <span aria-hidden="true">↓</span>
            </button>
          ) : (
            <button
              type="button"
              className="client-more__btn"
              onClick={() => setLimit(INITIAL_VISIBLE)}
            >
              Show fewer <span aria-hidden="true">↑</span>
            </button>
          )}
        </div>
      ) : null}
    </div>
  );
}
