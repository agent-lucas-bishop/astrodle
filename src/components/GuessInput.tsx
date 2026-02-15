import { useState, useRef, useEffect } from 'react';
import { celestialObjects } from '../data/objects';

interface Props {
  onGuess: (guess: string) => void;
  disabled: boolean;
}

export default function GuessInput({ onGuess, disabled }: Props) {
  const [input, setInput] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const allNames = celestialObjects.flatMap(obj => [obj.name, ...(obj.altNames || [])]).sort();

  useEffect(() => {
    if (!disabled) inputRef.current?.focus();
  }, [disabled]);

  function handleChange(value: string) {
    setInput(value);
    setSelectedIndex(-1);
    if (value.length < 2) {
      setSuggestions([]);
      return;
    }
    const lower = value.toLowerCase();
    const matches = allNames
      .filter(name => name.toLowerCase().includes(lower))
      .slice(0, 8);
    setSuggestions(matches);
  }

  function submit(value: string) {
    if (!value.trim()) return;
    onGuess(value.trim());
    setInput('');
    setSuggestions([]);
    setSelectedIndex(-1);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
        submit(suggestions[selectedIndex]);
      } else {
        submit(input);
      }
    } else if (e.key === 'Escape') {
      setSuggestions([]);
    }
  }

  return (
    <div className="guess-input-wrapper">
      <div className="guess-input-container">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a celestial object name..."
          disabled={disabled}
          className="guess-input"
          autoComplete="off"
        />
        <button
          onClick={() => submit(selectedIndex >= 0 ? suggestions[selectedIndex] : input)}
          disabled={disabled || !input.trim()}
          className="guess-button"
        >
          Guess
        </button>
      </div>
      {suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((s, i) => (
            <li
              key={s}
              className={i === selectedIndex ? 'selected' : ''}
              onMouseEnter={() => setSelectedIndex(i)}
              onClick={() => submit(s)}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
