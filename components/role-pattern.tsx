import type { RolePattern as Kind } from "@/content/types";

/**
 * Geometric emblems for the Team page, one per kind of role, in the brand colours.
 * Decorative only: the name and role are always written next to them.
 * Elements with the class rx-acc lift a little when the card is hovered (see globals.css).
 */

const coral = "#E86A7A";
const gold = "#F6C26B";
const indigo = "#1E2A78";

const backgrounds: Record<Kind, [string, string]> = {
  architect: ["#1E2A78", "#6A4C9C"],
  pm: ["#1E2A78", "#2456A6"],
  backend: ["#6A4C9C", "#2456A6"],
  frontend: ["#2456A6", "#6A4C9C"],
  mobile: ["#1E2A78", "#6A4C9C"],
  design: ["#6A4C9C", "#1E2A78"],
  data: ["#2456A6", "#1E2A78"],
  security: ["#1E2A78", "#2456A6"],
  qa: ["#26338A", "#1E2A78"],
};

/** Points of a pointy-top hexagon around (cx, cy). */
function hexagon(cx: number, cy: number, r: number) {
  const w = r * 0.866;
  return `${cx},${cy - r} ${cx + w},${cy - r / 2} ${cx + w},${cy + r / 2} ${cx},${cy + r} ${cx - w},${cy + r / 2} ${cx - w},${cy - r / 2}`;
}

/** A flat isometric diamond (one layer of a stack) centred on (cx, cy). */
function diamond(cx: number, cy: number, w: number, h: number) {
  return `M${cx} ${cy - h} L${cx + w} ${cy} L${cx} ${cy + h} L${cx - w} ${cy} Z`;
}

export function RolePattern({ kind, className }: { kind: Kind; className?: string }) {
  const tall = kind === "architect";
  const [from, to] = backgrounds[kind];
  const ids = { bg: `rx-role-bg-${kind}`, grid: `rx-role-grid-${kind}`, loop: `rx-role-loop-${kind}` };

  return (
    <svg
      viewBox={tall ? "0 0 360 440" : "0 0 240 180"}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`rx-role ${className ?? ""}`}
    >
      <defs>
        <linearGradient id={ids.bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
        {tall ? (
          <pattern id={ids.grid} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="#fff" strokeOpacity="0.09" />
          </pattern>
        ) : (
          <pattern id={ids.grid} width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="1" fill="#fff" fillOpacity="0.14" />
          </pattern>
        )}
        <linearGradient id={ids.loop} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={coral} />
          <stop offset="1" stopColor={gold} />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${ids.bg})`} />
      <rect width="100%" height="100%" fill={`url(#${ids.grid})`} />
      {motifs[kind](ids)}
    </svg>
  );
}

type Ids = { bg: string; grid: string; loop: string };

const motifs: Record<Kind, (ids: Ids) => React.ReactNode> = {
  // Architecture and DevOps: a solid cube inside its dashed blueprint, joined to the build-and-release loop.
  architect: (ids) => (
    <g strokeLinejoin="round">
      <g fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="5 6">
        <polygon points={hexagon(180, 170, 100)} />
        <path d="M180 170 L93.4 120 M180 170 L266.6 120 M180 170 V270" />
      </g>
      <polygon points="180,114 228.5,142 180,170 131.5,142" fill="#fff" fillOpacity="0.92" />
      <polygon points="131.5,142 180,170 180,226 131.5,198" fill="#fff" fillOpacity="0.45" />
      <polygon points="180,170 228.5,142 228.5,198 180,226" fill="#fff" fillOpacity="0.2" />
      <circle cx="180" cy="70" r="5" fill={gold} className="rx-acc" />
      <circle cx="93.4" cy="220" r="5" fill={coral} className="rx-acc" />
      <circle cx="266.6" cy="120" r="4" fill="#fff" />
      <path d="M180 278 V338" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 5" />
      <path
        d="M180 350 C206 314 262 314 262 350 C262 386 206 386 180 350 C154 314 98 314 98 350 C98 386 154 386 180 350 Z"
        fill="none"
        stroke={`url(#${ids.loop})`}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="262" cy="350" r="7" fill={gold} stroke="#fff" strokeWidth="2.5" className="rx-acc" />
      <circle cx="98" cy="350" r="7" fill={coral} stroke="#fff" strokeWidth="2.5" className="rx-acc" />
    </g>
  ),

  // Project management: a timeline of tasks, milestones behind and ahead, and today's line.
  pm: () => (
    <g>
      <g stroke="#fff" strokeOpacity="0.3" strokeWidth="1.5">
        {[40, 64, 88, 112, 136, 160, 184, 208].map((x) => (
          <path key={x} d={`M${x} 28 V34`} />
        ))}
      </g>
      <rect x="40" y="46" width="72" height="14" rx="7" fill="#fff" fillOpacity="0.92" />
      <rect x="96" y="70" width="72" height="14" rx="7" fill="#fff" fillOpacity="0.55" />
      <rect x="140" y="94" width="56" height="14" rx="7" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="2" />
      <rect
        x="176"
        y="118"
        width="36"
        height="14"
        rx="7"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.5"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      <path d="M152 38 V146" stroke={gold} strokeWidth="2" strokeDasharray="3 4" />
      <circle cx="152" cy="36" r="4" fill={gold} />
      <path d={diamond(122, 53, 7, 7)} fill={coral} className="rx-acc" />
      <path d={diamond(178, 77, 7, 7)} fill={coral} className="rx-acc" />
      <path d={diamond(206, 101, 7, 7)} fill="none" stroke={coral} strokeWidth="2" />
    </g>
  ),

  // Backend: stacked data layers, with services connecting from either side.
  backend: () => (
    <g strokeLinejoin="round">
      <path d={diamond(120, 118, 64, 30)} fill="#fff" fillOpacity="0.14" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
      <path d={diamond(120, 90, 64, 30)} fill="#fff" fillOpacity="0.32" stroke="#fff" strokeOpacity="0.75" strokeWidth="2" />
      <path d={diamond(120, 62, 64, 30)} fill="#fff" fillOpacity="0.94" />
      <circle cx="104" cy="62" r="4.5" fill={coral} className="rx-acc" />
      <circle cx="120" cy="54" r="3.5" fill={indigo} fillOpacity="0.55" />
      <circle cx="136" cy="62" r="4.5" fill={gold} className="rx-acc" />
      <path d="M38 90 H56 M184 90 H202" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="3 4" />
      <circle cx="31" cy="90" r="7" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="209" cy="90" r="7" fill={gold} />
    </g>
  ),

  // Frontend: a page laid out on a grid, with the pointer on the main panel.
  frontend: () => (
    <g>
      <rect x="36" y="30" width="168" height="120" rx="10" fill="#fff" fillOpacity="0.07" stroke="#fff" strokeOpacity="0.85" strokeWidth="2" />
      <path d="M36 48 H204" stroke="#fff" strokeOpacity="0.4" strokeWidth="1.5" />
      <circle cx="48" cy="39" r="2.5" fill={coral} />
      <circle cx="57" cy="39" r="2.5" fill={gold} />
      <circle cx="66" cy="39" r="2.5" fill="#fff" />
      <rect x="46" y="58" width="148" height="14" rx="4" fill="#fff" fillOpacity="0.88" />
      <rect x="46" y="80" width="36" height="60" rx="4" fill="#fff" fillOpacity="0.25" />
      <rect x="90" y="80" width="104" height="34" rx="4" fill={gold} className="rx-acc" />
      <rect x="90" y="120" width="50" height="20" rx="4" fill="#fff" fillOpacity="0.55" />
      <rect x="146" y="120" width="48" height="20" rx="4" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.5" />
      <path
        d="M170 96 V114 L174.5 109.5 L178.5 118 L182 116.4 L178 108 H184 Z"
        fill={coral}
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="rx-acc"
      />
    </g>
  ),

  // Mobile (React Native): one app on two phones, with a tap on the front screen.
  mobile: () => (
    <g>
      <rect x="118" y="30" width="58" height="112" rx="12" fill="#fff" fillOpacity="0.14" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
      <g stroke="#fff" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round">
        <path d="M140 60 H166 M140 74 H160 M140 88 H166 M140 102 H156" />
      </g>
      <rect x="70" y="40" width="58" height="112" rx="12" fill="#fff" fillOpacity="0.94" className="rx-acc" />
      <g className="rx-acc">
        <rect x="90" y="46" width="18" height="4" rx="2" fill={indigo} fillOpacity="0.35" />
        {[0, 1, 2].flatMap((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={80 + col * 14}
              y={60 + row * 14}
              width="10"
              height="10"
              rx="3"
              fill={["#2456A6", "#6A4C9C", gold, "#6A4C9C", coral, "#2456A6", gold, "#2456A6", "#6A4C9C"][row * 3 + col]}
            />
          )),
        )}
        <circle cx="99" cy="126" r="4" fill={coral} />
        <circle cx="99" cy="126" r="10" fill="none" stroke={coral} strokeOpacity="0.7" strokeWidth="2" />
        <circle cx="99" cy="126" r="16" fill="none" stroke={coral} strokeOpacity="0.3" strokeWidth="2" />
      </g>
    </g>
  ),

  // UI/UX: the golden-ratio rectangle and its spiral.
  design: () => (
    <g fill="none" strokeLinecap="round">
      <rect x="48" y="45" width="144" height="89" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" />
      <rect x="48" y="45" width="89" height="89" fill="#fff" fillOpacity="0.08" />
      <rect x="137" y="45" width="55" height="55" fill="#fff" fillOpacity="0.16" />
      <path
        d="M137 45 V134 M137 100 H192 M158 100 V134 M137 113 H158 M150 100 V113 M150 108 H158"
        stroke="#fff"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <path
        d="M48 134 A89 89 0 0 1 137 45 A55 55 0 0 1 192 100 A34 34 0 0 1 158 134 A21 21 0 0 1 137 113 A13 13 0 0 1 150 100 A8 8 0 0 1 158 108"
        stroke={coral}
        strokeWidth="3.5"
      />
      <circle cx="153" cy="107" r="3.5" fill={gold} className="rx-acc" />
      <circle cx="48" cy="134" r="4" fill={gold} className="rx-acc" />
    </g>
  ),

  // Data and analytics: rising bars with the trend line drawn through them.
  data: () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g stroke="#fff" strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="3 5">
        <path d="M40 110 H200 M40 74 H200 M40 38 H200" />
      </g>
      {[
        [48, 34, 0.25],
        [76, 56, 0.35],
        [104, 46, 0.45],
        [132, 78, 0.62],
      ].map(([x, h, o]) => (
        <rect key={x} x={x} y={146 - h} width="18" height={h} rx="3" fill="#fff" fillOpacity={o} />
      ))}
      <rect x="160" y="50" width="18" height="96" rx="3" fill={gold} className="rx-acc" />
      <path d="M40 146 H200" stroke="#fff" strokeOpacity="0.45" strokeWidth="2" />
      <polyline points="57,100 85,78 113,88 141,56 169,36" fill="none" stroke={coral} strokeWidth="3" />
      {[
        [57, 100],
        [85, 78],
        [113, 88],
        [141, 56],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill={coral} />
      ))}
      <circle cx="169" cy="36" r="6" fill={coral} stroke="#fff" strokeWidth="2.5" className="rx-acc" />
    </g>
  ),

  // Cybersecurity and QA: layered defences around a passed check.
  security: () => (
    <g strokeLinejoin="round">
      <polygon points={hexagon(120, 90, 62)} fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
      <polygon points={hexagon(120, 90, 44)} fill="#fff" fillOpacity="0.08" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" />
      <polygon points={hexagon(120, 90, 26)} fill="#fff" fillOpacity="0.95" />
      <path d="M108 91 L117 100 L133 82" fill="none" stroke={coral} strokeWidth="4" strokeLinecap="round" />
      <circle cx="173.7" cy="59" r="4" fill={gold} className="rx-acc" />
      <circle cx="66.3" cy="121" r="4" fill={gold} className="rx-acc" />
      <circle cx="120" cy="28" r="4" fill={coral} className="rx-acc" />
    </g>
  ),

  // The QA team: four testers, and a row of test cases with one failure caught.
  qa: () => (
    <g>
      {[
        [66, "#2456A6"],
        [102, "#6A4C9C"],
        [138, coral],
        [174, gold],
      ].map(([x, fill], index) => (
        <g key={x} className={index % 2 ? "rx-acc" : undefined}>
          <circle cx={x} cy="80" r="26" fill={fill as string} stroke={indigo} strokeWidth="3" />
          <path
            d={`M${(x as number) - 8} 80 l5 5 l10 -10`}
            fill="none"
            stroke={fill === gold ? indigo : "#fff"}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
      {Array.from({ length: 12 }, (_, index) => (
        <rect
          key={index}
          x={51 + index * 12}
          y="130"
          width="7"
          height="7"
          rx="1.5"
          fill={index === 8 ? coral : "#fff"}
          fillOpacity={index === 8 ? 1 : 0.45}
        />
      ))}
    </g>
  ),
};
