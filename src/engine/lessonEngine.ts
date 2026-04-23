import type { VocabItem, GeneratedExercise, Lesson, AnnotatedSentence } from '../types/content';

export const UNSCORED_TYPES = ['word_card', 'sentence_read'] as const;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickDistractors(correct: string, pool: string[], count: number): string[] {
  return shuffle(pool.filter(p => p !== correct)).slice(0, count);
}

const T = 'it';
const N = 'pt';

function wc(vocab: VocabItem, suffix = ''): GeneratedExercise {
  return {
    id: `${vocab.id}_wc${suffix}`,
    type: 'word_card',
    vocab,
    prompt: { imageEmoji: vocab.imageEmoji },
    correctAnswer: vocab.targetText,
    targetLang: T, nativeLang: N,
  };
}

function listen(vocab: VocabItem, pool: string[], suffix = ''): GeneratedExercise {
  return {
    id: `${vocab.id}_listen${suffix}`,
    type: 'listen_and_select',
    vocab,
    prompt: { audio: true, imageEmoji: vocab.imageEmoji },
    correctAnswer: vocab.nativeText,
    distractors: pickDistractors(vocab.nativeText, pool, 3),
    targetLang: T, nativeLang: N,
  };
}

function mc(vocab: VocabItem, pool: string[], suffix = ''): GeneratedExercise {
  return {
    id: `${vocab.id}_mc${suffix}`,
    type: 'multiple_choice',
    vocab,
    prompt: { text: vocab.targetText, imageEmoji: vocab.imageEmoji },
    correctAnswer: vocab.nativeText,
    distractors: pickDistractors(vocab.nativeText, pool, 3),
    targetLang: T, nativeLang: N,
  };
}

function sentRead(sentence: AnnotatedSentence, vocab: VocabItem, suffix = ''): GeneratedExercise {
  const text = sentence.words.map(w => w.text).join(' ');
  return {
    id: `${sentence.id}_read${suffix}`,
    type: 'sentence_read',
    vocab,
    prompt: { text, audio: true },
    correctAnswer: sentence.fullNativeText,
    sentenceWords: sentence.words,
    fullNativeText: sentence.fullNativeText,
    targetLang: T, nativeLang: N,
  };
}

function sentBuild(sentence: AnnotatedSentence, vocab: VocabItem, suffix = ''): GeneratedExercise {
  const words = sentence.words.filter(w => !w.text.match(/^[.,!?;:]$/)).map(w => w.text);
  return {
    id: `${sentence.id}_build${suffix}`,
    type: 'sentence_build',
    vocab,
    prompt: { text: sentence.fullNativeText },
    correctAnswer: sentence.words.map(w => w.text).join(' '),
    scrambledWords: shuffle(words),
    sentenceWords: sentence.words,
    fullNativeText: sentence.fullNativeText,
    targetLang: T, nativeLang: N,
  };
}

function pairs(vocabChunk: VocabItem[], suffix = ''): GeneratedExercise {
  return {
    id: `match_${suffix}_${vocabChunk.map(v => v.id).join('_')}`,
    type: 'match_pairs',
    vocab: vocabChunk[0],
    prompt: {},
    correctAnswer: JSON.stringify(vocabChunk.map(v => ({ t: v.targetText, n: v.nativeText }))),
    targetLang: T, nativeLang: N,
  };
}

function speak(vocab: VocabItem, suffix = ''): GeneratedExercise {
  return {
    id: `${vocab.id}_speak${suffix}`,
    type: 'speak_aloud',
    vocab,
    prompt: { text: vocab.targetText, audio: true },
    correctAnswer: vocab.targetText,
    targetLang: T, nativeLang: N,
  };
}

function speakSent(sentence: AnnotatedSentence, vocab: VocabItem, suffix = ''): GeneratedExercise {
  const text = sentence.words.map(w => w.text).join(' ');
  return {
    id: `${sentence.id}_speak${suffix}`,
    type: 'speak_aloud',
    vocab,
    prompt: { text, audio: true },
    correctAnswer: text,
    targetLang: T, nativeLang: N,
  };
}

function transNative(vocab: VocabItem, suffix = ''): GeneratedExercise {
  return {
    id: `${vocab.id}_transnative${suffix}`,
    type: 'translate_to_native',
    vocab,
    prompt: { text: vocab.targetText, imageEmoji: vocab.imageEmoji },
    correctAnswer: vocab.nativeText,
    targetLang: T, nativeLang: N,
  };
}

function transTarget(vocab: VocabItem, suffix = ''): GeneratedExercise {
  return {
    id: `${vocab.id}_transtarget${suffix}`,
    type: 'translate_to_target',
    vocab,
    prompt: { text: vocab.nativeText, imageEmoji: vocab.imageEmoji },
    correctAnswer: vocab.targetText,
    targetLang: T, nativeLang: N,
  };
}

function fillBlank(
  vocab: VocabItem,
  keySentences: AnnotatedSentence[],
  targetPool: string[],
  suffix = ''
): GeneratedExercise | null {
  const sentence = keySentences.find(s =>
    s.words.some(w => normalize(w.text) === normalize(vocab.targetText))
  );
  if (!sentence) return null;
  const blankedText = sentence.words
    .map(w => normalize(w.text) === normalize(vocab.targetText) ? '___' : w.text)
    .join(' ');
  return {
    id: `${vocab.id}_fib${suffix}`,
    type: 'fill_in_blank',
    vocab,
    prompt: { text: blankedText },
    correctAnswer: vocab.targetText,
    distractors: pickDistractors(vocab.targetText, targetPool, 3),
    targetLang: T, nativeLang: N,
  };
}

function normalize(s: string) {
  return s.replace(/[.,!?;:]/g, '').toLowerCase();
}

function makeDialogue(turns: NonNullable<Lesson['dialogue']>, vocab: VocabItem): GeneratedExercise {
  return {
    id: `dialogue_${vocab.id}`,
    type: 'dialogue',
    vocab,
    prompt: {},
    correctAnswer: 'dialogue_complete',
    dialogueTurns: turns,
    targetLang: T, nativeLang: N,
  };
}

// ─── Day-1: Introdução ────────────────────────────────────────────────────────
// ~12 tasks: teach 2 new words with spaced re-exposure + light recognition
function buildDay1(
  lesson: Lesson,
  nativePool: string[],
  _targetPool: string[]
): GeneratedExercise[] {
  const vocab = lesson.vocabItems;
  const ks = lesson.keySentences;
  const anchor = vocab[0] ?? vocab[0];
  const ex: GeneratedExercise[] = [];

  if (vocab[0]) ex.push(wc(vocab[0]));
  if (vocab[1]) ex.push(wc(vocab[1]));
  if (vocab[0]) ex.push(listen(vocab[0], nativePool));
  if (vocab[1]) ex.push(mc(vocab[1], nativePool));
  if (vocab[0]) ex.push(wc(vocab[0], '2'));          // spaced re-exposure
  if (vocab[1]) ex.push(listen(vocab[1], nativePool, '2'));
  if (ks[0]) ex.push(sentRead(ks[0], anchor));
  if (vocab[0]) ex.push(mc(vocab[0], nativePool, '2'));
  if (vocab[1]) ex.push(listen(vocab[1], nativePool, '3'));
  if (vocab.length >= 2) ex.push(pairs(vocab.slice(0, 2), 'd1'));
  if (ks[0]) ex.push(sentBuild(ks[0], anchor));
  if (vocab[0]) ex.push(speak(vocab[0]));

  return ex;
}

// ─── Day-2: Reforço ───────────────────────────────────────────────────────────
// ~14 tasks: review Day-1 vocab + teach 2 new words + first sentence production
function buildDay2(
  lesson: Lesson,
  allSubSectionVocab: VocabItem[],
  nativePool: string[],
  _targetPool: string[]
): GeneratedExercise[] {
  const newVocab = lesson.vocabItems;
  const prevVocab = allSubSectionVocab.filter(v => !newVocab.some(nv => nv.id === v.id));
  const ks = lesson.keySentences;
  const anchor = newVocab[0] ?? prevVocab[0] ?? newVocab[0];
  const ex: GeneratedExercise[] = [];

  // Day-1 spaced review
  if (prevVocab[0]) ex.push(listen(prevVocab[0], nativePool, 'rev'));
  if (prevVocab[1]) ex.push(mc(prevVocab[1], nativePool, 'rev'));

  // Introduce new words
  if (newVocab[0]) ex.push(wc(newVocab[0]));
  if (newVocab[1]) ex.push(wc(newVocab[1]));
  if (newVocab[0]) ex.push(listen(newVocab[0], nativePool));
  if (newVocab[1]) ex.push(mc(newVocab[1], nativePool));

  // Sentence in context
  if (ks[1]) ex.push(sentRead(ks[1], anchor));
  else if (ks[0]) ex.push(sentRead(ks[0], anchor));

  // Produce Day-1 sentence
  if (ks[0]) ex.push(sentBuild(ks[0], anchor));

  // Mixed review + new
  if (prevVocab[0]) ex.push(transNative(prevVocab[0]));
  const allFour = [...(prevVocab.slice(0, 2)), ...newVocab.slice(0, 2)].filter(Boolean);
  if (allFour.length >= 3) ex.push(pairs(allFour, 'd2'));

  // Produce second sentence
  if (ks[1]) ex.push(sentBuild(ks[1], anchor));
  if (newVocab[1]) ex.push(listen(newVocab[1], nativePool, '2'));
  if (newVocab[0]) ex.push(speak(newVocab[0]));
  if (prevVocab[1]) ex.push(transNative(prevVocab[1], '2'));

  return ex;
}

// ─── Day-3: Prática ───────────────────────────────────────────────────────────
// ~14 tasks: production focus — translate, build, speak using all subsection vocab
function buildDay3(
  lesson: Lesson,
  allSubSectionVocab: VocabItem[],
  nativePool: string[],
  targetPool: string[]
): GeneratedExercise[] {
  const newVocab = lesson.vocabItems;
  const prevVocab = allSubSectionVocab.filter(v => !newVocab.some(nv => nv.id === v.id));
  const allVocab = [...prevVocab, ...newVocab];
  const ks = lesson.keySentences;
  const anchor = allVocab[0] ?? newVocab[0];
  const ex: GeneratedExercise[] = [];

  if (allVocab[0]) ex.push(listen(allVocab[0], nativePool));
  if (newVocab[0]) ex.push(wc(newVocab[0]));
  if (newVocab[1]) ex.push(wc(newVocab[1]));
  if (allVocab[2]) ex.push(transNative(allVocab[2]));

  const ksAnchor = ks[2] ?? ks[1] ?? ks[0];
  if (ksAnchor) ex.push(sentRead(ksAnchor, anchor));

  if (allVocab[1]) ex.push(transTarget(allVocab[1]));
  if (ks[1]) ex.push(sentBuild(ks[1], anchor));
  else if (ks[0]) ex.push(sentBuild(ks[0], anchor));

  const fibTarget = allVocab[3] ?? allVocab[0];
  if (fibTarget) {
    const fib = fillBlank(fibTarget, ks, targetPool);
    if (fib) ex.push(fib);
  }

  if (allVocab[0]) ex.push(speak(allVocab[0]));
  if (allVocab[3]) ex.push(transNative(allVocab[3], '2'));

  if (ksAnchor) ex.push(sentBuild(ksAnchor, anchor, '2'));
  if (allVocab[2]) ex.push(transTarget(allVocab[2], '2'));
  if (allVocab.length >= 4) ex.push(pairs(allVocab.slice(0, 5).filter(Boolean), 'd3'));

  if (ks[0]) ex.push(speakSent(ks[0], anchor));

  const fib2Target = allVocab[1] ?? allVocab[0];
  if (fib2Target) {
    const fib2 = fillBlank(fib2Target, ks, targetPool, '2');
    if (fib2) ex.push(fib2);
  }

  if (allVocab[4]) ex.push(transNative(allVocab[4], '3'));

  return ex;
}

// ─── Day-4: Revisão ───────────────────────────────────────────────────────────
// ~14 tasks: comprehensive test — all scored, no word_card/sentence_read
function buildDay4(
  lesson: Lesson,
  allSubSectionVocab: VocabItem[],
  nativePool: string[],
  targetPool: string[]
): GeneratedExercise[] {
  const shuffledAll = shuffle(allSubSectionVocab);
  const ks = lesson.keySentences;
  const anchor = shuffledAll[0] ?? lesson.vocabItems[0];
  const ex: GeneratedExercise[] = [];

  if (shuffledAll[0]) ex.push(listen(shuffledAll[0], nativePool));
  if (shuffledAll[1]) ex.push(mc(shuffledAll[1], nativePool));
  if (shuffledAll[2]) ex.push(transNative(shuffledAll[2]));
  if (shuffledAll[3]) ex.push(transTarget(shuffledAll[3]));
  if (shuffledAll[4]) ex.push(listen(shuffledAll[4], nativePool, '2'));

  const fib1 = shuffledAll[0] ? fillBlank(shuffledAll[0], ks, targetPool) : null;
  if (fib1) ex.push(fib1);

  if (ks[0]) ex.push(sentBuild(ks[0], anchor));

  if (shuffledAll[1]) ex.push(transNative(shuffledAll[1], '2'));
  if (shuffledAll[2]) ex.push(transTarget(shuffledAll[2], '2'));
  if (shuffledAll[0]) ex.push(speak(shuffledAll[0]));

  if (allSubSectionVocab.length >= 3) ex.push(pairs(shuffle(allSubSectionVocab).slice(0, 6).filter(Boolean), 'd4'));

  if (ks[1]) ex.push(sentBuild(ks[1], anchor));

  if (shuffledAll[3]) ex.push(speak(shuffledAll[3], '2'));

  if (lesson.dialogue && lesson.dialogue.length > 0) {
    ex.push(makeDialogue(lesson.dialogue, anchor));
  } else if (ks[0]) {
    ex.push(speakSent(ks[0], anchor));
  }

  const fib2 = shuffledAll[1] ? fillBlank(shuffledAll[1], ks, targetPool, '2') : null;
  if (fib2) ex.push(fib2);

  return ex;
}

// ─── Conversation lesson ──────────────────────────────────────────────────────
function buildConversation(
  lesson: Lesson,
  allSubSectionVocab: VocabItem[],
  nativePool: string[]
): GeneratedExercise[] {
  const { keySentences: ks, dialogue } = lesson;
  const reviewVocab = shuffle(allSubSectionVocab);
  const anchor = reviewVocab[0] ?? lesson.vocabItems[0] ?? ({ id: 'anon', targetText: '', nativeText: '', tags: [] } as VocabItem);
  const ex: GeneratedExercise[] = [];

  ks.slice(0, 2).forEach(s => ex.push(sentRead(s, anchor)));
  if (reviewVocab[0]) ex.push(listen(reviewVocab[0], nativePool));
  if (dialogue && dialogue.length > 0) ex.push(makeDialogue(dialogue, anchor));
  if (reviewVocab[1]) ex.push(listen(reviewVocab[1], nativePool, '2'));
  ks.slice(0, 2).forEach((s, i) => ex.push(sentBuild(s, anchor, String(i))));
  if (reviewVocab[2]) ex.push(transTarget(reviewVocab[2]));
  ks.slice(0, 2).forEach((s, i) => ex.push(speakSent(s, anchor, String(i))));

  return ex;
}

// ─── Public entry point ───────────────────────────────────────────────────────
export function buildExerciseQueue(
  lesson: Lesson,
  allSubSectionVocab: VocabItem[]
): GeneratedExercise[] {
  const nativePool = allSubSectionVocab.map(v => v.nativeText);
  const targetPool = allSubSectionVocab.map(v => v.targetText);

  // Conversation lesson (type = conversation or day = 4 with dialogue)
  if (lesson.type === 'conversation') {
    return buildConversation(lesson, allSubSectionVocab, nativePool);
  }

  // Day-based patterns
  switch (lesson.day) {
    case 1: return buildDay1(lesson, nativePool, targetPool);
    case 2: return buildDay2(lesson, allSubSectionVocab, nativePool, targetPool);
    case 3: return buildDay3(lesson, allSubSectionVocab, nativePool, targetPool);
    case 4: return buildDay4(lesson, allSubSectionVocab, nativePool, targetPool);
    default: return buildLegacy(lesson, allSubSectionVocab, nativePool);
  }
}

// ─── Legacy pattern (migrated lessons without day field) ─────────────────────
function buildLegacy(lesson: Lesson, allSubSectionVocab: VocabItem[], nativePool: string[]): GeneratedExercise[] {
  const vocab = lesson.vocabItems;
  const ks = lesson.keySentences;
  const anchor = vocab[0] ?? allSubSectionVocab[0];
  const ex: GeneratedExercise[] = [];

  if (vocab[0]) ex.push(wc(vocab[0]));
  if (vocab[1]) ex.push(wc(vocab[1]));
  if (vocab[0]) ex.push(listen(vocab[0], nativePool));
  if (vocab[2]) ex.push(wc(vocab[2]));
  if (vocab[3]) ex.push(wc(vocab[3]));
  if (vocab[1]) ex.push(mc(vocab[1], nativePool));
  if (ks[0]) ex.push(sentRead(ks[0], anchor));
  if (vocab[4]) ex.push(wc(vocab[4]));
  if (vocab[5]) ex.push(wc(vocab[5]));
  if (vocab.length >= 3) ex.push(pairs(vocab.slice(0, 6), 'leg'));
  if (ks[1]) ex.push(sentBuild(ks[1], anchor));
  else if (ks[0]) ex.push(sentBuild(ks[0], anchor));
  const speakTarget = shuffle(vocab)[0];
  if (speakTarget) ex.push(speak(speakTarget));

  return ex;
}

// ─── Error revision queue ─────────────────────────────────────────────────────
// Builds a short unscored re-exposure queue for words the user got wrong
export function buildErrorRevisionQueue(
  mistakeVocabIds: string[],
  allSubSectionVocab: VocabItem[]
): GeneratedExercise[] {
  const nativePool = allSubSectionVocab.map(v => v.nativeText);
  return mistakeVocabIds
    .map(id => allSubSectionVocab.find(v => v.id === id))
    .filter((v): v is VocabItem => Boolean(v))
    .map(v => listen(v, nativePool, '_rev'));
}
