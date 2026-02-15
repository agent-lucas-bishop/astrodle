interface Props {
  guesses: string[];
  won: boolean;
}

export default function GuessList({ guesses, won }: Props) {
  if (guesses.length === 0) return null;

  return (
    <div className="guess-list">
      {guesses.map((guess, i) => {
        const isCorrect = i === guesses.length - 1 && won;
        return (
          <div key={i} className={`guess-item ${isCorrect ? 'correct' : 'wrong'}`}>
            <span className="guess-number">{i + 1}</span>
            <span className="guess-text">{guess}</span>
            <span className="guess-icon">{isCorrect ? '⭐' : '🌑'}</span>
          </div>
        );
      })}
    </div>
  );
}
