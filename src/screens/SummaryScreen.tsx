import React from 'react';
import { BottomNav } from '../components/BottomNav';
import { MaterialIcon } from '../components/MaterialIcon';
import { useStudy } from '../context/StudyContext';

export const SummaryScreen: React.FC = () => {
  const {
    grade,
    activeSubject,
    orderedSelectedSubjects,
    setActiveSubjectId,
    navigate,
    savedSummaries,
    toggleSaveSummary,
    getSubjectMastery,
    markStepCompleted,
  } = useStudy();

  const isSaved = savedSummaries.includes(activeSubject.id);
  const mastery = getSubjectMastery(activeSubject.id);

  React.useEffect(() => {
    markStepCompleted(activeSubject.id, 'summary');
  }, [activeSubject.id]);

  return (
    <div className="min-h-screen w-full bg-light-primary-container flex flex-col justify-between pb-28">
      <div className="w-full max-w-md lg:max-w-5xl mx-auto flex flex-col lg:px-8">
        {/* Top Circular Nav Header */}
        <header className="sticky top-0 z-20 px-page-margin lg:px-0 pt-gutter-lg pb-gutter-sm bg-light-primary-container flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('study-path')}
            aria-label="กลับเส้นทางทบทวน"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <MaterialIcon name="chevron_left" className="text-title-md" />
          </button>

          <span className="font-title text-title-md text-light-on-primary">สรุปบทเรียน</span>

          <button
            type="button"
            onClick={() => toggleSaveSummary(activeSubject.id)}
            aria-label="บันทึกเนื้อหา"
            aria-pressed={isSaved}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <MaterialIcon
              name={isSaved ? 'bookmark' : 'bookmark_border'}
              filled={isSaved}
              className={`text-title-md ${isSaved ? 'text-accent-orange' : ''}`}
            />
          </button>
        </header>

        {/* Subject Switcher Strip (if multiple selected) */}
        {orderedSelectedSubjects.length > 1 && (
          <div className="px-page-margin lg:px-0 pb-gutter-sm flex items-center gap-gutter-sm overflow-x-auto no-scrollbar">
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
          {/* Left Column on Desktop: Topic Header + Progress + Actions */}
          <div className="flex flex-col gap-gutter-lg lg:col-span-5 lg:sticky lg:top-20">
            {/* Orange Topic Header Card */}
            <section className="rounded-lg bg-accent-orange text-on-accent-orange p-4 flex flex-col gap-gutter-sm">
              <h1 className="font-headline text-headline-md text-on-accent-orange text-balance">
                {activeSubject.topicTitle} ({activeSubject.topicEnglish})
              </h1>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="px-3 py-0.5 rounded-full bg-light-surface-container-lowest text-accent-orange font-label text-label-sm whitespace-nowrap shrink-0">
                  {activeSubject.name} • {grade}
                </span>
                <span className="px-3 py-0.5 rounded-full bg-light-tertiary-container text-on-accent-orange font-label text-label-sm whitespace-nowrap shrink-0">
                  เหลือเวลาสอบ {activeSubject.daysUntilExam} วัน
                </span>
              </div>
            </section>

            {/* White Progress Bar Pill */}
            <section className="rounded-lg bg-light-surface-container-lowest p-3.5 flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  ความเข้าใจหัวข้อนี้
                </span>
                <span className="font-mono text-label-lg tabular-nums text-light-primary">
                  {mastery}%
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
                <div
                  className="h-full bg-accent-orange-bright rounded-full transition-all duration-300"
                  style={{ width: `${mastery}%` }}
                />
              </div>
            </section>

            {/* Desktop Inline Action Row */}
            <div className="hidden lg:flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => toggleSaveSummary(activeSubject.id)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[44px] rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-variant shrink-0 transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <MaterialIcon
                  name={isSaved ? 'bookmark' : 'bookmark_border'}
                  filled={isSaved}
                  className={`text-title-md ${isSaved ? 'text-accent-orange' : ''}`}
                />
                <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                  {isSaved ? 'บันทึกแล้ว' : 'บันทึก'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate('quiz')}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-accent-orange text-on-accent-orange hover:bg-light-tertiary-container transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <MaterialIcon name="quiz" className="text-title-md" />
                <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                  ทำแบบทดสอบเรื่องนี้
                </span>
              </button>
            </div>
          </div>

          {/* Right Column on Desktop: White Content Cards */}
          <div className="flex flex-col gap-gutter-lg lg:col-span-7">
            <section className="flex flex-col gap-gutter-md">
              {/* Card 1: Core Concept */}
              <article className="rounded-lg bg-light-surface-container-lowest p-4 flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-title text-title-md text-light-on-surface">
                    {activeSubject.summary.conceptTitle}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm whitespace-nowrap shrink-0">
                    {activeSubject.summary.conceptBadge}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {activeSubject.summary.conceptBody}
                </p>
              </article>

              {/* Card 2: Formula Box */}
              <article className="rounded-lg bg-light-surface-container-lowest p-4 flex flex-col gap-gutter-sm">
                <h2 className="font-title text-title-md text-light-on-surface">
                  {activeSubject.summary.formulaTitle}
                </h2>
                <div className="p-3 rounded-md bg-light-surface-variant flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {activeSubject.summary.formulaCaption}
                  </span>
                  <code className="font-mono text-mono-md text-light-primary break-words">
                    {activeSubject.summary.formulaCode}
                  </code>
                </div>
                <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
                  {activeSubject.summary.formulaBullets.map((b, idx) => (
                    <li key={idx}>
                      •{' '}
                      {b.boldPart && b.text.includes(b.boldPart) ? (
                        <>
                          {b.text.split(b.boldPart)[0]}
                          <strong className="text-light-on-surface">{b.boldPart}</strong>
                          {b.text.split(b.boldPart)[1]}
                        </>
                      ) : (
                        b.text
                      )}
                    </li>
                  ))}
                </ul>
              </article>

              {/* Card 3: Key Terms */}
              <article className="rounded-lg bg-light-surface-container-lowest p-4 flex flex-col gap-gutter-sm">
                <h2 className="font-title text-title-md text-light-on-surface">
                  {activeSubject.summary.termsTitle}
                </h2>
                <div className="flex flex-col gap-gutter-sm">
                  {activeSubject.summary.terms.map((term, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-md flex flex-col gap-gutter-xs ${
                        term.highlight ? 'bg-blush-container' : 'bg-light-surface-container-low'
                      }`}
                    >
                      <span className="font-title text-title-md text-light-on-surface">
                        {term.title}
                      </span>
                      <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                        {term.description}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </section>

            {/* Mobile Inline Action Row */}
            <div className="flex lg:hidden items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => toggleSaveSummary(activeSubject.id)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[44px] rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-variant shrink-0 transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <MaterialIcon
                  name={isSaved ? 'bookmark' : 'bookmark_border'}
                  filled={isSaved}
                  className={`text-title-md ${isSaved ? 'text-accent-orange' : ''}`}
                />
                <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                  {isSaved ? 'บันทึกแล้ว' : 'บันทึก'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate('quiz')}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-accent-orange text-on-accent-orange hover:bg-light-tertiary-container transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <MaterialIcon name="quiz" className="text-title-md" />
                <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                  ทำแบบทดสอบเรื่องนี้
                </span>
              </button>
            </div>
          </div>
        </main>
      </div>

      <BottomNav />
    </div>
  );
};
