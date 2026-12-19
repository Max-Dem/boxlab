import type { Project } from "@/data/projects";
import { BlueprintGrid, POSTER_H, POSTER_W, type PosterVariant, wavePath } from "./helpers";

interface ArtProps {
  project: Project;
  variant: PosterVariant;
  uid: string;
}

export function TishArt({ project, variant, uid }: ArtProps) {
  const a = project.accent;
  const b = project.accent2;
  const paper = project.paper;
  const ink = project.ink;

  if (variant === "cover") {
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <radialGradient id={`${uid}-bg`} cx="66%" cy="50%" r="82%">
            <stop offset="0" stopColor="#2A1F20" />
            <stop offset="0.45" stopColor="#151114" />
            <stop offset="1" stopColor="#0A090B" />
          </radialGradient>
          <radialGradient id={`${uid}-lamp`} cx="42%" cy="36%" r="72%">
            <stop offset="0" stopColor="#FFF0B8" />
            <stop offset="0.45" stopColor={a} />
            <stop offset="1" stopColor="#E3A81E" />
          </radialGradient>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={a} stopOpacity="0.4" />
            <stop offset="0.55" stopColor={b} stopOpacity="0.12" />
            <stop offset="1" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <ellipse cx="790" cy="520" rx="480" ry="380" fill={`url(#${uid}-glow)`} />

        <line x1="790" y1="-10" x2="790" y2="276" stroke={paper} strokeOpacity="0.55" strokeWidth="2.4" />
        <rect x="762" y="268" width="56" height="34" rx="10" fill={ink} stroke={paper} strokeOpacity="0.35" />

        <path d="M 430 520 A 360 360 0 0 1 1150 520" fill="none" stroke={b} strokeOpacity="0.5" strokeWidth="2.4" />
        <path d="M 500 560 A 292 292 0 0 1 1082 560" fill="none" stroke={paper} strokeOpacity="0.24" strokeWidth="1.6" strokeDasharray="2 10" />
        <path d="M 340 610 A 452 452 0 0 1 1200 610" fill="none" stroke={a} strokeOpacity="0.3" strokeWidth="2" />

        <circle cx="790" cy="492" r="224" fill={`url(#${uid}-lamp)`} />
        <circle cx="790" cy="492" r="224" fill="none" stroke={paper} strokeOpacity="0.25" />
        <clipPath id={`${uid}-lamp-clip`}>
          <circle cx="790" cy="492" r="224" />
        </clipPath>
        <g clipPath={`url(#${uid}-lamp-clip)`} opacity="0.5">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1="540" y1={330 + i * 42} x2="1040" y2={330 + i * 42} stroke={ink} strokeOpacity="0.16" strokeWidth="3" />
          ))}
        </g>
        <ellipse cx="790" cy="742" rx="250" ry="20" fill="#000000" opacity="0.45" />

        <g>
          <rect x="86" y="420" width="228" height="30" rx="15" fill={b} opacity="0.9" />
          <rect x="86" y="468" width="168" height="30" rx="15" fill={paper} opacity="0.55" />
          <rect x="86" y="516" width="262" height="30" rx="15" fill={a} opacity="0.85" />
        </g>
        <g>
          <path d={wavePath(628, 14, 2.4, 0.4, { x0: 86, x1: 400 })} fill="none" stroke={paper} strokeOpacity="0.42" strokeWidth="2" />
          <path d={wavePath(652, 9, 3.2, 1.8, { x0: 110, x1: 420 })} fill="none" stroke={b} strokeOpacity="0.7" strokeWidth="2" />
        </g>

        <g fontFamily="JetBrains Mono, monospace" fontSize="13" fill={paper} opacity="0.55" letterSpacing="0.16em">
          <text x="66" y="98">ТИШЬ AUDIO — STREAMING 01</text>
          <text x="1134" y="830" textAnchor="end">ONE SCREEN / NO NOISE</text>
        </g>
        <g stroke={paper} strokeOpacity="0.4" strokeWidth="1.2">
          <path d="M56 56h28M56 56v28M1144 56h-28M1144 56v28" />
        </g>
      </svg>
    );
  }

  if (variant === "a") {
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#191418" />
            <stop offset="1" stopColor="#0B0A0C" />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="45%" r="50%">
            <stop offset="0" stopColor={a} stopOpacity="0.24" />
            <stop offset="1" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <BlueprintGrid id={`${uid}-grid`} opacity={0.055} />
        <circle cx="600" cy="400" r="350" fill={`url(#${uid}-glow)`} />

        <circle cx="600" cy="400" r="236" fill="none" stroke={paper} strokeOpacity="0.2" />
        <circle cx="600" cy="400" r="300" fill="none" stroke={paper} strokeOpacity="0.12" strokeDasharray="3 12" />
        <circle cx="600" cy="400" r="176" fill="none" stroke={a} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M600 128V672M328 400H872" stroke={paper} strokeOpacity="0.18" />
        <path d="M600 170V200M600 600V630M370 400H400M800 400H830" stroke={a} strokeOpacity="0.8" strokeWidth="2" />

        <path d={wavePath(322, 24, 1.5, 0.6, { x0: 372, x1: 828, taper: false })} fill="none" stroke={a} strokeWidth="34" strokeLinecap="round" />
        <path d={wavePath(400, 24, 1.5, 0.6, { x0: 372, x1: 828, taper: false })} fill="none" stroke={paper} strokeWidth="34" strokeLinecap="round" />
        <path d={wavePath(478, 24, 1.5, 0.6, { x0: 372, x1: 828, taper: false })} fill="none" stroke={b} strokeWidth="34" strokeLinecap="round" />

        <g transform="translate(888 700)">
          <rect x="0" y="0" width="56" height="56" rx="14" fill={a} />
          <rect x="70" y="0" width="56" height="56" rx="14" fill={b} />
          <rect x="140" y="0" width="56" height="56" rx="14" fill={paper} />
          <rect x="210" y="0" width="56" height="56" rx="14" fill="none" stroke={paper} strokeOpacity="0.4" />
        </g>
        <g fontFamily="JetBrains Mono, monospace" fontSize="13" fill={paper} opacity="0.55" letterSpacing="0.16em">
          <text x="70" y="106">ЗНАК / ВОЛНА / 01</text>
          <text x="70" y="770">ТРИ ТИХИХ ГОРИЗОНТА</text>
          <text x="1134" y="130" textAnchor="end">MODULE 48 PX</text>
        </g>
      </svg>
    );
  }

  if (variant === "b") {
    const frames = [
      { x: 100, y: 140, bg: ink, circle: a, fg: paper },
      { x: 616, y: 140, bg: a, circle: ink, fg: ink },
      { x: 100, y: 430, bg: "#FBF6EC", circle: b, fg: ink },
      { x: 616, y: 430, bg: b, circle: paper, fg: ink },
    ];
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F4EFE4" />
            <stop offset="1" stopColor="#E6DFD0" />
          </linearGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <BlueprintGrid id={`${uid}-grid`} color={ink} opacity={0.07} step={50} />

        {frames.map((f, i) => (
          <g key={i}>
            <text x={f.x} y={f.y - 18} fontFamily="JetBrains Mono, monospace" fontSize="12" fill={ink} opacity="0.6" letterSpacing="0.16em">
              КАДР 0{i + 1} / 24 FPS
            </text>
            <rect x={f.x} y={f.y} width="484" height="250" rx="18" fill={f.bg} stroke={ink} strokeOpacity="0.12" />
            <clipPath id={`${uid}-frame-${i}`}>
              <rect x={f.x} y={f.y} width="484" height="250" rx="18" />
            </clipPath>
            <g clipPath={`url(#${uid}-frame-${i})`}>
              <circle cx={f.x + 150 + i * 92} cy={f.y + 96 + (i % 2) * 44} r={70 + i * 8} fill={f.circle} />
              <path
                d={`M${f.x - 20} ${f.y + 210} Q${f.x + 120} ${f.y + 130} ${f.x + 260} ${f.y + 196} T${f.x + 520} ${f.y + 176}`}
                fill="none"
                stroke={f.fg}
                strokeOpacity="0.55"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d={`M${f.x - 20} ${f.y + 236} Q${f.x + 140} ${f.y + 176} ${f.x + 290} ${f.y + 226} T${f.x + 520} ${f.y + 210}`}
                fill="none"
                stroke={f.fg}
                strokeOpacity="0.3"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </g>
          </g>
        ))}

        <g transform="translate(100 752)">
          <line x1="0" y1="0" x2="1016" y2="0" stroke={ink} strokeOpacity="0.3" strokeWidth="2" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${(i * 1016) / 3} 0)`}>
              <circle r="8" fill={i === 1 ? b : ink} stroke={ink} strokeWidth="2" />
              <text x={i === 3 ? -14 : 14} y="30" textAnchor={i === 3 ? "end" : "start"} fontFamily="JetBrains Mono, monospace" fontSize="12" fill={ink} opacity="0.62" letterSpacing="0.12em">
                0{i * 8}:{i === 0 ? "00" : "00"}
              </text>
            </g>
          ))}
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1B1519" />
          <stop offset="1" stopColor="#0B0A0C" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="70%" cy="40%" r="60%">
          <stop offset="0" stopColor={a} stopOpacity="0.28" />
          <stop offset="1" stopColor={a} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-art`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2A2126" />
          <stop offset="1" stopColor="#121013" />
        </linearGradient>
      </defs>
      <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
      <ellipse cx="800" cy="380" rx="460" ry="360" fill={`url(#${uid}-glow)`} />

      <path d={wavePath(640, 20, 2.2, 0.3, { x0: 40, x1: 430 })} fill="none" stroke={a} strokeOpacity="0.55" strokeWidth="2.4" />
      <path d={wavePath(672, 12, 3, 1.6, { x0: 60, x1: 420 })} fill="none" stroke={b} strokeOpacity="0.7" strokeWidth="2" />
      <rect x="70" y="210" width="210" height="26" rx="13" fill={b} opacity="0.85" />
      <rect x="70" y="252" width="150" height="26" rx="13" fill={paper} opacity="0.4" />

      <rect x="446" y="104" width="668" height="692" rx="44" fill="#171419" stroke={paper} strokeOpacity="0.14" />
      <rect x="446" y="104" width="668" height="692" rx="44" fill="none" stroke={a} strokeOpacity="0.14" />

      <text x="486" y="156" fontFamily="JetBrains Mono, monospace" fontSize="12" fill={paper} opacity="0.55" letterSpacing="0.16em">
        ТИШЬ / СЕЙЧАС ИГРАЕТ
      </text>
      <circle cx="1072" cy="150" r="6" fill={a} />

      <rect x="486" y="188" width="248" height="248" rx="28" fill={`url(#${uid}-art)`} />
      <clipPath id={`${uid}-album`}>
        <rect x="486" y="188" width="248" height="248" rx="28" />
      </clipPath>
      <g clipPath={`url(#${uid}-album)`}>
        <circle cx="626" cy="342" r="86" fill={a} />
        <path d="M500 396 A150 150 0 0 1 760 320" fill="none" stroke={b} strokeWidth="12" strokeLinecap="round" />
        <path d="M502 428 A170 170 0 0 1 748 372" fill="none" stroke={paper} strokeOpacity="0.4" strokeWidth="5" strokeLinecap="round" />
      </g>

      <text x="768" y="232" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={a} letterSpacing="0.16em">
        ПЛЕЙЛИСТ / УТРО БЕЗ ШУМА
      </text>
      <g fill={paper}>
        <rect x="768" y="252" width="220" height="20" rx="3" opacity="0.9" />
        <rect x="768" y="284" width="150" height="20" rx="3" opacity="0.9" />
      </g>
      <g fill={paper} opacity="0.28">
        <rect x="768" y="322" width="250" height="8" rx="4" />
        <rect x="768" y="342" width="190" height="8" rx="4" />
      </g>

      {[
        { y: 474, label: "ЛУЧ", len: 240, on: true },
        { y: 528, label: "ДОЖДЬ", len: 190, on: false },
        { y: 582, label: "ДОМ", len: 214, on: false },
      ].map((row, i) => (
        <g key={row.label} transform={`translate(486 ${row.y})`}>
          <text x="0" y="5" fontFamily="JetBrains Mono, monospace" fontSize="12" fill={paper} opacity={row.on ? 0.92 : 0.45} letterSpacing="0.14em">
            0{i + 1}
          </text>
          <text x="46" y="5" fontFamily="JetBrains Mono, monospace" fontSize="13" fill={row.on ? a : paper} opacity={row.on ? 1 : 0.55} letterSpacing="0.12em">
            {row.label}
          </text>
          <rect x="150" y="0" width={row.len} height="4" rx="2" fill={row.on ? a : paper} opacity={row.on ? 0.95 : 0.2} />
          <text x="580" y="5" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="12" fill={paper} opacity="0.4">
            0{i + 2}:4{i}
          </text>
          <line x1="0" y1="26" x2="580" y2="26" stroke={paper} strokeOpacity="0.1" />
        </g>
      ))}

      <rect x="486" y="656" width="360" height="8" rx="4" fill={paper} opacity="0.14" />
      <rect x="486" y="656" width="168" height="8" rx="4" fill={a} />
      <circle cx="654" cy="660" r="10" fill={a} stroke={ink} strokeWidth="3" />
      <text x="486" y="700" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={paper} opacity="0.45" letterSpacing="0.12em">
        01:48
      </text>
      <text x="846" y="700" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={paper} opacity="0.45" letterSpacing="0.12em">
        04:12
      </text>

      <circle cx="1024" cy="672" r="46" fill={a} />
      <path d="M1014 652 L1046 672 L1014 692 Z" fill={ink} />
      <circle cx="936" cy="672" r="26" fill="none" stroke={paper} strokeOpacity="0.3" />
      <path d="M950 672 H922 M930 660 L922 672 L930 684" fill="none" stroke={paper} strokeOpacity="0.6" strokeWidth="2" />
      <circle cx="1072" cy="672" r="26" fill="none" stroke={paper} strokeOpacity="0.3" />
      <path d="M1058 672 H1086 M1078 660 L1086 672 L1078 684" fill="none" stroke={paper} strokeOpacity="0.6" strokeWidth="2" />
    </svg>
  );
}
