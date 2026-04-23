import { useState, useMemo } from 'react';
import type { GeneratedExercise } from '../types/content';
import { AudioButton } from '../components/AudioButton';
import { normalizeAnswer } from '../utils/normalizeText';

interface Props {
  exercise: GeneratedExercise;
  onAnswer: (correct: boolean, answer: string) => void;
  disabled?: boolean;
}

export function SentenceBuild({ exercise, onAnswer, disabled }: Props) {
  const tiles = useMemo(() => exercise.scrambledWords ?? [], []);
  const [placed, setPlaced] = useState<string[]>([]);
  const [remaining, setRemaining] = useState<string[]>(() => [...tiles]);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const sentenceText = exercise.sentenceWords?.map(w => w.text).join(' ') ?? exercise.correctAnswer;

  function placeTile(word: string, fromIdx: number) {
    if (submitted || disabled) return;
    setRemaining(prev => prev.filter((_, i) => i !== fromIdx));
    setPlaced(prev => [...prev, word]);
  }

  function removeTile(fromIdx: number) {
    if (submitted || disabled) return;
    const word = placed[fromIdx];
    setPlaced(prev => prev.filter((_, i) => i !== fromIdx));
    setRemaining(prev => [...prev, word]);
  }

  function handleVerify() {
    if (submitted || placed.length === 0) return;
    const userAnswer = placed.join(' ');
    const correct = normalizeAnswer(userAnswer) === normalizeAnswer(exercise.correctAnswer);
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer(correct, userAnswer);
  }

  const allPlaced = remaining.length === 0;

  return (
    <div className="flex flex-col gap-5 px-4 py-6 max-w-lg mx-auto w-full">
      <div className="flex flex-col gap-1 text-center">
        <p className="text-gray-500 font-medium text-sm uppercase tracking-wide">Monte a frase em italiano</p>
        <p className="text-base font-semibold text-gray-700">"{exercise.prompt.text}"</p>
        <AudioButton text={sentenceText} lang="it-IT" rate={0.75} size="sm" className="mx-auto mt-1" />
      </div>

      {/* Answer area */}
      <div
        className={`min-h-[60px] rounded-2xl border-2 border-dashed px-3 py-3 flex flex-wrap gap-2 items-center transition-colors
          ${submitted
            ? isCorrect ? 'border-duo-green bg-green-50' : 'border-duo-red bg-red-50'
            : placed.length > 0 ? 'border-duo-blue bg-blue-50' : 'border-gray-300 bg-gray-50'
          }`}
      >
        {placed.length === 0 && (
          <span className="text-gray-400 text-sm w-full text-center">Toque nas palavras abaixo...</span>
        )}
        {placed.map((word, i) => (
          <button
            key={`${word}-${i}`}
            onClick={() => removeTile(i)}
            disabled={submitted || !!disabled}
            className={`px-3 py-2 rounded-xl text-base font-semibold border-2 transition-all active:scale-95
              ${submitted
                ? isCorrect
                  ? 'bg-green-100 border-duo-green text-green-800'
                  : 'bg-red-100 border-duo-red text-red-700'
                : 'bg-white border-duo-blue text-duo-blue'
              }`}
          >
            {word}
          </button>
        ))}
      </div>

      {/* Correct answer reveal on wrong */}
      {submitted && !isCorrect && (
        <div className="bg-green-50 rounded-2xl px-4 py-3 border border-duo-green">
          <p className="text-xs text-duo-green-dark font-bold uppercase mb-1">Resposta correta:</p>
          <p className="text-base font-semibold text-gray-800">{exercise.correctAnswer}</p>
        </div>
      )}

      {/* Tile bank */}
      <div className="flex flex-wrap gap-2 justify-center min-h-[44px]">
        {remaining.map((word, i) => (
          <button
            key={`${word}-${i}`}
            onClick={() => placeTile(word, i)}
            disabled={submitted || !!disabled}
            className="px-4 py-2 rounded-xl text-base font-semibold bg-white border-2 border-gray-300 text-gray-700
              hover:border-duo-blue transition-all active:scale-95 select-none"
          >
            {word}
          </button>
        ))}
      </div>

      <button
        onClick={handleVerify}
        disabled={!allPlaced || submitted || !!disabled}
        className="btn-primary w-full"
      >
        Verificar
      </button>
    </div>
  );
}
