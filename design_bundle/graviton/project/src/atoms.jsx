/* ——— shared helpers & tiny atoms ——— */

const fmt = {
  gv: (v) => v.toFixed(2),
  pct: (v, d=1) => (v * 100).toFixed(d) + '%',
  sgn: (v, d=2) => (v >= 0 ? '+' : '') + v.toFixed(d),
  n:   (v, d=2) => v.toFixed(d),
};

const Chip = ({ children, kind }) => (
  <span className={'chip ' + (kind || '')}>{children}</span>
);

const BrandMark = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1" opacity="0.35"/>
    <circle cx="11" cy="11" r="5.5" stroke="currentColor" strokeWidth="1" opacity="0.55"/>
    <circle cx="11" cy="11" r="2" fill="currentColor"/>
    <line x1="1" y1="11" x2="21" y2="11" stroke="currentColor" strokeWidth="0.5" opacity="0.25"/>
    <line x1="11" y1="1" x2="11" y2="21" stroke="currentColor" strokeWidth="0.5" opacity="0.25"/>
  </svg>
);

const initials = (name) =>
  name.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase();

/* sparkline from GP data */
const Spark = ({ points, w = 64, h = 18, stroke = 'var(--signal)' }) => {
  const min = Math.min(...points), max = Math.max(...points);
  const rng = max - min || 1;
  const step = w / (points.length - 1);
  const d = points.map((p, i) => {
    const x = i * step;
    const y = h - ((p - min) / rng) * h;
    return (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1);
  }).join(' ');
  return (
    <svg className="spark" width={w} height={h}>
      <path d={d} fill="none" stroke={stroke} strokeWidth="1" />
    </svg>
  );
};

/* Horizontal proportion bar */
const Minibar = ({ value, max = 10, color = 'var(--signal)' }) => (
  <span className="minibar">
    <span style={{ width: Math.min(100, (value / max) * 100) + '%', background: color }} />
  </span>
);

Object.assign(window, { fmt, Chip, BrandMark, initials, Spark, Minibar });
