/* ——— Compare view ——— */

const Compare = ({ players, leftId, rightId, setLeft, setRight }) => {
  const L = players.find(p => p.id === leftId);
  const R = players.find(p => p.id === rightId);
  if (!L || !R) return null;

  const ncsL = (L.layers.L6_ncs ?? L.layers.L6_tcs).value;
  const ncsR = (R.layers.L6_ncs ?? R.layers.L6_tcs).value;

  const rows = [
    { label: 'GV',         l: L.gv,                       r: R.gv,                       max: 10 },
    { label: 'fWAR',       l: L.war,                      r: R.war,                      max: 10 },
    { label: 'L3 · SF',    l: L.layers.L3_sf.value,       r: R.layers.L3_sf.value,       max: 1 },
    { label: 'L4 · DQS',   l: L.layers.L4_dqs.value,      r: R.layers.L4_dqs.value,      max: 1 },
    { label: 'L5 · LWIV',  l: Math.abs(L.layers.L5_lwiv.raw), r: Math.abs(R.layers.L5_lwiv.raw), max: 12 },
    { label: 'L6 · NCS/TCS', l: ncsL,                     r: ncsR,                       max: 1.5 },
    { label: 'L7 · GP(3y)',l: L.gp.y3,                    r: R.gp.y3,                    max: 10 },
  ];

  return (
    <div className="container">
      <div className="page-head">
        <div className="eyebrow">Head-to-head · seven-layer diff</div>
        <h1 className="page-title">Compare</h1>
      </div>

      <div className="compare-head">
        <PickerCard p={L} all={players} onPick={setLeft} />
        <div className="compare-vs">VS</div>
        <PickerCard p={R} all={players} onPick={setRight} />
      </div>

      <div className="panel">
        <div className="panel-head">
          <div className="panel-title">Normalized layer comparison</div>
        </div>
        <div>
          {rows.map(row => {
            const lp = row.l / row.max;
            const rp = row.r / row.max;
            return (
              <div className="compare-row" key={row.label}>
                <div className="compare-name l">{L.name.split(' ').slice(-1)[0]}</div>
                <div className="compare-val l" style={{ fontFamily: 'var(--mono)', color: lp > rp ? 'var(--signal)' : 'var(--ink-2)' }}>
                  {typeof row.l === 'number' ? row.l.toFixed(2) : row.l}
                </div>
                <div className="compare-bar">
                  <div className="mid"/>
                  <div className="left" style={{ width: (lp * 50) + '%', background: lp > rp ? 'var(--signal)' : 'var(--blue)' }}/>
                  <div className="right" style={{ width: (rp * 50) + '%', background: rp > lp ? 'var(--signal)' : 'var(--blue)' }}/>
                </div>
                <div className="compare-val r" style={{ fontFamily: 'var(--mono)', color: rp > lp ? 'var(--signal)' : 'var(--ink-2)' }}>
                  {typeof row.r === 'number' ? row.r.toFixed(2) : row.r}
                </div>
                <div className="compare-name r">{row.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: 24, fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--ink-2)', padding: '16px 0' }}>
        geodesic distance (L2 manifold) · d_geo({L.name.split(' ').slice(-1)[0]}, {R.name.split(' ').slice(-1)[0]})
        <span style={{ color: 'var(--ink)', marginLeft: 12 }}>
          {manifoldDistance(L, R).toFixed(3)}
        </span>
        <span style={{ marginLeft: 24, color: 'var(--ink-3)' }}>
          · lower = more similar skill profile
        </span>
      </div>
    </div>
  );
};

const PickerCard = ({ p, all, onPick }) => (
  <div className="compare-pick">
    <select
      value={p.id}
      onChange={(e) => onPick(Number(e.target.value))}
      style={{
        width: '100%', background: 'var(--bg-2)', color: 'var(--ink)',
        border: '1px solid var(--line-2)', padding: '6px 8px',
        fontFamily: 'var(--mono)', fontSize: 11
      }}
    >
      {all.map(pp => (
        <option key={pp.id} value={pp.id}>{pp.name} · {pp.team} · {pp.role === 'batter' ? 'BAT' : 'PIT'}</option>
      ))}
    </select>
    <div style={{ marginTop: 12, display: 'flex', gap: 12, alignItems: 'end' }}>
      <div className="avatar" style={{ width: 42, height: 42, fontSize: 12 }}>{initials(p.name)}</div>
      <div>
        <div style={{ fontFamily: 'var(--sans)', fontSize: 18, fontWeight: 400, letterSpacing: '-0.01em' }}>{p.name}</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>
          {p.team} · {p.pos} · age {p.age}
        </div>
      </div>
      <div style={{ marginLeft: 'auto', fontFamily: 'var(--mono)', fontSize: 22, fontWeight: 500, color: 'var(--ink)' }}>
        {fmt.gv(p.gv)}
      </div>
    </div>
  </div>
);

/* Euclidean distance on shared manifold coords */
const manifoldDistance = (A, B) => {
  const a = A.layers.L2_manifold.coord;
  const b = B.layers.L2_manifold.coord;
  let s = 0;
  for (let i = 0; i < a.length; i++) {
    const diff = (a[i] - b[i]);
    s += diff * diff;
  }
  return Math.sqrt(s);
};

window.Compare = Compare;
