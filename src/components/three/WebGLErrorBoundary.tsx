"use client";

import { Component, type ReactNode } from "react";

export function HeroStageFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center border border-border-subtle bg-bg-surface/60"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 240 240"
        className="h-44 w-44 md:h-60 md:w-60"
        fill="none"
      >
        <circle
          cx="120"
          cy="120"
          r="84"
          stroke="var(--border-strong)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle
          cx="120"
          cy="120"
          r="58"
          stroke="var(--accent-gold)"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <polygon
          points="120,46 184,83 184,157 120,194 56,157 56,83"
          stroke="var(--accent-primary)"
          strokeWidth="1.25"
          strokeOpacity="0.85"
        />
        <line
          x1="120"
          y1="46"
          x2="120"
          y2="194"
          stroke="var(--border-strong)"
          strokeWidth="0.75"
        />
        <line
          x1="56"
          y1="83"
          x2="184"
          y2="157"
          stroke="var(--border-strong)"
          strokeWidth="0.75"
        />
        <line
          x1="184"
          y1="83"
          x2="56"
          y2="157"
          stroke="var(--border-strong)"
          strokeWidth="0.75"
        />
      </svg>
    </div>
  );
}

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  failed: boolean;
}

export class WebGLErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return this.props.fallback ?? <HeroStageFallback />;
    }
    return this.props.children;
  }
}
