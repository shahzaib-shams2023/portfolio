"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

type CharacterFigureProps = {
  url: string;
  fade: number;
  paused?: boolean;
  onReady?: () => void;
};

type MaterialEntry = {
  material: THREE.Material;
  baseOpacity: number;
  baseTransparent: boolean;
  baseDepthWrite: boolean;
};

const TARGET_HEIGHT = 2.2;
const ANIMATION_SPEED = 0.55;

function collectMaterials(scene: THREE.Object3D): MaterialEntry[] {
  const entries: MaterialEntry[] = [];
  scene.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.frustumCulled = false;
    const list = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    list.forEach((material) => {
      if (!material) return;
      entries.push({
        material,
        baseOpacity: material.opacity,
        baseTransparent: material.transparent,
        baseDepthWrite: material.depthWrite,
      });
    });
  });
  return entries;
}

function restoreMaterials(entries: MaterialEntry[]) {
  entries.forEach(({ material, baseOpacity, baseTransparent, baseDepthWrite }) => {
    material.opacity = baseOpacity;
    material.transparent = baseTransparent;
    material.depthWrite = baseDepthWrite;
    material.needsUpdate = true;
  });
}

function applyMaterialFade(entries: MaterialEntry[], opacity: number) {
  const clamped = Math.max(0, opacity);
  const fading = clamped < 0.999;
  entries.forEach((entry) => {
    const material = entry.material;
    if (fading) {
      if (!material.transparent || material.depthWrite) {
        material.transparent = true;
        material.depthWrite = false;
        material.needsUpdate = true;
      }
      material.opacity = entry.baseOpacity * clamped;
      return;
    }
    if (
      material.transparent !== entry.baseTransparent ||
      material.depthWrite !== entry.baseDepthWrite ||
      material.opacity !== entry.baseOpacity
    ) {
      material.transparent = entry.baseTransparent;
      material.depthWrite = entry.baseDepthWrite;
      material.opacity = entry.baseOpacity;
      material.needsUpdate = true;
    }
  });
}

export function CharacterFigure({
  url,
  fade,
  paused = false,
  onReady,
}: CharacterFigureProps) {
  const { scene, animations } = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionRef = useRef<THREE.AnimationAction | null>(null);
  const materialsRef = useRef<MaterialEntry[]>([]);
  const fadeRef = useRef(0);
  const appliedFadeRef = useRef(-1);
  const readyRef = useRef(false);

  const placement = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const scale = TARGET_HEIGHT / Math.max(size.y, 0.001);
    return {
      scale,
      offset: [-center.x * scale, -box.min.y * scale, -center.z * scale] as [
        number,
        number,
        number,
      ],
    };
  }, [scene]);

  useEffect(() => {
    materialsRef.current = collectMaterials(scene);
    return () => {
      restoreMaterials(materialsRef.current);
      materialsRef.current = [];
    };
  }, [scene]);

  useEffect(() => {
    const mixer = new THREE.AnimationMixer(scene);
    mixer.timeScale = ANIMATION_SPEED;
    mixerRef.current = mixer;
    const clip = animations[0];
    if (clip) {
      const action = mixer.clipAction(clip);
      action.setLoop(THREE.LoopRepeat, Infinity);
      action.play();
      actionRef.current = action;
      mixer.update(0);
    }
    return () => {
      mixer.stopAllAction();
      actionRef.current = null;
      mixerRef.current = null;
    };
  }, [scene, animations]);

  useEffect(() => {
    if (actionRef.current) actionRef.current.paused = paused;
  }, [paused]);

  useEffect(() => {
    if (!onReady || readyRef.current) return;
    readyRef.current = true;
    onReady();
  }, [onReady]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const group = groupRef.current;
    if (!group) return;

    const nextFade = THREE.MathUtils.damp(fadeRef.current, fade, 3.5, dt);
    fadeRef.current = nextFade;
    const visible = nextFade > 0.004;
    group.visible = visible;

    if (visible && Math.abs(nextFade - appliedFadeRef.current) > 0.001) {
      applyMaterialFade(materialsRef.current, nextFade);
      appliedFadeRef.current = nextFade;
    } else if (!visible && appliedFadeRef.current !== 0) {
      applyMaterialFade(materialsRef.current, 0);
      appliedFadeRef.current = 0;
    }

    if (!paused && mixerRef.current && visible) {
      mixerRef.current.update(dt);
    }
  });

  return (
    <group ref={groupRef} visible={false}>
      <group scale={placement.scale} position={placement.offset}>
        <primitive object={scene} />
      </group>
    </group>
  );
}
