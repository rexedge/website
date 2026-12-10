import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * The decorative wing: a fan of feathers in the bird's colours, drawn whole so no edge looks cut by accident.
 * Each feather turns about one pivot, which is what lets the wing unfold (see "Wing" in globals.css).
 *
 * motion:
 * - "load": unfolds once when the page opens (hero and page intros)
 * - "scroll": unfolds as it scrolls into view, where the browser supports scroll-driven animations
 * - "open": unfolds each time its <dialog> opens (mobile menu)
 * - "none": static
 */

type Feather = { angle: number; length: number; width: number; color: string };

const PIVOT = { x: 150, y: 430 };
const BASE = 14;

// Back to front. Angles are in degrees, clockwise from pointing right.
const TAIL: Feather[] = [
  { angle: 100, length: 168, width: 44, color: "#1E2A78" },
  { angle: 118, length: 124, width: 38, color: "#33429A" },
];
const WING: Feather[] = [
  { angle: -86, length: 350, width: 60, color: "#8466B0" },
  { angle: -73, length: 390, width: 64, color: "#6A4C9C" },
  { angle: -60, length: 410, width: 66, color: "#5A4E9F" },
  { angle: -47, length: 410, width: 66, color: "#4B51A2" },
  { angle: -34, length: 392, width: 64, color: "#3C53A4" },
  { angle: -21, length: 356, width: 60, color: "#2E55A5" },
  { angle: -8, length: 304, width: 56, color: "#2456A6" },
];
const ACCENTS: Feather[] = [
  { angle: 18, length: 214, width: 50, color: "#E86A7A" },
  { angle: 36, length: 150, width: 42, color: "#F6C26B" },
];

/** A feather along the x axis from the pivot, curving up like the bird's own feathers. */
function featherPath({ length: L, width: w }: Feather) {
  const { x, y } = PIVOT;
  const r = (n: number) => Math.round(n * 10) / 10;
  return [
    `M${x + BASE} ${y}`,
    `C${r(x + BASE + L * 0.22)} ${r(y - w)} ${r(x + L * 0.7)} ${r(y - w * 0.95)} ${x + L} ${y}`,
    `C${r(x + L * 0.74)} ${r(y + w * 0.3)} ${r(x + BASE + L * 0.26)} ${r(y + w * 0.42)} ${x + BASE} ${y}`,
    "Z",
  ].join(" ");
}

/** A point on a circle round the pivot. */
function onArc(radius: number, angle: number) {
  const rad = (angle * Math.PI) / 180;
  return { x: Math.round(PIVOT.x + radius * Math.cos(rad)), y: Math.round(PIVOT.y + radius * Math.sin(rad)) };
}

// The orbit starts and ends on a node, so neither end hangs in the air.
const ORBIT = 430;
const orbitStart = onArc(ORBIT, -88);
const orbitEnd = onArc(ORBIT, 2);
const NODES = [
  { angle: -88, color: "#E86A7A" },
  { angle: -43, color: "#F6C26B" },
  { angle: 2, color: "#2456A6" },
].map((node) => ({ ...node, ...onArc(ORBIT, node.angle) }));

export function Wing({
  tone = "light",
  motion = "load",
  orbit = false,
  className,
}: {
  tone?: "light" | "dark";
  motion?: "load" | "scroll" | "open" | "none";
  /** The thin orbit with three nodes, for the home hero. */
  orbit?: boolean;
  className?: string;
}) {
  const dark = tone === "dark";
  const feathers = [
    ...TAIL.map((feather) => ({ feather, fold: feather.angle - 40, kind: "tail" })),
    ...WING.map((feather) => ({ feather, fold: -40, kind: "wing" })),
    ...ACCENTS.map((feather) => ({ feather, fold: feather.angle - 30, kind: "accent" })),
  ];

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 600 600"
      data-motion={motion}
      className={cn("rx-wing pointer-events-none select-none", className)}
    >
      {orbit && (
        <g fill="none">
          <path
            className="rx-orbit"
            pathLength={1}
            d={`M${orbitStart.x} ${orbitStart.y} A${ORBIT} ${ORBIT} 0 0 1 ${orbitEnd.x} ${orbitEnd.y}`}
            stroke="#CDD1E4"
            strokeWidth="1.5"
          />
          {NODES.map((node, index) => (
            <circle
              key={node.angle}
              className="rx-node"
              cx={node.x}
              cy={node.y}
              r="7"
              fill={node.color}
              stroke="#FFFFFF"
              strokeWidth="3"
              style={{ "--i": index } as CSSProperties}
            />
          ))}
        </g>
      )}
      {feathers.map(({ feather, fold, kind }, index) => {
        // On dark backgrounds the wing turns to faint white feathers, and only the warm accent keeps its colour.
        const quiet = dark && kind !== "accent";
        return (
          <path
            key={`${kind}-${feather.angle}`}
            className="rx-feather"
            d={featherPath(feather)}
            fill={quiet ? "#FFFFFF" : feather.color}
            fillOpacity={quiet ? 0.05 + 0.018 * (index % 7) : 1}
            stroke={dark ? "#1E2A78" : "#FFFFFF"}
            strokeWidth="2.5"
            strokeLinejoin="round"
            style={{ "--a": `${feather.angle}deg`, "--fold": `${fold}deg`, "--i": index } as CSSProperties}
          />
        );
      })}
    </svg>
  );
}
