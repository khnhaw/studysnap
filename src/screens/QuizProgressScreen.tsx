import React, { useEffect, useState } from 'react';
import { BottomNav } from '../components/BottomNav';
import { MaterialIcon } from '../components/MaterialIcon';
import { useStudy } from '../context/StudyContext';

export const QuizProgressScreen: React.FC = () => {
  const {
    activeSubject,
    orderedSelectedSubjects,
    setActiveSubjectId,
    quizAnswers,
    answerQuizQuestion,
    resetSubjectQuiz,
    getQuizStats,
    navigate,
  } = useStudy();

  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    setCurrentIdx(0);
  }, [activeSubject.id]);

  const questions = activeSubject.quiz;
  const currentQ = questions[currentIdx] || questions[0];
  const subjectAnswers = quizAnswers[activeSubject.id] || {};
  const selectedOptionId = subjectAnswers[currentQ.id];
  const isAnswered = Boolean(selectedOptionId);
  const stats = getQuizStats(activeSubject.id);

  const selectedOpt = currentQ.options.find((o) => o.id === selectedOptionId);
  const isUserCorrect = Boolean(selectedOpt?.isCorrect);

  const getWeaknessBadge = (pct: number) => {
    if (pct < 60) {
      return {
        label: 'ควรทบทวนก่อน',
        cls: 'bg-blush-container text-on-blush-container',
      };
    }
    if (pct < 80) {
      return {
        label: 'ทบทวนเพิ่มเติม',
        cls: 'bg-warning-container text-on-warning-container',
      };
    }
    return {
      label: 'พร้อมสอบแล้ว',
      cls: 'bg-light-secondary-container text-light-on-secondary-container',
    };
  };

  const badge = getWeaknessBadge(stats.scorePct);

  return (
    <div className="min-h-screen w-full bg-light-primary-container flex flex-col pb-28">
      <div className="w-full max-w-md lg:max-w-5xl mx-auto flex flex-col lg:px-8">
        {/* Top Circular Nav Header */}
        <header className="px-page-margin lg:px-0 pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm px-3 py-1.5 min-h-[44px] rounded-full bg-light-surface-container-lowest text-light-on-surface">
            <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
              <MaterialIcon name="quiz" className="text-label-lg" />
            </span>
            <span className="font-title text-title-md text-light-on-surface whitespace-nowrap shrink-0">
              Quick Quiz • {activeSubject.name}
            </span>
          </div>

          <div className="px-3.5 py-1.5 min-h-[40px] flex items-center rounded-full bg-light-surface-container-lowest text-light-on-surface">
            <span className="font-mono text-label-lg tabular-nums text-light-primary whitespace-nowrap shrink-0">
              ข้อ {currentIdx + 1}/{questions.length}
            </span>
          </div>
        </header>

        {/* Subject Switcher Strip */}
        {orderedSelectedSubjects.length > 1 && (
          <div className="px-page-margin lg:px-0 pb-gutter-sm flex items-center gap-gutter-sm overflow-x-auto">
            {orderedSelectedSubjects.map((sub) => {
              const active = sub.id === activeSubject.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setActiveSubjectId(sub.id)}
                  className={`px-3.5 py-1.5 min-h-[36px] rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change cursor-pointer ${
                    active
                      ? 'bg-light-surface-container-lowest text-light-primary'
                      : 'bg-light-primary/60 text-light-on-primary hover:bg-light-primary'
                  }`}
                >
                  {sub.name}
                </button>
              );
            })}
          </div>
        )}

        <main className="px-page-margin lg:px-0 pt-gutter-sm flex flex-col lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start gap-gutter-lg">
          {/* Active Question White Floating Card */}
          <section className="lg:col-span-7" aria-labelledby="quiz-question">
            <article className="rounded-lg bg-light-surface-container-lowest p-4 lg:p-5 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  หัวข้อ: {activeSubject.topicTitle}
                </span>
                <span className="px-3 py-0.5 rounded-full bg-blush-container text-on-blush-container font-label text-label-sm whitespace-nowrap shrink-0">
                  {currentQ.tag}
                </span>
              </div>

              <h1 id="quiz-question" className="font-title text-title-md text-light-on-surface text-pretty">
                {currentQ.question}
              </h1>

              <div className="grid grid-cols-1 gap-gutter-sm">
                {currentQ.options.map((opt) => {
                  const isThisSelected = selectedOptionId === opt.id;
                  const showAsCorrect = isAnswered && opt.isCorrect;
                  const showAsWrong = isAnswered && isThisSelected && !opt.isCorrect;

                  let optStyle =
                    'bg-light-surface-container-low border-light-outline-variant hover:bg-light-surface-variant text-light-on-surface';
                  if (showAsCorrect) {
                    optStyle =
                      'bg-light-secondary-container border-light-secondary text-light-on-secondary-container';
                  } else if (showAsWrong) {
                    optStyle =
                      'bg-light-error-container border-light-error text-light-on-error-container';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => answerQuizQuestion(activeSubject.id, currentQ.id, opt.id)}
                      className={`w-full text-left p-3 min-h-[48px] rounded-md border flex items-center justify-between gap-gutter-sm transition-colors duration-state-change ease-state-change cursor-pointer ${optStyle}`}
                    >
                      <span className="font-body text-body-md">{opt.label}</span>
                      {showAsCorrect && (
                        <MaterialIcon
                          name="check_circle"
                          filled
                          className="text-light-secondary shrink-0"
                        />
                      )}
                      {showAsWrong && (
                        <MaterialIcon
                          name="cancel"
                          filled
                          className="text-light-error shrink-0"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Explanation Box */}
              {isAnswered && (
                <div className="p-3.5 rounded-md bg-light-surface-variant flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-1.5 text-light-primary">
                    <MaterialIcon name="lightbulb" className="text-label-lg" />
                    <span className="font-label text-label-lg">
                      {isUserCorrect ? 'เฉลยและคำอธิบาย — ตอบถูก!' : 'เฉลยและคำอธิบาย'}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface text-pretty">
                    {currentQ.explanation.includes(currentQ.highlightTerm) ? (
                      <>
                        {currentQ.explanation.split(currentQ.highlightTerm)[0]}
                        <strong className="text-light-on-surface">{currentQ.highlightTerm}</strong>
                        {currentQ.explanation.split(currentQ.highlightTerm)[1]}
                      </>
                    ) : (
                      currentQ.explanation
                    )}
                  </p>
                </div>
              )}

              {/* Question Step Navigator */}
              <div className="pt-gutter-xs flex items-center justify-between gap-gutter-sm border-t border-light-surface-container">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 px-3 py-2 min-h-[40px] rounded-full bg-light-surface-container-low text-light-on-surface disabled:opacity-40 hover:bg-light-surface-variant transition-colors cursor-pointer disabled:cursor-default"
                >
                  <MaterialIcon name="chevron_left" className="text-label-lg" />
                  <span className="font-label text-label-sm whitespace-nowrap shrink-0">ก่อนหน้า</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {questions.map((q, idx) => {
                    const ans = subjectAnswers[q.id];
                    const correct = q.options.find((o) => o.id === ans)?.isCorrect;
                    const isCurrent = idx === currentIdx;
                    let dotCls = 'bg-light-surface-container text-light-on-surface-variant';
                    if (isCurrent) {
                      dotCls = 'bg-light-primary text-light-on-primary';
                    } else if (ans && correct) {
                      dotCls = 'bg-light-secondary-container text-light-on-secondary-container';
                    } else if (ans && !correct) {
                      dotCls = 'bg-light-error-container text-light-on-error-container';
                    }
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        aria-label={`ข้อที่ ${idx + 1}`}
                        className={`w-8 h-8 rounded-full font-mono text-label-sm tabular-nums flex items-center justify-center transition-colors cursor-pointer ${dotCls}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                {currentIdx < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                    className="inline-flex items-center gap-1 px-3 py-2 min-h-[40px] rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    <span className="font-label text-label-sm whitespace-nowrap shrink-0">ถัดไป</span>
                    <MaterialIcon name="chevron_right" className="text-label-lg" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      resetSubjectQuiz(activeSubject.id);
                      setCurrentIdx(0);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 min-h-[40px] rounded-full bg-accent-orange text-on-accent-orange hover:bg-light-tertiary-container transition-colors cursor-pointer"
                  >
                    <MaterialIcon name="refresh" className="text-label-lg" />
                    <span className="font-label text-label-sm whitespace-nowrap shrink-0">ทำใหม่</span>
                  </button>
                )}
              </div>
            </article>
          </section>

          {/* Progress & Weak Point Review Card */}
          <section className="flex flex-col gap-gutter-sm lg:col-span-5" aria-labelledby="progress-heading">
            <h2 id="progress-heading" className="font-headline text-headline-md text-light-on-primary">
              สรุปคะแนนและจุดอ่อน
            </h2>
            <article className="rounded-lg bg-light-surface-container-lowest p-4 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    คะแนนเฉลี่ย{activeSubject.topicTitle}
                  </span>
                  <span className="font-mono text-headline-lg tabular-nums text-accent-orange">
                    {stats.scorePct}%{' '}
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      ({stats.correct}/{stats.total} ข้อ)
                    </span>
                  </span>
                </div>
                <span className={`px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 ${badge.cls}`}>
                  {badge.label}
                </span>
              </div>

              <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
                <div
                  className="h-full bg-accent-orange-bright rounded-full transition-all duration-300"
                  style={{ width: `${stats.scorePct}%` }}
                />
              </div>

              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                {activeSubject.weakTopicDetail}
              </p>

              <footer className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => navigate('summary')}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-accent-orange text-on-accent-orange hover:bg-light-tertiary-container transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <MaterialIcon name="menu_book" className="text-title-md" />
                  <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                    ย้อนกลับไปอ่านสรุป
                  </span>
                </button>
              </footer>
            </article>
          </section>
        </main>
      </div>

      <BottomNav />
    </div>
  );
};
