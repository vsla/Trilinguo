import { useState, useMemo } from 'react';
import type { GeneratedExercise } from '../types/content';
import { AudioButton } from '../components/AudioButton';

interface Props {
  exercise: GeneratedExercise;
  onAnswer: (correct: boolean, answer: string) => void;
  disabled?: boolean;
}

export function MultipleChoice({ exercise, onAnswer, disabled }: Props) {
  const [selected, setSelected] = useState<string | null>(null);

  const options = useMemo(
    () => exercise.distractors ? shuffle([exercise.correctAnswer, ...exercise.distractors]) : [exercise.correctAnswer],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  function handleSelect(option: string) {
    if (disabled || selected !== null) return;
    setSelected(option);
    onAnswer(option === exercise.correctAnswer, option);
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-6 max-w-lg mx-auto w-full">
      <p className="text-gray-500 font-medium text-center">Selecione a tradução correta</p>

      <div className="flex flex-col items-center gap-3 bg-gray-50 rounded-2xl p-6">
        {exercise.prompt.imageEmoji && (
          <span className="text-5xl">{exercise.prompt.imageEmoji}</span>
        )}
        <p className="text-2xl font-bold text-gray-800 text-center">{exercise.prompt.text}</p>
        {exercise.vocab.pronunciation && (
          <p className="text-gray-400 text-sm italic">/{exercise.vocab.pronunciation}/</p>
        )}
        <AudioButton text={exercise.vocab.targetText} lang="it-IT" size="sm" />
      </div>

      <div className="grid grid-cols-1 gap-3">
        {options.map((option) => {
          let cardClass = 'option-card text-left text-base w-full';
          if (selected !== null) {
            if (option === exercise.correctAnswer) cardClass += ' correct';
            else if (option === selected) cardClass += ' incorrect';
          }
          return (
            <button key={option} className={cardClass} onClick={() => handleSelect(option)}>
              {option}
            </button>
          );
        })}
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
