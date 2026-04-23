import { useState, useRef, useEffect } from 'react';
import type { GeneratedExercise } from '../types/content';
import { AudioButton } from '../components/AudioButton';
import { validateAnswer } from '../engine/exerciseValidator';

interface Props {
  exercise: GeneratedExercise;
  onAnswer: (correct: boolean, answer: string) => void;
  disabled?: boolean;
}

export function TranslateText({ exercise, onAnswer, disabled }: Props) {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const isToTarget = exercise.type === 'translate_to_target';

  useEffect(() => {
    inputRef.current?.focus();
  }, [exercise.id]);

  function handleSubmit() {
    if (!input.trim() || submitted || disabled) return;
    setSubmitted(true);
    const result = validateAnswer(exercise, input);
    onAnswer(result.correct, input);
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-6 max-w-lg mx-auto w-full">
      <p className="text-gray-500 font-medium text-center">
        {isToTarget ? 'Escreva em italiano' : 'Traduza para português'}
      </p>

      <div className="flex flex-col items-center gap-3 bg-gray-50 rounded-2xl p-6">
        {exercise.prompt.imageEmoji && (
          <span className="text-5xl">{exercise.prompt.imageEmoji}</span>
        )}
        <p className="text-xl font-bold text-gray-800 text-center">{exercise.prompt.text}</p>
        {isToTarget && (
          <AudioButton text={exercise.vocab.targetText} lang="it-IT" size="sm" />
        )}
      </div>

      <div className="flex flex-col gap-3">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder={isToTarget ? 'Escreva em italiano...' : 'Escreva em português...'}
          disabled={submitted || disabled}
          className={`w-full px-4 py-4 text-lg border-2 rounded-2xl outline-none transition-colors
            ${submitted
              ? validateAnswer(exercise, input).correct
                ? 'border-duo-green bg-green-50 text-green-800'
                : 'border-duo-red bg-red-50 text-red-800'
              : 'border-gray-300 focus:border-duo-blue bg-white'
            }`}
        />
        <button
          onClick={handleSubmit}
          disabled={!input.trim() || submitted || disabled}
          className="btn-primary w-full"
        >
          Verificar
        </button>
      </div>
    </div>
  );
}
