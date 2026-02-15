import { useState, useEffect } from 'react';
import StarField from './components/StarField';
import ImageReveal from './components/ImageReveal';
import GuessInput from './components/GuessInput';
import GuessList from './components/GuessList';
import CluePanel from './components/CluePanel';
import ResultPanel from './components/ResultPanel';
import StatsModal from './components/StatsModal';
import {
  getDailyObject,
  getDateString,
  getDailyNumber,
  checkGuess,
  getStats,
  saveStats,
  getGameState,
  saveGameState,
} from './utils/game';
import type { GameState } from './utils/game';

const MAX_GUESSES = 6;

export default function App() {
  const dailyObject = getDailyObject();
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = getGameState();
    return saved || { date: getDateString(), guesses: [], won: false, finished: false };
  });
  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    saveGameState(gameState);
  }, [gameState]);

  function handleGuess(guess: string) {
    if (gameState.finished) return;
    
    const isCorrect = checkGuess(guess, dailyObject);
    const newGuesses = [...gameState.guesses, guess];
    const finished = isCorrect || newGuesses.length >= MAX_GUESSES;

    const newState: GameState = {
      ...gameState,
      guesses: newGuesses,
      won: isCorrect,
      finished,
    };
    setGameState(newState);

    if (finished) {
      const stats = getStats();
      stats.gamesPlayed++;
      if (isCorrect) {
        stats.gamesWon++;
        stats.currentStreak++;
        stats.maxStreak = Math.max(stats.maxStreak, stats.currentStreak);
        stats.guessDistribution[newGuesses.length - 1]++;
      } else {
        stats.currentStreak = 0;
      }
      stats.lastPlayedDate = getDateString();
      saveStats(stats);
    }
  }

  return (
    <div className="app">
      <StarField />
      <div className="content">
        <header>
          <h1 className="title">
            <span className="title-icon">🔭</span> ASTRODLE
          </h1>
          <div className="header-row">
            <span className="daily-number">#{getDailyNumber()}</span>
            <button className="icon-button" onClick={() => setShowStats(true)} title="Statistics">
              📊
            </button>
          </div>
          <p className="subtitle">Guess the celestial object from the image</p>
        </header>

        <main>
          <ImageReveal
            imageUrl={dailyObject.imageUrl}
            guessCount={gameState.guesses.length}
            revealed={gameState.finished}
          />

          <CluePanel
            object={dailyObject}
            guessCount={gameState.guesses.length}
            revealed={gameState.finished}
          />

          {!gameState.finished && (
            <GuessInput onGuess={handleGuess} disabled={gameState.finished} />
          )}

          <GuessList guesses={gameState.guesses} won={gameState.won} />

          {gameState.finished && (
            <ResultPanel
              object={dailyObject}
              guesses={gameState.guesses}
              won={gameState.won}
            />
          )}
        </main>

        <footer>
          <p>Images from NASA/ESA/Wikimedia Commons (Public Domain)</p>
        </footer>
      </div>

      {showStats && (
        <StatsModal stats={getStats()} onClose={() => setShowStats(false)} />
      )}
    </div>
  );
}
