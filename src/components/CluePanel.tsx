import type { CelestialObject } from '../data/objects';
import { getCluesRevealed, getClueLabel, getClueValue } from '../utils/game';

interface Props {
  object: CelestialObject;
  guessCount: number;
  revealed: boolean;
}

export default function CluePanel({ object, guessCount, revealed }: Props) {
  const clues = revealed
    ? ['type', 'constellation', 'distance', 'discoveryYear', 'discoveredBy']
    : getCluesRevealed(guessCount);

  if (clues.length === 0 && !revealed) return null;

  return (
    <div className="clue-panel">
      <h3 className="clue-title">🔍 Clues</h3>
      <div className="clues-grid">
        {clues.map(key => (
          <div key={key} className="clue-item">
            <span className="clue-label">{getClueLabel(key)}</span>
            <span className="clue-value">{getClueValue(object, key)}</span>
          </div>
        ))}
      </div>
      {revealed && (
        <div className="fun-fact">
          <span className="clue-label">Fun Fact</span>
          <span className="clue-value">{object.funFact}</span>
        </div>
      )}
    </div>
  );
}
