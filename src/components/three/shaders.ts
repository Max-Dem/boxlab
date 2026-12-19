export const SPECIMEN_VERTEX = /* glsl */ `
uniform float uTime;
uniform float uEnergy;
uniform float uNoise;
uniform float uTwist;
uniform float uBoxiness;

varying vec3 vWorldNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;
varying float vNoise;
varying float vRidge;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

vec3 shapePosition(vec3 dir, out float noiseVal, out float ridgeVal) {
  float maxComp = max(max(abs(dir.x), abs(dir.y)), abs(dir.z));
  float cubeR = 1.0 / max(maxComp, 0.0001);
  vec3 cubePos = dir * cubeR;

  vec3 base = mix(dir, cubePos, clamp(uBoxiness, 0.0, 1.0)) * 1.36;

  float twistAngle = dir.y * uTwist * 1.25 + uTime * 0.1;
  float cs = cos(twistAngle);
  float sn = sin(twistAngle);
  base.xz = mat2(cs, -sn, sn, cs) * base.xz;

  vec3 np = dir * (1.15 + uNoise * 1.1) + vec3(0.0, uTime * 0.2, uTime * 0.05);
  float n1 = snoise(np);
  float n2 = snoise(np * 2.15 + vec3(11.3, 4.2, 7.1) + uTime * 0.16);
  float n3 = snoise(np * 4.4 - vec3(4.1, 1.7, 9.3) + uTime * 0.11);

  float f = n1 * 0.62 + n2 * 0.26 + n3 * 0.12;
  float ridge = pow(abs(n2), 1.7);

  float amp = (0.13 + uNoise * 0.34) * (0.42 + uEnergy * 0.72);
  float pulse = sin(uTime * 0.85 + n1 * 2.6) * 0.035 * uEnergy;
  float flow = sin(dir.y * 5.2 + uTime * 0.75 + n1 * 1.8) * 0.045 * uNoise;

  base *= 1.0 + f * amp + ridge * 0.11 * uEnergy + pulse + flow;

  noiseVal = f;
  ridgeVal = ridge;
  return base;
}

void main() {
  vec3 dir = normalize(position);
  float n = 0.0;
  float r = 0.0;
  vec3 p0 = shapePosition(dir, n, r);

  vec3 helper = abs(dir.y) < 0.985 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 tangent = normalize(cross(dir, helper));
  vec3 bitangent = normalize(cross(dir, tangent));

  float eps = 0.035;
  float nd = 0.0;
  float rd = 0.0;
  vec3 p1 = shapePosition(normalize(dir + tangent * eps), nd, rd);
  vec3 p2 = shapePosition(normalize(dir + bitangent * eps), nd, rd);

  vec3 newNormal = normalize(cross(p1 - p0, p2 - p0));
  if (dot(newNormal, p0) < 0.0) {
    newNormal = -newNormal;
  }

  vNoise = n;
  vRidge = r;

  vec4 worldPos = modelMatrix * vec4(p0, 1.0);
  vWorldPos = worldPos.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * newNormal);

  vec4 mvPosition = viewMatrix * worldPos;
  vViewDir = normalize(cameraPosition - worldPos.xyz);

  gl_Position = projectionMatrix * mvPosition;
}
`;

export const SPECIMEN_FRAGMENT = /* glsl */ `
uniform float uTime;
uniform float uEnergy;
uniform float uAberration;
uniform float uOpacity;
uniform vec3 uAccent;
uniform vec3 uAccentAlt;
uniform vec2 uPointer;

varying vec3 vWorldNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;
varying float vNoise;
varying float vRidge;

vec3 studioEnv(vec3 d) {
  vec3 dir = normalize(d);
  float up = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

  vec3 base = mix(vec3(0.012, 0.016, 0.03), vec3(0.065, 0.09, 0.16), up);
  base += vec3(0.16, 0.28, 0.58) * pow(max(dir.y, 0.0), 2.0) * 0.85;

  float keyLeft = smoothstep(0.42, 0.94, dot(dir, normalize(vec3(-0.5, 0.78, 0.4))));
  base += vec3(1.0, 0.99, 0.96) * keyLeft * 1.55;

  float keyTop = smoothstep(0.62, 0.96, dot(dir, normalize(vec3(0.15, 0.9, 0.42))));
  base += vec3(0.8, 0.9, 1.0) * keyTop * 0.75;

  float strips = smoothstep(0.8, 0.985, cos(dir.x * 4.6 + dir.z * 2.4 + dir.y * 1.7 + 0.6 + uTime * 0.05));
  float stripMask = smoothstep(-0.55, 0.7, dir.y) * (0.4 + 0.6 * smoothstep(-0.4, 0.5, dir.x));
  base += mix(uAccent, vec3(1.0), 0.22) * strips * stripMask * 1.25;

  float bounce = smoothstep(0.38, 0.9, dot(dir, normalize(vec3(0.5, -0.62, 0.52))));
  base += uAccentAlt * bounce * 0.8;

  float bounceWarm = smoothstep(0.5, 0.92, dot(dir, normalize(vec3(-0.72, -0.22, 0.48))));
  base += vec3(0.35, 0.24, 0.16) * bounceWarm * 0.55;

  float horizonLine = 1.0 - smoothstep(0.0, 0.04, abs(dir.y + sin(dir.x * 2.2 + 0.7) * 0.075));
  base += vec3(0.72, 0.82, 1.0) * horizonLine * smoothstep(-0.3, 0.5, dir.z) * 0.85;

  float floorShade = smoothstep(-0.05, -0.8, dir.y);
  base *= 1.0 - floorShade * 0.55;

  return base;
}

vec3 chromaticReflection(vec3 r, vec3 n, vec3 v, float amount) {
  vec3 axis = abs(v.y) < 0.985 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 tangent = normalize(cross(v, axis));
  vec3 rr = normalize(r + tangent * amount);
  vec3 rb = normalize(r - tangent * amount);

  vec3 cr = studioEnv(rr);
  vec3 cg = studioEnv(r);
  vec3 cb = studioEnv(rb);

  return vec3(cr.r, cg.g, cb.b);
}

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(vViewDir);
  vec3 R = reflect(-V, N);

  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = pow(1.0 - ndv, 3.0);
  float edge = pow(1.0 - ndv, 2.0);

  float ca = (0.012 + (1.0 - ndv) * 0.11) * (0.55 + uEnergy * 0.85) * uAberration;
  vec3 envA = chromaticReflection(R, N, V, ca);

  vec3 N2 = normalize(N + vec3(0.28 + uPointer.x * 0.08, -0.3 + uPointer.y * 0.08, 0.12));
  vec3 envB = chromaticReflection(reflect(-V, N2), N2, V, ca * 1.85);

  vec3 col = envA * (0.86 + 0.3 * fresnel) + envB * 0.24 * (0.35 + edge);

  vec3 chromeTint = mix(vec3(0.82, 0.88, 0.98), vec3(1.02), smoothstep(-0.45, 0.5, vNoise));
  col *= chromeTint;

  vec3 rimTint = mix(uAccent, uAccentAlt, 0.5 + 0.5 * sin(vNoise * 5.5 + uTime * 0.7));
  col += rimTint * edge * (0.4 + vRidge * 0.35) * 0.85;
  col += uAccent * pow(vRidge, 3.0) * 0.32 * (0.35 + uEnergy);

  col += vec3(0.025, 0.032, 0.055) * (0.7 + vNoise * 0.5);

  float scan = sin(vWorldPos.y * 110.0 + uTime * 1.4) * 0.008;
  col += scan;

  col *= 1.18;
  col = col / (col + vec3(0.78));
  col = pow(max(col, 0.0), vec3(0.9));

  float alpha = clamp(uOpacity * (0.92 + 0.08 * ndv), 0.0, 1.0);
  gl_FragColor = vec4(col * alpha, alpha);
}
`;

export const DUST_VERTEX = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;

attribute float aSize;
attribute float aPhase;

varying float vAlpha;

void main() {
  vec3 p = position;
  float speed = 0.12 + fract(aPhase * 7.7) * 0.16;
  float ang = uTime * speed + aPhase * 6.2831;
  float radius = length(p.xz);
  float swirl = sin(ang) * 0.22;

  p.x += cos(ang * 0.6) * swirl;
  p.z += sin(ang * 0.6) * swirl;
  p.y += sin(uTime * 0.45 + aPhase * 9.0) * 0.18;

  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  float twinkle = 0.55 + 0.45 * sin(uTime * 1.2 + aPhase * 13.0);
  vAlpha = twinkle * (0.4 + fract(aPhase * 3.3) * 0.6);

  gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mvPosition.z, 0.4));
  gl_PointSize = clamp(gl_PointSize, 1.0, 14.0);
}
`;

export const DUST_FRAGMENT = /* glsl */ `
uniform vec3 uAccent;
uniform vec3 uAccentAlt;
uniform float uOpacity;

varying float vAlpha;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float dist = length(uv);
  float core = smoothstep(0.5, 0.02, dist);
  float halo = smoothstep(0.5, 0.16, dist) * 0.35;
  float shape = core + halo;
  if (shape < 0.02) discard;

  vec3 tint = mix(uAccentAlt, uAccent, smoothstep(0.2, 0.9, vAlpha));
  tint = mix(vec3(0.92, 0.95, 1.0), tint, 0.55);

  gl_FragColor = vec4(tint * shape, shape * vAlpha * uOpacity);
}
`;
