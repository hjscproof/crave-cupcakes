/* ——— App root ——— */

const { useState, useEffect } = React;

const App = () => {
  const players = window.GRAVITON_PLAYERS;

  const [tab, setTab] = useState(() => localStorage.getItem('gv:tab') || 'leaderboard');
  const [season, setSeason] = useState(2025);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('gv');
  const [selected, setSelected] = useState(() => Number(localStorage.getItem('gv:sel')) || 660670);
  const [leftId, setLeftId] = useState(660670);
  const [rightId, setRightId] = useState(808967);

  // persist
  useEffect(() => { localStorage.setItem('gv:tab', tab); }, [tab]);
  useEffect(() => { localStorage.setItem('gv:sel', String(selected)); }, [selected]);

  // tweaks
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const [tweaks, setTweaks] = useState(window.TWEAK_DEFAULTS || {
    density: 'comfy',
    accent: 'green',
    showSig: true,
    grid: true,
  });

  // edit-mode protocol
  useEffect(() => {
    const onMsg = (e) => {
      if (!e.data || typeof e.data !== 'object') return;
      if (e.data.type === '__activate_edit_mode') setTweaksOpen(true);
      if (e.data.type === '__deactivate_edit_mode') setTweaksOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  // apply tweaks to :root
  useEffect(() => {
    const root = document.documentElement;
    const accents = {
      green:  'oklch(0.78 0.14 155)',
      cyan:   'oklch(0.78 0.12 215)',
      amber:  'oklch(0.80 0.13 75)',
      violet: 'oklch(0.72 0.14 290)',
    };
    root.style.setProperty('--signal', accents[tweaks.accent] || accents.green);
    root.style.fontSize = tweaks.density === 'dense' ? '13px' : '14px';
  }, [tweaks]);

  const selectedPlayer = players.find(p => p.id === selected);

  return (
    <>
      <Chrome tab={tab} setTab={setTab} season={season} setSeason={setSeason} />
      {tab === 'leaderboard' && (
        <Leaderboard
          players={players}
          filter={filter} setFilter={setFilter}
          sort={sort} setSort={setSort}
          onPick={(id) => { setSelected(id); setTab('player'); }}
        />
      )}
      {tab === 'player' && (
        <PlayerDetail
          p={selectedPlayer}
          onBack={() => setTab('leaderboard')}
          onCompare={() => { setLeftId(selected); setTab('compare'); }}
        />
      )}
      {tab === 'compare' && (
        <Compare
          players={players}
          leftId={leftId} rightId={rightId}
          setLeft={setLeftId} setRight={setRightId}
        />
      )}
      {tab === 'method' && <Methodology />}

      <div className="container">
        <div className="footer">
          <span>graviton-engine · nightly build · {new Date().toISOString().slice(0, 10)}</span>
          <span>GV = (1/N) · Σ LWIV · DQS · NCS · e^(−γΔt)</span>
        </div>
      </div>

      <TweaksPanel
        open={tweaksOpen}
        onClose={() => setTweaksOpen(false)}
        tweaks={tweaks}
        setTweaks={(patch) => {
          const next = { ...tweaks, ...patch };
          setTweaks(next);
          window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*');
        }}
      />
    </>
  );
};

const TweaksPanel = ({ open, onClose, tweaks, setTweaks }) => (
  <div className={'tweaks ' + (open ? 'open' : '')}>
    <div className="tweaks-head">
      <span>Tweaks</span>
      <button
        onClick={onClose}
        style={{ background: 'transparent', border: 'none', color: 'var(--ink-2)', cursor: 'pointer', fontFamily: 'var(--mono)' }}
      >×</button>
    </div>
    <div className="tweaks-body">
      <div className="tweak-row">
        <label>accent</label>
        <select value={tweaks.accent} onChange={(e) => setTweaks({ accent: e.target.value })}>
          <option value="green">green (default)</option>
          <option value="cyan">cyan</option>
          <option value="amber">amber</option>
          <option value="violet">violet</option>
        </select>
      </div>
      <div className="tweak-row">
        <label>density</label>
        <select value={tweaks.density} onChange={(e) => setTweaks({ density: e.target.value })}>
          <option value="comfy">comfy</option>
          <option value="dense">dense</option>
        </select>
      </div>
      <div style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 4 }}>
        live · persisted to source
      </div>
    </div>
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
