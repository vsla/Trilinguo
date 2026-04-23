export interface SRSCard {
  vocabId: string;
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReviewDate: string;
  lastReviewDate: string;
}

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  bestScore: number;
  attempts: number;
  lastAttemptDate: string;
  mistakeVocabIds: string[];
}

export interface UserProgress {
  targetLanguage: string;
  nativeLanguage: string;
  xpTotal: number;
  streakDays: number;
  lastActiveDate: string;
  level: number;
  achievements: string[];
  lessons: Record<string, LessonProgress>;
  srsCards: Record<string, SRSCard>;
  settings: {
    ttsRate: number;
    ttsVoice: string;
    micEnabled: boolean;
  };
}

export const LEVELS = [
  { name: 'Iniciante',     minXP: 0    },
  { name: 'Aprendiz',      minXP: 100  },
  { name: 'Estudante',     minXP: 300  },
  { name: 'Intermediário', minXP: 700  },
  { name: 'Avançado',      minXP: 1500 },
  { name: 'Fluente',       minXP: 3000 },
] as const;

export const ACHIEVEMENTS = [
  { id: 'first_lesson',  emoji: '👶', name: 'Primeiro Passo', description: 'Complete sua primeira lição' },
  { id: 'perfect_score', emoji: '🏆', name: 'Perfeito!',      description: 'Nota 100% em uma lição' },
  { id: 'streak_3',      emoji: '🔥', name: 'Em Chamas',      description: '3 dias seguidos' },
  { id: 'streak_7',      emoji: '📅', name: 'Uma Semana',     description: '7 dias seguidos' },
  { id: 'xp_100',        emoji: '💯', name: 'Centurião',      description: '100 XP acumulados' },
  { id: 'xp_300',        emoji: '🎖️', name: 'Dedicado',       description: '300 XP acumulados' },
] as const;

export const DEFAULT_PROGRESS: UserProgress = {
  targetLanguage: 'it',
  nativeLanguage: 'pt',
  xpTotal: 0,
  streakDays: 0,
  lastActiveDate: '',
  level: 0,
  achievements: [],
  lessons: {},
  srsCards: {},
  settings: {
    ttsRate: 0.8,
    ttsVoice: '',
    micEnabled: true,
  },
};
