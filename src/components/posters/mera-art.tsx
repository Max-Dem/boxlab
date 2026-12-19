import type { Project } from "@/data/projects";
import { BlueprintGrid, IsoBlock, POSTER_H, POSTER_W, type PosterVariant, contourPath, fmt } from "./helpers";

interface ArtProps {
  project: Project;
  variant: PosterVariant;
  uid: string;
}

export function MeraArt({ project, variant, uid }: ArtProps) {
  const a = project.accent;
  const b = project.accent2;
  const paper = project.paper;
  const ink = project.ink;

  if (variant === "cover") {
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#111B36" />
            <stop offset="0.55" stopColor="#0A0E1C" />
            <stop offset="1" stopColor="#060810" />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={a} stopOpacity="0.34" />
            <stop offset="1" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <BlueprintGrid id={`${uid}-grid`} color={a} opacity={0.14} step={60} />
        <ellipse cx="780" cy="470" rx="420" ry="340" fill={`url(#${uid}-glow)`} />

        <circle cx="780" cy="470" r="330" fill="none" stroke={a} strokeOpacity="0.28" />
        <circle cx="780" cy="470" r="356" fill="none" stroke={paper} strokeOpacity="0.14" strokeDasharray="3 12" />
        <path d={contourPath(780, 470, 400, 400, 2.2, 0.012, 96)} fill="none" stroke={a} strokeOpacity="0.2" />

        <g>
          <IsoBlock x={706} y={506} w={246} d={176} h={32} top="#23325C" left="#182448" right="#101834" stroke={a} strokeOpacity={0.35} />
          <IsoBlock x={640} y={446} w={92} d={70} h={150} top="#F1EEE6" left="#A9BBFF" right="#6F86E0" />
          <IsoBlock x={790} y={402} w={122} d={96} h={252} top="#E7E2D8" left={a} right="#5E77D6" />
          <IsoBlock x={718} y={492} w={176} d={74} h={124} top="#CBD1F4" left="#879CEB" right="#5066BC" />
          <IsoBlock x={872} y={486} w={62} d={52} h={78} top={a} left="#5F76CE" right="#3F529C" />
          <IsoBlock x={932} y={418} w={54} d={44} h={274} top="#F1EEE6" left="#B5C4FF" right="#6C83DE" />
        </g>

        <g stroke={paper} strokeOpacity="0.42" strokeWidth="1.2">
          <path d="M544 380V610M536 380H552M536 610H552" />
          <path d="M604 742H1006M604 734V750M1006 734V750" />
        </g>
        <g fontFamily="JetBrains Mono, monospace" fontSize="12" fill={paper} opacity="0.6" letterSpacing="0.14em">
          <text x="510" y="500" transform="rotate(-90 510 500)" textAnchor="middle">
            H 48 M
          </text>
          <text x="805" y="776" textAnchor="middle">
            Ø 36 M / AXIS 04
          </text>
          <text x="66" y="98">MERA ARCHITECTS — AXONOMETRY 04</text>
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
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F1EDE4" />
            <stop offset="1" stopColor="#E2DDD2" />
          </linearGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <BlueprintGrid id={`${uid}-grid`} color={ink} opacity={0.07} step={50} />

        <text x="70" y="112" fontFamily="JetBrains Mono, monospace" fontSize="13" fill={ink} opacity="0.62" letterSpacing="0.16em">
          FACADE STUDY / 12 COLUMNS
        </text>
        <line x1="70" y1="136" x2="1130" y2="136" stroke={ink} strokeOpacity="0.25" />

        <rect x="150" y="292" width="900" height="72" fill={a} />
        <rect x="150" y="364" width="900" height="22" fill={ink} />
        <g fill={ink}>
          {Array.from({ length: 16 }).map((_, i) => (
            <rect key={i} x={166 + i * 56} y="392" width={i % 4 === 0 ? 16 : 8} height="14" opacity={i % 4 === 0 ? 0.85 : 0.4} />
          ))}
        </g>

        <path
          d="M150 440 H1050 V742 H150 Z M190 742 V540 A62 62 0 0 1 314 540 V742 Z M366 742 V540 A62 62 0 0 1 490 540 V742 Z M542 742 V540 A62 62 0 0 1 666 540 V742 Z M718 742 V540 A62 62 0 0 1 842 540 V742 Z M894 742 V540 A62 62 0 0 1 1018 540 V742 Z"
          fill={ink}
          fillRule="evenodd"
        />
        <circle cx="252" cy="640" r="34" fill={a} />
        <circle cx="604" cy="646" r="34" fill={a} />
        <rect x="770" y="640" width="70" height="102" fill={a} />
        <rect x="946" y="640" width="30" height="30" fill={paper} opacity="0.85" />

        <g stroke={ink} strokeOpacity="0.42" strokeWidth="1.2">
          <path d="M190 800H1018M190 792V808M1018 792V808M604 792V808" />
          <path d="M112 440V742M104 440H120M104 742H120" />
          <path d="M150 258H1050M150 250V266M1050 250V266" />
        </g>
        <g fontFamily="JetBrains Mono, monospace" fontSize="12" fill={ink} opacity="0.62" letterSpacing="0.14em">
          <text x="604" y="828" textAnchor="middle">
            6 BAYS × 5.4 M — LIMESTONE / PEWTER
          </text>
          <text x="88" y="590" transform="rotate(-90 88 590)" textAnchor="middle">
            FLOOR 00—04
          </text>
          <text x="1130" y="262" textAnchor="end">
            GRID A—F
          </text>
        </g>

        <rect x="70" y="70" width="14" height="14" fill={a} />
      </svg>
    );
  }

  if (variant === "b") {
    return (
      <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0D1730" />
            <stop offset="1" stopColor="#070B16" />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="55%" cy="55%" r="55%">
            <stop offset="0" stopColor={a} stopOpacity="0.26" />
            <stop offset="1" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
        <BlueprintGrid id={`${uid}-grid`} color={a} opacity={0.13} step={60} />
        <ellipse cx="680" cy="520" rx="470" ry="320" fill={`url(#${uid}-glow)`} />

        <circle cx="220" cy="250" r="150" fill="none" stroke={a} strokeOpacity="0.35" />
        <circle cx="220" cy="250" r="118" fill="none" stroke={paper} strokeOpacity="0.2" strokeDasharray="3 10" />
        {Array.from({ length: 24 }).map((_, i) => {
          const ang = (i / 24) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={fmt(220 + Math.cos(ang) * 132)}
              y1={fmt(250 + Math.sin(ang) * 132)}
              x2={fmt(220 + Math.cos(ang) * (i % 3 === 0 ? 150 : 142))}
              y2={fmt(250 + Math.sin(ang) * (i % 3 === 0 ? 150 : 142))}
              stroke={a}
              strokeOpacity="0.5"
              strokeWidth="1.4"
            />
          );
        })}
        <path d="M220 196 L238 274 L220 262 L202 274 Z" fill={a} />

        <g>
          <IsoBlock x={652} y={548} w={276} d={168} h={34} top="#1E2C52" left="#152043" right="#0E1630" stroke={a} strokeOpacity={0.35} />
          <IsoBlock x={512} y={602} w={72} d={62} h={58} top="#8FA8FF" left="#6278D2" right="#3D4F9E" />
          <IsoBlock x={592} y={590} w={72} d={62} h={98} top="#B9C4F2" left="#7E94E8" right="#4B5FB4" />
          <IsoBlock x={548} y={500} w={118} d={82} h={130} top="#DDE2FF" left="#7D93E8" right="#4B5FB4" />
          <IsoBlock x={750} y={420} w={146} d={102} h={236} top={b} left={a} right="#5B73D0" />
          <IsoBlock x={884} y={498} w={82} d={72} h={156} top="#C9D2FA" left="#6E84DE" right="#3F529C" />
          <IsoBlock x={668} y={540} w={148} d={64} h={92} top="#F1EEE6" left="#9FB1F4" right="#5C72C8" />
        </g>

        <g stroke={paper} strokeOpacity="0.4" strokeWidth="1.2">
          <path d="M934 286V734M926 286H942M926 734H942" />
          <path d="M470 770H1000M470 762V778M1000 762V778" />
          <path d="M1070 430V620M1062 430H1078M1062 620H1078" />
        </g>
        <g fontFamily="JetBrains Mono, monospace" fontSize="12" fill={paper} opacity="0.6" letterSpacing="0.14em">
          <text x="952" y="518">28 M</text>
          <text x="735" y="802" textAnchor="middle">
            AXONOMETRIC SECTION / 1:200
          </text>
          <text x="1088" y="530">04</text>
          <text x="70" y="98">MERA — DIGITAL MODEL</text>
          <text x="70" y="122" fill={a} opacity="0.9">
            0 KB PHOTOS / 100% PROCEDURAL
          </text>
        </g>
        <g stroke={paper} strokeOpacity="0.4" strokeWidth="1.2">
          <path d="M56 56h28M56 56v28M1144 56h-28M1144 56v28M56 844h28" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox={`0 0 ${POSTER_W} ${POSTER_H}`} preserveAspectRatio="xMidYMid slice" className="poster__svg">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EFEBE2" />
          <stop offset="1" stopColor="#DFD9CC" />
        </linearGradient>
      </defs>
      <rect width={POSTER_W} height={POSTER_H} fill={`url(#${uid}-bg)`} />
      <BlueprintGrid id={`${uid}-grid`} color={ink} opacity={0.07} step={50} />

      <rect x="84" y="96" width="470" height="708" fill="#F6F2EA" stroke={ink} strokeOpacity="0.14" />
      <rect x="578" y="96" width="540" height="708" fill="#F6F2EA" stroke={ink} strokeOpacity="0.14" />
      <line x1="566" y1="96" x2="566" y2="804" stroke={ink} strokeOpacity="0.35" strokeWidth="2" />
      <rect x="560" y="96" width="8" height="708" fill={ink} opacity="0.08" />

      <text x="116" y="140" fontFamily="JetBrains Mono, monospace" fontSize="12" fill={ink} opacity="0.55" letterSpacing="0.16em">
        MERA MONOGRAPH / VOL. 04
      </text>
      <line x1="116" y1="158" x2="522" y2="158" stroke={ink} strokeOpacity="0.2" />
      <g fill={ink}>
        <rect x="116" y="196" width="360" height="34" rx="2" />
        <rect x="116" y="242" width="280" height="34" rx="2" />
        <rect x="116" y="288" width="190" height="34" rx="2" fill={a} />
      </g>
      <g fill={ink} opacity="0.28">
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={i} x="116" y={366 + i * 22} width={i === 6 ? 240 : 404 - (i % 3) * 38} height="8" rx="4" />
        ))}
      </g>
      <rect x="116" y="548" width="404" height="2" fill={ink} opacity="0.3" />
      <text x="116" y="590" fontFamily="Syne, sans-serif" fontWeight="800" fontSize="104" fill="none" stroke={ink} strokeOpacity="0.28" strokeWidth="2">
        M—04
      </text>
      <text x="116" y="778" fontFamily="JetBrains Mono, monospace" fontSize="12" fill={ink} opacity="0.5" letterSpacing="0.14em">
        036
      </text>

      <g transform="translate(612 132)">
        <IsoBlock x={210} y={170} w={150} d={110} h={190} top="#F1EEE6" left={a} right="#6278D2" />
        <IsoBlock x={130} y={230} w={110} d={84} h={98} top="#DDE2FF" left="#8FA8FF" right="#4B5FB4" />
        <IsoBlock x={300} y={236} w={72} d={62} h={140} top="#C9D2FA" left="#6E84DE" right="#3F529C" />
        <IsoBlock x={96} y={320} w={286} d={120} h={22} top="#C9C4B8" left="#B3AEA2" right="#8F8A7E" />
        <circle cx="392" cy="92" r="52" fill={a} />
        <circle cx="392" cy="92" r="52" fill="none" stroke={ink} strokeWidth="2" />
        <path d="M392 24V160M324 92H460" stroke={ink} strokeOpacity="0.35" />
      </g>

      <rect x="612" y="654" width="472" height="116" fill={ink} />
      <rect x="612" y="654" width="14" height="116" fill={a} />
      <text x="654" y="704" fontFamily="JetBrains Mono, monospace" fontSize="13" fill={paper} opacity="0.9" letterSpacing="0.14em">
        BRICK → AXON → WEBGL
      </text>
      <rect x="654" y="722" width="300" height="6" rx="3" fill={paper} opacity="0.25" />
      <rect x="654" y="740" width="210" height="6" rx="3" fill={a} />
    </svg>
  );
}
