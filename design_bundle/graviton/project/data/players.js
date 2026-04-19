// GRAVITON — 2025 sample player dataset
// 8 players: 4 hitters, 4 pitchers. Values are plausible illustrative data
// consistent with each player's 2025 scouting profile. GV computed via the
// master equation from layer sub-scores.

window.GRAVITON_PLAYERS = [
  // ——— HITTERS ———————————————————————————————————————————————
  {
    id: 665742,
    name: "Aaron Judge",
    role: "batter",
    team: "NYY",
    pos: "RF",
    age: 33,
    bats: "R",
    throws: "R",
    gv: 9.12,
    war: 8.1,
    ranks: { gv: 1, war: 1 },
    layers: {
      L1_tensor:     { contrib: +1.92, note: "leverage-weighted state tensor contribution" },
      L2_manifold:   { percentile: 99, contrib: +1.28, coord: [96.1, 12.4, 17.8, 24.6, 27.1, 23.4, 22.0, 24.8, 59.1, 47.6, 34.2, 18.2, 82.4, 0.71] },
      L3_sf:         { value: 0.886, contrib_note: "applied as multiplier; removes ~0.22 luck units" },
      L4_dqs:        { value: 0.912, percentile: 98, contrib: +1.54 },
      L5_lwiv:       { raw: 10.1, contrib: +2.41 },
      L6_ncs:        { value: 1.42, contrib: +0.48 },
      L7_trajectory: { phase: "late-peak", slope: -0.04, gp3yr: 8.3, contrib: +0.72 }
    },
    stats: {
      pa: 644, avg: ".311", obp: ".449", slg: ".687", woba: ".453", xwoba: ".441",
      bb_pct: 17.9, k_pct: 24.3, barrel_pct: 23.4, hardhit_pct: 59.1, ev: 96.1, chase: 22.0
    },
    narrative: "Elite across every layer. DQS and raw contact quality are mutually consistent — no anomaly flag. L3 confidence interval is the tightest in the dataset after seven MVP-caliber seasons.",
    gp: { y1: 8.6, y2: 8.4, y3: 7.9, ci_low: 7.1, ci_high: 9.1 }
  },
  {
    id: 660670,
    name: "Juan Soto",
    role: "batter",
    team: "NYM",
    pos: "RF",
    age: 26,
    bats: "L",
    throws: "L",
    gv: 8.41,
    war: 7.5,
    ranks: { gv: 2, war: 3 },
    layers: {
      L1_tensor:     { contrib: +1.74 },
      L2_manifold:   { percentile: 94, contrib: +0.81, coord: [92.4, 13.1, 14.2, 22.9, 27.4, 15.2, 15.8, 18.4, 52.3, 41.1, 36.7, 22.2, 88.1, 0.74] },
      L3_sf:         { value: 0.871, contrib_note: "removes ~0.4 luck units" },
      L4_dqs:        { value: 0.923, percentile: 99, contrib: +1.61 },
      L5_lwiv:       { raw: 9.2, contrib: +2.08 },
      L6_ncs:        { value: 1.31, contrib: +0.31 },
      L7_trajectory: { phase: "peak", slope: +0.12, gp3yr: 7.9, contrib: +0.64 }
    },
    stats: {
      pa: 682, avg: ".284", obp: ".431", slg: ".568", woba: ".424", xwoba: ".418",
      bb_pct: 18.6, k_pct: 17.9, barrel_pct: 17.2, hardhit_pct: 54.2, ev: 92.4, chase: 15.8
    },
    narrative: "Highest decision-quality signal in the qualified population. NCS premium reflects durable downstream protection effects. Age-27 peak phase with gently declining trajectory.",
    gp: { y1: 8.2, y2: 7.9, y3: 7.6, ci_low: 7.0, ci_high: 8.4 }
  },
  {
    id: 592450,
    name: "Bobby Witt Jr.",
    role: "batter",
    team: "KCR",
    pos: "SS",
    age: 25,
    bats: "R",
    throws: "R",
    gv: 7.89,
    war: 7.4,
    ranks: { gv: 3, war: 4 },
    layers: {
      L1_tensor:     { contrib: +1.51 },
      L2_manifold:   { percentile: 93, contrib: +0.96, coord: [91.8, 14.2, 11.4, 23.1, 30.7, 13.1, 29.1, 15.4, 52.8, 44.6, 31.9, 23.5, 86.2, 0.69] },
      L3_sf:         { value: 0.842, contrib_note: "moderate luck filter, high variance profile" },
      L4_dqs:        { value: 0.812, percentile: 74, contrib: +0.42 },
      L5_lwiv:       { raw: 8.4, contrib: +1.91 },
      L6_ncs:        { value: 1.18, contrib: +0.18 },
      L7_trajectory: { phase: "development", slope: +0.21, gp3yr: 8.1, contrib: +0.94 }
    },
    stats: {
      pa: 701, avg: ".307", obp: ".362", slg: ".589", woba: ".401", xwoba: ".389",
      bb_pct: 7.4, k_pct: 18.1, barrel_pct: 14.1, hardhit_pct: 52.8, ev: 91.8, chase: 29.1
    },
    narrative: "Manifold trajectory is steepest in the dataset. Layer 7 projects the highest three-year GP among qualified hitters under 27. Decision quality trails value production — a developmental flag, not an anomaly.",
    gp: { y1: 8.2, y2: 8.3, y3: 8.1, ci_low: 7.0, ci_high: 8.9 }
  },
  {
    id: 665489,
    name: "Gunnar Henderson",
    role: "batter",
    team: "BAL",
    pos: "SS",
    age: 24,
    bats: "L",
    throws: "R",
    gv: 7.24,
    war: 6.9,
    ranks: { gv: 5, war: 6 },
    layers: {
      L1_tensor:     { contrib: +1.38, flags: ["anomaly:L3/L4 coherence +1.1σ"] },
      L2_manifold:   { percentile: 89, contrib: +0.72, coord: [91.2, 13.8, 16.1, 22.4, 29.2, 15.9, 24.1, 22.9, 50.9, 42.1, 33.0, 24.9, 81.1, 0.66] },
      L3_sf:         { value: 0.798, contrib_note: "sample expanding; SF still widening from 0.73 baseline" },
      L4_dqs:        { value: 0.861, percentile: 88, contrib: +0.91 },
      L5_lwiv:       { raw: 7.8, contrib: +1.68 },
      L6_ncs:        { value: 1.09, contrib: +0.09 },
      L7_trajectory: { phase: "development", slope: +0.17, gp3yr: 7.4, contrib: +0.81 }
    },
    stats: {
      pa: 698, avg: ".281", obp: ".368", slg: ".502", woba: ".376", xwoba: ".364",
      bb_pct: 11.2, k_pct: 22.9, barrel_pct: 13.8, hardhit_pct: 50.9, ev: 91.2, chase: 24.1
    },
    narrative: "Balanced across layers. Minor coherence flag between DQS (L4) and contact quality (L2) — within normal range but worth monitoring. Projection expects steady climb through age-27.",
    gp: { y1: 7.5, y2: 7.6, y3: 7.4, ci_low: 6.2, ci_high: 8.4 }
  },

  // ——— PITCHERS ———————————————————————————————————————————————
  {
    id: 808967,
    name: "Paul Skenes",
    role: "pitcher",
    team: "PIT",
    pos: "SP",
    age: 23,
    bats: "R",
    throws: "R",
    gv: 7.82,
    war: 6.8,
    ranks: { gv: 4, war: 7 },
    layers: {
      L1_tensor:     { contrib: +1.68 },
      L2_manifold:   { percentile: 97, contrib: +1.12, coord: [99.2, 2.1, -4.6, 8.1, 0, 0, 0, 34.1, 22.4, 0, 0, 0, 68.9, 0.91] },
      L3_sf:         { value: 0.811, contrib_note: "limited career sample; SF expanding rapidly" },
      L4_dqs:        { value: 0.902, percentile: 96, contrib: +1.44, note: "sequence-DQS vs optimal pitch distribution" },
      L5_lwiv:       { raw: -9.1, contrib: +2.02, note: "inverted: suppressing batter value" },
      L6_tcs:        { value: 1.28, contrib: +0.38, note: "Tunneling Centrality Score — arsenal sequencing" },
      L7_trajectory: { phase: "development", slope: +0.24, gp3yr: 7.6, contrib: +1.08 }
    },
    stats: {
      ip: 187.2, era: 2.14, fip: 2.31, xera: 2.28, siera: 2.74, siera_pctile: 98,
      k_pct: 31.8, bb_pct: 6.1, whiff_pct: 34.1, hardhit_against: 32.4, velo: 99.2
    },
    narrative: "Tunneling Centrality Score leads all qualified starters. Splinker–fastball pairing scores at the 98th percentile of arsenal sequencing synergy. L3 confidence still widening — projection band is unusually large.",
    gp: { y1: 7.9, y2: 7.6, y3: 7.2, ci_low: 5.8, ci_high: 8.4 }
  },
  {
    id: 668678,
    name: "Tarik Skubal",
    role: "pitcher",
    team: "DET",
    pos: "SP",
    age: 28,
    bats: "L",
    throws: "L",
    gv: 8.04,
    war: 7.2,
    ranks: { gv: 3, war: 5 },
    layers: {
      L1_tensor:     { contrib: +1.81 },
      L2_manifold:   { percentile: 96, contrib: +1.02, coord: [97.4, 2.3, -3.1, 7.8, 0, 0, 0, 33.2, 26.4, 0, 0, 0, 69.8, 0.88] },
      L3_sf:         { value: 0.889, contrib_note: "mature profile; very tight CI" },
      L4_dqs:        { value: 0.894, percentile: 93, contrib: +1.31 },
      L5_lwiv:       { raw: -9.4, contrib: +2.12 },
      L6_tcs:        { value: 1.24, contrib: +0.34 },
      L7_trajectory: { phase: "peak", slope: +0.03, gp3yr: 7.4, contrib: +0.62 }
    },
    stats: {
      ip: 201.1, era: 2.39, fip: 2.48, xera: 2.51, siera: 2.81, siera_pctile: 96,
      k_pct: 30.4, bb_pct: 4.9, whiff_pct: 33.2, hardhit_against: 30.9, velo: 97.4
    },
    narrative: "Most mature profile among elite starters. SF at 0.889 means the model attributes almost none of his suppression to noise. Peak-phase trajectory with a modest positive slope.",
    gp: { y1: 7.8, y2: 7.4, y3: 7.0, ci_low: 6.4, ci_high: 7.9 }
  },
  {
    id: 592789,
    name: "Zack Wheeler",
    role: "pitcher",
    team: "PHI",
    pos: "SP",
    age: 35,
    bats: "R",
    throws: "R",
    gv: 6.91,
    war: 6.4,
    ranks: { gv: 7, war: 8 },
    layers: {
      L1_tensor:     { contrib: +1.54 },
      L2_manifold:   { percentile: 91, contrib: +0.78, coord: [95.1, 1.9, -2.8, 7.1, 0, 0, 0, 29.2, 22.1, 0, 0, 0, 71.2, 0.82] },
      L3_sf:         { value: 0.872, contrib_note: "veteran baseline; tight CI" },
      L4_dqs:        { value: 0.881, percentile: 91, contrib: +1.21 },
      L5_lwiv:       { raw: -8.1, contrib: +1.78 },
      L6_tcs:        { value: 1.19, contrib: +0.26 },
      L7_trajectory: { phase: "late-decline", slope: -0.14, gp3yr: 5.8, contrib: -0.21 }
    },
    stats: {
      ip: 196.0, era: 2.71, fip: 2.92, xera: 2.89, siera: 3.08, siera_pctile: 91,
      k_pct: 27.4, bb_pct: 5.6, whiff_pct: 29.2, hardhit_against: 33.8, velo: 95.1
    },
    narrative: "Late-career apex. L7 decay coefficient b(t) is activating — projected GP declines noticeably over the window. Still a top-10 pitcher in 2025 terms.",
    gp: { y1: 6.2, y2: 5.7, y3: 5.4, ci_low: 4.1, ci_high: 6.2 }
  },
  {
    id: 605151,
    name: "Emmanuel Clase",
    role: "pitcher",
    team: "CLE",
    pos: "RP",
    age: 27,
    bats: "R",
    throws: "R",
    gv: 3.42,
    war: 2.4,
    ranks: { gv: 12, war: 14 },
    layers: {
      L1_tensor:     { contrib: +0.81, note: "high-leverage-state tensor weight is the primary value driver" },
      L2_manifold:   { percentile: 99, contrib: +1.41, coord: [99.4, 1.1, -3.4, 6.2, 0, 0, 0, 32.1, 26.8, 0, 0, 0, 66.1, 0.79] },
      L3_sf:         { value: 0.862, contrib_note: "tight CI despite low IP — cutter signature is highly repeatable" },
      L4_dqs:        { value: 0.876, percentile: 90, contrib: +0.71, note: "one-pitch arsenal caps sequence-DQS ceiling" },
      L5_lwiv:       { raw: -6.1, contrib: +1.41, note: "LI multiplier peaks in 9th inning contexts" },
      L6_tcs:        { value: 0.92, contrib: -0.08, note: "single-pitch arsenal penalty" },
      L7_trajectory: { phase: "peak", slope: 0.00, gp3yr: 3.1, contrib: +0.18 }
    },
    stats: {
      ip: 67.1, era: 1.89, fip: 2.14, xera: 2.02, siera: 2.48, siera_pctile: 94,
      k_pct: 29.1, bb_pct: 4.1, whiff_pct: 32.1, hardhit_against: 28.4, velo: 99.4
    },
    narrative: "Leverage is the entire story. L1 tensor weight dominates because every event occurs in high-LI states. TCS penalty for single-pitch arsenal is the only major negative.",
    gp: { y1: 3.2, y2: 3.1, y3: 2.9, ci_low: 2.1, ci_high: 3.8 }
  }
];

// League baselines for the 2025 qualified population
window.GRAVITON_BASELINES = {
  dqs_mean: 0.742,
  dqs_std: 0.061,
  sf_mean: 0.712,
  sf_std: 0.094,
  ncs_mean: 1.000,
  tcs_mean: 1.000,
  gv_replacement: 0.0,
  gv_average: 2.0,
  gv_allstar: 4.5,
  gv_mvp: 7.0,
};
