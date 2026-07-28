"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { usePointerParallax } from "@/hooks/use-motion";
import { prefersReducedMotion } from "@/animations/reduced";

function VinylDisc({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const grooves = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => 0.35 + i * 0.07);
  }, []);

  useFrame((_, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.z += delta * 0.35;
  });

  return (
    <group ref={group} rotation={[Math.PI / 2.35, 0.2, 0.15]}>
      <mesh castShadow>
        <cylinderGeometry args={[1.55, 1.55, 0.045, 96]} />
        <meshStandardMaterial
          color="#0a0c10"
          metalness={0.75}
          roughness={0.28}
        />
      </mesh>
      {grooves.map((r) => (
        <mesh key={r} position={[0, 0.024, 0]}>
          <torusGeometry args={[r, 0.004, 8, 96]} />
          <meshStandardMaterial
            color="#1a2230"
            metalness={0.4}
            roughness={0.55}
          />
        </mesh>
      ))}
      <mesh position={[0, 0.028, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.02, 48]} />
        <meshStandardMaterial
          color="#4b9bff"
          emissive="#1e4f99"
          emissiveIntensity={0.55}
          metalness={0.3}
          roughness={0.35}
        />
      </mesh>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.03, 24]} />
        <meshStandardMaterial color="#071018" />
      </mesh>
    </group>
  );
}

function AIOrb({ reduced }: { reduced: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current || reduced) return;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.25;
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.2;
  });

  return (
    <Float
      speed={reduced ? 0 : 1.4}
      rotationIntensity={0.35}
      floatIntensity={0.8}
    >
      <mesh ref={mesh} position={[1.8, 0.9, -0.6]} scale={0.42}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#7eb6ff"
          emissive="#2b6cb8"
          emissiveIntensity={0.45}
          roughness={0.15}
          metalness={0.55}
          distort={0.28}
          speed={reduced ? 0 : 2.2}
        />
      </mesh>
    </Float>
  );
}

function SceneContent({
  scroll,
  pointer,
  reduced,
}: {
  scroll: number;
  pointer: { x: number; y: number };
  reduced: boolean;
}) {
  const root = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!root.current) return;
    const targetX = pointer.x * 0.45 + scroll * 0.55;
    const targetY = -pointer.y * 0.3 - scroll * 0.9;
    const targetZ = -scroll * 1.4;
    root.current.position.x = THREE.MathUtils.damp(
      root.current.position.x,
      targetX,
      3,
      delta,
    );
    root.current.position.y = THREE.MathUtils.damp(
      root.current.position.y,
      targetY,
      3,
      delta,
    );
    root.current.position.z = THREE.MathUtils.damp(
      root.current.position.z,
      targetZ,
      2.5,
      delta,
    );
    root.current.rotation.y = THREE.MathUtils.damp(
      root.current.rotation.y,
      pointer.x * 0.35 + scroll * 0.4,
      2.5,
      delta,
    );
  });

  return (
    <group ref={root}>
      <Float
        speed={reduced ? 0 : 1.1}
        rotationIntensity={0.25}
        floatIntensity={0.55}
      >
        <VinylDisc reduced={reduced} />
      </Float>
      <AIOrb reduced={reduced} />
      <Sparkles
        count={reduced ? 16 : 72}
        scale={[7, 5, 5]}
        size={2.8}
        speed={0.45}
        color="#9ec7ff"
        opacity={0.65}
      />
      <ContactShadows
        position={[0, -1.7, 0]}
        opacity={0.45}
        scale={10}
        blur={2.8}
        far={4}
      />
    </group>
  );
}

function CameraRig({
  scroll,
  pointer,
}: {
  scroll: number;
  pointer: { x: number; y: number };
}) {
  useFrame((state, delta) => {
    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      0.15 + pointer.x * 0.35,
      2.2,
      delta,
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      0.2 - pointer.y * 0.2 + scroll * 0.25,
      2.2,
      delta,
    );
    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      5.2 - scroll * 0.7,
      2,
      delta,
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function useHeroScroll() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const onScroll = () => {
      const hero = document.getElementById("top");
      if (!hero) return;
      const max = Math.max(hero.offsetHeight * 0.85, 1);
      setScroll(Math.min(Math.max(window.scrollY / max, 0), 1));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return scroll;
}

export function HeroScene() {
  const scroll = useHeroScroll();
  const pointer = usePointerParallax(1);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(prefersReducedMotion());
  }, []);

  return (
    <div
      className="hero-canvas"
      aria-hidden
      style={{ opacity: 1 - scroll * 0.55 }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0.2, 0.2, 5.2], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight
          position={[4, 5, 2]}
          intensity={1.35}
          color="#d7e8ff"
        />
        <pointLight position={[-3, 1, 2]} intensity={1.1} color="#4b9bff" />
        <Suspense fallback={null}>
          <Environment preset="city" environmentIntensity={0.35} />
          <SceneContent scroll={scroll} pointer={pointer} reduced={reduced} />
          <CameraRig scroll={scroll} pointer={pointer} />
        </Suspense>
      </Canvas>
    </div>
  );
}
