import { useState } from 'react';
import type { GeneratedExercise, DialogueTurn } from '../types/content';
import { AudioButton } from '../components/AudioButton';

interface Props {
  exercise: GeneratedExercise;
  onAnswer: (correct: boolean, answer: string) => void;
  disabled?: boolean;
}

export function Dialogue({ exercise, onAnswer, disabled }: Props) {
  const turns: DialogueTurn[] = exercise.dialogueTurns ?? [];
  const [currentTurn, setCurrentTurn] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [done, setDone] = useState(false);

  const turn = turns[currentTurn];

  function handleOption(option: string) {
    if (disabled || selectedOption !== null) return;
    const isCorrect = option === turn.italian;
    setSelectedOption(option);
    setFeedback(isCorrect ? 'correct' : 'wrong');

    setTimeout(() => {
      setSelectedOption(null);
      setFeedback(null);
      const next = currentTurn + 1;
      if (next >= turns.length) {
        setDone(true);
        onAnswer(true, 'dialogue_complete');
      } else {
        setCurrentTurn(next);
      }
    }, 1200);
  }

  function advanceLocal() {
    const next = currentTurn + 1;
    if (next >= turns.length) {
      setDone(true);
      onAnswer(true, 'dialogue_complete');
    } else {
      setCurrentTurn(next);
    }
  }

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 px-4 py-10 max-w-lg mx-auto w-full">
        <span className="text-6xl">🎉</span>
        <p className="text-2xl font-extrabold text-gray-800">Conversa completa!</p>
        <p className="text-gray-400">Bravissimo!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 px-4 py-4 max-w-lg mx-auto w-full">
      <div className="flex items-center gap-2">
        <span className="text-xl">🗣️</span>
        <p className="text-gray-500 font-medium text-sm uppercase tracking-wide">Diálogo — escolha a resposta</p>
      </div>

      {/* Conversation history */}
      <div className="flex flex-col gap-3 bg-gray-50 rounded-2xl p-4 max-h-64 overflow-y-auto">
        {turns.slice(0, currentTurn + 1).map((t, idx) => {
          const isUser = t.speaker === 'user';
          const isCurrentUserTurn = idx === currentTurn && isUser;
          const showText = idx < currentTurn || t.speaker === 'local';

          return (
            <div key={idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              {!isUser && <span className="text-2xl mr-2 self-end">🇮🇹</span>}
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm
                ${isUser
                  ? 'bg-duo-blue text-white rounded-br-sm'
                  : 'bg-white text-gray-800 border border-gray-200 rounded-bl-sm'
                }`}>
                {showText && !isCurrentUserTurn ? (
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{t.italian}</p>
                      <AudioButton text={t.italian} lang="it-IT" rate={0.8} size="sm" />
                    </div>
                    <p className={`text-xs mt-0.5 ${isUser ? 'text-blue-100' : 'text-gray-400'}`}>{t.portuguese}</p>
                  </div>
                ) : isCurrentUserTurn ? (
                  <p className="text-gray-400 italic text-xs">Sua vez...</p>
                ) : null}
              </div>
              {isUser && <span className="text-2xl ml-2 self-end">🙋</span>}
            </div>
          );
        })}
      </div>

      {/* Current turn */}
      {turn.speaker === 'local' && (
        <div className="flex flex-col gap-3">
          <div className="bg-white rounded-2xl p-4 border border-gray-200">
            <div className="flex items-center gap-2 mb-1">
              <AudioButton text={turn.italian} lang="it-IT" rate={0.8} size="sm" />
              <p className="font-semibold text-gray-800">{turn.italian}</p>
            </div>
            <p className="text-sm text-gray-400 italic">{turn.portuguese}</p>
          </div>
          <button onClick={advanceLocal} className="btn-secondary w-full">
            Continuar →
          </button>
        </div>
      )}

      {turn.speaker === 'user' && turn.options && (
        <div className="flex flex-col gap-2">
          <p className="text-sm text-gray-500 font-medium text-center">Escolha sua resposta:</p>
          {turn.options.map(opt => {
            const isSelected = selectedOption === opt;
            const isCorrect = opt === turn.italian;
            let cls = 'option-card text-left text-sm w-full';
            if (isSelected) {
              cls += feedback === 'correct' ? ' correct' : ' incorrect';
            } else if (feedback && isCorrect) {
              cls += ' correct';
            }
            return (
              <button key={opt} className={cls} onClick={() => handleOption(opt)} disabled={!!disabled || !!selectedOption}>
                <p className="font-semibold">{opt}</p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
