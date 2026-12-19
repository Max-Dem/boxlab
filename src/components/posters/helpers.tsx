export type PosterVariant = "cover" | "a" | "b" | "c";

export const POSTER_W = 1200;
export const POSTER_H = 900;

export function fmt(n: number): number {
  return Math.round(n * 100) / 100;
}

export function wavePath(
  y: number,
  amp: number,
  freq: number,
  phase: number,
  options: { x0?: number; x1?: number; steps?: number; taper?: boolean } = {},
): string {
  const { x0 = 0, x1 = POSTER_W, steps = 90, taper = true } = options;
  const parts: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const x = x0 + (x1 - x0) * t;
    const envelope = taper ? Math.pow(Math.max(0, Math.sin(t * Math.PI)), 0.35) : 1;
    const yy = y + Math.sin(t * Math.PI * 2 * freq + phase) * amp * envelope;
    parts.push(`${i === 0 ? "M" : "L"}${fmt(x)} ${fmt(yy)}`);
  }
  return parts.join(" ");
}

export function contourPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  seed: number,
  wobble = 0.1,
  points = 64,
): string {
  const parts: string[] = [];
  for (let i = 0; i <= points; i += 1) {
    const a = (i / points) * Math.PI * 2;
    const k =
      1 +
      wobble * Math.sin(a * 3 + seed * 1.3) +
      wobble * 0.6 * Math.sin(a * 5 - seed * 1.7) +
      wobble * 0.4 * Math.cos(a * 2 + seed * 0.6);
    const x = cx + Math.cos(a) * rx * k;
    const y = cy + Math.sin(a) * ry * k;
    parts.push(`${i === 0 ? "M" : "L"}${fmt(x)} ${fmt(y)}`);
  }
  return `${parts.join(" ")} Z`;
}

export interface IsoBoxProps {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  top: string;
  left: string;
  right: string;
  stroke?: string;
  strokeOpacity?: number;
  opacity?: number;
}

export function IsoBlock({
  x,
  y,
  w,
  d,
  h,
  top,
  left,
  right,
  stroke,
  strokeOpacity = 0.2,
  opacity = 1,
}: IsoBoxProps) {
  const kx = 0.866;
  const ky = 0.5;
  const a = [x, y];
  const b = [x + w * kx, y + w * ky];
  const c = [x + (w - d) * kx, y + (w + d) * ky];
  const dPoint = [x - d * kx, y + d * ky];

  const poly = (pts: number[][]) => pts.map((p) => `${fmt(p[0])},${fmt(p[1])}`).join(" ");
  const down = (p: number[]) => [p[0], p[1] + h];

  const strokeProps = stroke
    ? { stroke, strokeWidth: 1.2, strokeOpacity, strokeLinejoin: "round" as const }
    : {};

  return (
    <g opacity={opacity} {...strokeProps}>
      <polygon points={poly([dPoint, c, down(c), down(dPoint)])} fill={left} />
      <polygon points={poly([b, c, down(c), down(b)])} fill={right} />
      <polygon points={poly([a, b, c, dPoint])} fill={top} />
    </g>
  );
}

export function CrossMark({
  x,
  y,
  size = 10,
  color = "#F4F4EE",
  opacity = 0.5,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
  opacity?: number;
}) {
  return (
    <g stroke={color} strokeOpacity={opacity} strokeWidth={1.2}>
      <line x1={x - size} y1={y} x2={x + size} y2={y} />
      <line x1={x} y1={y - size} x2={x} y2={y + size} />
    </g>
  );
}

export function BlueprintGrid({
  id,
  color = "#FFFFFF",
  opacity = 0.07,
  step = 60,
}: {
  id: string;
  color?: string;
  opacity?: number;
  step?: number;
}) {
  return (
    <>
      <defs>
        <pattern id={id} width={step} height={step} patternUnits="userSpaceOnUse">
          <path d={`M${step} 0H0V${step}`} fill="none" stroke={color} strokeOpacity={opacity} strokeWidth={1} />
        </pattern>
      </defs>
      <rect width={POSTER_W} height={POSTER_H} fill={`url(#${id})`} />
    </>
  );
}
