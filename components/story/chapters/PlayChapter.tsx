import type { CSSProperties } from "react";
import { storyChapters } from "@/lib/story";

const chapter = storyChapters[5];

export function PlayChapter() {
  return (
    <section
      id="play"
      data-chapter-index={chapter.index}
      className="chapter chapter--play"
      style={{ "--chapter-accent": chapter.state.color } as CSSProperties}
      aria-labelledby="play-title"
    >
      <div className="container play-layout">
        <div className="play-head">
          <p className="chapter-kicker" data-reveal>
            Chapter {chapter.state.index}
            <span> — {chapter.state.label}</span>
          </p>
          <h2 id="play-title" className="play-title" data-reveal>
            Motion,
            <br />
            <em>with personality.</em>
          </h2>
        </div>

        <div className="play-foot">
          <p className="play-copy" data-reveal>
            Motion studies, 3D experiments, and micro-interactions with
            personality. One low-poly character rig, nine animation clips — a
            live study of the different modes behind the work.
          </p>
          <dl className="play-meta" data-reveal>
            <div>
              <dt className="mono">Rig</dt>
              <dd>1 low-poly character</dd>
            </div>
            <div>
              <dt className="mono">Clips</dt>
              <dd>9 animation states</dd>
            </div>
            <div>
              <dt className="mono">Character</dt>
              <dd>Original character rig</dd>
            </div>
          </dl>
          <a className="text-link" href="#work" data-reveal>
            Back to the work <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
