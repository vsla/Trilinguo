import { useState } from 'react';
import type { LanguageConfig, SubSection } from '../types/content';
import type { UserProgress } from '../types/progress';
import { LEVELS } from '../types/progress';

interface Props {
  language: LanguageConfig;
  progress: UserProgress;
  onStartLesson: (lessonId: string) => void;
}

const DAY_LABELS = ['1', '2', '3', '4'];
const DAY_TITLES = ['Intro', 'Reforço', 'Prática', 'Revisão'];

export function HomeScreen({ language, progress, onStartLesson }: Props) {
  const totalXP = progress.xpTotal;
  const streak = progress.streakDays;
  const level = LEVELS[Math.min(progress.level ?? 0, LEVELS.length - 1)];
  const nextLevel = LEVELS[Math.min((progress.level ?? 0) + 1, LEVELS.length - 1)];
  const xpForNext = nextLevel.minXP - level.minXP;
  const xpProgress = Math.max(0, totalXP - level.minXP);
  const levelPct = xpForNext > 0 ? Math.min(100, Math.round((xpProgress / xpForNext) * 100)) : 100;

  const allLessons = language.units.flatMap(u =>
    u.sections.flatMap(s => s.subsections.flatMap(ss => ss.days))
  );
  const completedCount = allLessons.filter(l => progress.lessons[l.id]?.completed).length;
  const totalLessons = allLessons.length;

  const firstSectionId = language.units[0]?.sections[0]?.id ?? '';
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({ [firstSectionId]: true });

  function toggleSection(sectionId: string) {
    setOpenSections(prev => ({ ...prev, [sectionId]: !prev[sectionId] }));
  }

  function isSectionLocked(unitIdx: number, sectionIdx: number): boolean {
    if (unitIdx === 0 && sectionIdx === 0) return false;
    if (sectionIdx === 0) {
      const prevUnit = language.units[unitIdx - 1];
      const firstSS = prevUnit?.sections[0]?.subsections[0];
      return !firstSS?.days.some(l => progress.lessons[l.id]?.completed);
    }
    const prevSection = language.units[unitIdx].sections[sectionIdx - 1];
    const firstDay = prevSection?.subsections[0]?.days[0];
    return !firstDay || !progress.lessons[firstDay.id]?.completed;
  }

  function isSubSectionLocked(_subsection: SubSection, ssIdx: number, sectionLocked: boolean, section: { subsections: SubSection[] }): boolean {
    if (sectionLocked) return true;
    if (ssIdx === 0) return false;
    const prevSS = section.subsections[ssIdx - 1];
    const firstDay = prevSS?.days[0];
    return !firstDay || !progress.lessons[firstDay.id]?.completed;
  }

  function isDayLocked(subsection: SubSection, dayIdx: number, ssLocked: boolean): boolean {
    if (ssLocked) return true;
    if (dayIdx === 0) return false;
    const prevDay = subsection.days[dayIdx - 1];
    return !prevDay || !progress.lessons[prevDay.id]?.completed;
  }

  function ssProgress(ss: SubSection): { completed: number; total: number } {
    const total = ss.days.length;
    const completed = ss.days.filter(d => progress.lessons[d.id]?.completed).length;
    return { completed, total };
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-3 sticky top-0 z-10">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🦉</span>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide font-bold">Aprendendo</p>
              <p className="text-lg font-extrabold text-gray-800">Italiano</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <span className="text-xl">🔥</span>
              <span className="font-bold text-orange-500">{streak}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xl">⚡</span>
              <span className="font-bold text-yellow-500">{totalXP}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Level bar */}
      <div className="bg-white border-b border-gray-100 px-4 pb-3">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-duo-blue">{level.name}</span>
            <span className="text-xs text-gray-400">{xpProgress}/{xpForNext} XP</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-duo-blue rounded-full transition-all duration-500"
              style={{ width: `${levelPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Overall progress card */}
      <div className="max-w-lg mx-auto px-4 pt-4 pb-2">
        <div className="bg-white rounded-2xl p-4 border border-gray-100 flex items-center gap-4">
          <div className="flex-1">
            <p className="text-sm text-gray-500 font-medium">Progresso total</p>
            <p className="text-2xl font-extrabold text-gray-800">
              {completedCount}
              <span className="text-gray-400 text-base font-normal"> / {totalLessons} dias</span>
            </p>
          </div>
          <div className="w-16 h-16 rounded-full bg-duo-green flex items-center justify-center">
            <span className="text-white font-extrabold text-sm">
              {totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0}%
            </span>
          </div>
        </div>
      </div>

      {/* Unit & Section list */}
      <div className="max-w-lg mx-auto px-4 py-4 flex flex-col gap-6 pb-24">
        {language.units.map((unit, unitIdx) => (
          <div key={unit.id} className="flex flex-col gap-2">
            {/* Unit header */}
            <div className="flex items-center gap-3 px-2">
              <span className="text-2xl">{unit.emoji}</span>
              <div>
                <p className="font-extrabold text-gray-800 text-lg">{unit.title}</p>
                <p className="text-gray-400 text-sm">{unit.description}</p>
              </div>
            </div>

            {unit.sections.map((section, sectionIdx) => {
              const sectionLocked = isSectionLocked(unitIdx, sectionIdx);
              const allSsDays = section.subsections.flatMap(ss => ss.days);
              const ssDone = allSsDays.filter(d => progress.lessons[d.id]?.completed).length;
              const ssTotal = allSsDays.length;
              const ssPct = ssTotal > 0 ? Math.round((ssDone / ssTotal) * 100) : 0;
              const isOpen = !!openSections[section.id];

              return (
                <div key={section.id} className={`rounded-2xl border-2 overflow-hidden
                  ${sectionLocked ? 'border-gray-200 bg-gray-50' : 'border-gray-200 bg-white'}`}>
                  {/* Section accordion header */}
                  <button
                    onClick={() => !sectionLocked && toggleSection(section.id)}
                    disabled={sectionLocked}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left"
                  >
                    <span className="text-2xl">{sectionLocked ? '🔒' : section.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`font-bold ${sectionLocked ? 'text-gray-400' : 'text-gray-800'}`}>
                        {section.title}
                      </p>
                      <p className={`text-xs truncate ${sectionLocked ? 'text-gray-300' : 'text-gray-400'}`}>
                        {section.description}
                      </p>
                      {!sectionLocked && (
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-duo-green rounded-full transition-all"
                              style={{ width: `${ssPct}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-400 flex-shrink-0">{ssDone}/{ssTotal} dias</span>
                        </div>
                      )}
                    </div>
                    {!sectionLocked && (
                      <span className="text-gray-400 text-lg flex-shrink-0">
                        {isOpen ? '▲' : '▼'}
                      </span>
                    )}
                  </button>

                  {/* SubSection list */}
                  {isOpen && !sectionLocked && (
                    <div className="border-t border-gray-100 flex flex-col gap-0">
                      {section.subsections.map((ss, ssIdx) => {
                        const ssLocked = isSubSectionLocked(ss, ssIdx, sectionLocked, section);
                        const { completed: ssDoneDays, total: ssTotalDays } = ssProgress(ss);
                        const ssDoneAll = ssDoneDays === ssTotalDays;

                        return (
                          <div key={ss.id} className={`border-b border-gray-50 last:border-b-0
                            ${ssLocked ? 'opacity-60' : ''}`}>
                            {/* SubSection header */}
                            <div className="flex items-center gap-3 px-4 pt-3 pb-1">
                              <span className="text-xl">{ssLocked ? '🔒' : ssDoneAll ? '✅' : ss.emoji}</span>
                              <div className="flex-1 min-w-0">
                                <p className={`font-semibold text-sm ${ssLocked ? 'text-gray-400' : 'text-gray-700'}`}>
                                  {ss.title}
                                </p>
                                <p className="text-xs text-gray-400 truncate">{ss.description}</p>
                              </div>
                              <span className="text-xs text-gray-400 flex-shrink-0">
                                {ssDoneDays}/{ssTotalDays} dias
                              </span>
                            </div>

                            {/* Day dots row */}
                            <div className="flex gap-2 px-4 pb-3 pt-1">
                              {ss.days.map((day, dayIdx) => {
                                const dayLocked = isDayLocked(ss, dayIdx, ssLocked);
                                const dp = progress.lessons[day.id];
                                const done = dp?.completed ?? false;
                                const bestScore = dp?.bestScore ?? 0;

                                return (
                                  <button
                                    key={day.id}
                                    onClick={() => !dayLocked && onStartLesson(day.id)}
                                    disabled={dayLocked}
                                    title={`Dia ${dayIdx + 1}: ${DAY_TITLES[dayIdx]}`}
                                    className={`flex-1 flex flex-col items-center gap-0.5 py-2 px-1 rounded-xl border-2 transition-all active:scale-95
                                      ${dayLocked
                                        ? 'border-gray-200 bg-gray-100 cursor-not-allowed'
                                        : done
                                          ? 'border-duo-green bg-green-50 hover:bg-green-100'
                                          : dayIdx === ssDoneDays
                                            ? 'border-duo-blue bg-blue-50 hover:bg-blue-100'
                                            : 'border-gray-200 bg-white hover:border-duo-blue'
                                      }`}
                                  >
                                    <span className="text-xs font-bold text-gray-500">
                                      {DAY_LABELS[dayIdx]}
                                    </span>
                                    <span className="text-base leading-none">
                                      {dayLocked ? '🔒' : done ? '✅' : '▶️'}
                                    </span>
                                    {done && bestScore > 0 && (
                                      <span className="text-[10px] font-semibold text-duo-green">{bestScore}%</span>
                                    )}
                                    {!done && !dayLocked && (
                                      <span className="text-[10px] text-gray-400">⚡{day.xpReward}</span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
