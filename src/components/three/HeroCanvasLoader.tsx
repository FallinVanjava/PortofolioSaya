"use client";

import dynamic from "next/dynamic";
import { HeroStageFallback, WebGLErrorBoundary } from "./WebGLErrorBoundary";

const LazyHeroScene = dynamic(
  () => import("./HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => <HeroStageFallback />,
  }
);

export function HeroCanvasLoader() {
  return (
    <WebGLErrorBoundary fallback={<HeroStageFallback />}>
      <LazyHeroScene />
    </WebGLErrorBoundary>
  );
}
