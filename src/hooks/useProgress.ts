import { useState, useCallback, useRef } from 'react';
import type { UserProgress, LessonProgress } from '../types/progress';
import { DEFAULT_PROGRESS, LEVELS } from '../types/progress';
import { loadFromStorage, saveToStorage, PROGRESS_KEY } from '../utils/storage';
import { createCard, updateCard, isDue } from '../engine/srsAlgorithm';
import type { SRSCard } from '../types/progress';
import type { Lesson } from '../types/content';

function calcLevel(xp: number): number {
  let level = 0;
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXP) { level = i; break; }
  }
  return level;
}

function checkAchievements(
  existing: string[],
  opts: { totalLessons: number; score: number; streak: number; xp: number }
): string[] {
  const unlocked = new Set(existing);
  if (opts.totalLessons >= 1) unlocked.add('first_lesson');
  if (opts.score === 100) unlocked.add('perfect_score');
  if (opts.streak >= 3) unlocked.add('streak_3');
  if (opts.streak >= 7) unlocked.add('streak_7');
  if (opts.xp >= 100) unlocked.add('xp_100');
  if (opts.xp >= 300) unlocked.add('xp_300');
  return [...unlocked];
}

export interface LessonCompleteResult {
  xpEarned: number;
  newAchievements: string[];
  newLevel: number;
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = loadFromStorage<UserProgress>(PROGRESS_KEY, DEFAULT_PROGRESS);
    const migrated: UserProgress = {
      ...saved,
      level: saved.level ?? 0,
      achievements: saved.achievements ?? [],
    };
    return updateStreak(migrated);
  });

  // Keep a ref in sync for synchronous reads inside callbacks
  const progressRef = useRef(progress);
  progressRef.current = progress;

  const save = useCallback((updated: UserProgress) => {
    saveToStorage(PROGRESS_KEY, updated);
    setProgress(updated);
  }, []);

  const addXP = useCallback((amount: number) => {
    const prev = progressRef.current;
    const updated = { ...prev, xpTotal: prev.xpTotal + amount };
    saveToStorage(PROGRESS_KEY, updated);
    setProgress(updated);
  }, []);

  const completedLesson = useCallback(
    (lesson: Lesson, score: number, mistakeIds: string[]): LessonCompleteResult => {
      const prev = progressRef.current;
      const lessonId = lesson.id;
      const existing = prev.lessons[lessonId];
      const isFirst = !existing?.completed;

      const xpEarned = lesson.xpReward + (score === 100 ? 5 : 0) + (isFirst ? 3 : 0);
      const newXpTotal = prev.xpTotal + xpEarned;
      const newLevel = calcLevel(newXpTotal);

      const lessonProgress: LessonProgress = {
        lessonId,
        completed: true,
        bestScore: Math.max(score, existing?.bestScore ?? 0),
        attempts: (existing?.attempts ?? 0) + 1,
        lastAttemptDate: new Date().toISOString().split('T')[0],
        mistakeVocabIds: mistakeIds,
      };

      const totalLessons =
        Object.values(prev.lessons).filter(l => l.completed).length + (isFirst ? 1 : 0);
      const allAchievements = checkAchievements(prev.achievements, {
        totalLessons,
        score,
        streak: prev.streakDays,
        xp: newXpTotal,
      });
      const newAchievements = allAchievements.filter(a => !prev.achievements.includes(a));

      const updated: UserProgress = {
        ...prev,
        xpTotal: newXpTotal,
        level: newLevel,
        achievements: allAchievements,
        lessons: { ...prev.lessons, [lessonId]: lessonProgress },
      };

      saveToStorage(PROGRESS_KEY, updated);
      setProgress(updated);

      return { xpEarned, newAchievements, newLevel };
    },
    []
  );

  const recordSRS = useCallback((vocabId: string, quality: 0 | 1 | 2 | 3 | 4 | 5) => {
    const prev = progressRef.current;
    const existing = prev.srsCards[vocabId] ?? createCard(vocabId);
    const updated: UserProgress = {
      ...prev,
      srsCards: {
        ...prev.srsCards,
        [vocabId]: updateCard(existing, quality),
      },
    };
    saveToStorage(PROGRESS_KEY, updated);
    setProgress(updated);
  }, []);

  const getDueCards = useCallback((): SRSCard[] => {
    return Object.values(progressRef.current.srsCards).filter(isDue);
  }, []);

  return { progress, save, addXP, completedLesson, recordSRS, getDueCards };
}

function updateStreak(progress: UserProgress): UserProgress {
  const today = new Date().toISOString().split('T')[0];
  const last = progress.lastActiveDate;
  if (!last || last === today) return { ...progress, lastActiveDate: today };

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yStr = yesterday.toISOString().split('T')[0];

  const streakDays = last === yStr ? progress.streakDays + 1 : 1;
  return { ...progress, streakDays, lastActiveDate: today };
}
