"use client";

import { Suspense, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { storyChapters, type StoryStateRef } from "@/lib/story";
import { CharacterFigure } from "./CharacterFigure";

type StorySceneProps = {
  stateRef: StoryStateRef;
  activeIndex: number;
  mobile: boolean;
  reducedMotion: boolean;
  previewModel?: string | null;
  onReady: () => void;
};

const chapterColors = storyChapters.map(
  (chapter) => new THREE.Color(chapter.state.color),
);

const easeInOut = (value: number) =>
  value < 0.5 ? 2 * value * value : 1 - Math.pow(-2 * value + 2, 2) / 2;

function SceneContent({
  stateRef,
  activeIndex,
  mobile,
  reducedMotion,
  previewModel = null,
  onReady,
}: StorySceneProps) {
  const rigRef = useRef<THREE.Group>(null);
  const accentLightRef = useRef<THREE.DirectionalLight>(null);
  const accentColorRef = useRef(new THREE.Color(storyChapters[0].state.color));
  const snapRef = useRef(true);
  const [mounted, setMounted] = useState<Set<number>>(
    () => new Set([0, mobile ? 0 : 1]),
  );
  const activeKey = `${activeIndex}:${previewModel ?? ""}`;
  const [seenKey, setSeenKey] = useState(activeKey);

  if (activeKey !== seenKey) {
    setSeenKey(activeKey);
    const radius = mobile ? 0 : 1;
    setMounted((previous) => {
      const next = new Set(previous);
      for (let offset = -radius; offset <= radius; offset += 1) {
        const index = activeIndex + offset;
        if (index >= 0 && index < storyChapters.length) next.add(index);
      }
      return next;
    });
  }

  const chapterModel =
    storyChapters[activeIndex]?.model ?? storyChapters[0].model;
  const activeModel = previewModel ?? chapterModel;
  const mountedModels = Array.from(
    new Set(
      Array.from(mounted)
        .sort((a, b) => a - b)
        .map((index) => storyChapters[index]?.model)
        .filter((url): url is string => Boolean(url)),
    ),
  );
  const renderedModels = Array.from(
    new Set([...mountedModels, ...(previewModel ? [previewModel] : [])]),
  );

  const baseY = mobile ? 1.18 : 1.22;
  const baseZ = mobile ? 6.9 : 6.2;
  const lookY = mobile ? 1.02 : 1.14;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const scroll = stateRef.current;
    const chapter = storyChapters[scroll.index] ?? storyChapters[0];
    const progress = easeInOut(THREE.MathUtils.clamp(scroll.progress, 0, 1));
    const rig = rigRef.current;
    const time = state.clock.elapsedTime;

    let targetX: number;
    let targetY: number;
    let targetScale: number;
    let targetRotation: number;

    if (mobile) {
      targetX = 0;
      targetY = 0.78;
      targetScale = 0.72 + progress * 0.05;
      targetRotation = (chapter.from.rotY + chapter.to.rotY) * 0.22;
    } else {
      targetX = THREE.MathUtils.lerp(chapter.from.x, chapter.to.x, progress);
      targetY = THREE.MathUtils.lerp(chapter.from.y, chapter.to.y, progress);
      targetScale = THREE.MathUtils.lerp(
        chapter.from.scale,
        chapter.to.scale,
        progress,
      );
      targetRotation = THREE.MathUtils.lerp(
        chapter.from.rotY,
        chapter.to.rotY,
        progress,
      );
    }

    if (reducedMotion) {
      targetX = mobile ? 0 : chapter.to.x;
      targetY = mobile ? 0.78 : chapter.to.y;
      targetScale = mobile ? 0.74 : chapter.to.scale;
      targetRotation = mobile ? 0 : chapter.to.rotY;
    } else {
      targetY += Math.sin(time * 0.45 + chapter.index) * 0.014;
      targetRotation += Math.sin(time * 0.3 + chapter.index * 1.3) * 0.03;
      if (!mobile) {
        targetX += scroll.pointerX * 0.055;
        targetRotation += scroll.pointerX * 0.1;
        targetRotation -= THREE.MathUtils.clamp(
          scroll.velocity * 0.008,
          -0.24,
          0.24,
        );
      }
    }

    scroll.velocity = THREE.MathUtils.damp(scroll.velocity, 0, 4, dt);

    if (rig) {
      if (snapRef.current || reducedMotion) {
        rig.position.set(targetX, targetY, 0);
        rig.rotation.y = targetRotation;
        rig.scale.setScalar(targetScale);
        snapRef.current = false;
      } else {
        rig.position.x = THREE.MathUtils.damp(rig.position.x, targetX, 2.2, dt);
        rig.position.y = THREE.MathUtils.damp(rig.position.y, targetY, 2.2, dt);
        rig.rotation.y = THREE.MathUtils.damp(
          rig.rotation.y,
          targetRotation,
          2.2,
          dt,
        );
        const nextScale = THREE.MathUtils.damp(
          rig.scale.x,
          targetScale,
          2.2,
          dt,
        );
        rig.scale.setScalar(nextScale);
      }
    }

    const targetColor = chapterColors[chapter.index] ?? chapterColors[0];
    accentColorRef.current.lerp(targetColor, 1 - Math.exp(-1.8 * dt));
    if (accentLightRef.current) {
      accentLightRef.current.color.copy(accentColorRef.current);
    }

    const cam = state.camera;
    const camX = mobile || reducedMotion ? 0 : scroll.pointerX * 0.16;
    const camY =
      baseY + (mobile || reducedMotion ? 0 : -scroll.pointerY * 0.06);
    cam.position.x = THREE.MathUtils.damp(cam.position.x, camX, 1.4, dt);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, camY, 1.4, dt);
    cam.position.z = THREE.MathUtils.damp(cam.position.z, baseZ, 1.4, dt);
    cam.lookAt(0, lookY, 0);
  });

  return (
    <>
      <ambientLight intensity={0.95} color="#fff6e8" />
      <hemisphereLight args={["#fff8ec", "#c9b8d8", 0.6]} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color="#fff5e6" />
      <directionalLight
        ref={accentLightRef}
        position={[-4, 3, -3]}
        intensity={3.6}
        color="#ff6b4a"
      />
      <directionalLight position={[5, 2, -4]} intensity={1.1} color="#7cc8ff" />

      <group ref={rigRef}>
        {renderedModels.map((url) => (
          <Suspense key={url} fallback={null}>
            <CharacterFigure
              url={url}
              fade={url === activeModel ? 1 : 0}
              paused={reducedMotion}
              onReady={url === activeModel ? onReady : undefined}
            />
          </Suspense>
        ))}
      </group>
    </>
  );
}

export function StoryScene({
  stateRef,
  activeIndex,
  mobile,
  reducedMotion,
  previewModel,
  onReady,
}: StorySceneProps) {
  return (
    <Canvas
      dpr={mobile ? 1 : [1, 1.4]}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      }}
      camera={{
        position: [0, mobile ? 1.18 : 1.22, mobile ? 6.9 : 6.2],
        fov: mobile ? 32 : 30,
        near: 0.1,
        far: 60,
      }}
      style={{ pointerEvents: "none" }}
    >
      <SceneContent
        stateRef={stateRef}
        activeIndex={activeIndex}
        mobile={mobile}
        reducedMotion={reducedMotion}
        previewModel={previewModel}
        onReady={onReady}
      />
    </Canvas>
  );
}
