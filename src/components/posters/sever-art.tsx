import type { Project } from "@/data/projects";
import { BlueprintGrid, CrossMark, POSTER_H, POSTER_W, type PosterVariant, contourPath, fmt } from "./helpers";

interface ArtProps {
  project: Project;
  variant: PosterVariant;
  uid: string;
}

const RINGS = [70, 112, 158, 208, 262, 320, 384, 452];

export function SeverArt({ project, variant, uid }: ArtProps) {
  const a = project.accent;
  const b = project.accent2;
  const paper = project.paper;
  const ink = project.ink;

  if (variant === "cover") {
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <radialGradient id={`${uid}-bg`} cx="68%" cy="44%" r="82%">
            <stop offset="0" stopColor="#232B31" />
            <stop offset="0.45" stopColor="#12161A" />
            <stop offset="1" stopColor="#08090B" />
          </radialGradient>
          <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor="#FFC08C" />
            <stop offset="0.45" stopColor={a} />
            <stop offset="1" stopColor="#C43A0C" />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={a} stopOpacity="0.42" />
            <stop offset="1" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <BlueprintGrid id={`${uid}-grid`} opacity={0.055} step={50} />
        <ellipse cx="820" cy="410" rx="430" ry="360" fill={`url(#${uid}-glow)`} />

        <g>
          {RINGS.map((r, i) => (
            <path
              key={r}
              d={contourPath(820, 405, r * 1.3, r * 0.92, 1.4 + i * 0.62, 0.085 + i * 0.006, 84)}
              fill={i === 3 ? a : "none"}
              fillOpacity={i === 3 ? 0.14 : undefined}
              stroke={i === 3 ? a : i === 5 ? b : paper}
              strokeOpacity={i === 3 ? 0.95 : i === 5 ? 0.55 : 0.24 - i * 0.015}
              strokeWidth={i === 3 ? 3.2 : 1.3}
            />
          ))}
        </g>

        <circle cx="820" cy="405" r="138" fill={`url(#${uid}-sun)`} />
        <circle cx="820" cy="405" r="138" fill="none" stroke={paper} strokeOpacity="0.25" />
        <circle cx="820" cy="405" r="178" fill="none" stroke={paper} strokeOpacity="0.2" strokeDasharray="2 10" />

        <path d="M820 405 L1170 190" stroke={a} strokeWidth="2.2" />
        <path d="M820 405 L1170 190 A430 430 0 0 0 1140 150 Z" fill={a} opacity="0.14" />
        <path d="M820 405 L470 640" stroke={b} strokeWidth="1.6" strokeDasharray="5 8" opacity="0.8" />

        <g stroke={paper} strokeOpacity="0.22" strokeWidth="1">
          <path d="M430 405H1180M820 70V770" />
        </g>
        <CrossMark x={820} y={405} size={20} color={paper} opacity={0.8} />
        <CrossMark x={1056} y={282} size={11} color={a} opacity={0.95} />
        <CrossMark x={528} y={556} size={11} color={b} opacity={0.9} />

        <g stroke={paper} strokeOpacity="0.3" strokeWidth="1.2">
          {Array.from({ length: 24 }).map((_, i) => (
            <line key={i} x1={1146} y1={150 + i * 24} x2={i % 4 === 0 ? 1124 : 1134} y2={150 + i * 24} />
          ))}
        </g>

        <g fontFamily="JetBrains Mono, monospace" fontSize="13" fill={paper} opacity="0.6" letterSpacing="0.14em">
          <text x="66" y="96">SEVER ROBOTICS — TELEMETRY 07</text>
          <text x="1150" y="804" textAnchor="end">AZ 041° / DEPTH 1 240 M</text>
          <text x="1150" y="826" textAnchor="end">LAT 67.42 N / LON 51.08 E</text>
        </g>
        <g stroke={paper} strokeOpacity="0.4" strokeWidth="1.2">
          <path d="M56 56h28M56 56v28M1144 56h-28M1144 56v28M56 844h28M56 844v-28" />
        </g>
      </svg>
    );
  }

  if (variant === "a") {
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0" stopColor="#101418" />
            <stop offset="0.6" stopColor="#0C0F12" />
            <stop offset="1" stopColor="#161B20" />
          </linearGradient>
          <linearGradient id={`${uid}-ridge`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={a} />
            <stop offset="1" stopColor="#A6330A" />
          </linearGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <BlueprintGrid id={`${uid}-grid`} opacity={0.05} step={50} />

        <path d={contourPath(660, 430, 520, 300, 3.2, 0.16, 96)} fill={`url(#${uid}-ridge)`} opacity="0.92" />
        <path d={contourPath(660, 430, 430, 244, 3.2, 0.16, 96)} fill="#101418" />
        <path d={contourPath(660, 430, 336, 186, 3.2, 0.16, 96)} fill={`url(#${uid}-ridge)`} opacity="0.86" />
        <path d={contourPath(660, 430, 246, 134, 3.2, 0.16, 96)} fill="#101418" />
        <path d={contourPath(660, 430, 160, 84, 3.2, 0.16, 96)} fill={a} />

        {[560, 620, 700, 790, 890].map((r, i) => (
          <path
            key={r}
            d={contourPath(660, 430, r * 1.34, r * 0.78, 5 + i * 0.8, 0.12, 90)}
            fill="none"
            stroke={paper}
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
        ))}

        <path
          d="M170 610 L390 356 L560 470 L760 250 L980 330 L1080 190"
          fill="none"
          stroke={b}
          strokeWidth="2.2"
          strokeDasharray="7 7"
        />
        {[
          { x: 170, y: 610, label: "D-01" },
          { x: 560, y: 470, label: "D-02" },
          { x: 760, y: 250, label: "D-03" },
        ].map((p) => (
          <g key={p.label}>
            <circle cx={p.x} cy={p.y} r="22" fill="none" stroke={b} strokeOpacity="0.6" />
            <circle cx={p.x} cy={p.y} r="8" fill={b} />
            <circle cx={p.x} cy={p.y} r="3" fill={ink} />
            <text x={p.x + 32} y={p.y + 5} fontFamily="JetBrains Mono, monospace" fontSize="13" fill={paper} opacity="0.85" letterSpacing="0.12em">
              {p.label}
            </text>
          </g>
        ))}

        <g transform="translate(1120 170)">
          <circle cx="0" cy="0" r="46" fill="none" stroke={paper} strokeOpacity="0.3" />
          <path d="M0 -34 L10 10 L0 2 L-10 10 Z" fill={a} />
          <text x="0" y="-58" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fill={paper} opacity="0.6">
            N
          </text>
        </g>

        <g transform="translate(80 790)">
          <line x1="0" y1="0" x2="240" y2="0" stroke={paper} strokeOpacity="0.5" strokeWidth="2" />
          <line x1="0" y1="-8" x2="0" y2="8" stroke={paper} strokeOpacity="0.5" strokeWidth="2" />
          <line x1="120" y1="-8" x2="120" y2="8" stroke={paper} strokeOpacity="0.5" strokeWidth="1.4" />
          <line x1="240" y1="-8" x2="240" y2="8" stroke={paper} strokeOpacity="0.5" strokeWidth="2" />
          <text x="240" y="28" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="12" fill={paper} opacity="0.6" letterSpacing="0.1em">
            0 — 500 M
          </text>
        </g>
      </svg>
    );
  }

  if (variant === "b") {
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#13171B" />
            <stop offset="1" stopColor="#090B0D" />
          </linearGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <BlueprintGrid id={`${uid}-grid`} opacity={0.05} step={50} />
        <rect x="596" y="88" width="530" height="712" rx="10" fill="#0E1215" stroke={paper} strokeOpacity="0.14" />
        <rect x="620" y="112" width="482" height="352" rx="4" fill="#0A0D0F" stroke={paper} strokeOpacity="0.1" />
        {[64, 108, 154, 204, 258, 314].map((r, i) => (
          <path
            key={r}
            d={contourPath(860, 292, r * 1.42, r * 0.92, 2 + i * 0.7, 0.11, 72)}
            fill="none"
            stroke={i === 2 ? a : i === 4 ? b : paper}
            strokeOpacity={i === 2 ? 0.9 : i === 4 ? 0.6 : 0.2}
            strokeWidth={i === 2 ? 2.4 : 1.1}
          />
        ))}
        <circle cx="912" cy="268" r="9" fill={a} />
        <circle cx="912" cy="268" r="22" fill="none" stroke={a} strokeOpacity="0.55" />
        <text x="640" y="140" fontFamily="JetBrains Mono, monospace" fontSize="12" fill={paper} opacity="0.55" letterSpacing="0.14em">
          RELIEF / LIVE FEED
        </text>

        <rect x="620" y="484" width="232" height="170" rx="4" fill="#0A0D0F" stroke={paper} strokeOpacity="0.1" />
        <text x="640" y="514" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={paper} opacity="0.5" letterSpacing="0.14em">
          FLOW RATE
        </text>
        <text x="640" y="586" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="64" fill={a} letterSpacing="-0.03em">
          12 800
        </text>
        <rect x="640" y="608" width="190" height="6" rx="3" fill={paper} opacity="0.14" />
        <rect x="640" y="608" width="138" height="6" rx="3" fill={a} />
        <text x="640" y="638" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={paper} opacity="0.45" letterSpacing="0.1em">
          M³ / SUT — TARGET +12%
        </text>

        <rect x="868" y="484" width="234" height="170" rx="4" fill="#0A0D0F" stroke={paper} strokeOpacity="0.1" />
        <text x="888" y="514" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={paper} opacity="0.5" letterSpacing="0.14em">
          PRESSURE
        </text>
        <circle cx="985" cy="580" r="54" fill="none" stroke={paper} strokeOpacity="0.15" strokeWidth="10" />
        <path d="M 937 606 A 54 54 0 1 1 1030 604" fill="none" stroke={b} strokeWidth="10" strokeLinecap="round" />
        <text x="985" y="588" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="20" fill={paper}>
          4.2
        </text>
        <text x="985" y="606" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={paper} opacity="0.5">
          BAR
        </text>

        <g transform="translate(620 678)">
          {Array.from({ length: 22 }).map((_, i) => {
            const h = fmt(18 + 54 * Math.abs(Math.sin(i * 0.6 + 1.1)));
            return <rect key={i} x={fmt(i * 22.4)} y={fmt(88 - h)} width="10" height={h} rx="2" fill={i === 15 ? a : i % 4 === 0 ? b : paper} opacity={i === 15 ? 1 : 0.32} />;
          })}
          <line x1="0" y1="88" x2="492" y2="88" stroke={paper} strokeOpacity="0.2" />
        </g>

        <g fontFamily="JetBrains Mono, monospace" fontSize="13" fill={paper} opacity="0.55" letterSpacing="0.14em">
          <text x="62" y="106">PULT / OPERATOR VIEW</text>
          <text x="62" y="132" fill={a} opacity="0.9">
            ● SHIFT B — ACTIVE
          </text>
          <text x="62" y="712">ONE HAND. ONE SCREEN.</text>
          <text x="62" y="734">ZERO TRAINING.</text>
        </g>
        <g stroke={paper} strokeOpacity="0.4" strokeWidth="1.2">
          <path d="M56 56h28M56 56v28M56 844h28" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F2EC" />
          <stop offset="1" stopColor="#E4E1D8" />
        </linearGradient>
      </defs>
      <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
      <BlueprintGrid id={`${uid}-grid`} color={ink} opacity={0.07} step={50} />

      <rect x="0" y="0" width="1200" height="16" fill={a} />
      <text x="72" y="96" fontFamily="JetBrains Mono, monospace" fontSize="13" fill={ink} opacity="0.62" letterSpacing="0.16em">
        SEVER ROBOTICS / ANNUAL REPORT — 2025
      </text>
      <line x1="72" y1="120" x2="1128" y2="120" stroke={ink} strokeOpacity="0.25" />

      <text x="72" y="228" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="92" fill={ink} letterSpacing="-0.04em">
        07
      </text>
      <text x="74" y="262" fontFamily="JetBrains Mono, monospace" fontSize="12" fill={ink} opacity="0.55" letterSpacing="0.14em">
        RELIEF / INTERFACE / FIELD
      </text>

      <g fill={ink}>
        <rect x="74" y="312" width="330" height="13" rx="2" opacity="0.86" />
        <rect x="74" y="340" width="280" height="13" rx="2" opacity="0.86" />
        <rect x="74" y="368" width="306" height="13" rx="2" fill={a} />
      </g>
      <g fill={ink} opacity="0.26">
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x="74" y={420 + i * 22} width={320 - (i % 3) * 46} height="8" rx="4" />
        ))}
      </g>

      <g transform="translate(560 250)">
        {[52, 88, 126, 168, 214, 264].map((r, i) => (
          <path
            key={r}
            d={contourPath(240, 200, r * 1.42, r * 0.96, 4 + i * 0.8, 0.12, 80)}
            fill="none"
            stroke={i === 1 ? a : i === 3 ? a : ink}
            strokeOpacity={i === 1 || i === 3 ? 0.95 : 0.3}
            strokeWidth={i === 1 || i === 3 ? 2.6 : 1.2}
          />
        ))}
        <circle cx="240" cy="200" r="56" fill={a} />
        <circle cx="240" cy="200" r="56" fill="none" stroke={ink} strokeWidth="2" />
        <path d="M240 116V284M156 200H324" stroke={ink} strokeOpacity="0.4" />
        <CrossMark x={478} y={92} size={12} color={ink} opacity={0.7} />
        <CrossMark x={40} y={318} size={12} color={a} opacity={0.95} />
      </g>

      <g transform="translate(74 700)">
        <rect x="0" y="0" width="384" height="2" fill={ink} opacity="0.8" />
        <rect x="0" y="14" width="384" height="8" rx="4" fill={ink} opacity="0.22" />
        <rect x="0" y="14" width="296" height="8" rx="4" fill={a} />
        <text x="0" y="52" fontFamily="JetBrains Mono, monospace" fontSize="12" fill={ink} opacity="0.6" letterSpacing="0.12em">
          OPERATOR LOAD −44% / 12 800 SCREENS
        </text>
      </g>

      <g stroke={ink} strokeOpacity="0.35" strokeWidth="1.2">
        <path d="M1128 170v56M1128 442v56M1128 690v56" />
      </g>
    </svg>
  );
}
