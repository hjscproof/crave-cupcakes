/* ——— Player detail view — full 7-layer breakdown ——— */

const LAYER_META = {
  L1: { tag: 'L1', name: 'State Tensor',          desc: 'T ∈ ℝ^(8×3×21) · 504 cells',            eq: 'T_ijk = E[runs | base_i, outs_j, score_k]' },
  L2: { tag: 'L2', name: 'Performance Manifold',   desc: 'M_P ⊂ ℝ^14 · geodesic skill distance',   eq: 'd_geo(P₁,P₂) = inf_γ ∫|γ′(t)|dt' },
  L3: { tag: 'L3', name: 'Bayesian Skill Estimator', desc: 'Kalman state-space · skill vs noise',  eq: 'SF_t = Var(skill) / (Var(skill) + Var(luck))' },
  L4: { tag: 'L4', name: 'Decision Quality',       desc: 'KL-divergence from ODD(pitch)',          eq: 'DQS = 1 − KL(D_actual ‖ D_optimal) / H(D_optimal)' },
  L5: { tag: 'L5', name: 'LWIV',                   desc: 'Leverage × ΔRE × ΔWP × OQA × SF',        eq: 'LWIV_t = LI_t · IV_t · SF_t' },
  L6: { tag: 'L6', name: 'Network Centrality',     desc: 'PageRank over lineup graph',             eq: 'NCS_i = (1−d)/N + d · Σ_j(NCS_j / out(j))' },
  L7: { tag: 'L7', name: 'Trajectory',             desc: 'logistic growth + injury perturbation',  eq: 'dS/dt = a(t)S − b(t)S² − c(t)·S·I(t)' },
};

const PlayerDetail = ({ p, onBack, onCompare }) => {
  if (!p) return null;
  const ncs = p.layers.L6_ncs ?? p.layers.L6_tcs;
  const ncsLabel = p.role === 'batter' ? 'NCS' : 'TCS';
  const flag = p.layers.L1_tensor.flags?.[0];

  return (
    <div className="container">
      <div style={{ display: 'flex', gap: 8, padding: '24px 0 12px', alignItems: 'center', fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.06em' }}>
        <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }} style={{ color: 'var(--ink-2)' }}>← leaderboard</a>
        <span style={{ color: 'var(--ink-3)' }}>/</span>
        <span style={{ color: 'var(--ink-3)' }}>player</span>
        <span style={{ color: 'var(--ink-3)' }}>/</span>
        <span>{p.id}</span>
        <span style={{ marginLeft: 'auto', color: 'var(--ink-3)' }}>
          <a href="#" onClick={(e) => { e.preventDefault(); onCompare(); }}>compare → </a>
        </span>
      </div>

      <PlayerHero p={p} ncs={ncs} ncsLabel={ncsLabel} />

      {flag && (
        <div className="banner" style={{ marginTop: 16 }}>
          <span className="dot"/>
          <span>cross-layer coherence · {flag} — see layer 3/4 cross-validation</span>
        </div>
      )}

      <div className="detail">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <LayerBreakdown p={p} />
          <MasterEquation p={p} />
          {p.role === 'batter' ? <ManifoldPanel p={p} /> : <PitcherManifoldPanel p={p} />}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <TrajectoryPanel p={p} />
          <StatsPanel p={p} />
          <NarrativePanel p={p} />
        </div>
      </div>
    </div>
  );
};

/* ——— Hero ——— */
const PlayerHero = ({ p, ncs, ncsLabel }) => {
  const delta = p.gv - p.war;
  return (
    <div className="hero">
      <div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
          <Chip kind={p.role === 'batter' ? 'bat' : 'pit'}>
            {p.role === 'batter' ? 'BATTER' : 'PITCHER'}
          </Chip>
          <Chip>ID {p.id}</Chip>
          <Chip>rank #{p.ranks.gv} GV</Chip>
          <Chip>rank #{p.ranks.war} fWAR</Chip>
        </div>
        <h1 className="hero-name">{p.name}</h1>
        <div className="hero-meta">
          <span>{p.team}</span><span className="sep">·</span>
          <span>{p.pos}</span><span className="sep">·</span>
          <span>age {p.age}</span><span className="sep">·</span>
          <span>{p.bats}/{p.throws}</span><span className="sep">·</span>
          <span>phase <span style={{ color: 'var(--ink)' }}>{p.layers.L7_trajectory.phase}</span></span>
        </div>
      </div>
      <div className="hero-gv">
        <div className="hero-gv-label">GRAVITON Value</div>
        <div className="hero-gv-val">{fmt.gv(p.gv)}</div>
        <div className="hero-gv-sub">
          fWAR {fmt.gv(p.war)} · <span className={delta >= 0 ? 'up' : 'neg'}>{fmt.sgn(delta)} explained gap</span>
        </div>
      </div>
    </div>
  );
};

/* ——— Layer breakdown ——— */
const LayerBreakdown = ({ p }) => {
  const rows = [
    { k: 'L1', val: null,                          contrib: p.layers.L1_tensor.contrib },
    { k: 'L2', val: p.layers.L2_manifold.percentile + 'p', contrib: p.layers.L2_manifold.contrib },
    { k: 'L3', val: fmt.n(p.layers.L3_sf.value, 3), contrib: null, note: p.layers.L3_sf.contrib_note },
    { k: 'L4', val: fmt.n(p.layers.L4_dqs.value, 3), contrib: p.layers.L4_dqs.contrib, sub: p.layers.L4_dqs.percentile + 'th pct' },
    { k: 'L5', val: fmt.sgn(p.layers.L5_lwiv.raw, 1), contrib: p.layers.L5_lwiv.contrib, note: p.layers.L5_lwiv.note },
    { k: 'L6', val: fmt.n((p.layers.L6_ncs ?? p.layers.L6_tcs).value, 2), contrib: (p.layers.L6_ncs ?? p.layers.L6_tcs).contrib, note: (p.layers.L6_ncs ?? p.layers.L6_tcs).note },
    { k: 'L7', val: fmt.sgn(p.layers.L7_trajectory.slope, 2) + '/yr', contrib: p.layers.L7_trajectory.contrib },
  ];
  return (
    <div className="panel">
      <div className="panel-head">
        <div className="panel-title">Layer-by-layer contribution</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.1em' }}>
          Σ contrib → GV {fmt.gv(p.gv)}
        </div>
      </div>
      <div className="layers-grid">
        {rows.map(r => {
          const m = LAYER_META[r.k];
          return (
            <div className="layer-row" key={r.k}>
              <div className="layer-tag"><b>{m.tag}</b><br/>{m.desc.split('·')[0]}</div>
              <div>
                <div className="layer-name">{m.name}</div>
                <div className="layer-desc">
                  {r.note || m.desc}
                  {r.sub && <span style={{ color: 'var(--ink-3)' }}> · {r.sub}</span>}
                </div>
              </div>
              <div className="layer-val">{r.val ?? '—'}</div>
              <div className="layer-contrib">
                {r.contrib != null ? (
                  <span className={r.contrib >= 0 ? 'pos' : 'neg'}>
                    {fmt.sgn(r.contrib)} GV
                  </span>
                ) : (
                  <span className="mut">multiplier</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ——— Master equation ——— */
const MasterEquation = ({ p }) => {
  const line = p.role === 'batter'
    ? 'GV_batter  =  (1/N) · Σ[t=1..N]  LWIV_t · DQS_t · NCS · e^(−γ(T−t))'
    : 'GV_pitcher =  (1/M) · Σ[t=1..M]  −LWIV_t · DQS_t · TCS · e^(−γ(T−t))';
  const ncs = p.layers.L6_ncs ?? p.layers.L6_tcs;
  const subst = p.role === 'batter'
    ? `           =  (1/${p.stats.pa ?? p.stats.ip})  · Σ  ${fmt.n(p.layers.L5_lwiv.raw / 10, 3)} · ${fmt.n(p.layers.L4_dqs.value, 3)} · ${fmt.n(ncs.value, 2)} · e^(−γΔt)`
    : `           =  (1/${Math.round((p.stats.ip ?? 180) * 4.1)})  · Σ  ${fmt.n(-p.layers.L5_lwiv.raw / 10, 3)} · ${fmt.n(p.layers.L4_dqs.value, 3)} · ${fmt.n(ncs.value, 2)} · e^(−γΔt)`;

  return (
    <div className="panel">
      <div className="panel-head">
        <div className="panel-title">Master equation · substituted</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-3)' }}>γ = ln(2)/60d</div>
      </div>
      <div className="panel-body">
        <div className="eq">{line}
{subst}
           =  {fmt.gv(p.gv)}</div>
      </div>
    </div>
  );
};

/* ——— Manifold: batter radar ——— */
const ManifoldPanel = ({ p }) => {
  const dims = ['EV μ','EV σ','LA μ','LA σ','Sprint','Barrel','Chase','Whiff','HardHit','Pull','Center','Oppo','ZContact','PitchDiff'];
  const v = p.layers.L2_manifold.coord;
  const maxes = [100,20,25,35,30,25,35,35,65,55,45,30,95,1];
  const norm = v.map((x, i) => Math.max(0, Math.min(1, x / maxes[i])));
  // Invert chase & whiff so larger = better visually
  norm[6] = 1 - norm[6];
  norm[7] = 1 - norm[7];

  const cx = 220, cy = 180, R = 150;
  const n = dims.length;
  const pt = (i, r) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };
  const rings = [0.25, 0.5, 0.75, 1].map(k => {
    const d = dims.map((_, i) => pt(i, R * k).join(',')).join(' ');
    return <polygon key={k} points={d} fill="none" stroke="var(--line)" strokeWidth="0.5"/>;
  });
  const spokes = dims.map((_, i) => {
    const [x, y] = pt(i, R);
    return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="var(--line)" strokeWidth="0.5"/>;
  });
  const path = norm.map((k, i) => pt(i, R * k).join(',')).join(' ');
  const labels = dims.map((d, i) => {
    const [x, y] = pt(i, R + 16);
    return (
      <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
        fontFamily="var(--mono)" fontSize="9" fill="var(--ink-3)" letterSpacing="1">
        {d}
      </text>
    );
  });

  return (
    <div className="panel">
      <div className="panel-head">
        <div className="panel-title">Layer 2 · manifold position</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-3)' }}>
          pctile {p.layers.L2_manifold.percentile} · R¹⁴
        </div>
      </div>
      <div className="panel-body">
        <svg width="440" height="360" style={{ maxWidth: '100%' }}>
          {rings}{spokes}
          <polygon points={path} fill="var(--signal)" fillOpacity="0.12" stroke="var(--signal)" strokeWidth="1"/>
          {norm.map((k, i) => {
            const [x, y] = pt(i, R * k);
            return <circle key={i} cx={x} cy={y} r="2" fill="var(--signal)"/>;
          })}
          {labels}
        </svg>
      </div>
    </div>
  );
};

/* ——— Pitcher Manifold: arsenal tunneling diagram ——— */
const PitcherManifoldPanel = ({ p }) => {
  // schematic TCS / arsenal network
  const pitches = [
    { name: 'FF',  velo: 99.2, usage: 38, col: 'var(--signal)' },
    { name: 'SPL', velo: 90.1, usage: 24, col: 'var(--blue)' },
    { name: 'SL',  velo: 88.4, usage: 20, col: 'var(--amber)' },
    { name: 'CH',  velo: 86.2, usage: 11, col: 'var(--ink-2)' },
    { name: 'CU',  velo: 82.9, usage:  7, col: 'var(--red)' },
  ];
  return (
    <div className="panel">
      <div className="panel-head">
        <div className="panel-title">Layer 2 · arsenal signature</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-3)' }}>
          manifold pctile {p.layers.L2_manifold.percentile}
        </div>
      </div>
      <div className="panel-body">
        <svg width="100%" height="220" viewBox="0 0 520 220">
          <line x1="20" y1="190" x2="500" y2="190" stroke="var(--line)"/>
          {[80, 85, 90, 95, 100].map(v => {
            const x = 20 + ((v - 80) / 20) * 480;
            return (
              <g key={v}>
                <line x1={x} y1="186" x2={x} y2="194" stroke="var(--line-2)"/>
                <text x={x} y="208" textAnchor="middle" fontFamily="var(--mono)" fontSize="9" fill="var(--ink-3)">{v}</text>
              </g>
            );
          })}
          <text x="20" y="218" fontFamily="var(--mono)" fontSize="9" fill="var(--ink-3)" letterSpacing="1">VELO (MPH)</text>
          {pitches.map((pt, i) => {
            const x = 20 + ((pt.velo - 80) / 20) * 480;
            const r = 10 + pt.usage / 2;
            const y = 100 - i * 4;
            return (
              <g key={pt.name}>
                <circle cx={x} cy={y} r={r} fill={pt.col} fillOpacity="0.16" stroke={pt.col} strokeWidth="1"/>
                <text x={x} y={y + 3} textAnchor="middle" fontFamily="var(--mono)" fontSize="10" fontWeight="600" fill={pt.col}>{pt.name}</text>
                <text x={x} y={y + r + 12} textAnchor="middle" fontFamily="var(--mono)" fontSize="9" fill="var(--ink-3)">{pt.usage}%</text>
              </g>
            );
          })}
        </svg>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.6, marginTop: 8 }}>
          TCS {fmt.n((p.layers.L6_tcs ?? {value: 1}).value, 2)} · sequence entropy H = 1.41 · tunneling correlation ρ = 0.78
        </div>
      </div>
    </div>
  );
};

/* ——— Trajectory panel ——— */
const TrajectoryPanel = ({ p }) => {
  const t = p.layers.L7_trajectory;
  const now = p.gv;
  const curve = [];
  for (let i = -3; i <= 3; i += 0.25) {
    // schematic curve around current
    const v = now + t.slope * i - 0.04 * Math.max(0, i) * Math.max(0, i);
    curve.push([i, v]);
  }
  const w = 320, h = 160;
  const xs = curve.map(c => c[0]), ys = curve.map(c => c[1]);
  const xmin = -3, xmax = 3;
  const ymin = Math.min(...ys, p.gp.ci_low) - 0.5;
  const ymax = Math.max(...ys, p.gp.ci_high) + 0.5;
  const X = x => ((x - xmin) / (xmax - xmin)) * w;
  const Y = y => h - ((y - ymin) / (ymax - ymin)) * h;
  const pathD = curve.map((c, i) => (i === 0 ? 'M' : 'L') + X(c[0]) + ',' + Y(c[1])).join(' ');
  const ciTop = curve.filter(c => c[0] >= 0).map((c, i) => (i === 0 ? 'M' : 'L') + X(c[0]) + ',' + Y(Math.min(ymax, c[1] + 0.7)));
  const ciBot = curve.filter(c => c[0] >= 0).slice().reverse().map((c, i) => 'L' + X(c[0]) + ',' + Y(Math.max(ymin, c[1] - 0.7)));
  const ciPath = [...ciTop, ...ciBot, 'Z'].join(' ');

  return (
    <div className="panel">
      <div className="panel-head">
        <div className="panel-title">Layer 7 · trajectory</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-3)' }}>
          GP(3y) {fmt.gv(t.gp3yr)}
        </div>
      </div>
      <div className="panel-body">
        <svg width={w} height={h + 28} style={{ width: '100%' }}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(g => {
            const y = Y(g);
            if (y < 0 || y > h) return null;
            return <line key={g} x1={0} x2={w} y1={y} y2={y} stroke="var(--line)" strokeWidth="0.5"/>;
          })}
          <line x1={X(0)} x2={X(0)} y1={0} y2={h} stroke="var(--line-2)" strokeDasharray="2 2"/>
          <path d={ciPath} fill="var(--signal)" fillOpacity="0.08"/>
          <path d={pathD} fill="none" stroke="var(--signal)" strokeWidth="1.5"/>
          <circle cx={X(0)} cy={Y(now)} r="3" fill="var(--signal)"/>
          <text x={X(0) + 6} y={Y(now) - 6} fontFamily="var(--mono)" fontSize="10" fill="var(--ink)">now {fmt.gv(now)}</text>
          {[
            [-3, '−3y'], [0, '0'], [3, '+3y']
          ].map(([x, lbl]) => (
            <text key={lbl} x={X(x)} y={h + 14} textAnchor="middle" fontFamily="var(--mono)" fontSize="9" fill="var(--ink-3)">{lbl}</text>
          ))}
        </svg>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--ink-2)', marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          <span>a(t) dev</span><span style={{ textAlign: 'right', color: 'var(--ink)' }}>{t.slope > 0 ? 'active' : 'attenuated'}</span>
          <span>b(t) decay</span><span style={{ textAlign: 'right', color: 'var(--ink)' }}>{p.age > 30 ? 'engaged' : 'dormant'}</span>
          <span>GP 95% CI</span><span style={{ textAlign: 'right', color: 'var(--ink)' }}>[{fmt.gv(p.gp.ci_low)}, {fmt.gv(p.gp.ci_high)}]</span>
        </div>
      </div>
    </div>
  );
};

/* ——— Raw stats KV ——— */
const StatsPanel = ({ p }) => {
  const cells = p.role === 'batter' ? [
    ['PA', p.stats.pa], ['wOBA', p.stats.woba], ['xwOBA', p.stats.xwoba], ['EV', p.stats.ev],
    ['BB%', p.stats.bb_pct.toFixed(1)], ['K%', p.stats.k_pct.toFixed(1)], ['Brl%', p.stats.barrel_pct.toFixed(1)], ['HH%', p.stats.hardhit_pct.toFixed(1)],
  ] : [
    ['IP', p.stats.ip], ['ERA', p.stats.era], ['FIP', p.stats.fip], ['xERA', p.stats.xera],
    ['K%', p.stats.k_pct.toFixed(1)], ['BB%', p.stats.bb_pct.toFixed(1)], ['Whiff%', p.stats.whiff_pct.toFixed(1)], ['Velo', p.stats.velo],
  ];
  return (
    <div className="panel">
      <div className="panel-head">
        <div className="panel-title">Source stats · 2025</div>
      </div>
      <div className="kv">
        {cells.map(([l, v]) => (
          <div className="cell" key={l}>
            <div className="kv-label">{l}</div>
            <div className="kv-val">{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const NarrativePanel = ({ p }) => (
  <div className="panel">
    <div className="panel-head">
      <div className="panel-title">Analyst narrative · auto-generated</div>
    </div>
    <div className="panel-body">
      <div className="narrative">{p.narrative}</div>
    </div>
  </div>
);

Object.assign(window, {
  PlayerDetail, LAYER_META
});
