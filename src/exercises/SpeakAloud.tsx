import { useState, useEffect } from 'react';
import type { GeneratedExercise } from '../types/content';
import { AudioButton } from '../components/AudioButton';
import { MicButton } from '../components/MicButton';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { validateAnswer } from '../engine/exerciseValidator';

interface Props {
  exercise: GeneratedExercise;
  onAnswer: (correct: boolean, answer: string) => void;
  disabled?: boolean;
}

export function SpeakAloud({ exercise, onAnswer, disabled }: Props) {
  const { startListening, stopListening, transcript, isListening, supported, error, reset } = useSpeechRecognition('it-IT');
  const [useTyping, setUseTyping] = useState(false);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [heardText, setHeardText] = useState('');

  useEffect(() => {
    reset();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.id]);

  useEffect(() => {
    if (!isListening && transcript && !submitted) {
      setHeardText(transcript);
      setSubmitted(true);
      const result = validateAnswer(exercise, transcript);
      onAnswer(result.correct, transcript);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isListening, transcript]);

  function handleTypeSubmit() {
    if (!typedAnswer.trim() || submitted) return;
    setSubmitted(true);
    const result = validateAnswer(exercise, typedAnswer);
    onAnswer(result.correct, typedAnswer);
  }

  return (
    <div className="flex flex-col items-center gap-6 px-4 py-6 max-w-lg mx-auto w-full">
      <p className="text-gray-500 font-medium text-center">Fale a frase em italiano</p>

      <div className="flex flex-col items-center gap-3 bg-gray-50 rounded-2xl p-6 w-full">
        {exercise.vocab.imageEmoji && (
          <span className="text-5xl">{exercise.vocab.imageEmoji}</span>
        )}
        <p className="text-2xl font-bold text-gray-800 text-center">{exercise.vocab.targetText}</p>
        {exercise.vocab.pronunciation && (
          <p className="text-gray-400 text-sm italic">/{exercise.vocab.pronunciation}/</p>
        )}
        <AudioButton text={exercise.vocab.targetText} lang="it-IT" size="sm" />
        <p className="text-sm text-gray-500 text-center">({exercise.vocab.nativeText})</p>
      </div>

      {!useTyping ? (
        <div className="flex flex-col items-center gap-4 w-full">
          {!submitted && (
            <MicButton
              isListening={isListening}
              onStart={startListening}
              onStop={stopListening}
              supported={supported}
            />
          )}
          {isListening && (
            <p className="text-duo-blue font-medium animate-pulse">Ouvindo...</p>
          )}
          {heardText && (
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 w-full text-center">
              <p className="text-sm text-gray-400 mb-1">Você disse:</p>
              <p className="text-lg font-semibold text-gray-700">"{heardText}"</p>
            </div>
          )}
          {error && <p className="text-duo-red text-sm text-center">{error}</p>}
          {!submitted && (
            <button
              onClick={() => setUseTyping(true)}
              className="text-gray-400 text-sm underline mt-2"
            >
              Prefiro digitar
            </button>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3 w-full">
          <input
            type="text"
            value={typedAnswer}
            onChange={(e) => setTypedAnswer(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleTypeSubmit()}
            placeholder="Digite a frase em italiano..."
            disabled={submitted || disabled}
            className="w-full px-4 py-4 text-lg border-2 border-gray-300 focus:border-duo-blue rounded-2xl outline-none"
            autoFocus
          />
          <button
            onClick={handleTypeSubmit}
            disabled={!typedAnswer.trim() || submitted}
            className="btn-primary w-full"
          >
            Verificar
          </button>
        </div>
      )}
    </div>
  );
}
