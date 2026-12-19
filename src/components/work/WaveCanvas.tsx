"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform float uTime;
uniform vec2 uPointer;
uniform vec2 uRes;
uniform vec3 uAccent;
varying vec2 vUv;

float ripple(vec2 uv, vec2 center, float freq, float t) {
  vec2 asp = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  float d = distance(uv * asp, center * asp);
  return sin(d * freq - t * 2.4) * exp(-d * 2.2);
}

void main() {
  vec2 uv = vUv;
  float n = 0.0;
  n += ripple(uv, uPointer, 24.0, uTime) * 0.6;
  n += ripple(uv, vec2(0.5, 0.52), 12.0, uTime * 0.8) * 0.28;
  n += sin(uv.x * 7.0 + uv.y * 9.0 + uTime * 1.3) * 0.16;

  float crest = smoothstep(0.55, 1.0, n * 0.5 + 0.5);
  float bands = smoothstep(0.75, 1.0, abs(sin(n * 3.14159265 + uv.y * 18.0 + uTime * 0.9)));
  float edge = smoothstep(0.0, 0.14, uv.x) * smoothstep(1.0, 0.86, uv.x) * smoothstep(0.0, 0.16, uv.y) * smoothstep(1.0, 0.84, uv.y);

  float alpha = (crest * 0.5 + bands * 0.22) * edge;
  vec3 tint = mix(uAccent * 0.85, vec3(1.0), bands * 0.65);
  tint = mix(tint, uAccent + vec3(0.08), crest * 0.4);

  gl_FragColor = vec4(tint * alpha, alpha);
}
`;

function parseAccent(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  if (value.length !== 6) return [0.8, 1, 0];
  const r = parseInt(value.slice(0, 2), 16) / 255;
  const g = parseInt(value.slice(2, 4), 16) / 255;
  const b = parseInt(value.slice(4, 6), 16) / 255;
  return [r, g, b];
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

interface WaveCanvasProps {
  accent: string;
  className?: string;
}

export function WaveCanvas({ accent, className }: WaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const accentRef = useRef(accent);
  accentRef.current = accent;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, "aPos");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uPointer = gl.getUniformLocation(program, "uPointer");
    const uRes = gl.getUniformLocation(program, "uRes");
    const uAccent = gl.getUniformLocation(program, "uAccent");

    gl.useProgram(program);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    gl.clearColor(0, 0, 0, 0);

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextW = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const nextH = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (nextW === width && nextH === height) return;
      width = nextW;
      height = nextH;
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniform2f(uRes, width, height);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.tx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      pointer.ty = Math.min(1, Math.max(0, 1 - (event.clientY - rect.top) / rect.height));
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const start = performance.now();
    let color = parseAccent(accentRef.current);

    const render = (now: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      color = parseAccent(accentRef.current);

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.uniform3f(uAccent, color[0], color[1], color[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = window.requestAnimationFrame(render);
    };
    raf = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className={cn("wave-canvas", className)} aria-hidden="true" />
  );
}
