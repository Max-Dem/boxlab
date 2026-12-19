"use client";

import { useState, type CSSProperties } from "react";
import { LabCanvas } from "@/components/three/LabCanvas";
import { cn } from "@/lib/utils";

interface Preset {
  name: string;
  speed: number;
  distortion: number;
  hue: number;
}

const PRESETS: Preset[] = [
  { name: "Кислота", speed: 0.9, distortion: 0.55, hue: 72 },
  { name: "Пламя", speed: 1.5, distortion: 0.86, hue: 18 },
  { name: "Лёд", speed: 0.6, distortion: 0.28, hue: 222 },
  { name: "Закат", speed: 1.15, distortion: 0.68, hue: 328 },
];

const INITIAL = PRESETS[0];

function hslToHex(h: number, s: number, l: number): string {
  const a = s * Math.min(l, 1 - l);
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`.toUpperCase();
}

function SliderRow({
  id,
  label,
  value,
  display,
  min,
  max,
  step,
  accent,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  accent: string;
  onChange: (value: number) => void;
}) {
  const fill = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  return (
    <div className="lab-slider">
      <div className="lab-slider__top">
        <label htmlFor={id} className="lab-slider__label font-mono">
          {label}
        </label>
        <output htmlFor={id} className="lab-slider__value font-mono">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="lab-slider__input"
        style={{ "--fill": `${fill}%`, "--sa": accent } as CSSProperties}
      />
      <div className="lab-slider__scale font-mono" aria-hidden="true">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

export function LabPlayground() {
  const [speed, setSpeed] = useState(INITIAL.speed);
  const [distortion, setDistortion] = useState(INITIAL.distortion);
  const [hue, setHue] = useState(INITIAL.hue);

  const accent = hslToHex(hue, 1, 0.55);
  const accentAlt = hslToHex((hue + 150) % 360, 0.85, 0.6);

  const activePreset = PRESETS.find(
    (preset) => preset.speed === speed && preset.distortion === distortion && preset.hue === hue,
  );

  const applyPreset = (preset: Preset) => {
    setSpeed(preset.speed);
    setDistortion(preset.distortion);
    setHue(preset.hue);
  };

  const randomize = () => {
    setSpeed(Math.round((0.35 + Math.random() * 1.65) * 20) / 20);
    setDistortion(Math.round((0.15 + Math.random() * 0.8) * 100) / 100);
    setHue(Math.floor(Math.random() * 360));
  };

  const reset = () => applyPreset(INITIAL);

  return (
    <section className="lab" id="lab" aria-labelledby="lab-title">
      <div className="container-x">
        <div className="lab__head">
          <div>
            <p className="kicker">
              <span className="kicker__dot" aria-hidden="true" />
              02 / Playground
            </p>
            <h2 id="lab-title" className="lab__title font-display">
              Лаборатория <span className="text-outline">BoxLab</span>
            </h2>
          </div>
          <p className="lab__note">
            Тот же шейдер, что и на главной, но с открытыми регуляторами. Меняйте скорость, искажение
            и цвет — вершинный шейдер перестроит объект в реальном времени.
          </p>
        </div>

        <div className="lab__stage">
          <div className="lab__controls glass">
            <div className="lab__controls-head font-mono">
              <span>CONTROL DECK / 01</span>
              <span className="lab__live">
                <i aria-hidden="true" />
                LIVE
              </span>
            </div>

            <div className="lab__presets" role="group" aria-label="Пресеты формы">
              {PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  className={cn("lab-preset", activePreset?.name === preset.name && "is-active")}
                  aria-pressed={activePreset?.name === preset.name}
                  onClick={() => applyPreset(preset)}
                >
                  <span
                    className="lab-preset__swatch"
                    style={{ background: hslToHex(preset.hue, 1, 0.55) }}
                    aria-hidden="true"
                  />
                  {preset.name}
                </button>
              ))}
            </div>

            <div className="lab__sliders">
              <SliderRow
                id="lab-speed"
                label="Скорость"
                value={speed}
                display={`${speed.toFixed(2)}×`}
                min={0.2}
                max={2.2}
                step={0.05}
                accent={accent}
                onChange={setSpeed}
              />
              <SliderRow
                id="lab-distortion"
                label="Искажение"
                value={distortion}
                display={`${Math.round(distortion * 100)}%`}
                min={0}
                max={1}
                step={0.01}
                accent={accent}
                onChange={setDistortion}
              />
              <SliderRow
                id="lab-hue"
                label="Цвет"
                value={hue}
                display={`${hue}°`}
                min={0}
                max={360}
                step={1}
                accent={accent}
                onChange={setHue}
              />
            </div>

            <dl className="lab__readout font-mono">
              <div>
                <dt>ACCENT</dt>
                <dd>
                  <i style={{ background: accent }} aria-hidden="true" />
                  {accent}
                </dd>
              </div>
              <div>
                <dt>ACCENT ALT</dt>
                <dd>
                  <i style={{ background: accentAlt }} aria-hidden="true" />
                  {accentAlt}
                </dd>
              </div>
              <div>
                <dt>UNIFORMS</dt>
                <dd>uEnergy · uNoise · uTwist</dd>
              </div>
              <div>
                <dt>RESPONSE</dt>
                <dd>{distortion > 0.66 ? "Turbulent" : distortion > 0.33 ? "Fluid" : "Calm"}</dd>
              </div>
            </dl>

            <div className="lab__actions">
              <button type="button" className="btn btn--ghost btn--sm" onClick={randomize} data-cursor-label="СЛУЧАЙНО">
                Случайная форма
              </button>
              <button type="button" className="lab__reset font-mono" onClick={reset}>
                Сбросить
              </button>
            </div>
          </div>

          <div className="lab__viewport">
            <LabCanvas
              speed={speed}
              distortion={distortion}
              color={accent}
              accentAlt={accentAlt}
              title={`Интерактивный 3D-объект: скорость ${speed.toFixed(2)}, искажение ${Math.round(distortion * 100)} процентов, оттенок ${hue} градусов`}
            />
            <div className="lab__hud font-mono" aria-hidden="true">
              <span>MOVE POINTER / TILT</span>
              <span>SPECIMEN.OPEN / 2026</span>
            </div>
            <span className="lab__ghost font-display" aria-hidden="true">
              LAB
            </span>
          </div>
        </div>

        <p className="lab__foot font-mono">
          Под капотом: процедурная геометрия IcosahedronGeometry, 3D simplex noise и конечные разности
          для пересчёта нормалей. Ни одной внешней 3D-модели.
        </p>
      </div>
    </section>
  );
}
