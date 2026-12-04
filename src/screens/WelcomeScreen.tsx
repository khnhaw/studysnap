import React from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { useStudy } from '../context/StudyContext';
import { GRADE_LEVELS, SUBJECTS, SubjectData } from '../data/curriculum';

export const WelcomeScreen: React.FC = () => {
  const {
    grade,
    setGrade,
    selectedSubjects,
    toggleSubject,
    navigate,
    user,
    signOutUser,
  } = useStudy();

  const getSubjectIconBg = (subject: SubjectData, isSelected: boolean) => {
    if (!isSelected) {
      return 'bg-light-surface-container-lowest text-light-on-surface-variant';
    }
    switch (subject.welcomeIconBg) {
      case 'primary':
        return 'bg-light-primary text-light-on-primary';
      case 'orange':
        return 'bg-accent-orange text-on-accent-orange';
      case 'secondary':
        return 'bg-light-secondary text-light-on-secondary';
      default:
        return 'bg-light-primary text-light-on-primary';
    }
  };

  const getSubjectCardBg = (subject: SubjectData, isSelected: boolean) => {
    if (!isSelected) {
      return 'bg-light-surface-container-low border border-light-outline-variant hover:bg-light-surface-variant';
    }
    return subject.welcomeSelectedBg === 'blush'
      ? 'bg-blush-container border border-transparent'
      : 'bg-light-surface-variant border border-transparent';
  };

  return (
    <div className="min-h-screen w-full bg-light-primary-container flex flex-col justify-between">
      <div className="w-full max-w-md lg:max-w-5xl mx-auto flex-1 flex flex-col justify-between p-page-margin lg:py-10 lg:px-8 gap-gutter-xl">
        <main className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start gap-gutter-lg pt-gutter-sm lg:pt-4">
          {/* Left Column on Desktop / Top Header on Mobile */}
          <header className="flex flex-col gap-gutter-md lg:col-span-5 lg:sticky lg:top-8">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface">
                <span className="w-6 h-6 rounded-full bg-accent-orange text-on-accent-orange flex items-center justify-center">
                  <MaterialIcon name="menu_book" className="text-label-lg" />
                </span>
                <span className="font-title text-title-md text-light-on-surface whitespace-nowrap shrink-0">
                  StudySnap
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap shrink-0">
                  ม.1 – ม.6
                </span>
                {user ? (
                  <button
                    type="button"
                    onClick={() => void signOutUser()}
                    aria-label="ออกจากระบบ"
                    title={user.email || 'ออกจากระบบ'}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-blush-container hover:text-on-blush-container transition-colors cursor-pointer"
                  >
                    <MaterialIcon name="logout" className="text-label-lg" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate('login')}
                    className="px-3 py-1.5 rounded-full bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-variant font-label text-label-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    เข้าสู่ระบบ
                  </button>
                )}
              </div>
            </div>

            {/* Orange Hero Intro Banner */}
            <div className="rounded-lg bg-accent-orange text-on-accent-orange p-4 lg:p-6 flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-accent-orange text-balance">
                สรุปไว พร้อมสอบ
              </h1>
              <p className="font-body text-body-sm lg:text-body-md text-on-accent-orange text-pretty">
                เลือกระดับชั้นและวิชาที่ต้องการ เพื่อจัดแผนอ่านสอบตามจุดอ่อน
              </p>
            </div>

            {/* Desktop helpful preview card */}
            <div className="hidden lg:flex rounded-lg bg-light-primary/50 border border-light-on-primary/15 p-5 flex-col gap-3 text-light-on-primary">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md">แผนการทบทวนที่เลือก</span>
                <span className="font-mono text-label-lg tabular-nums">
                  {grade} • {selectedSubjects.length} วิชา
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-primary/85">
                ระบบจะเรียงลำดับบทเรียนจากหัวข้อที่เสี่ยงออกสอบและจุดอ่อนของคุณ พร้อมชีทสรุป แฟลชการ์ด และแบบทดสอบ 5 ข้อ
              </p>
            </div>
          </header>

          {/* Right Column on Desktop / White Floating Card on Mobile */}
          <div className="flex flex-col gap-gutter-lg lg:col-span-7">
            <section
              className="rounded-lg bg-light-surface-container-lowest p-4 lg:p-6 flex flex-col gap-gutter-lg"
              aria-labelledby="grade-heading"
            >
              {/* Step 1: Grade Selector (ม.1 - ม.6) */}
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <h2 id="grade-heading" className="font-title text-title-md text-light-on-surface">
                    1. เลือกระดับชั้น
                  </h2>
                  <span className="font-label text-label-sm text-light-primary">
                    เลือกแล้ว: {grade}
                  </span>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-gutter-sm">
                  {GRADE_LEVELS.map((level) => {
                    const isSelected = grade === level;
                    return (
                      <button
                        key={level}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setGrade(level)}
                        className={`flex items-center justify-center min-h-[44px] py-2 px-3 rounded-full border transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                          isSelected
                            ? 'bg-light-primary text-light-on-primary border-light-primary'
                            : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-variant'
                        }`}
                      >
                        <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                          {level}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Subject Picker */}
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <h2 className="font-title text-title-md text-light-on-surface">
                    2. เลือกวิชาที่เรียน
                  </h2>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    เลือกได้หลายวิชา
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-gutter-sm">
                  {SUBJECTS.map((subject) => {
                    const isSelected = selectedSubjects.includes(subject.id);
                    return (
                      <button
                        key={subject.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleSubject(subject.id)}
                        className={`w-full rounded-lg p-3.5 flex items-center justify-between gap-gutter-md text-left transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${getSubjectCardBg(
                          subject,
                          isSelected
                        )}`}
                      >
                        <div className="flex items-center gap-gutter-md min-w-0">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${getSubjectIconBg(
                              subject,
                              isSelected
                            )}`}
                          >
                            <MaterialIcon name={subject.icon} className="text-title-md" />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="font-title text-title-md text-light-on-surface">
                              {subject.name}
                            </span>
                            <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                              {subject.welcomeSubtitle}
                            </span>
                          </div>
                        </div>
                        <MaterialIcon
                          name={isSelected ? 'check_circle' : 'radio_button_unchecked'}
                          filled={isSelected}
                          className={`shrink-0 ${
                            isSelected ? 'text-light-primary' : 'text-light-outline'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Primary Orange Pill CTA Footer */}
            <footer className="flex flex-col gap-gutter-sm pb-gutter-sm">
              <button
                type="button"
                onClick={() => navigate('home', selectedSubjects[0])}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-accent-orange text-on-accent-orange hover:bg-light-tertiary-container active:scale-[0.99] transition-all duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-surface-container-lowest cursor-pointer"
              >
                <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                  เริ่มทบทวนตามแผนของฉัน
                </span>
                <MaterialIcon name="arrow_forward" className="text-title-md" />
              </button>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
};
