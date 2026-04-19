/* ——— Top chrome + tab bar ——— */

const Chrome = ({ tab, setTab, season, setSeason }) => {
  const tabs = [
    ['leaderboard', 'Leaderboard'],
    ['player',      'Player'],
    ['compare',     'Compare'],
    ['method',      'Methodology'],
  ];

  return (
    <div className="chrome">
      <div className="brand">
        <div className="brand-mark" style={{ color: 'var(--signal)' }}>
          <BrandMark />
        </div>
        <div className="brand-name">GRAVITON</div>
        <div className="brand-sub">v0.9.2 · engine online</div>
      </div>
      <nav className="tabs">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            className={'tab ' + (tab === id ? 'active' : '')}
            onClick={() => setTab(id)}
          >{label}</button>
        ))}
      </nav>
      <div className="chrome-right">
        <span><span className="pulse" />pipeline nominal</span>
        <span style={{ color: 'var(--ink-3)' }}>
          season&nbsp;
          <select
            value={season}
            onChange={(e) => setSeason(Number(e.target.value))}
            style={{
              background: 'transparent', border: 'none',
              color: 'var(--ink)', fontFamily: 'var(--mono)',
              fontSize: 11, letterSpacing: '0.08em'
            }}
          >
            <option value={2025}>2025</option>
            <option value={2024} disabled>2024 (archived)</option>
          </select>
        </span>
        <span>obs&nbsp;<span style={{ color: 'var(--ink)' }}>3.2M</span></span>
      </div>
    </div>
  );
};

window.Chrome = Chrome;
