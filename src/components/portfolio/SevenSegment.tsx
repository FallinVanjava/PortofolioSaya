"use client";

const DIGIT_SEGMENTS: Record<string, readonly boolean[]> = {
  // [a, b, c, d, e, f, g]
  "0": [true, true, true, true, true, true, false],
  "1": [false, true, true, false, false, false, false],
  "2": [true, true, false, true, true, false, true],
  "3": [true, true, true, true, false, false, true],
  "4": [false, true, true, false, false, true, true],
  "5": [true, false, true, true, false, true, true],
  "6": [true, false, true, true, true, true, true],
  "7": [true, true, true, false, false, false, false],
  "8": [true, true, true, true, true, true, true],
  "9": [true, true, true, true, false, true, true],
};

interface SevenSegmentReadoutProps {
  value: string;
  color?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
}

const SIZE_CLASSES = {
  sm: "h-6 w-3.5",
  md: "h-8 w-5",
  lg: "h-12 w-7",
} as const;

export function SevenSegmentReadout({
  value,
  color = "var(--led-green)",
  size = "md",
  label,
}: SevenSegmentReadoutProps) {
  const digits = value.split("");
  const dimClass = SIZE_CLASSES[size];

  return (
    <span
      className="inline-flex items-center gap-1 select-none"
      aria-label={label ?? value}
      role={label ? "img" : undefined}
    >
      {digits.map((char, idx) => {
        const segs = DIGIT_SEGMENTS[char] ?? DIGIT_SEGMENTS["0"];
        return (
          <svg
            key={`${idx}-${char}`}
            viewBox="0 0 24 40"
            className={dimClass}
            aria-hidden="true"
          >
            {/* a: top */}
            <polygon
              points="4,2 20,2 18,5 6,5"
              fill={segs[0] ? color : "#1E242B"}
            />
            {/* b: top-right */}
            <polygon
              points="21,3 21,19 18,17 18,6"
              fill={segs[1] ? color : "#1E242B"}
            />
            {/* c: bottom-right */}
            <polygon
              points="21,21 21,37 18,34 18,23"
              fill={segs[2] ? color : "#1E242B"}
            />
            {/* d: bottom */}
            <polygon
              points="4,38 20,38 18,35 6,35"
              fill={segs[3] ? color : "#1E242B"}
            />
            {/* e: bottom-left */}
            <polygon
              points="3,21 3,37 6,34 6,23"
              fill={segs[4] ? color : "#1E242B"}
            />
            {/* f: top-left */}
            <polygon
              points="3,3 3,19 6,17 6,6"
              fill={segs[5] ? color : "#1E242B"}
            />
            {/* g: middle */}
            <polygon
              points="4,20 6,18 18,18 20,20 18,22 6,22"
              fill={segs[6] ? color : "#1E242B"}
            />
          </svg>
        );
      })}
    </span>
  );
}
