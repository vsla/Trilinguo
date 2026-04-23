export type ExerciseType =
  | 'word_card'
  | 'sentence_read'
  | 'sentence_build'
  | 'dialogue'
  | 'dictation'
  | 'listen_and_select'
  | 'translate_to_target'
  | 'translate_to_native'
  | 'speak_aloud'
  | 'match_pairs'
  | 'fill_in_blank'
  | 'multiple_choice';

export interface SentenceWord {
  text: string;
  translation?: string;
  vocabId?: string;
  partOfSpeech?: 'noun' | 'verb' | 'adjective' | 'adverb' | 'connector' | 'pronoun' | 'article' | 'interjection' | 'preposition';
  isNew?: boolean;
}

export interface AnnotatedSentence {
  id: string;
  words: SentenceWord[];
  fullNativeText: string;
  audioText?: string;
}

export interface DialogueTurn {
  speaker: 'user' | 'local';
  italian: string;
  portuguese: string;
  options?: string[];
}

export interface VocabItem {
  id: string;
  targetText: string;
  nativeText: string;
  pronunciation?: string;
  tags: string[];
  imageEmoji?: string;
  example?: AnnotatedSentence;
}

export interface Lesson {
  id: string;
  sectionId: string;
  unitId: string;
  subsectionId?: string;
  day?: 1 | 2 | 3 | 4;
  title: string;
  description: string;
  type: 'vocab' | 'conversation' | 'review';
  vocabItems: VocabItem[];
  keySentences: AnnotatedSentence[];
  dialogue?: DialogueTurn[];
  xpReward: number;
  estimatedMinutes: number;
}

export interface SubSection {
  id: string;
  sectionId: string;
  unitId: string;
  title: string;
  description: string;
  emoji: string;
  days: Lesson[];
}

export interface Section {
  id: string;
  unitId: string;
  title: string;
  description: string;
  emoji: string;
  subsections: SubSection[];
}

export interface Unit {
  id: string;
  targetLanguage: string;
  title: string;
  description: string;
  emoji: string;
  sections: Section[];
}

export interface GeneratedExercise {
  id: string;
  type: ExerciseType;
  vocab: VocabItem;
  prompt: {
    text?: string;
    audio?: boolean;
    lang?: string;
    imageEmoji?: string;
  };
  correctAnswer: string;
  distractors?: string[];
  targetLang: string;
  nativeLang: string;
  sentenceWords?: SentenceWord[];
  scrambledWords?: string[];
  dialogueTurns?: DialogueTurn[];
  fullNativeText?: string;
}

export interface LanguageConfig {
  code: string;
  name: string;
  nativeCode: string;
  targetCode: string;
  units: Unit[];
}
