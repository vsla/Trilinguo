import { useState } from 'react';
import type { GeneratedExercise } from '../types/content';

interface Pair { t: string; n: string }

interface Props {
  exercise: GeneratedExercise;
  onAnswer: (correct: boolean, answer: string) => void;
  disabled?: boolean;
}

export function MatchPairs({ exercise, onAnswer, disabled }: Props) {
  const pairs: Pair[] = JSON.parse(exercise.correctAnswer);
  const [leftOrder] = useState(() => shuffle(pairs.map(p => p.t)));
  const [rightOrder] = useState(() => shuffle(pairs.map(p => p.n)));
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState<Set<string>>(new Set());
  const [done, setDone] = useState(false);

  function processPair(left: string, right: string) {
    const pair = pairs.find((p) => p.t === left);
    if (pair && pair.n === right) {
      const nextMatched = new Set(matched);
      nextMatched.add(left);
      nextMatched.add(right);
      setMatched(nextMatched);
      setSelectedLeft(null);
      setSelectedRight(null);
      if (nextMatched.size === pairs.length * 2) {
        setDone(true);
        onAnswer(true, 'all_matched');
      }
    } else {
      setWrong(new Set([left, right]));
      setTimeout(() => {
        setWrong(new Set());
        setSelectedLeft(null);
        setSelectedRight(null);
      }, 600);
    }
  }

  function selectLeft(word: string) {
    if (disabled || matched.has(word)) return;
    if (selectedRight) {
      processPair(word, selectedRight);
    } else {
      setSelectedLeft(word);
    }
  }

  function selectRight(word: string) {
    if (disabled || matched.has(word)) return;
    if (selectedLeft) {
      processPair(selectedLeft, word);
    } else {
      setSelectedRight(word);
    }
  }

  function leftClass(word: string) {
    if (matched.has(word)) return 'option-card correct pointer-events-none opacity-60';
    if (wrong.has(word)) return 'option-card incorrect animate-shake';
    if (word === selectedLeft) return 'option-card selected';
    return 'option-card';
  }

  function rightClass(word: string) {
    if (matched.has(word)) return 'option-card correct pointer-events-none opacity-60';
    if (wrong.has(word)) return 'option-card incorrect animate-shake';
    if (word === selectedRight) return 'option-card selected';
    return 'option-card';
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-6 max-w-lg mx-auto w-full">
      <p className="text-gray-500 font-medium text-center">Conecte as palavras correspondentes</p>

      {done && (
        <p className="text-duo-green text-center font-bold text-lg">Perfeito! 🎉</p>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-3">
          {leftOrder.map((word) => (
            <button
              key={word}
              className={leftClass(word)}
              onClick={() => selectLeft(word)}
            >
              {word}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          {rightOrder.map((word) => (
            <button
              key={word}
              className={rightClass(word)}
              onClick={() => selectRight(word)}
            >
              {word}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
