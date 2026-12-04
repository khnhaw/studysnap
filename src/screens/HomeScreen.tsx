import React, { useState } from 'react';
import { BottomNav } from '../components/BottomNav';
import { MaterialIcon } from '../components/MaterialIcon';
import { useStudy } from '../context/StudyContext';
import { SubjectData } from '../data/curriculum';

export const HomeScreen: React.FC = () => {
  const {
    grade,
    user,
    signOutUser,
    navigate,
    orderedSelectedSubjects,
    getSubjectMastery,
  } = useStudy();
  const [avatarError, setAvatarError] = useState(false);

  const firstName = user?.displayName ? user.displayName.split(' ')[0] : '';

  const prioritySubject = orderedSelectedSubjects[0];
  const priorityMastery = getSubjectMastery(prioritySubject.id);

  const avgMastery = Math.round(
    orderedSelectedSubjects.reduce((sum, s) => sum + getSubjectMastery(s.id), 0) /
      orderedSelectedSubjects.length
  );

  const weakCount = orderedSelectedSubjects.filter(
    (s) => getSubjectMastery(s.id) < 75
  ).length;

  const getCardStyling = (subject: SubjectData) => {
    switch (subject.cardTheme) {
      case 'periwinkle':
        return {
          container: 'bg-light-surface-variant hover:bg-light-surface-container-lowest',
          iconWrap: 'bg-light-on-surface text-light-surface-container-lowest',
          arrowWrap: 'bg-light-surface-container-lowest text-light-on-surface',
        };
      case 'blush':
        return {
          container: 'bg-blush-container hover:bg-light-surface-container-lowest',
          iconWrap: 'bg-light-on-surface text-light-surface-container-lowest',
          arrowWrap: 'bg-light-surface-container-lowest text-light-on-surface',
        };
      default:
        return {
          container: 'bg-light-surface-container-lowest hover:bg-light-surface-container-low',
          iconWrap: 'bg-light-secondary text-light-on-secondary',
          arrowWrap: 'bg-light-surface-container-low text-light-on-surface',
        };
    }
  };

  const getStatusMeta = (mastery: number) => {
    if (mastery < 55) {
      return {
        label: 'ควรทบทวนก่อน',
        labelColor: 'text-light-tertiary',
        daysBg: 'bg-light-surface-container-lowest text-accent-orange',
      };
    }
    if (mastery < 80) {
      return {
        label: 'ทบทวนเพิ่มเติม',
        labelColor: 'text-on-warning-container',
        daysBg: 'bg-light-surface-container-lowest text-light-on-surface-variant',
      };
    }
    return {
      label: 'เข้าใจดีแล้ว',
      labelColor: 'text-light-secondary',
      daysBg: 'bg-light-secondary-container text-light-on-secondary-container',
    };
  };

  return (
    <div className="min-h-screen w-full bg-light-primary-container flex flex-col pb-28">
      <div className="w-full max-w-md lg:max-w-5xl mx-auto flex flex-col lg:px-8">
        {/* Top Pill Profile & Action Header */}
        <header className="px-page-margin lg:px-0 pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('welcome')}
            className="inline-flex items-center gap-gutter-sm px-3 py-1.5 min-h-[44px] rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer max-w-[220px]"
          >
            {user?.photoURL && !avatarError ? (
              <img
                src={user.photoURL}
                alt={firstName || 'โปรไฟล์ผู้ใช้'}
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="w-7 h-7 rounded-full object-cover shrink-0"
              />
            ) : (
              <span className="w-7 h-7 rounded-full bg-accent-orange text-on-accent-orange flex items-center justify-center shrink-0">
                <MaterialIcon name="school" className="text-label-lg" />
              </span>
            )}
            <span className="font-title text-title-md text-light-on-surface truncate">
              {firstName ? `สวัสดี ${firstName} • ${grade}` : `สวัสดี • ${grade}`}
            </span>
          </button>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => navigate('welcome')}
              aria-label="ตั้งค่าชั้นเรียนและวิชา"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <MaterialIcon name="tune" className="text-title-md" />
            </button>

            {user ? (
              <button
                type="button"
                onClick={() => void signOutUser()}
                aria-label="ออกจากระบบ"
                title="ออกจากระบบ"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-blush-container hover:text-on-blush-container transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <MaterialIcon name="logout" className="text-title-md" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('login')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-full bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-variant font-label text-label-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <MaterialIcon name="login" className="text-label-lg" />
                <span>เข้าสู่ระบบ</span>
              </button>
            )}
          </div>
        </header>

        <main className="px-page-margin lg:px-0 pt-gutter-sm flex flex-col lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start gap-gutter-lg">
          {/* Left Column: Countdown Hero + 3-Column Metrics */}
          <div className="flex flex-col gap-gutter-lg lg:col-span-5">
            {/* Vibrant Orange Exam Countdown Hero Card */}
            <section aria-labelledby="countdown-heading">
              <article className="rounded-lg bg-accent-orange text-on-accent-orange p-4 flex flex-col gap-gutter-md">
                <div className="flex items-start gap-gutter-md">
                  <div className="w-11 h-11 rounded-full bg-light-surface-container-lowest text-accent-orange flex items-center justify-center shrink-0">
                    <MaterialIcon name="auto_awesome" className="text-headline-md" />
                  </div>
                  <div className="flex flex-col gap-gutter-xs flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <h1
                        id="countdown-heading"
                        className="font-title text-title-md text-on-accent-orange"
                      >
                        แนะนำทบทวนวันนี้
                      </h1>
                      <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container-lowest text-accent-orange font-mono text-label-sm tabular-nums whitespace-nowrap shrink-0">
                        อีก {prioritySubject.daysUntilExam} วัน
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-on-accent-orange text-pretty">
                      สอบ{prioritySubject.name}ใกล้เข้ามาแล้ว ทบทวน “{prioritySubject.topicTitle}”
                      (คะแนน {priorityMastery}%) เป็นเรื่องแรก
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-start">
                  <button
                    type="button"
                    onClick={() => navigate('study-path', prioritySubject.id)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full bg-light-surface-container-lowest text-accent-orange hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
                  >
                    <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                      เริ่มเส้นทางทบทวน
                    </span>
                    <MaterialIcon name="arrow_forward" className="text-label-lg" />
                  </button>
                </div>
              </article>
            </section>

            {/* 3-Column Glanceable Metrics Row */}
            <section className="grid grid-cols-3 gap-gutter-sm" aria-label="ภาพรวมการเตรียมสอบ">
              <div className="rounded-lg bg-light-surface-container-lowest p-3 flex flex-col gap-gutter-xs border-b-4 border-accent-orange-bright">
                <div className="w-7 h-7 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center">
                  <MaterialIcon name="event" className="text-label-lg" />
                </div>
                <span className="font-mono text-headline-md tabular-nums text-light-on-surface">
                  {prioritySubject.daysUntilExam} วัน
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                  สอบ{prioritySubject.name}
                </span>
              </div>

              <div className="rounded-lg bg-light-surface-container-lowest p-3 flex flex-col gap-gutter-xs border-b-4 border-light-secondary">
                <div className="w-7 h-7 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                  <MaterialIcon name="check_circle" className="text-label-lg" />
                </div>
                <span className="font-mono text-headline-md tabular-nums text-light-on-surface">
                  {avgMastery}%
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                  พร้อมสอบรวม
                </span>
              </div>

              <div className="rounded-lg bg-light-surface-container-lowest p-3 flex flex-col gap-gutter-xs border-b-4 border-light-primary">
                <div className="w-7 h-7 rounded-full bg-blush-container text-on-blush-container flex items-center justify-center">
                  <MaterialIcon name="priority_high" className="text-label-lg" />
                </div>
                <span className="font-mono text-headline-md tabular-nums text-light-on-surface">
                  {weakCount} บท
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                  จุดอ่อนที่พบ
                </span>
              </div>
            </section>
          </div>

          {/* Right Column: Pastel Subject Cards ("แผนอ่านสอบของฉัน") */}
          <section className="flex flex-col gap-gutter-md lg:col-span-7" aria-labelledby="plan-heading">
            <div className="flex items-baseline justify-between gap-gutter-sm">
              <h2 id="plan-heading" className="font-headline text-headline-md text-light-on-primary">
                แผนอ่านสอบของฉัน
              </h2>
              <span className="font-label text-label-sm text-light-on-primary-container">
                เรียงตามจุดอ่อน
              </span>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md">
              {orderedSelectedSubjects.map((subject) => {
                const mastery = getSubjectMastery(subject.id);
                const styling = getCardStyling(subject);
                const status = getStatusMeta(mastery);

                return (
                  <button
                    key={subject.id}
                    type="button"
                    onClick={() => navigate('subject-detail', subject.id)}
                    className={`w-full text-left rounded-lg p-4 flex flex-col gap-gutter-sm transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-surface-container-lowest ${styling.container}`}
                  >
                    <div className="flex items-center justify-between gap-gutter-sm w-full">
                      <div className="flex items-center gap-gutter-sm">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${styling.iconWrap}`}
                        >
                          <MaterialIcon name={subject.icon} className="text-title-md" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-mono text-title-md tabular-nums text-light-on-surface">
                            {mastery}%
                          </span>
                          <span className={`font-label text-label-sm ${status.labelColor}`}>
                            {status.label}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 ${status.daysBg}`}
                      >
                        อีก {subject.daysUntilExam} วัน
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-gutter-sm pt-gutter-xs w-full">
                      <div className="flex flex-col min-w-0">
                        <h3 className="font-headline text-headline-md text-light-on-surface truncate">
                          {subject.name} — {subject.topicTitle}
                        </h3>
                        <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                          {subject.weakPointNote}
                        </span>
                      </div>
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${styling.arrowWrap}`}
                      >
                        <MaterialIcon name="north_east" className="text-title-md" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </main>
      </div>

      <BottomNav />
    </div>
  );
};
