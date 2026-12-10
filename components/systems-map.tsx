import { cn } from "@/lib/utils";

const nodes = [
  { label: "Payments", x: 72, y: 48 },
  { label: "Revenue", x: 344, y: 48 },
  { label: "Field Ops", x: 16, y: 228 },
  { label: "Devices", x: 416, y: 228 },
  { label: "Reports", x: 208, y: 408 },
] as const;

const NODE_W = 144;
const NODE_H = 64;
const CORE = { x: 192, y: 216, w: 176, h: 88 };
const coreCentre = { x: CORE.x + CORE.w / 2, y: CORE.y + CORE.h / 2 };

/**
 * The signature systems map: a core platform linked to five modules.
 * The links carry a slow pulse that stops when the visitor prefers reduced motion (see globals.css).
 */
export function SystemsMap({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-labelledby="systems-map-title"
      viewBox="0 0 560 520"
      className={cn("h-auto w-full max-w-[560px]", className)}
    >
      <title id="systems-map-title">
        A core platform connected to payments, revenue, field operations, devices and reports
      </title>
      <defs>
        <linearGradient id="systems-map-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6A4C9C" />
          <stop offset="1" stopColor="#2456A6" />
        </linearGradient>
      </defs>

      <g fill="none" stroke="#2456A6" strokeWidth="2" strokeLinecap="round">
        {nodes.map((node) => {
          const x = node.x + NODE_W / 2;
          const y = node.y + NODE_H / 2;
          return (
            <g key={node.label}>
              <line x1={coreCentre.x} y1={coreCentre.y} x2={x} y2={y} opacity="0.35" />
              <line
                x1={coreCentre.x}
                y1={coreCentre.y}
                x2={x}
                y2={y}
                strokeDasharray="4 20"
                className="rx-flow"
              />
            </g>
          );
        })}
      </g>

      {nodes.map((node) => (
        <g key={node.label}>
          <rect
            x={node.x}
            y={node.y}
            width={NODE_W}
            height={NODE_H}
            rx="14"
            fill="#FFFFFF"
            stroke="#CDD1E4"
            strokeWidth="1.5"
          />
          <circle cx={node.x + 24} cy={node.y + NODE_H / 2} r="5" fill="#E86A7A" className="rx-pulse" />
          <text
            x={node.x + 40}
            y={node.y + NODE_H / 2}
            dominantBaseline="central"
            fill="#0F1530"
            fontFamily="var(--font-jakarta), sans-serif"
            fontSize="16"
            fontWeight="700"
          >
            {node.label}
          </text>
        </g>
      ))}

      <rect x={CORE.x} y={CORE.y} width={CORE.w} height={CORE.h} rx="20" fill="url(#systems-map-core)" />
      <text
        x={coreCentre.x}
        y={coreCentre.y}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#FFFFFF"
        fontFamily="var(--font-jakarta), sans-serif"
        fontSize="18"
        fontWeight="800"
      >
        Core platform
      </text>
      <circle cx={CORE.x + CORE.w - 18} cy={CORE.y + 18} r="5" fill="#F6C26B" className="rx-pulse" />
    </svg>
  );
}
