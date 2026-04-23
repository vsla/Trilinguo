import { useState } from 'react';
import type { SentenceWord } from '../types/content';

interface InteractiveTextProps {
  words: SentenceWord[];
  fullNativeText?: string;
  className?: string;
}

const POS_COLORS: Record<string, string> = {
  connector: 'text-duo-purple',
  article: 'text-duo-purple',
  preposition: 'text-duo-purple',
};

export function InteractiveText({ words, fullNativeText, className = '' }: InteractiveTextProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  function toggle(idx: number) {
    setActiveIdx(prev => prev === idx ? null : idx);
  }

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <p className="text-xl font-semibold text-gray-800 leading-relaxed flex flex-wrap gap-x-1 gap-y-2">
        {words.map((word, idx) => {
          const isPunct = /^[.,!?;:]+$/.test(word.text);
          const isActive = activeIdx === idx;
          const posColor = word.partOfSpeech ? (POS_COLORS[word.partOfSpeech] ?? '') : '';
          const isNewWord = word.isNew;

          if (isPunct || !word.translation) {
            return (
              <span key={idx} className="text-gray-800">
                {word.text}
              </span>
            );
          }

          return (
            <span key={idx} className="relative inline-block">
              <button
                onClick={() => toggle(idx)}
                className={`font-semibold rounded px-0.5 transition-all select-none
                  ${isActive ? 'bg-duo-blue text-white' : `${posColor || 'text-gray-800'} hover:bg-blue-50`}
                  ${isNewWord ? 'underline decoration-dotted decoration-duo-green decoration-2' : ''}
                `}
              >
                {word.text}
              </button>
              {isActive && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 z-10
                  bg-duo-blue text-white text-xs font-semibold rounded-lg px-2 py-1
                  whitespace-nowrap shadow-lg pointer-events-none">
                  {word.translation}
                  <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-duo-blue" />
                </span>
              )}
            </span>
          );
        })}
      </p>
      {fullNativeText && (
        <p className="text-sm text-gray-400 italic">{fullNativeText}</p>
      )}
    </div>
  );
}
