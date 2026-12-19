import { useId } from "react";
import type { ServicePreview } from "@/data/services";

interface ServiceGlyphProps {
  preview: ServicePreview;
  accent: string;
  accentAlt: string;
}

export function ServiceGlyph({ preview, accent, accentAlt }: ServiceGlyphProps) {
  const raw = useId();
  const uid = `g${raw.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <svg viewBox="0 0 320 190" className="glyph" role="img" aria-hidden="true">
      <defs>
        <pattern id={`${uid}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={accent} stopOpacity="0.38" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="190" fill={`url(#${uid}-grid)`} />
      <circle cx="160" cy="95" r="96" fill={`url(#${uid}-halo)`} />
      <g stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1">
        <path d="M12 12h12M12 12v12M308 12h-12M308 12v12M12 178h12M12 178v-12M308 178h-12M308 178v-12" />
      </g>

      {preview === "direction" && (
        <g fill="none">
          <circle cx="160" cy="95" r="64" stroke="#F4F4EE" strokeOpacity="0.24" />
          <circle cx="160" cy="95" r="46" stroke={accent} strokeWidth="1.6" />
          <circle cx="160" cy="95" r="76" stroke={accent} strokeOpacity="0.5" strokeDasharray="3 9" />
          <g className="glyph__spin">
            <circle cx="160" cy="95" r="76" fill="none" stroke={accentAlt} strokeWidth="3" strokeDasharray="28 450" strokeLinecap="round" />
            <circle cx="160" cy="19" r="4.5" fill={accentAlt} />
          </g>
          <path d="M160 34V156M99 95H221" stroke="#F4F4EE" strokeOpacity="0.22" />
          <rect x="146" y="81" width="28" height="28" fill={accent} transform="rotate(45 160 95)" />
          <circle cx="160" cy="95" r="7" fill={accentAlt} />
          <path d="M160 6V20M160 170V184M71 95H57M249 95H263" stroke={accent} strokeWidth="2" />
        </g>
      )}

      {preview === "webgl" && (
        <g fill="none">
          <g className="glyph__spin-slow" style={{ transformOrigin: "160px 95px" }}>
            <ellipse cx="160" cy="95" rx="82" ry="30" stroke={accent} strokeWidth="1.8" transform="rotate(-24 160 95)" />
            <ellipse cx="160" cy="95" rx="82" ry="30" stroke={accentAlt} strokeWidth="1.8" transform="rotate(36 160 95)" />
            <ellipse cx="160" cy="95" rx="82" ry="30" stroke="#F4F4EE" strokeOpacity="0.55" strokeWidth="1.2" transform="rotate(96 160 95)" />
          </g>
          <g className="glyph__pulse" style={{ transformOrigin: "160px 95px" }}>
            <path d="M160 40 L198 62 L198 112 L160 138 L122 112 L122 62 Z" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.8" />
            <path d="M160 60 L181 73 L181 101 L160 116 L139 101 L139 73 Z" fill="none" stroke="#F4F4EE" strokeOpacity="0.55" />
            <path d="M160 40V138M122 62L198 112M198 62L122 112" stroke={accentAlt} strokeOpacity="0.45" />
            <circle cx="160" cy="95" r="5" fill={accent} />
          </g>
          {[
            [40, 42],
            [282, 54],
            [54, 150],
            [270, 142],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="3" fill={i % 2 === 0 ? accent : accentAlt} />
              <circle cx={x} cy={y} r="9" stroke="#F4F4EE" strokeOpacity="0.2" />
            </g>
          ))}
        </g>
      )}

      {preview === "motion" && (
        <g fill="none" strokeLinecap="round">
          <path d="M40 132 C 96 132 104 60 168 60 S 236 118 288 92" stroke="#F4F4EE" strokeOpacity="0.2" strokeWidth="2" />
          <path className="glyph__draw" pathLength="1" d="M40 142 C 100 142 108 74 172 74 S 238 118 288 92" stroke={accent} strokeWidth="5" />
          <path className="glyph__draw glyph__draw--delay" pathLength="1" d="M40 152 C 104 152 114 90 176 90 S 240 128 288 104" stroke={accentAlt} strokeWidth="3" />
          <path className="glyph__draw glyph__draw--delay2" pathLength="1" d="M40 162 C 108 162 120 106 180 106 S 242 138 288 116" stroke="#F4F4EE" strokeOpacity="0.55" strokeWidth="1.6" />
          <circle cx="288" cy="92" r="7" fill={accent} />
          <circle cx="288" cy="92" r="14" stroke={accent} strokeOpacity="0.45" />
          {[0, 1, 2].map((i) => (
            <g key={i} opacity={0.7 - i * 0.18}>
              <rect x={54 + i * 18} y="44" width="8" height="14" rx="4" fill="#F4F4EE" />
              <rect x={54 + i * 18} y="28" width="8" height="8" rx="4" fill={accentAlt} />
            </g>
          ))}
          <text x="42" y="176" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#F4F4EE" opacity="0.45" letterSpacing="0.14em">
            EASE / 0.72 — 1.08 — STAGGER 0.04
          </text>
        </g>
      )}

      {preview === "brand" && (
        <g>
          <g stroke="#F4F4EE" strokeOpacity="0.18">
            <path d="M78 30V160M122 30V160M160 30V160M198 30V160M242 30V160M58 56H262M58 95H262M58 134H262" />
          </g>
          <rect x="112" y="46" width="102" height="100" fill={accent} />
          <path
            d="M132 62 H168 A16 16 0 0 1 168 94 H132 Z M132 94 H174 A18 18 0 0 1 174 130 H132 Z"
            fill="none"
            stroke="#0B0B0D"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <circle cx="242" cy="52" r="21" fill="none" stroke="#F4F4EE" strokeOpacity="0.55" />
          <path d="M230 52H254M242 40V64" stroke="#F4F4EE" strokeOpacity="0.55" strokeWidth="1.4" />
          <rect x="66" y="140" width="22" height="22" fill={accentAlt} />
          <text x="98" y="155" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#F4F4EE" opacity="0.5" letterSpacing="0.12em">
            MARK / 01 — 16×16
          </text>
        </g>
      )}
    </svg>
  );
}
