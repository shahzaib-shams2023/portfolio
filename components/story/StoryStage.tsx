"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  storyChapters,
  type StoryScrollState,
} from "@/lib/story";

const StoryScene = dynamic(
  () => import("./StoryScene").then((module) => module.StoryScene),
  { ssr: false },
);

function subscribeMedia(query: string) {
  return (onChange: () => void) => {
    const mediaQuery = window.matchMedia(query);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  };
}

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    useCallback((onChange: () => void) => subscribeMedia(query)(onChange), [query]),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

class StageBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export function StoryStage() {
  const stateRef = useRef<StoryScrollState>({
    index: 0,
    progress: 0,
    velocity: 0,
    pointerX: 0,
    pointerY: 0,
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewModel, setPreviewModel] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const mobile = useMediaQuery("(max-width: 860px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const handleReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const onPreview = (event: Event) => {
      const detail = (event as CustomEvent<{ model?: string | null }>).detail;
      setPreviewModel(detail?.model ?? null);
    };
    window.addEventListener("portfolio:play-preview", onPreview);
    return () =>
      window.removeEventListener("portfolio:play-preview", onPreview);
  }, []);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-chapter-index]"),
    ).sort(
      (a, b) =>
        Number(a.dataset.chapterIndex ?? 0) -
        Number(b.dataset.chapterIndex ?? 0),
    );
    if (!elements.length) return;

    let frame = 0;
    let lastY = window.scrollY;
    let currentIndex = -1;

    const measure = () => {
      frame = 0;
      const y = window.scrollY;
      const anchor = window.innerHeight * 0.42;
      let index = 0;
      let progress = 0;
      let found = false;

      for (let i = 0; i < elements.length; i += 1) {
        const rect = elements[i].getBoundingClientRect();
        if (rect.top <= anchor && rect.bottom > anchor) {
          index = Number(elements[i].dataset.chapterIndex ?? i);
          progress =
            rect.height > 0 ? (anchor - rect.top) / rect.height : 0;
          found = true;
          break;
        }
      }

      if (!found) {
        const firstRect = elements[0].getBoundingClientRect();
        if (anchor < firstRect.top) {
          index = Number(elements[0].dataset.chapterIndex ?? 0);
          progress = 0;
        } else {
          const last = elements[elements.length - 1];
          index = Number(last.dataset.chapterIndex ?? elements.length - 1);
          progress = 1;
        }
      }

      if (y <= 2) progress = 0;

      const state = stateRef.current;
      const deltaY = y - lastY;
      lastY = y;
      state.index = index;
      state.progress = Math.min(1, Math.max(0, progress));
      state.velocity = Math.max(-120, Math.min(120, deltaY));

      if (index !== currentIndex) {
        currentIndex = index;
        setActiveIndex(index);
        setPreviewModel(null);
        window.dispatchEvent(new Event("portfolio:play-preview-cleared"));
        const accent = storyChapters[index]?.state.color;
        if (accent) {
          document.documentElement.style.setProperty("--story-accent", accent);
        }
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };

    const onPointerMove = (event: PointerEvent) => {
      stateRef.current.pointerX =
        (event.clientX / window.innerWidth) * 2 - 1;
      stateRef.current.pointerY =
        (event.clientY / window.innerHeight) * 2 - 1;
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const activeChapter = storyChapters[activeIndex] ?? storyChapters[0];

  return (
    <>
      <div className="story-stage" aria-hidden="true">
        <div className="story-stage__canvas">
          {failed ? null : (
            <StageBoundary onError={() => setFailed(true)}>
              <StoryScene
                stateRef={stateRef}
                activeIndex={activeIndex}
                mobile={mobile}
                reducedMotion={reducedMotion}
                previewModel={previewModel}
                onReady={handleReady}
              />
            </StageBoundary>
          )}
        </div>
        <div className="story-stage__vignette" />
        <div className="story-stage__scrim" />
        {!ready && !failed ? (
          <div className="story-loader">
            <span className="story-loader__label">
              Loading chapter {activeChapter.state.index} —{" "}
              {activeChapter.state.label}
            </span>
            <span className="story-loader__bar">
              <i />
            </span>
          </div>
        ) : null}
      </div>

      <nav className="story-rail" aria-label="Story chapters">
        <ol>
          {storyChapters.map((chapter) => (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                aria-current={chapter.index === activeIndex ? "step" : undefined}
                style={
                  { "--rail-accent": chapter.state.color } as CSSProperties
                }
              >
                <span className="story-rail__index">{chapter.state.index}</span>
                <span className="story-rail__tick" />
                <span className="story-rail__label">
                  {chapter.state.label}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
