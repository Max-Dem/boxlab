import type { Project } from "@/data/projects";
import { BlueprintGrid, POSTER_H, POSTER_W, type PosterVariant, fmt } from "./helpers";

interface ArtProps {
  project: Project;
  variant: PosterVariant;
  uid: string;
}

function Tube({
  x,
  y,
  w,
  h,
  body,
  cap,
  ink,
  accent,
  alt,
  index,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  body: string;
  cap: string;
  ink: string;
  accent: string;
  alt: string;
  index: number;
}) {
  const cx = x + w / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={w * 0.18} fill={body} />
      <rect x={x + w * 0.16} y={y - 40} width={w * 0.68} height={54} rx={10} fill={cap} />
      <rect x={x + w * 0.08} y={y + 12} width={w * 0.04} height={h - 24} rx={w * 0.02} fill="#FFFFFF" opacity="0.14" />
      <circle cx={cx} cy={y + h * 0.34} r={w * 0.26} fill={accent} opacity={body === accent ? 0.0 : 0.95} />
      <path
        d={`M${cx} ${y + h * 0.34 + w * 0.24} C${cx - w * 0.34} ${y + h * 0.34 + w * 0.04} ${cx - w * 0.2} ${y + h * 0.34 - w * 0.26} ${cx} ${y + h * 0.34 - w * 0.26} C${cx + w * 0.2} ${y + h * 0.34 - w * 0.26} ${cx + w * 0.34} ${y + h * 0.34 + w * 0.04} ${cx} ${y + h * 0.34 + w * 0.24} Z`}
        fill={body === accent ? ink : accent}
        opacity={body === accent ? 0.86 : 1}
      />
      <path d={`M${cx} ${y + h * 0.34 + w * 0.2} V${y + h * 0.34 - w * 0.22}`} stroke={body === accent ? accent : ink} strokeWidth={2.4} opacity="0.55" />
      <line x1={x + w * 0.18} y1={y + h * 0.62} x2={x + w * 0.82} y2={y + h * 0.62} stroke={ink} strokeOpacity="0.3" />
      <text x={x + w * 0.18} y={y + h * 0.72} fontFamily="JetBrains Mono, monospace" fontSize={w * 0.1} fill={ink} letterSpacing="0.14em" opacity="0.75">
        RUTA / 0{index}
      </text>
      <rect x={x + w * 0.18} y={y + h * 0.77} width={w * 0.5} height={w * 0.035} fill={ink} opacity="0.35" />
      <rect x={x + w * 0.18} y={y + h * 0.815} width={w * 0.34} height={w * 0.035} fill={ink} opacity="0.22" />
      <text x={x + w * 0.82} y={y + h * 0.88} textAnchor="end" fontFamily="Syne, sans-serif" fontWeight="800" fontSize={w * 0.16} fill={alt} opacity={body === alt ? 0.95 : 0.7}>
        0{index}
      </text>
    </g>
  );
}

export function RutaArt({ project, variant, uid }: ArtProps) {
  const a = project.accent;
  const b = project.accent2;
  const paper = project.paper;
  const ink = project.ink;

  if (variant === "cover") {
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#111A0D" />
            <stop offset="0.55" stopColor="#0C120A" />
            <stop offset="1" stopColor="#070A06" />
          </linearGradient>
          <linearGradient id={`${uid}-leaf`} x1="0.1" y1="0.9" x2="0.9" y2="0.1">
            <stop offset="0" stopColor="#3D6B22" />
            <stop offset="0.5" stopColor={a} />
            <stop offset="1" stopColor="#E4FFB4" />
          </linearGradient>
          <linearGradient id={`${uid}-ribbon`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor={b} stopOpacity="0.92" />
            <stop offset="1" stopColor={b} stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={a} stopOpacity="0.35" />
            <stop offset="1" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <BlueprintGrid id={`${uid}-grid`} opacity={0.045} />
        <ellipse cx="700" cy="370" rx="470" ry="360" fill={`url(#${uid}-halo)`} />

        <path
          d="M60 830 C 60 470 280 190 760 90 C 700 420 520 720 60 830 Z"
          fill={`url(#${uid}-ribbon)`}
          opacity="0.22"
          transform="translate(150 -40)"
        />
        <path
          d="M90 800 C 110 520 370 250 830 96 C 756 430 590 700 90 800 Z"
          fill={`url(#${uid}-leaf)`}
        />
        <path d="M120 788 C 340 590 590 330 820 108" fill="none" stroke={ink} strokeWidth="7" strokeOpacity="0.38" strokeLinecap="round" />
        {Array.from({ length: 9 }).map((_, i) => {
          const t = (i + 1) / 10;
          const px = fmt(120 + (820 - 120) * t - 36 * Math.sin(t * Math.PI));
          const py = fmt(788 + (108 - 788) * t + 30 * Math.sin(t * Math.PI));
          const len = fmt(46 + 58 * Math.sin(t * Math.PI));
          return (
            <g key={i} stroke={ink} strokeOpacity="0.32" strokeWidth="4" strokeLinecap="round" fill="none">
              <path d={`M${px} ${py} q${fmt(-len * 0.7)} ${fmt(-len * 0.28)} ${fmt(-len)} ${fmt(len * 0.2)}`} />
              <path d={`M${fmt(px + 8)} ${fmt(py - 10)} q${fmt(len * 0.55)} ${fmt(-len * 0.72)} ${fmt(len * 0.86)} ${fmt(-len * 1.04)}`} />
            </g>
          );
        })}

        <path
          d="M1000 772 C 1040 600 918 392 690 286 C 736 512 820 690 1000 772 Z"
          fill="none"
          stroke={b}
          strokeOpacity="0.6"
          strokeWidth="2.4"
        />
        <circle cx="1010" cy="236" r="96" fill="none" stroke={b} strokeOpacity="0.45" strokeDasharray="4 10" />
        <circle cx="1010" cy="236" r="66" fill="none" stroke={a} strokeOpacity="0.9" strokeWidth="2" />
        <circle cx="1010" cy="236" r="12" fill={a} />

        <g fontFamily="JetBrains Mono, monospace" fontSize="13" fill={paper} opacity="0.5" letterSpacing="0.16em">
          <text x="66" y="92">RUTA BOTANICA — FÓRMULA 04</text>
          <text x="1134" y="830" textAnchor="end">SOL / CALM / BALANCE</text>
        </g>

        <g fill={a}>
          {Array.from({ length: 8 }).map((_, i) => (
            <circle key={i} cx={68 + i * 16} cy={862} r={i % 3 === 0 ? 4 : 2.2} opacity={i % 3 === 0 ? 0.95 : 0.45} />
          ))}
        </g>
      </svg>
    );
  }

  if (variant === "a") {
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#151F10" />
            <stop offset="1" stopColor="#080C07" />
          </linearGradient>
          <radialGradient id={`${uid}-seal`} cx="38%" cy="32%" r="80%">
            <stop offset="0" stopColor="#FBF8EC" />
            <stop offset="1" stopColor={b} />
          </radialGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <BlueprintGrid id={`${uid}-grid`} opacity={0.055} />
        <circle cx="790" cy="400" r="252" fill="none" stroke={a} strokeOpacity="0.35" strokeDasharray="3 12" />
        <circle cx="790" cy="400" r="232" fill={`url(#${uid}-seal)`} />
        <circle cx="790" cy="400" r="206" fill="none" stroke={ink} strokeOpacity="0.18" />

        <path
          d="M790 546 C 700 520 662 452 690 372 C 760 384 804 430 790 546 Z"
          fill={ink}
        />
        <path
          d="M790 546 C 890 512 934 436 902 348 C 824 364 778 422 790 546 Z"
          fill={a}
          stroke={ink}
          strokeWidth="3"
        />
        <path d="M790 546 V430" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        <path d="M700 536 C 660 590 640 640 648 700" fill="none" stroke={a} strokeWidth="5" strokeLinecap="round" />

        <g fontFamily="JetBrains Mono, monospace" fontSize="13" fill={paper} opacity="0.55" letterSpacing="0.16em">
          <text x="80" y="120">IDENTITY SYSTEM / 01</text>
          <text x="80" y="146">SINCE 2026 — MINSK</text>
        </g>
        <g>
          {["FÓRMULA", "УПАКОВКА", "ЦИФРОВАЯ СРЕДА", "КОНФИГУРАТОР", "ГАЙДЛАЙН", "КАМПАНИЯ"].map((_, i) => (
            <g key={i}>
              <line x1="80" y1={222 + i * 62} x2="420" y2={222 + i * 62} stroke={paper} strokeOpacity="0.16" />
              <text x="80" y={212 + i * 62} fontFamily="JetBrains Mono, monospace" fontSize="12" fill={a} letterSpacing="0.14em">
                0{i + 1}
              </text>
              <rect x="128" y={200 + i * 62} width={150 + (i % 3) * 56} height="6" rx="3" fill={paper} opacity="0.42" />
            </g>
          ))}
        </g>

        <g transform="translate(1000 760)" fill={a}>
          {Array.from({ length: 11 }).map((_, i) => (
            <rect key={i} x={i * 9} y={0} width={i % 3 === 0 ? 4 : 2} height="42" opacity={i % 3 === 0 ? 0.9 : 0.45} />
          ))}
        </g>
        <path d="M80 700 C 210 640 330 720 480 660" fill="none" stroke={a} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="480" cy="660" r="7" fill={a} />
      </svg>
    );
  }

  if (variant === "b") {
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#16220F" />
            <stop offset="0.6" stopColor="#0C130A" />
            <stop offset="1" stopColor="#070A06" />
          </linearGradient>
          <radialGradient id={`${uid}-halo`} cx="50%" cy="46%" r="55%">
            <stop offset="0" stopColor={a} stopOpacity="0.38" />
            <stop offset="1" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <ellipse cx="600" cy="420" rx="520" ry="330" fill={`url(#${uid}-halo)`} />
        <circle cx="600" cy="420" r="330" fill="none" stroke={paper} strokeOpacity="0.14" />
        <circle cx="600" cy="420" r="356" fill="none" stroke={a} strokeOpacity="0.3" strokeDasharray="2 12" />

        <ellipse cx="590" cy="676" rx="360" ry="34" fill="#000000" opacity="0.45" />

        <Tube x={282} y={286} w={152} h={392} body={paper} cap={a} ink={ink} accent={a} alt={b} index={1} />
        <Tube x={524} y={250} w={152} h={428} body={a} cap={ink} ink={ink} accent={a} alt={ink} index={2} />
        <Tube x={766} y={286} w={152} h={392} body={ink} cap={b} ink={paper} accent={a} alt={a} index={3} />

        <path
          d="M210 650 C 260 600 320 590 380 600 C 350 648 280 670 210 650 Z"
          fill={a}
          opacity="0.9"
        />
        <path d="M236 644 C 280 626 320 614 360 604" fill="none" stroke={ink} strokeOpacity="0.45" strokeWidth="2.5" />

        <g fontFamily="JetBrains Mono, monospace" fontSize="13" fill={paper} opacity="0.55" letterSpacing="0.16em">
          <text x="80" y="110">PACKAGING LINEUP / 14 SKU</text>
          <text x="1120" y="110" textAnchor="end">TUBE 60 ML — RECYCLED HDPE</text>
        </g>

        <g stroke={paper} strokeOpacity="0.4" strokeWidth="1.2">
          <path d="M56 56h28M56 56v28M1144 56h-28M1144 56v28" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6F1E3" />
          <stop offset="1" stopColor="#E8E0CB" />
        </linearGradient>
        <linearGradient id={`${uid}-jar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1B2615" />
          <stop offset="1" stopColor="#0C1208" />
        </linearGradient>
      </defs>
      <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
      <BlueprintGrid id={`${uid}-grid`} color={ink} opacity={0.08} />
      <text x="1180" y="790" textAnchor="end" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="520" fill="none" stroke={ink} strokeOpacity="0.1" strokeWidth="2">
        04
      </text>

      <text x="82" y="118" fontFamily="JetBrains Mono, monospace" fontSize="14" fill={ink} opacity="0.62" letterSpacing="0.16em">
        FORMULA CONFIGURATOR / WEBGL
      </text>
      <line x1="82" y1="150" x2="520" y2="150" stroke={ink} strokeOpacity="0.2" />

      <g fill={ink}>
        <rect x="82" y="190" width={360} height="16" rx="2" opacity="0.85" />
        <rect x="82" y="220" width={310} height="16" rx="2" opacity="0.85" />
        <rect x="82" y="250" width={210} height="16" rx="2" fill={a} />
      </g>
      <g fill={ink} opacity="0.3">
        <rect x="82" y="300" width={420} height="8" rx="4" />
        <rect x="82" y="322" width={380} height="8" rx="4" />
        <rect x="82" y="344" width={404} height="8" rx="4" />
      </g>

      {[
        { label: "СОН", v: 0.58 },
        { label: "ТОНУС", v: 0.82 },
        { label: "КОЖА", v: 0.4 },
      ].map((row, i) => (
        <g key={row.label} transform={`translate(82 ${430 + i * 58})`}>
          <text x="0" y="4" fontFamily="JetBrains Mono, monospace" fontSize="13" fill={ink} opacity="0.7" letterSpacing="0.12em">
            {row.label}
          </text>
          <line x1="110" y1="0" x2="430" y2="0" stroke={ink} strokeOpacity="0.2" />
          <line x1="110" y1="0" x2={110 + 320 * row.v} y2="0" stroke={ink} strokeWidth="3" />
          <circle cx={110 + 320 * row.v} cy="0" r="8" fill={a} stroke={ink} strokeWidth="2.4" />
        </g>
      ))}

      <g transform="translate(82 700)">
        <rect x="0" y="0" width="70" height="4" fill={ink} opacity="0.8" />
        <rect x="82" y="-10" width="3" height="26" fill={ink} opacity="0.8" />
        <rect x="92" y="-10" width="6" height="26" fill={ink} opacity="0.8" />
        <rect x="106" y="0" width="32" height="4" fill={ink} opacity="0.8" />
        <rect x="148" y="0" width="4" height="4" fill={ink} opacity="0.8" />
        <rect x="160" y="-10" width="3" height="26" fill={ink} opacity="0.8" />
        <rect x="172" y="0" width="54" height="4" fill={ink} opacity="0.8" />
        <rect x="236" y="0" width="3" height="4" fill={ink} opacity="0.8" />
      </g>

      <g transform="translate(648 122)">
        <rect x="0" y="0" width="334" height="84" rx="26" fill={a} stroke={ink} strokeWidth="3" />
        <line x1="44" y1="42" x2="290" y2="42" stroke={ink} strokeOpacity="0.22" strokeWidth="2" />
        <rect x="0" y="36" width="334" height="470" rx="54" fill={`url(#${uid}-jar)`} />
        <rect x="26" y="60" width="14" height="400" rx="7" fill="#FFFFFF" opacity="0.12" />
        <path
          d="M170 404 C 104 386 84 322 118 250 C 182 268 204 330 170 404 Z"
          fill={a}
        />
        <path
          d="M172 404 C 248 380 274 310 242 236 C 174 258 148 322 172 404 Z"
          fill="#E9F7CD"
          opacity="0.9"
        />
        <path d="M170 408 V306" stroke={ink} strokeWidth="6" strokeLinecap="round" />
        <path d="M170 408 C 196 436 236 450 268 446" fill="none" stroke={a} strokeWidth="5" strokeLinecap="round" />
        <rect x="44" y="434" width="246" height="126" rx="14" fill={paper} />
        <text x="66" y="474" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="38" fill={ink} letterSpacing="-0.02em">
          RUTA
        </text>
        <text x="66" y="500" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={ink} opacity="0.62" letterSpacing="0.14em">
          FÓRMULA 04 — CALMA
        </text>
        <line x1="66" y1="516" x2="268" y2="516" stroke={ink} strokeOpacity="0.2" />
        <line x1="66" y1="530" x2="212" y2="530" stroke={ink} strokeOpacity="0.35" strokeWidth="5" />
        <line x1="66" y1="544" x2="166" y2="544" stroke={ink} strokeOpacity="0.2" strokeWidth="5" />
        <text x="268" y="544" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={ink} opacity="0.55">
          60 ML
        </text>
      </g>

      <g stroke={ink} strokeOpacity="0.32" strokeWidth="1.2">
        <path d="M1010 250V700M994 250H1026M994 700H1026" />
      </g>
      <text x="1010" y="740" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={ink} opacity="0.55" letterSpacing="0.12em">
        LIVE CONFIG / 3D
      </text>
    </svg>
  );
}
