import type { CSSProperties } from "react";
import { clientWebsites } from "@/lib/content";
import { storyChapters } from "@/lib/story";
import { ClientShowcase } from "@/components/story/ClientShowcase";

const chapter = storyChapters[4];

const industries = new Set(clientWebsites.map((site) => site.category)).size;

export function ClientsChapter() {
  return (
    <section
      id="clients"
      data-chapter-index={chapter.index}
      className="chapter chapter--clients chapter--model-right"
      style={{ "--chapter-accent": chapter.state.color } as CSSProperties}
      aria-labelledby="clients-title"
    >
      <div className="container clients-layout">
        <header className="clients-head">
          <p className="chapter-kicker" data-reveal>
            Chapter {chapter.state.index}
            <span> — {chapter.state.label}</span>
          </p>
          <h2 id="clients-title" className="clients-title" data-reveal>
            Shipped, live,
            <br />
            <em>clickable.</em>
          </h2>
          <p className="clients-lead" data-reveal>
            {chapter.state.caption} Real storefronts, service platforms, and
            brand sites — every card opens the production website.
          </p>
          <ul className="clients-stats" data-reveal>
            <li>
              <strong>{clientWebsites.length}</strong>
              <span>live sites</span>
            </li>
            <li>
              <strong>{industries}</strong>
              <span>industries</span>
            </li>
            <li>
              <strong>24/7</strong>
              <span>in production</span>
            </li>
          </ul>
        </header>

        <div data-reveal>
          <ClientShowcase />
        </div>
      </div>
    </section>
  );
}
