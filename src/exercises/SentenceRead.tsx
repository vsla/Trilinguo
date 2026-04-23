import { useEffect } from 'react';
import type { GeneratedExercise } from '../types/content';
import { InteractiveText } from '../components/InteractiveText';
import { AudioButton } from '../components/AudioButton';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';

interface Props {
  exercise: GeneratedExercise;
  onAnswer: (correct: boolean, answer: string) => void;
  disabled?: boolean;
}

export function SentenceRead({ exercise, onAnswer }: Props) {
  const { speak } = useSpeechSynthesis('it-IT');
  const sentenceText = exercise.sentenceWords?.map(w => w.text).join(' ') ?? exercise.prompt.text ?? '';

  useEffect(() => {
    const t = setTimeout(() => speak(sentenceText, 'it-IT', 0.8), 400);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 px-4 py-6 max-w-lg mx-auto w-full">
      <div className="flex items-center gap-2">
        <span className="text-xl">📖</span>
        <p className="text-gray-500 font-medium text-sm uppercase tracking-wide">Leia e toque nas palavras</p>
      </div>

      <div className="w-full bg-gray-50 rounded-2xl px-5 py-5 border border-gray-100">
        <div className="flex items-start gap-3">
          <AudioButton text={sentenceText} lang="it-IT" rate={0.8} size="sm" className="flex-shrink-0 mt-0.5" />
          {exercise.sentenceWords ? (
            <InteractiveText
              words={exercise.sentenceWords}
              fullNativeText={exercise.fullNativeText}
            />
          ) : (
            <div>
              <p className="text-xl font-semibold text-gray-800">{sentenceText}</p>
              {exercise.fullNativeText && (
                <p className="text-sm text-gray-400 italic mt-1">{exercise.fullNativeText}</p>
              )}
            </div>
          )}
        </div>
      </div>

      <p className="text-xs text-gray-400 text-center">
        💡 Toque em qualquer palavra para ver a tradução
      </p>

      <button
        onClick={() => onAnswer(true, sentenceText)}
        className="btn-primary w-full"
      >
        Entendi! →
      </button>
    </div>
  );
}
