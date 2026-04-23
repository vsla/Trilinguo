import { useState, useEffect } from 'react';
import type { Lesson } from '../types/content';
import type { UserProgress } from '../types/progress';
import { LEVELS, ACHIEVEMENTS } from '../types/progress';
import type { LessonCompleteResult } from '../hooks/useProgress';
import { playComplete, playStreak } from '../utils/sounds';

interface Props {
  lesson: Lesson;
  score: number;
  mistakeIds: string[];
  progress: UserProgress;
  completeResult: LessonCompleteResult;
  onContinue: () => void;
  onRetry: () => void;
}

export function ResultScreen({ lesson, score, mistakeIds, progress, completeResult, onContinue, onRetry }: Props) {
  const { xpEarned, newAchievements, newLevel } = completeResult;
  const isPerfect = score === 100;
  const stars = score >= 95 ? 3 : score >= 70 ? 2 : 1;

  // Animated XP counter
  const [displayXP, setDisplayXP] = useState(0);
  const [starsShown, setStarsShown] = useState(0);

  const level = LEVELS[Math.min(progress.level, LEVELS.length - 1)];
  const nextLevel = LEVELS[Math.min(progress.level + 1, LEVELS.length - 1)];
  const xpForLevel = nextLevel.minXP - level.minXP;
  const xpInLevel = Math.max(0, progress.xpTotal - level.minXP);
  const levelPct = xpForLevel > 0 ? Math.min(100, Math.round((xpInLevel / xpForLevel) * 100)) : 100;

  const mistakeVocab = lesson.vocabItems.filter(v => mistakeIds.includes(v.id));

  useEffect(() => {
    // Stagger stars appearing
    [0, 1, 2].forEach(i => {
      if (i < stars) {
        setTimeout(() => setStarsShown(i + 1), 200 + i * 200);
      }
    });

    // XP counter animation
    let start: number | null = null;
    const duration = 800;
    function tick(ts: number) {
      if (!start) start = ts;
      const elapsed = ts - start;
      const pct = Math.min(1, elapsed / duration);
      setDisplayXP(Math.round(pct * xpEarned));
      if (elapsed < duration) requestAnimationFrame(tick);
    }
    const raf = requestAnimationFrame(tick);

    // Play sound
    if (stars === 3) {
      setTimeout(playComplete, 400);
    } else if (progress.streakDays >= 3) {
      setTimeout(playStreak, 400);
    }

    return () => cancelAnimationFrame(raf);
  }, []);

  const achievementDefs = ACHIEVEMENTS.filter(a => newAchievements.includes(a.id));

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-between px-4 py-8 max-w-lg mx-auto">
      <div className="flex-1 flex flex-col items-center justify-center gap-5 w-full">

        {/* Stars */}
        <div className="flex gap-2 items-end justify-center">
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className={`transition-all duration-300 ${i === 1 ? 'text-5xl' : 'text-4xl'} ${
                i < starsShown ? 'opacity-100 scale-100' : 'opacity-20 scale-75'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {i < stars ? '⭐' : '☆'}
            </span>
          ))}
        </div>

        {/* Title */}
        <div className="text-center">
          <p className="text-3xl font-extrabold text-gray-800 mb-1">
            {isPerfect ? 'Perfeito!' : score >= 70 ? 'Muito bem!' : 'Continue assim!'}
          </p>
          <p className="text-gray-400 text-base">{lesson.title}</p>
        </div>

        {/* Stats grid */}
        <div className="flex gap-3 w-full justify-center">
          <div className="flex flex-col items-center bg-yellow-50 rounded-2xl p-4 min-w-[90px] flex-1">
            <span className="text-2xl">⚡</span>
            <span className="text-xl font-extrabold text-yellow-500">+{displayXP}</span>
            <span className="text-xs text-gray-400 font-medium mt-0.5">XP ganho</span>
          </div>
          <div className="flex flex-col items-center bg-blue-50 rounded-2xl p-4 min-w-[90px] flex-1">
            <span className="text-2xl">🎯</span>
            <span className="text-xl font-extrabold text-duo-blue">{score}%</span>
            <span className="text-xs text-gray-400 font-medium mt-0.5">Acertos</span>
          </div>
          <div className="flex flex-col items-center bg-orange-50 rounded-2xl p-4 min-w-[90px] flex-1">
            <span className="text-2xl">🔥</span>
            <span className="text-xl font-extrabold text-orange-500">{progress.streakDays}</span>
            <span className="text-xs text-gray-400 font-medium mt-0.5">Dias seguidos</span>
          </div>
        </div>

        {/* Level progress bar */}
        <div className="w-full bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-duo-blue">{level.name}</span>
            <span className="text-xs text-gray-400">{xpInLevel}/{xpForLevel > 0 ? xpForLevel : '∞'} XP</span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-duo-blue rounded-full transition-all duration-700 delay-500"
              style={{ width: `${levelPct}%` }}
            />
          </div>
          {newLevel > (progress.level - 1) && newLevel > 0 && level.name !== LEVELS[0].name && (
            <p className="text-xs text-duo-green font-bold text-center mt-1.5">🎉 Novo nível: {level.name}!</p>
          )}
        </div>

        {/* Achievement badges (new ones only) */}
        {achievementDefs.length > 0 && (
          <div className="w-full bg-purple-50 rounded-2xl p-4 border border-purple-100">
            <p className="text-xs text-purple-600 font-bold uppercase tracking-wide mb-2 text-center">
              🏅 Conquista desbloqueada!
            </p>
            <div className="flex flex-col gap-2">
              {achievementDefs.map(a => (
                <div key={a.id} className="flex items-center gap-3 bg-white rounded-xl px-3 py-2 border border-purple-100">
                  <span className="text-2xl">{a.emoji}</span>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{a.name}</p>
                    <p className="text-xs text-gray-400">{a.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Mistake review */}
        {mistakeVocab.length > 0 && (
          <div className="w-full bg-red-50 rounded-2xl p-4 border border-red-100">
            <p className="font-bold text-red-600 mb-2 text-sm">Palavras para revisar:</p>
            <div className="flex flex-col gap-2">
              {mistakeVocab.map(v => (
                <div key={v.id} className="flex justify-between items-center bg-white rounded-xl px-3 py-2 border border-red-100">
                  <span className="font-semibold text-gray-800">{v.imageEmoji} {v.targetText}</span>
                  <span className="text-gray-500 text-sm">{v.nativeText}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 w-full pt-6">
        <button onClick={onContinue} className="btn-primary w-full">
          Continuar
        </button>
        {score < 100 && (
          <button onClick={onRetry} className="btn-secondary w-full">
            Tentar novamente
          </button>
        )}
      </div>
    </div>
  );
}
