import React from 'react';
import { BottomNav } from '../components/BottomNav';
import { MaterialIcon } from '../components/MaterialIcon';
import { useStudy } from '../context/StudyContext';

export const StudyPathScreen: React.FC = () => {
  const {
    grade,
    activeSubject,
    orderedSelectedSubjects,
    setActiveSubjectId,
    getSubjectMastery,
    completedSteps,
    navigate,
  } = useStudy();

  const mastery = getSubjectMastery(activeSubject.id);
  const doneSet = new Set(completedSteps[activeSubject.id] || []);

  return (
    <div className="min-h-screen w-full bg-light-primary-container flex flex-col pb-28">
      <div className="w-full max-w-md lg:max-w-5xl mx-auto flex flex-col p-page-margin lg:px-8 gap-gutter-lg">
        {/* Top Circular Nav Header */}
        <header className="pt-gutter-sm flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('subject-detail')}
            aria-label="กลับหน้ารายวิชา"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <MaterialIcon name="chevron_left" className="text-title-md" />
          </button>

          <h1 className="font-title text-title-md text-light-on-primary">เส้นทางทบทวน</h1>

          <button
            type="button"
            onClick={() => navigate('home')}
            aria-label="กลับหน้าหลัก"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <MaterialIcon name="more_horiz" className="text-title-md" />
          </button>
        </header>

        {/* Subject Switcher Strip */}
        {orderedSelectedSubjects.length > 1 && (
          <div className="flex items-center gap-gutter-sm overflow-x-auto pb-1">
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

        <main className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start gap-gutter-lg">
          {/* Orange Study Sheet Banner Card */}
          <div className="flex flex-col gap-gutter-md lg:col-span-5 lg:sticky lg:top-8">
            <section
              className="rounded-lg bg-accent-orange text-on-accent-orange p-4 lg:p-5 flex flex-col gap-gutter-sm"
              aria-label="ข้อมูลบทเรียน"
            >
              <h2 className="font-headline text-headline-md text-on-accent-orange text-balance">
                ชีทสรุปฉบับเร่งรัด: {activeSubject.topicTitle}
              </h2>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="px-3 py-0.5 rounded-full bg-light-surface-container-lowest text-accent-orange font-label text-label-sm whitespace-nowrap shrink-0">
                  {activeSubject.name} {grade}
                </span>
                <span className="px-3 py-0.5 rounded-full bg-light-tertiary-container text-on-accent-orange font-label text-label-sm whitespace-nowrap shrink-0">
                  จุดอ่อน {mastery}%
                </span>
              </div>
              <div className="flex items-center gap-1.5 pt-gutter-xs text-on-accent-orange">
                <MaterialIcon name="calendar_today" className="text-label-lg" />
                <span className="font-label text-label-sm tabular-nums">
                  สอบกลางภาคในอีก {activeSubject.daysUntilExam} วัน
                </span>
              </div>
            </section>

            <div className="hidden lg:flex rounded-lg bg-light-surface-container-lowest p-4 flex-col gap-2">
              <span className="font-title text-title-md text-light-on-surface">
                วิธีใช้เส้นทางทบทวน
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                แตะที่แต่ละจุดตามลำดับเพื่ออ่านสรุป ทบทวนแฟลชการ์ด และทำแบบทดสอบ 5 ข้อจนพร้อมสอบ
              </p>
            </div>
          </div>

          {/* Winding Study Roadmap */}
          <section
            className="relative flex flex-col items-center py-4 gap-gutter-xl lg:col-span-7"
            aria-label="แผนที่การทบทวน"
          >
            {/* Decorative S-curve SVG Path behind nodes */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 360 520"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 210 35 C 290 85, 290 135, 130 165 C 40 185, 50 265, 195 290 C 310 310, 290 385, 135 415 C 60 430, 120 480, 235 495"
                stroke="#6760FD"
                strokeWidth="26"
                strokeLinecap="round"
                opacity="0.55"
              />
            </svg>

            {/* Step 1: Active Start Node */}
            <div className="relative z-10 w-full flex items-center justify-center pl-12">
              <button
                type="button"
                onClick={() => navigate('summary')}
                className="flex items-center gap-gutter-sm group cursor-pointer"
              >
                <span className="w-16 h-16 rounded-full bg-accent-orange text-on-accent-orange border-4 border-light-surface-container-lowest flex items-center justify-center group-hover:bg-light-tertiary-container transition-colors duration-state-change ease-state-change">
                  <MaterialIcon name="school" className="text-headline-lg" />
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest text-accent-orange font-label text-label-lg whitespace-nowrap shrink-0">
                  เริ่มตรงนี้
                </span>
              </button>
            </div>

            {/* Step 2: Summary Node (Left) */}
            <div className="relative z-10 w-full flex items-center justify-start pl-10">
              <button
                type="button"
                onClick={() => navigate('summary')}
                className="flex items-center gap-gutter-sm group cursor-pointer"
              >
                <span
                  className={`w-14 h-14 rounded-full border-4 flex items-center justify-center transition-colors duration-state-change ease-state-change ${
                    doneSet.has('summary')
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-surface-variant group-hover:bg-light-surface-variant'
                  }`}
                >
                  <MaterialIcon
                    name={doneSet.has('summary') ? 'check' : 'article'}
                    className="text-headline-md"
                  />
                </span>
                <span className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap shrink-0">
                  อ่านสรุป{activeSubject.topicTitle}
                </span>
              </button>
            </div>

            {/* Step 3: Flashcards Node (Right) */}
            <div className="relative z-10 w-full flex items-center justify-end pr-8">
              <button
                type="button"
                onClick={() => navigate('subject-detail')}
                className="flex items-center gap-gutter-sm group cursor-pointer"
              >
                <span className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap shrink-0">
                  ทบทวน Flashcards
                </span>
                <span
                  className={`w-14 h-14 rounded-full border-4 flex items-center justify-center transition-colors duration-state-change ease-state-change ${
                    doneSet.has('cards')
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-surface-variant group-hover:bg-light-surface-variant'
                  }`}
                >
                  <MaterialIcon
                    name={doneSet.has('cards') ? 'check' : 'style'}
                    className="text-headline-md"
                  />
                </span>
              </button>
            </div>

            {/* Step 4: Quick Quiz Node (Left) */}
            <div className="relative z-10 w-full flex items-center justify-start pl-12">
              <button
                type="button"
                onClick={() => navigate('quiz')}
                className="flex items-center gap-gutter-sm group cursor-pointer"
              >
                <span
                  className={`w-14 h-14 rounded-full border-4 flex items-center justify-center transition-colors duration-state-change ease-state-change ${
                    doneSet.has('quiz')
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-surface-variant group-hover:bg-light-surface-variant'
                  }`}
                >
                  <MaterialIcon
                    name={doneSet.has('quiz') ? 'check' : 'quiz'}
                    className="text-headline-md"
                  />
                </span>
                <span className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap shrink-0">
                  ทำ Quick Quiz 5 ข้อ
                </span>
              </button>
            </div>

            {/* Step 5: Exam Ready Node (Center-Right) */}
            <div className="relative z-10 w-full flex items-center justify-end pr-12">
              <button
                type="button"
                onClick={() => navigate('quiz')}
                className="flex items-center gap-gutter-sm group cursor-pointer"
              >
                <span className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap shrink-0">
                  พร้อมสอบ{activeSubject.topicTitle}
                </span>
                <span
                  className={`w-14 h-14 rounded-full border-4 flex items-center justify-center transition-colors duration-state-change ease-state-change ${
                    doneSet.has('ready')
                      ? 'bg-light-secondary text-light-on-secondary border-light-secondary-container'
                      : 'bg-light-surface-container-lowest text-light-secondary border-light-secondary-container group-hover:bg-light-secondary-container'
                  }`}
                >
                  <MaterialIcon name="emoji_events" className="text-headline-md" />
                </span>
              </button>
            </div>
          </section>
        </main>
      </div>

      <BottomNav />
    </div>
  );
};
