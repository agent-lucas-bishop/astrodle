import type { CelestialObject } from '../data/objects';
import { generateShareText, getDailyNumber } from '../utils/game';

interface Props {
  object: CelestialObject;
  guesses: string[];
  won: boolean;
}

export default function ResultPanel({ object, guesses, won }: Props) {
  function handleShare() {
    const text = generateShareText(guesses, won, getDailyNumber());
    if (navigator.share) {
      navigator.share({ text }).catch(() => {
        navigator.clipboard.writeText(text);
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Results copied to clipboard!');
    }
  }

  return (
    <div className={`result-panel ${won ? 'won' : 'lost'}`}>
      <h2>{won ? '⭐ Brilliant!' : '🌑 Not this time...'}</h2>
      <p className="result-answer">
        The answer was <strong>{object.name}</strong>
      </p>
      <div className="result-actions">
        <button className="share-button" onClick={handleShare}>
          📋 Share Results
        </button>
        <a
          href={object.nasaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="learn-more-button"
        >
          🚀 Learn More at NASA
        </a>
      </div>
    </div>
  );
}
