import type { Project } from "@/data/projects";
import { BlueprintGrid, POSTER_H, POSTER_W, type PosterVariant, fmt, wavePath } from "./helpers";

interface ArtProps {
  project: Project;
  variant: PosterVariant;
  uid: string;
}

function Equalizer({
  x0,
  yBase,
  count,
  step,
  maxHeight,
  seed,
  accent,
  alt,
  paper,
}: {
  x0: number;
  yBase: number;
  count: number;
  step: number;
  maxHeight: number;
  seed: number;
  accent: string;
  alt: string;
  paper: string;
}) {
  const bars = Array.from({ length: count }, (_, i) => {
    const wave = 0.5 + 0.5 * Math.sin(i * 0.62 + seed) * Math.cos(i * 0.21 + seed * 0.5);
    const spike = i % 7 === seed % 7 ? 0.95 : 0.45 + wave * 0.55;
    return { h: fmt(maxHeight * spike * (0.55 + 0.45 * Math.sin((i / count) * Math.PI))), i };
  });

  return (
    <g>
      {bars.map(({ h, i }) => {
        const fill = i % 9 === 0 ? paper : i % 3 === 0 ? alt : accent;
        return (
          <rect
            key={i}
            x={fmt(x0 + i * step)}
            y={fmt(yBase - h)}
            width={fmt(step * 0.56)}
            height={h}
            rx={fmt(step * 0.28)}
            fill={fill}
            opacity={i % 5 === 0 ? 0.95 : 0.78}
          />
        );
      })}
    </g>
  );
}

function Sleeve({
  x,
  y,
  size,
  fill,
  kind,
  accent,
  alt,
  paper,
  ink,
}: {
  x: number;
  y: number;
  size: number;
  fill: string;
  kind: number;
  accent: string;
  alt: string;
  paper: string;
  ink: string;
}) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  return (
    <g>
      <rect x={x} y={y} width={size} height={size} rx={4} fill={fill} />
      {kind === 0 && (
        <>
          <circle cx={cx} cy={cy} r={size * 0.3} fill="none" stroke={ink} strokeWidth={size * 0.075} />
          <path d={wavePath(cy, size * 0.07, 1.2, 0.4, { x0: x + size * 0.14, x1: x + size * 0.86 })} fill="none" stroke={ink} strokeWidth={size * 0.045} strokeLinecap="round" />
        </>
      )}
      {kind === 1 && (
        <>
          <circle cx={cx + size * 0.08} cy={cy - size * 0.04} r={size * 0.29} fill={alt} />
          <circle cx={cx - size * 0.08} cy={cy + size * 0.05} r={size * 0.29} fill="none" stroke={paper} strokeWidth={size * 0.05} />
          <circle cx={cx - size * 0.08} cy={cy + size * 0.05} r={size * 0.11} fill={paper} />
        </>
      )}
      {kind === 2 && (
        <>
          {Array.from({ length: 7 }).map((_, i) => (
            <rect
              key={i}
              x={x + size * 0.16 + i * size * 0.1}
              y={y + size * 0.2 + (i % 2) * size * 0.16}
              width={size * 0.055}
              height={size * (0.58 - (i % 2) * 0.2)}
              fill={i % 2 === 0 ? ink : accent}
              rx={size * 0.03}
            />
          ))}
        </>
      )}
      {kind === 3 && (
        <>
          <rect x={x + size * 0.14} y={y + size * 0.14} width={size * 0.72} height={size * 0.72} fill="none" stroke={paper} strokeWidth={1.4} />
          <circle cx={cx} cy={cy} r={size * 0.25} fill={accent} />
          <path d={`M${x + size * 0.14} ${cy + size * 0.18} Q${cx} ${cy - size * 0.2} ${x + size * 0.86} ${cy + size * 0.18}`} fill="none" stroke={ink} strokeWidth={size * 0.05} />
        </>
      )}
      {kind === 4 && (
        <>
          <path d={`M${x} ${y + size * 0.5} L${x + size} ${y + size * 0.5} L${x + size} ${y + size} L${x} ${y + size} Z`} fill={alt} />
          <circle cx={cx} cy={y + size * 0.5} r={size * 0.25} fill={paper} />
          <circle cx={cx} cy={y + size * 0.5} r={size * 0.13} fill={ink} />
        </>
      )}
      {kind === 5 && (
        <>
          <path d={wavePath(cy - size * 0.1, size * 0.1, 1.5, 0.2, { x0: x + size * 0.08, x1: x + size * 0.92 })} fill="none" stroke={ink} strokeWidth={size * 0.055} strokeLinecap="round" />
          <path d={wavePath(cy + size * 0.1, size * 0.1, 1.5, 2.2, { x0: x + size * 0.08, x1: x + size * 0.92 })} fill="none" stroke={alt} strokeWidth={size * 0.055} strokeLinecap="round" />
          <circle cx={x + size * 0.82} cy={y + size * 0.2} r={size * 0.035} fill={ink} />
        </>
      )}
      <text x={x + size * 0.08} y={y + size - size * 0.06} fontFamily="JetBrains Mono, monospace" fontSize={size * 0.045} fill={kind === 1 || kind === 0 || kind === 4 ? ink : paper} letterSpacing="0.12em" opacity="0.7">
        FAZA 0{kind + 1}
      </text>
    </g>
  );
}

export function VolnaArt({ project, variant, uid }: ArtProps) {
  const a = project.accent;
  const b = project.accent2;
  const paper = project.paper;
  const ink = project.ink;

  if (variant === "cover") {
    const bars = Array.from({ length: 29 }, (_, i) => {
      const h = fmt(18 + 92 * Math.abs(Math.sin(i * 0.55 + 0.4) * Math.cos(i * 0.17)));
      return { i, h };
    });
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <radialGradient id={`${uid}-bg`} cx="70%" cy="38%" r="88%">
            <stop offset="0" stopColor="#152B55" />
            <stop offset="0.5" stopColor="#0A1224" />
            <stop offset="1" stopColor="#05070D" />
          </radialGradient>
          <linearGradient id={`${uid}-ring`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={a} />
            <stop offset="0.46" stopColor={paper} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
          <linearGradient id={`${uid}-core`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={b} />
            <stop offset="1" stopColor={a} />
          </linearGradient>
          <filter id={`${uid}-blur`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="46" />
          </filter>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <BlueprintGrid id={`${uid}-grid`} opacity={0.055} />
        <ellipse cx="790" cy="480" rx="310" ry="250" fill={b} opacity="0.4" filter={`url(#${uid}-blur)`} />
        <ellipse cx="980" cy="270" rx="160" ry="130" fill={a} opacity="0.16" filter={`url(#${uid}-blur)`} />

        <g transform="translate(770 390)">
          <circle r="336" fill="none" stroke={paper} strokeOpacity="0.14" strokeDasharray="2 12" />
          <circle r="286" fill="none" stroke={paper} strokeOpacity="0.2" />
          <circle r="252" fill="none" stroke={`url(#${uid}-ring)`} strokeWidth="86" />
          <circle r="252" fill="none" stroke={paper} strokeOpacity="0.16" strokeWidth="1" />
          <circle r="196" fill={ink} opacity="0.92" stroke={paper} strokeOpacity="0.18" />
          <circle r="132" fill={`url(#${uid}-core)`} opacity="0.9" />
          <circle r="132" fill="none" stroke={paper} strokeOpacity="0.35" />
          {bars.map(({ i, h }) => (
            <rect
              key={i}
              x={fmt(-104 + i * 7.4)}
              y={fmt(-h / 2)}
              width="3.4"
              height={h}
              rx="1.7"
              fill={ink}
              opacity={i % 4 === 0 ? 0.95 : 0.78}
            />
          ))}
          <circle r="10" fill={a} stroke={ink} strokeWidth="3" />
          <path d="M-330 0H-300M300 0H330M0-330V-300M0 300V330" stroke={paper} strokeOpacity="0.35" strokeWidth="1.2" />
        </g>

        <g opacity="0.9">
          <path d={wavePath(660, 24, 2.6, 0.6, { x0: 60, x1: 1140 })} fill="none" stroke={a} strokeWidth="2.4" />
          <path d={wavePath(684, 14, 3.4, 2.1, { x0: 60, x1: 1140 })} fill="none" stroke={b} strokeWidth="1.8" opacity="0.9" />
        </g>

        <g fontFamily="JetBrains Mono, monospace" fontSize="13" fill={paper} opacity="0.58" letterSpacing="0.14em">
          <text x="784" y="92">FREQ 128.4 HZ</text>
          <text x="800" y="744">33.3 RPM / STEREO</text>
          <text x="66" y="110">VOLNA RECORDINGS — 2026</text>
        </g>

        <g stroke={paper} strokeOpacity="0.4" strokeWidth="1.2">
          <path d="M56 56h30M56 56v30M1144 56h-30M1144 56v30M56 844h30M56 844v-30M1144 844h-30M1144 844v-30" />
        </g>
      </svg>
    );
  }

  if (variant === "a") {
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0C1830" />
            <stop offset="1" stopColor="#070A12" />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={a} stopOpacity="0.3" />
            <stop offset="1" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <BlueprintGrid id={`${uid}-grid`} opacity={0.07} />
        <circle cx="400" cy="430" r="390" fill={`url(#${uid}-glow)`} />
        <circle cx="452" cy="474" r="266" fill="none" stroke={b} strokeWidth="46" opacity="0.85" />
        <circle cx="400" cy="430" r="250" fill={a} />
        <clipPath id={`${uid}-disc`}>
          <circle cx="400" cy="430" r="250" />
        </clipPath>
        <g clipPath={`url(#${uid}-disc)`}>
          <path d={wavePath(340, 38, 2.2, 0.2, { x0: 120, x1: 680, taper: false })} fill="none" stroke={ink} strokeWidth="34" strokeLinecap="round" />
          <path d={wavePath(430, 38, 2.2, 0.2, { x0: 120, x1: 680, taper: false })} fill="none" stroke={ink} strokeWidth="34" strokeLinecap="round" />
          <path d={wavePath(520, 38, 2.2, 0.2, { x0: 120, x1: 680, taper: false })} fill="none" stroke={ink} strokeWidth="34" strokeLinecap="round" />
        </g>
        <circle cx="400" cy="430" r="284" fill="none" stroke={paper} strokeOpacity="0.22" strokeDasharray="3 10" />
        <g stroke={paper} strokeOpacity="0.35" strokeWidth="1.2">
          <path d="M400 120V150M400 710V740M90 430H120M680 430H710" />
        </g>

        <g opacity="0.94">
          {Array.from({ length: 18 }).map((_, i) => {
            const h = fmt(70 + 250 * Math.abs(Math.sin(i * 0.68 + 1.2)));
            return (
              <rect
                key={i}
                x={804 + i * 18}
                y={fmt(640 - h)}
                width="7"
                height={h}
                rx="3.5"
                fill={i % 4 === 0 ? a : i % 2 === 0 ? b : paper}
                opacity={i % 3 === 0 ? 0.95 : 0.55}
              />
            );
          })}
          <path d="M790 670H1150" stroke={paper} strokeOpacity="0.25" />
          <text x="792" y="710" fontFamily="JetBrains Mono, monospace" fontSize="15" fill={paper} opacity="0.65" letterSpacing="0.14em">
            AMPLITUDE / 96 KHZ
          </text>
        </g>

        <circle cx="1010" cy="230" r="78" fill="none" stroke={paper} strokeOpacity="0.28" />
        <path d="M1010 152V308M932 230H1088" stroke={paper} strokeOpacity="0.25" />
        <circle cx="1010" cy="230" r="10" fill={a} />

        <g stroke={paper} strokeOpacity="0.4" strokeWidth="1.2">
          <path d="M56 56h30M56 56v30M1144 56h-30M1144 56v30M56 844h30M56 844v-30M1144 844h-30M1144 844v-30" />
        </g>
      </svg>
    );
  }

  if (variant === "b") {
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0B1730" />
            <stop offset="0.55" stopColor="#070B15" />
            <stop offset="1" stopColor="#04060A" />
          </linearGradient>
          <linearGradient id={`${uid}-side`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={b} stopOpacity="0" />
            <stop offset="1" stopColor={a} stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <BlueprintGrid id={`${uid}-grid`} opacity={0.06} />

        <circle cx="610" cy="330" r="286" fill={b} opacity="0.92" />
        <circle cx="610" cy="330" r="286" fill="none" stroke={paper} strokeOpacity="0.2" />
        <path d="M610 44 A286 286 0 0 1 896 330 L610 330 Z" fill={a} />
        <circle cx="610" cy="330" r="170" fill={ink} opacity="0.86" stroke={paper} strokeOpacity="0.25" />
        <path d={wavePath(330, 34, 2.6, 0.4, { x0: 470, x1: 750, taper: false })} fill="none" stroke={a} strokeWidth="16" strokeLinecap="round" />
        <path d={wavePath(372, 22, 2.6, 1.8, { x0: 490, x1: 730, taper: false })} fill="none" stroke={paper} strokeWidth="8" strokeLinecap="round" opacity="0.85" />

        <text x="986" y="236" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="13" fill={paper} opacity="0.55" letterSpacing="0.16em">
          RELEASE 03 / LIVE
        </text>
        <text x="1142" y="372" textAnchor="end" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="230" fill="none" stroke={paper} strokeOpacity="0.18" strokeWidth="2">
          03
        </text>

        <rect x="0" y="560" width="1200" height="340" fill="url(#${uid}-side)" opacity="0.1" />
        <Equalizer x0={78} yBase={738} count={42} step={25} maxHeight={260} seed={3} accent={a} alt={b} paper={paper} />
        <line x1="60" y1="750" x2="1140" y2="750" stroke={paper} strokeOpacity="0.25" />
        <g fontFamily="JetBrains Mono, monospace" fontSize="12" fill={paper} opacity="0.55" letterSpacing="0.12em">
          <text x="78" y="790">00:00</text>
          <text x="590" y="790" textAnchor="middle">FAZA / CLUB MIX — 04:38</text>
          <text x="1140" y="790" textAnchor="end">04:38</text>
        </g>
        <g stroke={paper} strokeOpacity="0.4" strokeWidth="1.2">
          <path d="M56 56h30M56 56v30M1144 56h-30M1144 56v30" />
        </g>
      </svg>
    );
  }

  const kinds = [
    { kind: 0, fill: a },
    { kind: 1, fill: b },
    { kind: 2, fill: ink },
    { kind: 3, fill: b },
    { kind: 4, fill: paper },
    { kind: 5, fill: "#101A33" },
  ];

  return (
    <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0A1428" />
          <stop offset="1" stopColor="#05070C" />
        </linearGradient>
      </defs>
      <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
      <BlueprintGrid id={`${uid}-grid`} opacity={0.05} />
      <g transform="translate(150 66)">
        {kinds.map((item, index) => {
          const col = index % 3;
          const row = Math.floor(index / 3);
          return (
            <Sleeve
              key={index}
              x={col * 305}
              y={row * 305}
              size={272}
              fill={item.fill}
              kind={item.kind}
              accent={a}
              alt={b}
              paper={paper}
              ink={index === 2 || index === 5 ? paper : ink}
            />
          );
        })}
      </g>
      <g opacity="0.6">
        <circle cx="120" cy="180" r="42" fill="none" stroke={a} strokeWidth="2" />
        <circle cx="120" cy="180" r="16" fill={a} />
        <text x="78" y="262" fontFamily="JetBrains Mono, monospace" fontSize="12" fill={paper} letterSpacing="0.14em" transform="rotate(-90 78 262)">
          SIX SLEEVES / ONE GRID
        </text>
      </g>
    </svg>
  );
}
