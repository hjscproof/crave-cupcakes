/* ——— Leaderboard view ——— */

const Leaderboard = ({ players, filter, setFilter, sort, setSort, onPick }) => {
  const filtered = players.filter(p => filter === 'all' ? true : p.role === filter);
  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'gv') return b.gv - a.gv;
    if (sort === 'war') return b.war - a.war;
    if (sort === 'delta') return (b.gv - b.war) - (a.gv - a.war);
    return 0;
  });

  return (
    <div className="container">
      <div className="page-head">
        <div className="eyebrow">Qualified population · n = {players.length} · window 2025 YTD</div>
        <h1 className="page-title">GRAVITON Value leaderboard</h1>
        <p className="page-sub">
          GV scores are computed nightly from the seven-layer master equation.
          Every value is luck-filtered through the Layer 3 Kalman skill-fraction,
          leverage-weighted through Layer 5, and temporally decayed with γ = 60-day half-life.
        </p>
      </div>

      <div className="lb-controls">
        <span>role</span>
        <div className="seg">
          <button className={filter==='all' ? 'on' : ''} onClick={() => setFilter('all')}>all</button>
          <button className={filter==='batter' ? 'on' : ''} onClick={() => setFilter('batter')}>batters</button>
          <button className={filter==='pitcher' ? 'on' : ''} onClick={() => setFilter('pitcher')}>pitchers</button>
        </div>
        <span style={{ marginLeft: 16 }}>sort</span>
        <div className="seg">
          <button className={sort==='gv' ? 'on' : ''} onClick={() => setSort('gv')}>GV ↓</button>
          <button className={sort==='war' ? 'on' : ''} onClick={() => setSort('war')}>WAR ↓</button>
          <button className={sort==='delta' ? 'on' : ''} onClick={() => setSort('delta')}>GV−WAR</button>
        </div>
        <span style={{ marginLeft: 'auto', color: 'var(--ink-3)' }}>
          last ingest · 2025-10-04 04:12 UTC
        </span>
      </div>

      <table className="lb">
        <thead>
          <tr>
            <th>#</th>
            <th>Player</th>
            <th>Role</th>
            <th className="num">GV</th>
            <th className="num">fWAR</th>
            <th className="num">Δ</th>
            <th>Layer signature</th>
            <th className="num">DQS</th>
            <th className="num">SF</th>
            <th className="num">NCS/TCS</th>
            <th className="num">GP (3y)</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((p, i) => {
            const delta = p.gv - p.war;
            const ncs = p.layers.L6_ncs?.value ?? p.layers.L6_tcs?.value;
            return (
              <tr key={p.id} onClick={() => onPick(p.id)}>
                <td className="rank">{String(i + 1).padStart(2, '0')}</td>
                <td>
                  <div className="player-cell">
                    <div className="avatar">{initials(p.name)}</div>
                    <div>
                      <div className="player-name">{p.name}</div>
                      <div className="player-meta">{p.team} · {p.pos} · age {p.age} · {p.bats}/{p.throws}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <Chip kind={p.role === 'batter' ? 'bat' : 'pit'}>
                    {p.role === 'batter' ? 'BAT' : 'PIT'}
                  </Chip>
                  {p.layers.L1_tensor.flags && (
                    <Chip kind="flag" style={{ marginLeft: 6 }}>flag</Chip>
                  )}
                </td>
                <td className="num">
                  <div className="gv-cell">{fmt.gv(p.gv)}</div>
                </td>
                <td className="num" style={{ color: 'var(--ink-2)' }}>
                  {fmt.gv(p.war)}
                </td>
                <td className="num">
                  <span className={'gv-delta ' + (delta >= 0 ? 'up' : 'down')}>
                    {fmt.sgn(delta)}
                  </span>
                </td>
                <td>
                  <LayerSig p={p} />
                </td>
                <td className="num">{fmt.n(p.layers.L4_dqs.value, 3)}</td>
                <td className="num">{fmt.n(p.layers.L3_sf.value, 3)}</td>
                <td className="num">{fmt.n(ncs, 2)}</td>
                <td className="num">
                  {fmt.gv(p.gp.y3)}&nbsp;
                  <Spark points={[p.gp.y1, p.gp.y2, p.gp.y3]} w={40} h={14} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

/* per-row 7-layer signature — tiny vertical bars */
const LayerSig = ({ p }) => {
  const sig = [
    p.layers.L1_tensor.contrib,
    p.layers.L2_manifold.contrib,
    p.layers.L3_sf.value - 0.5,   // normalised display
    p.layers.L4_dqs.contrib,
    p.layers.L5_lwiv.contrib,
    (p.layers.L6_ncs ?? p.layers.L6_tcs).contrib,
    p.layers.L7_trajectory.contrib,
  ];
  const max = 2.5;
  return (
    <svg width={98} height={22}>
      {sig.map((v, i) => {
        const h = Math.min(20, (Math.abs(v) / max) * 20);
        const up = v >= 0;
        const x = i * 14;
        const mid = 11;
        return (
          <g key={i}>
            <line x1={x+6} y1={mid} x2={x+6} y2={mid} stroke="var(--line-2)" strokeWidth="1"/>
            <rect
              x={x + 2}
              y={up ? mid - h : mid}
              width={8}
              height={h}
              fill={up ? 'var(--signal)' : 'var(--red)'}
              opacity={0.85}
            />
          </g>
        );
      })}
      <line x1={0} y1={11} x2={98} y2={11} stroke="var(--line)" strokeWidth="0.5"/>
    </svg>
  );
};

window.Leaderboard = Leaderboard;
