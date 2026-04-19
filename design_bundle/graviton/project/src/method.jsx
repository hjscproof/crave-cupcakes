/* ——— Methodology view ——— */

const METHOD = [
  {
    id: 'L1', tag: 'Layer 1', title: 'State Tensor',
    body: 'The existing RE24 matrix has 24 cells: 8 base states × 3 out states. GRAVITON\'s tensor has 504 cells, adding score differential as a third dimension. A home run in a 1-run game is mathematically not the same event as a home run in a 10-run game.',
    eq: 'T_{ijk} = E[runs | base_state=i, outs=j, score_diff=k]\nT ∈ ℝ^(8×3×21)   · 504 cells vs RE24\'s 24\nEstimated via OLS on ≥5 yrs of PA outcomes (~500K obs).'
  },
  {
    id: 'L2', tag: 'Layer 2', title: 'Performance Manifold',
    body: 'Every player exists as a point on a 14-dimensional Riemannian manifold. Geodesic distance gives a true skill-similarity measure superior to any single metric. A player\'s trajectory across the manifold reveals development and decline before box-score stats show it.',
    eq: 'M_P ⊂ ℝ^14\nP = (μ_EV, σ_EV, μ_LA, σ_LA, SS, BR, CR, WR, HHR, p_pull, p_cent, p_opp, ZCR, PD)\nd_geo(P₁, P₂) = inf_γ ∫ |γ′(t)| dt'
  },
  {
    id: 'L3', tag: 'Layer 3', title: 'Recursive Bayesian Skill Estimator',
    body: 'Skill θ_t is modeled as a latent variable in a Kalman state-space. Process noise Q_t varies with age, mechanical-change deltas, and injury burden. Every player receives a Skill Fraction SF ∈ [0,1] — the share of outcomes attributable to repeatable skill, not noise.',
    eq: 'θ_t = θ_{t−1} + η_t,        η_t ~ N(0, Q_t)\ny_t = f(θ_t) + ε_t,        ε_t ~ N(0, R_t)\nθ_{t|t} = θ_{t|t−1} + K_t(y_t − f(θ_{t|t−1}))\nSF_t = Var(skill) / (Var(skill) + Var(luck))'
  },
  {
    id: 'L4', tag: 'Layer 4', title: 'Decision Quality Score',
    body: 'For every pitch, GRAVITON computes the Optimal Decision Distribution ODD(pitch, count, batter_profile). The batter\'s actual decision is scored via KL-divergence from optimal.',
    eq: 'DQS = 1 − KL(D_actual ‖ D_optimal) / H(D_optimal)\nKL(P‖Q) = Σ_x P(x) · log(P(x)/Q(x))\nDQS ∈ [0, 1],  1.0 = perfect decisions'
  },
  {
    id: 'L5', tag: 'Layer 5', title: 'Leverage-Weighted Information Value',
    body: 'LWIV combines ΔRE, ΔWP, opponent quality (OQA), and leverage into a unified event value. The Skill Fraction is applied so lucky hits do not receive full credit.',
    eq: 'IV_t  = sign(ΔRE_t + α·ΔWP_t) · |ΔRE_t + α·ΔWP_t| · OQA_t\nLWIV_t = LI_t · IV_t · SF_t\nOQA_t = 1 + β · (pitcher_SIERA_pctile − 0.5)\nα = 0.4,  β = 0.3'
  },
  {
    id: 'L6', tag: 'Layer 6', title: 'Network Centrality Score',
    body: 'The lineup is a directed weighted graph G = (V, E, W) where edges capture sequential batting interactions. PageRank assigns each player a centrality score reflecting their structural importance to the lineup\'s run-production network. First metric to quantify lineup-protection effects mathematically.',
    eq: 'NCS_i = (1−d)/N + d · Σ_{j→i} (NCS_j / out_degree(j))\nd = 0.85,  N = 9 (lineup size)\nW_{ij} = Δwalk_rate(j) when preceded by i, fitted via multilevel regression'
  },
  {
    id: 'L7', tag: 'Layer 7', title: 'Differential Career Trajectory',
    body: 'Career arc as a differential equation borrowed from population dynamics: logistic growth with injury perturbation. a(t) peaks at ages 26–28; b(t) accelerates post-30; I(t) is cumulative injury burden.',
    eq: 'dS/dt = a(t)·S − b(t)·S² − c(t)·S·I(t)\nGP(τ) = (1/τ) · ∫_T^{T+τ} S(t) dt'
  },
  {
    id: 'MASTER', tag: 'Master', title: 'GRAVITON Value',
    body: 'The master equation multiplies leverage-weighted information value by decision quality and structural centrality, decayed temporally. Pitcher form inverts LWIV because value accrues from suppressing what would be positive batter events.',
    eq: 'GV_batter  = (1/N) · Σ_{t=1}^{N}  LWIV_t · DQS_t · NCS · e^{−γ(T−t)}\nGV_pitcher = (1/M) · Σ_{t=1}^{M} −LWIV_t · DQS_t · TCS · e^{−γ(T−t)}\nγ calibrated to a 60-day relevance half-life'
  }
];

const Methodology = () => {
  const [active, setActive] = React.useState('L1');
  return (
    <div className="container">
      <div className="page-head">
        <div className="eyebrow">Seven-layer architecture · formal reference</div>
        <h1 className="page-title">Methodology</h1>
        <p className="page-sub">
          GRAVITON models baseball as a dynamical system rather than a box score.
          This document is the credibility anchor. Every layer is estimated from pitch-level
          data (pybaseball · ~750K pitch rows per season, 2019–present).
        </p>
      </div>
      <div className="method">
        <nav className="method-toc">
          {METHOD.map(m => (
            <a
              key={m.id} href={'#' + m.id}
              className={active === m.id ? 'on' : ''}
              onClick={() => setActive(m.id)}
            >
              {m.tag} — {m.title}
            </a>
          ))}
        </nav>
        <div>
          {METHOD.map(m => (
            <section id={m.id} key={m.id}>
              <h3><span className="n">{m.tag.toUpperCase()}</span>{m.title}</h3>
              <p>{m.body}</p>
              <div className="eq" style={{ marginTop: 16 }}>{m.eq}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

window.Methodology = Methodology;
