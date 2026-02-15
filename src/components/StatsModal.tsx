import type { GameStats } from '../utils/game';

interface Props {
  stats: GameStats;
  onClose: () => void;
}

export default function StatsModal({ stats, onClose }: Props) {
  const winPct = stats.gamesPlayed > 0
    ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100)
    : 0;

  const maxDist = Math.max(...stats.guessDistribution, 1);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h2>Statistics</h2>
        <div className="stats-row">
          <div className="stat">
            <span className="stat-number">{stats.gamesPlayed}</span>
            <span className="stat-label">Played</span>
          </div>
          <div className="stat">
            <span className="stat-number">{winPct}</span>
            <span className="stat-label">Win %</span>
          </div>
          <div className="stat">
            <span className="stat-number">{stats.currentStreak}</span>
            <span className="stat-label">Current Streak</span>
          </div>
          <div className="stat">
            <span className="stat-number">{stats.maxStreak}</span>
            <span className="stat-label">Max Streak</span>
          </div>
        </div>
        <h3>Guess Distribution</h3>
        <div className="distribution">
          {stats.guessDistribution.map((count, i) => (
            <div key={i} className="dist-row">
              <span className="dist-label">{i + 1}</span>
              <div className="dist-bar-bg">
                <div
                  className="dist-bar"
                  style={{ width: `${Math.max((count / maxDist) * 100, 8)}%` }}
                >
                  {count}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
