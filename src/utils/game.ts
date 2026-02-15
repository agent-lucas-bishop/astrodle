import { celestialObjects } from '../data/objects';
import type { CelestialObject } from '../data/objects';

// Seeded random from date string
function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function getDailyObject(): CelestialObject {
  const today = new Date();
  const dateStr = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
  let seed = 0;
  for (let i = 0; i < dateStr.length; i++) {
    seed = ((seed << 5) - seed) + dateStr.charCodeAt(i);
    seed |= 0;
  }
  const index = Math.floor(Math.abs(seededRandom(seed)) * celestialObjects.length);
  return celestialObjects[index];
}

export function getDateString(): string {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
}

// Blur levels: guess 0 = max blur, guess 5 = no blur
export function getBlurLevel(guessCount: number): number {
  const levels = [20, 15, 10, 6, 3, 0];
  return levels[Math.min(guessCount, 5)];
}

// Clues revealed after each wrong guess
export function getCluesRevealed(guessCount: number): string[] {
  const clueOrder = ['type', 'constellation', 'distance', 'discoveryYear', 'discoveredBy'];
  return clueOrder.slice(0, guessCount);
}

export function getClueLabel(key: string): string {
  const labels: Record<string, string> = {
    type: 'Object Type',
    constellation: 'Constellation',
    distance: 'Distance',
    discoveryYear: 'Discovery Year',
    discoveredBy: 'Discovered By',
  };
  return labels[key] || key;
}

export function getClueValue(obj: CelestialObject, key: string): string {
  const map: Record<string, string> = {
    type: obj.type.charAt(0).toUpperCase() + obj.type.slice(1),
    constellation: obj.constellation,
    distance: obj.distance,
    discoveryYear: obj.discoveryYear,
    discoveredBy: obj.discoveredBy,
  };
  return map[key] || '';
}

export function checkGuess(guess: string, target: CelestialObject): boolean {
  const normalizedGuess = guess.toLowerCase().trim();
  if (target.name.toLowerCase() === normalizedGuess) return true;
  if (target.altNames?.some(alt => alt.toLowerCase() === normalizedGuess)) return true;
  return false;
}

export function generateShareText(guesses: string[], won: boolean, dailyNumber: number): string {
  const maxGuesses = 6;
  const score = won ? guesses.length : 'X';
  let text = `🔭 Astrodle #${dailyNumber} ${score}/${maxGuesses}\n\n`;
  
  for (let i = 0; i < guesses.length; i++) {
    if (i === guesses.length - 1 && won) {
      text += '⭐';
    } else {
      text += '🌑';
    }
  }
  // Fill remaining with empty
  for (let i = guesses.length; i < maxGuesses; i++) {
    text += '⬛';
  }
  
  text += '\n\nhttps://astrodle.vercel.app';
  return text;
}

export function getDailyNumber(): number {
  const start = new Date('2025-02-15');
  const today = new Date();
  const diff = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diff + 1;
}

// Stats
export interface GameStats {
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  maxStreak: number;
  guessDistribution: number[];
  lastPlayedDate: string;
}

const STATS_KEY = 'astrodle-stats';
const STATE_KEY = 'astrodle-state';

export function getStats(): GameStats {
  const stored = localStorage.getItem(STATS_KEY);
  if (stored) return JSON.parse(stored);
  return {
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    maxStreak: 0,
    guessDistribution: [0, 0, 0, 0, 0, 0],
    lastPlayedDate: '',
  };
}

export function saveStats(stats: GameStats) {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

export interface GameState {
  date: string;
  guesses: string[];
  won: boolean;
  finished: boolean;
}

export function getGameState(): GameState | null {
  const stored = localStorage.getItem(STATE_KEY);
  if (!stored) return null;
  const state = JSON.parse(stored);
  if (state.date !== getDateString()) return null;
  return state;
}

export function saveGameState(state: GameState) {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}
