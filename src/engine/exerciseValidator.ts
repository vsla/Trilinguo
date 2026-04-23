import { normalizeAnswer, similarity } from '../utils/normalizeText';
import type { GeneratedExercise } from '../types/content';

export interface ValidationResult {
  correct: boolean;
  similarity: number;
}

export function validateAnswer(
  exercise: GeneratedExercise,
  userAnswer: string
): ValidationResult {
  const norm = normalizeAnswer(userAnswer);
  const correct = normalizeAnswer(exercise.correctAnswer);
  const sim = similarity(norm, correct);

  if (exercise.type === 'speak_aloud') {
    return { correct: sim >= 0.72, similarity: sim };
  }

  if (exercise.type === 'translate_to_target' || exercise.type === 'translate_to_native' || exercise.type === 'fill_in_blank') {
    return { correct: sim >= 0.85, similarity: sim };
  }

  // multiple choice, listen_and_select, match_pairs — exact match on normalized
  return { correct: norm === correct, similarity: sim };
}
