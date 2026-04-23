import { useState, useMemo, useRef } from 'react';
import type { Lesson, Unit, VocabItem, GeneratedExercise } from '../types/content';
import { buildExerciseQueue, buildErrorRevisionQueue, UNSCORED_TYPES } from '../engine/lessonEngine';
import { playCorrect, playWrong, playComplete, playCardFlip } from '../utils/sounds';
import { ProgressBar } from '../components/ProgressBar';
import { FeedbackBanner } from '../components/FeedbackBanner';
import { ListenAndSelect } from '../exercises/ListenAndSelect';
import { MultipleChoice } from '../exercises/MultipleChoice';
import { TranslateText } from '../exercises/TranslateText';
import { SpeakAloud } from '../exercises/SpeakAloud';
import { MatchPairs } from '../exercises/MatchPairs';
import { FillInBlank } from '../exercises/FillInBlank';
import { WordCard } from '../exercises/WordCard';
import { SentenceRead } from '../exercises/SentenceRead';
import { SentenceBuild } from '../exercises/SentenceBuild';
import { Dialogue } from '../exercises/Dialogue';

interface Props {
  lesson: Lesson;
  unit: Unit;
  allSubSectionVocab: VocabItem[];
  onComplete: (score: number, mistakeIds: string[]) => void;
  onExit: () => void;
}

interface FeedbackState {
  visible: boolean;
  correct: boolean;
  correctAnswer: string;
  nativeText: string;
}

type Phase = 'start' | 'lesson' | 'transition' | 'error_review' | 'done';

const UNSCORED = UNSCORED_TYPES as readonly string[];

const DAY_NAMES = ['', 'Introdução', 'Reforço', 'Prática', 'Revisão'];

export function LessonScreen({ lesson, unit: _unit, allSubSectionVocab, onComplete, onExit }: Props) {
  const firstScoredIdxRef = useRef(-1);
  const exercises = useMemo(() => {
    const q = buildExerciseQueue(lesson, allSubSectionVocab);
    firstScoredIdxRef.current = q.findIndex(e => !UNSCORED.includes(e.type));
    return q;
  }, [lesson.id]);

  const [phase, setPhase] = useState<Phase>('start');
  const [current, setCurrent] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>({ visible: false, correct: false, correctAnswer: '', nativeText: '' });
  const [reviewQueue, setReviewQueue] = useState<GeneratedExercise[]>([]);
  const [reviewIdx, setReviewIdx] = useState(0);

  const correctRef = useRef(0);
  const mistakesRef = useRef<string[]>([]);
  const currentRef = useRef(0);
  const hasShownTransitionRef = useRef(false);

  const exercise = phase === 'error_review' ? reviewQueue[reviewIdx] : exercises[current];

  const wordsTaught = exercises
    .slice(0, firstScoredIdxRef.current > 0 ? firstScoredIdxRef.current : exercises.length)
    .filter(e => e.type === 'word_card')
    .map(e => e.vocab);

  function finishLesson() {
    const mistakes = [...new Set(mistakesRef.current)];
    const scoredCount = exercises.filter(e => !UNSCORED.includes(e.type)).length;
    const score = scoredCount > 0 ? Math.round((correctRef.current / scoredCount) * 100) : 100;

    if (mistakes.length > 0) {
      const revQueue = buildErrorRevisionQueue(mistakes, allSubSectionVocab);
      if (revQueue.length > 0) {
        setReviewQueue(revQueue);
        setReviewIdx(0);
        setAnswered(false);
        setFeedback({ visible: false, correct: false, correctAnswer: '', nativeText: '' });
        setPhase('error_review');
        return;
      }
    }
    onComplete(score, mistakes);
  }

  function advance() {
    setFeedback({ visible: false, correct: false, correctAnswer: '', nativeText: '' });
    setAnswered(false);

    const nextIndex = currentRef.current + 1;

    const fsi = firstScoredIdxRef.current;
    if (!hasShownTransitionRef.current && fsi > 0 && nextIndex === fsi) {
      hasShownTransitionRef.current = true;
      playComplete();
      setPhase('transition');
      return;
    }

    if (nextIndex >= exercises.length) {
      finishLesson();
    } else {
      currentRef.current = nextIndex;
      setCurrent(nextIndex);
    }
  }

  function dismissTransition() {
    setPhase('lesson');
    const nextIndex = firstScoredIdxRef.current;
    currentRef.current = nextIndex;
    setCurrent(nextIndex);
  }

  function advanceReview() {
    setFeedback({ visible: false, correct: false, correctAnswer: '', nativeText: '' });
    setAnswered(false);

    const nextIdx = reviewIdx + 1;
    if (nextIdx >= reviewQueue.length) {
      const mistakes = [...new Set(mistakesRef.current)];
      const scoredCount = exercises.filter(e => !UNSCORED.includes(e.type)).length;
      const score = scoredCount > 0 ? Math.round((correctRef.current / scoredCount) * 100) : 100;
      onComplete(score, mistakes);
    } else {
      setReviewIdx(nextIdx);
    }
  }

  function handleAnswer(isCorrect: boolean, _userAnswer: string) {
    if (answered) return;

    if (phase === 'error_review') {
      // error_review is unscored — just advance
      if (UNSCORED.includes(exercise?.type ?? '')) {
        playCardFlip();
        advanceReview();
      } else {
        setAnswered(true);
        if (isCorrect) playCorrect();
        else playWrong();
        setFeedback({
          visible: true,
          correct: isCorrect,
          correctAnswer: exercise?.correctAnswer ?? '',
          nativeText: exercise?.vocab.nativeText ?? '',
        });
      }
      return;
    }

    if (UNSCORED.includes(exercise.type)) {
      playCardFlip();
      advance();
      return;
    }

    setAnswered(true);

    if (!isCorrect) {
      mistakesRef.current = [...mistakesRef.current, exercise.vocab.id];
      playWrong();
    } else {
      correctRef.current += 1;
      playCorrect();
    }

    if (exercise.type === 'match_pairs') {
      setTimeout(advance, 1500);
      return;
    }

    if (exercise.type === 'dialogue') {
      setTimeout(advance, 600);
      return;
    }

    setFeedback({
      visible: true,
      correct: isCorrect,
      correctAnswer: exercise.correctAnswer,
      nativeText: exercise.vocab.nativeText,
    });
  }

  // ── Start Screen ──────────────────────────────────────────────────────────
  if (phase === 'start') {
    const dayLabel = lesson.day ? `Dia ${lesson.day}: ${DAY_NAMES[lesson.day]}` : lesson.title;
    const wordsToLearn = lesson.vocabItems;

    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-between px-6 py-10 max-w-lg mx-auto">
        <button
          onClick={onExit}
          className="self-start text-gray-400 hover:text-gray-600 text-2xl leading-none mb-4"
          aria-label="Fechar"
        >
          ✕
        </button>

        <div className="flex-1 flex flex-col items-center justify-center gap-6 w-full">
          <span className="text-8xl">{lesson.vocabItems[0]?.imageEmoji ?? '📖'}</span>

          <div className="text-center">
            <p className="text-sm font-bold text-duo-blue uppercase tracking-wide mb-1">{dayLabel}</p>
            <p className="text-3xl font-extrabold text-gray-800">{lesson.title}</p>
            <p className="text-gray-400 mt-1">{lesson.description}</p>
          </div>

          {wordsToLearn.length > 0 && (
            <div className="w-full bg-gray-50 rounded-2xl p-4">
              <p className="text-xs text-gray-400 uppercase font-bold tracking-wide text-center mb-3">
                Você vai aprender
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {wordsToLearn.map(v => (
                  <span key={v.id} className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-sm font-semibold text-gray-700">
                    {v.imageEmoji && <span>{v.imageEmoji}</span>}
                    {v.targetText}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-6 justify-center">
            <div className="flex flex-col items-center">
              <span className="text-2xl">⏱</span>
              <span className="text-sm font-bold text-gray-600">{lesson.estimatedMinutes} min</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl">⚡</span>
              <span className="text-sm font-bold text-yellow-500">{lesson.xpReward} XP</span>
            </div>
            {exercises.length > 0 && (
              <div className="flex flex-col items-center">
                <span className="text-2xl">🎯</span>
                <span className="text-sm font-bold text-gray-600">{exercises.length} tarefas</span>
              </div>
            )}
          </div>
        </div>

        <button
          onClick={() => setPhase('lesson')}
          className="btn-primary w-full max-w-sm mt-6"
        >
          Vamos começar! →
        </button>
      </div>
    );
  }

  // error_review phase: render the review exercises inline
  if (phase === 'error_review' && !exercise) {
    return null;
  }

  const totalProgress = phase === 'error_review'
    ? exercises.length + reviewIdx
    : current;
  const totalCount = phase === 'error_review'
    ? exercises.length + reviewQueue.length
    : exercises.length;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <ProgressBar current={totalProgress} total={totalCount} onClose={onExit} />

      {phase === 'error_review' && reviewIdx === 0 && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 text-center">
          <p className="text-amber-700 font-bold text-sm">📋 Revisão Rápida — pratique o que você errou</p>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        {exercise && renderExercise(exercise, handleAnswer, answered)}
      </div>

      {feedback.visible && (
        <FeedbackBanner
          correct={feedback.correct}
          correctAnswer={feedback.correctAnswer}
          nativeText={feedback.nativeText}
          onContinue={phase === 'error_review' ? advanceReview : advance}
        />
      )}

      {/* Phase Transition Overlay */}
      {phase === 'transition' && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center gap-6 px-6">
          <span className="text-6xl animate-bounce-in">🎯</span>
          <p className="text-3xl font-extrabold text-gray-800 text-center">Ótimo!</p>
          <p className="text-lg text-gray-500 text-center">Agora vamos praticar o que você aprendeu!</p>
          {wordsTaught.length > 0 && (
            <div className="w-full max-w-sm bg-gray-50 rounded-2xl p-4 flex flex-col gap-2">
              <p className="text-xs text-gray-400 uppercase tracking-wide font-bold text-center mb-1">Palavras vistas</p>
              {wordsTaught.map(v => (
                <div key={v.id} className="flex items-center justify-between">
                  <span className="font-semibold text-gray-800">{v.imageEmoji} {v.targetText}</span>
                  <span className="text-sm text-gray-400">{v.nativeText}</span>
                </div>
              ))}
            </div>
          )}
          <button onClick={dismissTransition} className="btn-primary w-full max-w-sm">
            Vamos lá! →
          </button>
        </div>
      )}
    </div>
  );
}

function renderExercise(
  exercise: GeneratedExercise,
  onAnswer: (correct: boolean, answer: string) => void,
  disabled: boolean
) {
  const props = { key: exercise.id, exercise, onAnswer, onCorrect: () => {}, onIncorrect: () => {}, disabled };
  switch (exercise.type) {
    case 'word_card': return <WordCard {...props} />;
    case 'sentence_read': return <SentenceRead {...props} />;
    case 'sentence_build': return <SentenceBuild {...props} />;
    case 'dialogue': return <Dialogue {...props} />;
    case 'listen_and_select': return <ListenAndSelect {...props} />;
    case 'multiple_choice': return <MultipleChoice {...props} />;
    case 'translate_to_target':
    case 'translate_to_native': return <TranslateText {...props} />;
    case 'speak_aloud': return <SpeakAloud {...props} />;
    case 'match_pairs': return <MatchPairs {...props} />;
    case 'fill_in_blank': return <FillInBlank {...props} />;
    default: return null;
  }
}
