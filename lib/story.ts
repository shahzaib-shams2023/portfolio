import { characterStates, type CharacterState } from "./content";
import { modelPaths } from "./models";

export type StoryPose = {
  x: number;
  y: number;
  scale: number;
  rotY: number;
};

export type StorySide = "left" | "right" | "center";

export type StoryChapter = {
  index: number;
  id: string;
  side: StorySide;
  from: StoryPose;
  to: StoryPose;
  state: CharacterState;
  model: string;
};

const modelByStateId: Record<string, string> = {
  "studio-presence": modelPaths.idle2,
  "deep-work": modelPaths.idle1,
  "ship-cadence": modelPaths.walkBasic,
  "always-on": modelPaths.walkPhone,
  "live-launches": modelPaths.hype,
  "creative-play": modelPaths.floss,
  "long-game": modelPaths.walkSlow,
  "in-sync": modelPaths.riverdance,
  "launch-day": modelPaths.hype,
  "open-door": modelPaths.wave,
};

type ChapterMeta = Pick<StoryChapter, "id" | "side" | "from" | "to">;

const chapterMeta: ChapterMeta[] = [
  {
    id: "top",
    side: "right",
    from: { x: 2.05, y: -0.18, scale: 0.88, rotY: -0.32 },
    to: { x: 1.55, y: 0, scale: 0.94, rotY: 0.06 },
  },
  {
    id: "about",
    side: "left",
    from: { x: -2.0, y: -0.12, scale: 0.88, rotY: 0.32 },
    to: { x: -1.55, y: 0, scale: 0.92, rotY: -0.04 },
  },
  {
    id: "expertise",
    side: "right",
    from: { x: 1.95, y: -0.12, scale: 0.86, rotY: -0.28 },
    to: { x: 1.55, y: 0, scale: 0.92, rotY: 0.1 },
  },
  {
    id: "work",
    side: "left",
    from: { x: -2.0, y: -0.1, scale: 0.86, rotY: 0.3 },
    to: { x: -1.55, y: 0, scale: 0.92, rotY: -0.1 },
  },
  {
    id: "clients",
    side: "right",
    from: { x: 2.0, y: -0.14, scale: 0.86, rotY: -0.3 },
    to: { x: 1.55, y: 0, scale: 0.92, rotY: 0.08 },
  },
  {
    id: "play",
    side: "center",
    from: { x: 1.35, y: -0.16, scale: 0.95, rotY: 0.35 },
    to: { x: 0.25, y: 0, scale: 1.06, rotY: -0.3 },
  },
  {
    id: "experience",
    side: "right",
    from: { x: 2.0, y: -0.1, scale: 0.86, rotY: -0.25 },
    to: { x: 1.55, y: 0, scale: 0.92, rotY: 0.08 },
  },
  {
    id: "services",
    side: "left",
    from: { x: -2.0, y: -0.1, scale: 0.86, rotY: 0.25 },
    to: { x: -1.55, y: 0, scale: 0.92, rotY: -0.08 },
  },
  {
    id: "contact",
    side: "right",
    from: { x: 2.0, y: -0.2, scale: 0.88, rotY: -0.3 },
    to: { x: 1.55, y: 0, scale: 0.96, rotY: 0.1 },
  },
  {
    id: "connect",
    side: "right",
    from: { x: 1.5, y: -0.08, scale: 0.9, rotY: -0.08 },
    to: { x: 1.4, y: 0, scale: 0.96, rotY: 0.06 },
  },
];

export const storyChapters: StoryChapter[] = chapterMeta.map((meta, index) => {
  const state = characterStates[index];
  return {
    ...meta,
    index,
    state,
    model: modelByStateId[state.id] ?? modelPaths.idle1,
  };
});

export const storyModels = storyChapters.map((chapter) => chapter.model);

export type StoryScrollState = {
  index: number;
  progress: number;
  velocity: number;
  pointerX: number;
  pointerY: number;
};

export type StoryStateRef = { current: StoryScrollState };

export type PlayClip = {
  id: string;
  label: string;
  caption: string;
  model: string;
};

export const playClips: PlayClip[] = characterStates.reduce<PlayClip[]>(
  (clips, state) => {
    const model = modelByStateId[state.id];
    if (!model || clips.some((clip) => clip.model === model)) return clips;
    clips.push({
      id: state.id,
      label: state.clip.split(" / ")[0],
      caption: state.caption,
      model,
    });
    return clips;
  },
  [],
);
