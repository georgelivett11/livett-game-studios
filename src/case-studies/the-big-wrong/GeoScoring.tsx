import { useId, useState } from 'react';
import { GEO_ANCHORS } from './content';
import styles from './GeoScoring.module.css';

const FIRST = GEO_ANCHORS[0]!;
const LAST = GEO_ANCHORS[GEO_ANCHORS.length - 1]!;
const MIN = FIRST[0];
const MAX = LAST[0];
const LOG_MIN = Math.log10(MIN);
const LOG_MAX = Math.log10(MAX);
const STEPS = 1000;

/** Log-scale interpolation between the design's anchors, as documented. */
export function geoPoints(km: number) {
  if (km <= MIN) return FIRST[1];
  for (let i = 1; i < GEO_ANCHORS.length; i++) {
    const [d1, p1] = GEO_ANCHORS[i - 1]!;
    const [d2, p2] = GEO_ANCHORS[i]!;
    if (km <= d2) {
      const t = (Math.log(km) - Math.log(d1)) / (Math.log(d2) - Math.log(d1));
      return p1 + t * (p2 - p1);
    }
  }
  return LAST[1];
}

const stepToKm = (step: number) => Math.pow(10, LOG_MIN + (step / STEPS) * (LOG_MAX - LOG_MIN));
const kmToStep = (km: number) => Math.round(((Math.log10(km) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * STEPS);

// Chart geometry
const W = 560;
const H = 240;
const PAD = { l: 44, r: 16, t: 16, b: 34 };
const x = (km: number) => PAD.l + ((Math.log10(km) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (W - PAD.l - PAD.r);
const y = (points: number) => PAD.t + (1 - points / 1000) * (H - PAD.t - PAD.b);
const CURVE = Array.from({ length: 121 }, (_, i) => stepToKm((i / 120) * STEPS))
  .map((km, i) => `${i ? 'L' : 'M'}${x(km).toFixed(1)},${y(geoPoints(km)).toFixed(1)}`)
  .join(' ');

const PRESETS = [
  { label: 'Within 1 km', km: 1 },
  { label: 'Across a city · 10 km', km: 10 },
  { label: 'London → Paris · ≈344 km', km: 344 },
  { label: 'Wrong continent · 5,000 km', km: 5000 },
];

const formatKm = (km: number) =>
  km < 10 ? String(Number(km.toFixed(1))) : Math.round(km).toLocaleString('en-GB');
const kmPhrase = (km: number) => `${formatKm(km)} ${formatKm(km) === '1' ? 'kilometre' : 'kilometres'} away`;

export function GeoScoring() {
  const [step, setStep] = useState(kmToStep(344));
  const [announcement, setAnnouncement] = useState('');
  const id = useId();
  const km = stepToKm(step);
  const points = Math.round(geoPoints(km));
  const valueText = `${kmPhrase(km)}: about ${points} points`;

  return (
    <div className={styles.card}>
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}>Try it · Where The Hell Is That? scoring</p>
          <p className={styles.readout} aria-hidden="true">
            <span className={styles.km}>
              {formatKm(km)}
              <small> km away</small>
            </span>
            <span className={styles.pts}>
              ≈{points.toLocaleString('en-GB')}
              <small> pts</small>
            </span>
          </p>
        </div>
      </div>

      <svg className={styles.chart} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Points fall from 1,000 within a kilometre to 50 at 5,000 kilometres, on a logarithmic distance scale.">
        <defs>
          <linearGradient id={`${id}-line`} x1="0" x2="1">
            <stop offset="0" stopColor="#00d9ff" />
            <stop offset="0.5" stopColor="#792bff" />
            <stop offset="1" stopColor="#ff4d86" />
          </linearGradient>
          <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#792bff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#792bff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 250, 500, 750, 1000].map((p) => (
          <g key={p}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(p)} y2={y(p)} className={styles.grid} />
            <text x={PAD.l - 8} y={y(p) + 4} className={styles.axis} textAnchor="end">
              {p}
            </text>
          </g>
        ))}
        {GEO_ANCHORS.map(([d]) => (
          <text key={d} x={x(d)} y={H - 10} className={styles.axis} textAnchor="middle">
            {d >= 1000 ? `${d / 1000}k` : d} km
          </text>
        ))}
        <path d={`${CURVE} L${x(MAX)},${y(0)} L${x(MIN)},${y(0)} Z`} fill={`url(#${id}-fill)`} />
        <path d={CURVE} fill="none" stroke={`url(#${id}-line)`} strokeWidth="3" strokeLinecap="round" />
        {GEO_ANCHORS.map(([d, p]) => (
          <circle key={d} cx={x(d)} cy={y(p)} r="3.5" className={styles.anchor} />
        ))}
        <line x1={x(km)} x2={x(km)} y1={y(points)} y2={y(0)} className={styles.guide} />
        <circle cx={x(km)} cy={y(points)} r="8" className={styles.marker} />
      </svg>

      <label className={styles.label} htmlFor={`${id}-range`}>
        Distance from the true location
      </label>
      <input
        id={`${id}-range`}
        className={styles.range}
        type="range"
        min={0}
        max={STEPS}
        step={1}
        value={step}
        aria-valuetext={valueText}
        onChange={(event) => {
          setStep(Number(event.target.value));
          setAnnouncement('');
        }}
      />

      <div className={styles.presets} role="group" aria-label="Example distances">
        {PRESETS.map((preset) => (
          <button
            key={preset.km}
            type="button"
            className={styles.preset}
            aria-pressed={Math.abs(km - preset.km) / preset.km < 0.02}
            onClick={() => {
              setStep(kmToStep(preset.km));
              setAnnouncement(`${kmPhrase(preset.km)}: about ${Math.round(geoPoints(preset.km))} points`);
            }}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <p className="visually-hidden" aria-live="polite">
        {announcement}
      </p>
      <p className={styles.footnote}>
        Plotted from the game’s documented anchor values (1 km = 1,000 · 10 km = 800 · 50 km = 600 · 200 km = 400 · 1,000 km = 200 · 5,000 km = 50),
        interpolated on a logarithmic scale as the design specifies.
      </p>
    </div>
  );
}
