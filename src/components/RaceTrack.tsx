'use client';

export type RaceSide = { name: string; progress: number; wrong?: number };

// The Normal game mode: two lanes, no characters. It is open to every student.
export default function RaceTrack({ total, p1, p2, winner = null }: { total: number; p1: RaceSide; p2: RaceSide; winner?: 'p1' | 'p2' | 'draw' | null }) {
  const lanes = [
    { side: p1, color: '#ffb42e', win: winner === 'p1' },
    { side: p2, color: '#35d6ff', win: winner === 'p2' },
  ];
  return (
    <div role="img" aria-label={`${p1.name} ${p1.progress}/${total}, ${p2.name} ${p2.progress}/${total}`} style={{ borderRadius: 14, background: '#000', border: '1px solid #1c1c1c', padding: '18px 18px 14px' }}>
      <style>{css}</style>
      {lanes.map(({ side, color, win }) => {
        const pct = Math.min(100, (side.progress / Math.max(1, total)) * 100);
        return (
          <div key={side.name + color} className="rt-lane">
            <div className="rt-head">
              <span className="rt-name" style={{ color }}>{side.name}{win ? '  🏆' : ''}</span>
              <span className="rt-score">{side.progress}/{total}{side.wrong ? ` · ✗ ${side.wrong}` : ''}</span>
            </div>
            <div className="rt-bar">
              <div className="rt-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}55, ${color})`, boxShadow: `0 0 16px ${color}88` }} />
              <div className="rt-dot" style={{ left: `calc(${pct}% - 11px)`, background: color, boxShadow: `0 0 14px ${color}` }} />
              <div className="rt-flag">⚑</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const css = `
.rt-lane{margin-bottom:16px}
.rt-lane:last-child{margin-bottom:4px}
.rt-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;font-size:14px}
.rt-name{font-weight:700;font-size:15px}
.rt-score{color:#9b9b9b;font-size:13px}
.rt-bar{position:relative;height:22px;border-radius:999px;background:#0d0d0d;border:1px solid #222}
.rt-fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;transition:width .5s cubic-bezier(.2,.8,.2,1)}
.rt-dot{position:absolute;top:-1px;width:22px;height:22px;border-radius:50%;transition:left .5s cubic-bezier(.2,.8,.2,1)}
.rt-flag{position:absolute;right:8px;top:-1px;font-size:18px;line-height:22px;color:#ffe27a}
`;
