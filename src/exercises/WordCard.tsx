import { useEffect } from 'react';
import type { GeneratedExercise } from '../types/content';
import { AudioButton } from '../components/AudioButton';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';

interface Props {
  exercise: GeneratedExercise;
  onAnswer: (correct: boolean, answer: string) => void;
  disabled?: boolean;
}

export function WordCard({ exercise, onAnswer }: Props) {
  const { speak } = useSpeechSynthesis('it-IT');
  const { vocab } = exercise;

  useEffect(() => {
    const t = setTimeout(() => speak(vocab.targetText, 'it-IT', 0.75), 300);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const exampleText = vocab.example
    ? vocab.example.words.map(w => w.text).join(' ')
    : null;

  return (
    <div className="flex flex-col items-center gap-5 px-4 py-6 max-w-lg mx-auto w-full">
      <span className="inline-flex items-center gap-1 bg-duo-green text-white text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
        🌱 Nova palavra
      </span>

      {vocab.imageEmoji && (
        <span className="text-8xl leading-none select-none">{vocab.imageEmoji}</span>
      )}

      <div className="flex flex-col items-center gap-1">
        <p className="text-4xl font-extrabold text-gray-800 text-center">{vocab.targetText}</p>
        {vocab.pronunciation && (
          <p className="text-sm text-gray-400 italic">/ {vocab.pronunciation} /</p>
        )}
        <AudioButton text={vocab.targetText} lang="it-IT" rate={0.75} size="md" className="mt-1" />
      </div>

      <div className="w-full border-t border-gray-100 pt-4">
        <p className="text-xl font-semibold text-gray-600 text-center">{vocab.nativeText}</p>
      </div>

      {exampleText && vocab.example && (
        <div className="w-full bg-gray-50 rounded-2xl px-4 py-3 border border-gray-100">
          <p className="text-xs text-gray-400 uppercase tracking-wide font-bold mb-2">Exemplo</p>
          <div className="flex items-start gap-2">
            <AudioButton text={exampleText} lang="it-IT" rate={0.75} size="sm" className="flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-base font-medium text-gray-700 italic">"{exampleText}"</p>
              <p className="text-sm text-gray-400 mt-0.5">"{vocab.example.fullNativeText}"</p>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => onAnswer(true, vocab.targetText)}
        className="btn-primary w-full mt-2"
      >
        Entendi! →
      </button>
    </div>
  );
}
