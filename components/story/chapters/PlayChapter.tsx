"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { playClips, storyChapters } from "@/lib/story";

const chapter = storyChapters[5];
const DEFAULT_CLIP = "creative-play";

function requestClip(clipId: string | null) {
  const clip = playClips.find((item) => item.id === clipId) ?? null;
  window.dispatchEvent(
    new CustomEvent("portfolio:play-preview", {
      detail: {
        clipId: clip ? clip.id : null,
        model: clip ? clip.model : null,
      },
    }),
  );
}

export function PlayChapter() {
  const [selectedId, setSelectedId] = useState(DEFAULT_CLIP);

  useEffect(() => {
    const reset = () => setSelectedId(DEFAULT_CLIP);
    window.addEventListener("portfolio:play-preview-cleared", reset);
    return () => {
      window.removeEventListener("portfolio:play-preview-cleared", reset);
      requestClip(null);
    };
  }, []);

  const activeClip =
    playClips.find((clip) => clip.id === selectedId) ?? playClips[0];

  const onSelect = (clipId: string) => {
    setSelectedId(clipId);
    requestClip(clipId);
  };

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
            personality. One low-poly character rig, nine animation clips —
            pick a clip and the character responds live.
          </p>

          <div className="play-clips-wrap" data-reveal>
            <p className="eyebrow mono">Click a clip to preview</p>
            <div
              className="play-clips"
              role="group"
              aria-label="Preview character animation clips"
            >
              {playClips.map((clip) => {
                const isActive = clip.id === activeClip.id;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    className={`play-clip ${isActive ? "is-active" : ""}`}
                    aria-pressed={isActive}
                    onClick={() => onSelect(clip.id)}
                  >
                    {clip.label}
                  </button>
                );
              })}
            </div>
            <p className="play-clip-caption" aria-live="polite">
              {activeClip.caption}
            </p>
          </div>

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
          <a className="text-link" href="#experience" data-reveal>
            Continue to experience <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
