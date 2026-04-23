import { useState, useMemo } from 'react';
import type { GeneratedExercise } from '../types/content';

interface Props {
  exercise: GeneratedExercise;
  onAnswer: (correct: boolean, answer: string) => void;
  disabled?: boolean;
}

export function FillInBlank({ exercise, onAnswer, disabled }: Props) {
  const [selected, setSelected] = useState<string | null>(null);

  const correctWord = exercise.correctAnswer;
  const options = useMemo(
    () => exercise.distractors ? shuffle([correctWord, ...exercise.distractors.slice(0, 3)]) : [correctWord],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const sentence = exercise.prompt.text ?? '';
  const [before, after] = sentence.split('___');

  function handleSelect(word: string) {
    if (disabled || selected !== null) return;
    setSelected(word);
    onAnswer(word === correctWord, word);
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-6 max-w-lg mx-auto w-full">
      <p className="text-gray-500 font-medium text-center">Complete a frase</p>

      <div className="bg-gray-50 rounded-2xl p-6 text-center">
        <p className="text-xl font-semibold text-gray-800 leading-relaxed">
          {before}
          <span className={`inline-block min-w-[80px] px-2 mx-1 border-b-2 text-center font-bold
            ${selected
              ? selected === correctWord ? 'text-duo-green border-duo-green' : 'text-duo-red border-duo-red'
              : 'border-gray-400 text-gray-400'
            }`}>
            {selected ?? '___'}
          </span>
          {after}
        </p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        {options.map((word) => (
          <button
            key={word}
            onClick={() => handleSelect(word)}
            disabled={selected !== null || disabled}
            className={`px-5 py-3 rounded-2xl font-semibold border-2 text-base transition-all active:scale-95
              ${selected === word
                ? word === correctWord
                  ? 'bg-green-50 border-duo-green text-duo-green-dark'
                  : 'bg-red-50 border-duo-red text-duo-red'
                : selected !== null && word === correctWord
                  ? 'bg-green-50 border-duo-green text-duo-green-dark'
                  : 'bg-white border-gray-200 text-gray-700 hover:border-duo-blue'
              }`}
          >
            {word}
          </button>
        ))}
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
