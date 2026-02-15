import { getBlurLevel } from '../utils/game';

interface Props {
  imageUrl: string;
  guessCount: number;
  revealed: boolean;
}

export default function ImageReveal({ imageUrl, guessCount, revealed }: Props) {
  const blur = revealed ? 0 : getBlurLevel(guessCount);

  return (
    <div className="image-reveal">
      <div className="image-container">
        <img
          src={imageUrl}
          alt="Mystery celestial object"
          style={{
            filter: `blur(${blur}px)`,
            transition: 'filter 0.8s ease-out',
            transform: blur > 0 ? 'scale(1.1)' : 'scale(1)',
          }}
          draggable={false}
        />
      </div>
      {!revealed && (
        <div className="image-overlay">
          <span className="guess-indicator">
            {6 - guessCount} guess{6 - guessCount !== 1 ? 'es' : ''} remaining
          </span>
        </div>
      )}
    </div>
  );
}
