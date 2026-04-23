import type { SRSCard } from '../types/progress';

export function createCard(vocabId: string): SRSCard {
  const now = new Date().toISOString().split('T')[0];
  return {
    vocabId,
    easeFactor: 2.5,
    interval: 1,
    repetitions: 0,
    nextReviewDate: now,
    lastReviewDate: now,
  };
}

// quality: 0=blackout, 1=wrong, 2=wrong but familiar, 3=correct w/ difficulty, 4=correct, 5=perfect
export function updateCard(card: SRSCard, quality: 0 | 1 | 2 | 3 | 4 | 5): SRSCard {
  const updated = { ...card };
  updated.lastReviewDate = new Date().toISOString().split('T')[0];

  if (quality < 3) {
    updated.repetitions = 0;
    updated.interval = 1;
  } else {
    if (updated.repetitions === 0) {
      updated.interval = 1;
    } else if (updated.repetitions === 1) {
      updated.interval = 6;
    } else {
      updated.interval = Math.round(updated.interval * updated.easeFactor);
    }
    updated.repetitions += 1;
  }

  updated.easeFactor = Math.max(
    1.3,
    updated.easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)
  );

  const next = new Date();
  next.setDate(next.getDate() + updated.interval);
  updated.nextReviewDate = next.toISOString().split('T')[0];

  return updated;
}

export function isDue(card: SRSCard): boolean {
  const today = new Date().toISOString().split('T')[0];
  return card.nextReviewDate <= today;
}
