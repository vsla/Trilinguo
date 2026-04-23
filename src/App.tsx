import { useState } from 'react';
import { getLanguage } from './data/languages';
import { useProgress } from './hooks/useProgress';
import type { LessonCompleteResult } from './hooks/useProgress';
import { HomeScreen } from './screens/HomeScreen';
import { LessonScreen } from './screens/LessonScreen';
import { ResultScreen } from './screens/ResultScreen';
import type { Lesson, Unit, VocabItem } from './types/content';

type Screen = 'home' | 'lesson' | 'result';

export default function App() {
  const language = getLanguage('it');
  const { progress, completedLesson } = useProgress();

  const [screen, setScreen] = useState<Screen>('home');
  const [activeLesson, setActiveLesson] = useState<{
    lesson: Lesson;
    unit: Unit;
    allSubSectionVocab: VocabItem[];
  } | null>(null);
  const [lastResult, setLastResult] = useState<{
    score: number;
    mistakeIds: string[];
    completeResult: LessonCompleteResult;
  } | null>(null);

  function startLesson(lessonId: string) {
    for (const unit of language.units) {
      for (const section of unit.sections) {
        for (const subsection of section.subsections) {
          const lesson = subsection.days.find(d => d.id === lessonId);
          if (lesson) {
            const allSubSectionVocab = subsection.days.flatMap(d => d.vocabItems);
            setActiveLesson({ lesson, unit, allSubSectionVocab });
            setScreen('lesson');
            return;
          }
        }
      }
    }
  }

  function handleLessonComplete(score: number, mistakeIds: string[]) {
    if (!activeLesson) return;
    const completeResult = completedLesson(activeLesson.lesson, score, mistakeIds);
    setLastResult({ score, mistakeIds, completeResult });
    setScreen('result');
  }

  function handleRetry() {
    if (!activeLesson) return;
    setScreen('lesson');
  }

  if (screen === 'lesson' && activeLesson) {
    return (
      <LessonScreen
        lesson={activeLesson.lesson}
        unit={activeLesson.unit}
        allSubSectionVocab={activeLesson.allSubSectionVocab}
        onComplete={handleLessonComplete}
        onExit={() => setScreen('home')}
      />
    );
  }

  if (screen === 'result' && activeLesson && lastResult) {
    return (
      <ResultScreen
        lesson={activeLesson.lesson}
        score={lastResult.score}
        mistakeIds={lastResult.mistakeIds}
        progress={progress}
        completeResult={lastResult.completeResult}
        onContinue={() => setScreen('home')}
        onRetry={handleRetry}
      />
    );
  }

  return (
    <HomeScreen
      language={language}
      progress={progress}
      onStartLesson={startLesson}
    />
  );
}
