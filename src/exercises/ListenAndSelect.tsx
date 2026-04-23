import { useEffect, useState, useMemo } from 'react';
import type { GeneratedExercise } from '../types/content';
import { AudioButton } from '../components/AudioButton';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';

interface Props {
  exercise: GeneratedExercise;
  onCorrect: () => void;
  onIncorrect: (answer: string) => void;
  onAnswer: (correct: boolean, answer: string) => void;
  disabled?: boolean;
}

export function ListenAndSelect({ exercise, onAnswer, disabled }: Props) {
  const { speak } = useSpeechSynthesis('it-IT');
  const [selected, setSelected] = useState<string | null>(null);

  // stabilize shuffle so options don't reorder on re-render
  const options = useMemo(
    () => exercise.distractors ? shuffle([exercise.correctAnswer, ...exercise.distractors]) : [exercise.correctAnswer],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    speak(exercise.vocab.targetText, 'it-IT', 0.8);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSelect(option: string) {
    if (disabled || selected !== null) return;
    setSelected(option);
    onAnswer(option === exercise.correctAnswer, option);
  }

  const lang = `${exercise.targetLang}-${exercise.targetLang.toUpperCase()}`;

  return (
    <div className="flex flex-col items-center gap-6 px-4 py-6 max-w-lg mx-auto w-full">
      <p className="text-gray-500 font-medium text-base">O que você ouviu?</p>

      <div className="flex flex-col items-center gap-4">
        <AudioButton text={exercise.vocab.targetText} lang={lang} size="lg" />
        {exercise.vocab.pronunciation && (
          <p className="text-gray-400 text-sm italic">/{exercise.vocab.pronunciation}/</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 w-full">
        {options.map((option) => {
          let cardClass = 'option-card text-left text-base w-full';
          if (selected !== null) {
            if (option === exercise.correctAnswer) cardClass += ' correct';
            else if (option === selected) cardClass += ' incorrect';
          }
          return (
            <button
              key={option}
              className={cardClass}
              onClick={() => handleSelect(option)}
            >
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
