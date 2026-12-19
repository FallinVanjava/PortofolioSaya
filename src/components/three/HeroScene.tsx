"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type * as THREE from "three";

interface PointerTarget {
  x: number;
  y: number;
}

function InstrumentSculpture({
  pointerTarget,
  touchRotation,
  reducedMotion,
  isVisible,
}: {
  pointerTarget: React.RefObject<PointerTarget>;
  touchRotation: React.RefObject<PointerTarget>;
  reducedMotion: boolean;
  isVisible: boolean;
}) {
  const groupRef = useRef<THREE.Group | null>(null);
  const ringRef = useRef<THREE.Mesh | null>(null);
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [invalidate, reducedMotion, isVisible]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group || reducedMotion || !isVisible) return;

    const target = pointerTarget.current;
    const touch = touchRotation.current;
    const baseRotX = 0.25 + target.y * 0.42 + touch.x;
    const baseRotY = -0.35 + target.x * 0.55 + touch.y;
    const step = Math.min(1, delta * 5.5);
    const dx = baseRotX - group.rotation.x;
    const dy = baseRotY - group.rotation.y;

    group.rotation.x += dx * step;
    group.rotation.y += dy * step;
    if (ringRef.current) ringRef.current.rotation.z = group.rotation.y * 0.5;
    if (Math.abs(dx) > 0.0008 || Math.abs(dy) > 0.0008) invalidate();
  });

  return (
    <group ref={groupRef} rotation={[0.25, -0.35, 0]}>
      <mesh>
        <icosahedronGeometry args={[1.25, 1]} />
        <meshStandardMaterial color="#22E58A" wireframe roughness={0.4} metalness={0.35} />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.72, 0]} />
        <meshStandardMaterial color="#181D23" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[1.75, 0.016, 8, 64]} />
        <meshStandardMaterial color="#38BDF8" roughness={0.35} metalness={0.5} />
      </mesh>
    </group>
  );
}

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerTarget = useRef<PointerTarget>({ x: 0, y: 0 });
  const touchRotation = useRef<PointerTarget>({ x: 0, y: 0 });
  const touchStart = useRef<PointerTarget>({ x: 0, y: 0 });
  const invalidateRef = useRef<(() => void) | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mobileMq = window.matchMedia("(max-width: 767px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMobile = () => setIsMobile(mobileMq.matches);
    const updateMotion = () => setReducedMotion(motionMq.matches);

    updateMobile();
    updateMotion();
    mobileMq.addEventListener("change", updateMobile);
    motionMq.addEventListener("change", updateMotion);

    return () => {
      mobileMq.removeEventListener("change", updateMobile);
      motionMq.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const updatePointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !isVisible) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerTarget.current = {
      x: Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1)),
      y: Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1)),
    };
    invalidateRef.current?.();
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    updatePointer(event);
    if (event.pointerType === "touch") {
      touchStart.current = { x: event.clientX, y: event.clientY };
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    updatePointer(event);
    if (event.pointerType !== "touch" || reducedMotion || !isVisible) return;
    const dx = event.clientX - touchStart.current.x;
    const dy = event.clientY - touchStart.current.y;
    touchStart.current = { x: event.clientX, y: event.clientY };
    touchRotation.current = {
      x: Math.max(-1.2, Math.min(1.2, touchRotation.current.x + dy * 0.012)),
      y: Math.max(-1.2, Math.min(1.2, touchRotation.current.y + dx * 0.012)),
    };
    invalidateRef.current?.();
  };

  const handlePointerLeave = () => {
    if (reducedMotion || !isVisible) return;
    pointerTarget.current = { x: 0, y: 0 };
    invalidateRef.current?.();
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-full w-full touch-none select-none"
      aria-hidden="true"
    >
      <Canvas
        frameloop={isVisible ? "demand" : "never"}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        shadows={false}
        camera={{ position: [0, 0, 4.6], fov: 38 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "low-power" }}
        onCreated={({ invalidate }) => {
          invalidateRef.current = invalidate;
          invalidate();
        }}
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[4, 5, 4]} intensity={1.4} color="#F2F4F7" />
        <directionalLight position={[-4, -2, 2]} intensity={0.75} color="#22E58A" />
        <InstrumentSculpture
          pointerTarget={pointerTarget}
          touchRotation={touchRotation}
          reducedMotion={reducedMotion}
          isVisible={isVisible}
        />
      </Canvas>
    </div>
  );
}
