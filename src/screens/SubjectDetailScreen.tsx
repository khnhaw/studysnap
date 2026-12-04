import React, { useState } from 'react';
import { BottomNav } from '../components/BottomNav';
import { MaterialIcon } from '../components/MaterialIcon';
import { useStudy } from '../context/StudyContext';
import { MASCOT_IMAGE_URL } from '../data/curriculum';

export const SubjectDetailScreen: React.FC = () => {
  const {
    grade,
    activeSubject,
    orderedSelectedSubjects,
    setActiveSubjectId,
    getCardsForSubject,
    addCustomCard,
    getSubjectMastery,
    markStepCompleted,
    navigate,
  } = useStudy();

  const [imgError, setImgError] = useState(false);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');

  const cards = getCardsForSubject(activeSubject.id);
  const mastery = getSubjectMastery(activeSubject.id);

  const handleCardToggle = (cardId: string) => {
    setExpandedCardId((prev) => (prev === cardId ? null : cardId));
    markStepCompleted(activeSubject.id, 'cards');
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSubtitle.trim()) return;
    addCustomCard(activeSubject.id, {
      title: newTitle.trim(),
      subtitle: newSubtitle.trim(),
      detail: `การ์ดทบทวนที่คุณบันทึกไว้สำหรับบท ${activeSubject.topicTitle}`,
    });
    setNewTitle('');
    setNewSubtitle('');
    setShowCreateForm(false);
  };

  return (
    <div className="min-h-screen w-full bg-light-primary-container flex flex-col pb-28">
      <div className="w-full max-w-md lg:max-w-5xl mx-auto flex flex-col p-page-margin lg:px-8 gap-gutter-lg">
        {/* Top Circular Nav Header */}
        <header className="pt-gutter-sm flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('home')}
            aria-label="กลับหน้าหลัก"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <MaterialIcon name="chevron_left" className="text-title-md" />
          </button>

          <h1 className="font-title text-title-md text-light-on-primary">
            {activeSubject.name} • {grade}
          </h1>

          <button
            type="button"
            onClick={() => navigate('study-path')}
            aria-label="ดูเส้นทางทบทวน"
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

        <main className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start gap-gutter-md">
          {/* Mascot + White Progress Pill */}
          <section
            className="flex flex-col items-center gap-gutter-sm lg:col-span-5 lg:sticky lg:top-8"
            aria-label="ความคืบหน้ารายวิชา"
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-light-surface-variant bg-light-primary-container flex items-center justify-center">
              {!imgError ? (
                <img
                  src={MASCOT_IMAGE_URL}
                  alt="มาสคอต StudySnap กำลังอ่านหนังสือ"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-light-surface-variant flex flex-col items-center justify-center text-light-primary">
                  <MaterialIcon name={activeSubject.icon} className="text-display-lg" />
                </div>
              )}
            </div>

            <div className="w-full rounded-lg bg-light-surface-container-lowest p-4 flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-title text-title-md text-light-on-surface">
                  ความคืบหน้า{activeSubject.topicTitle}
                </span>
                <span className="font-mono text-title-md tabular-nums text-light-primary">
                  {mastery}%
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
                <div
                  className="h-full bg-accent-orange-bright rounded-full transition-all duration-300"
                  style={{ width: `${mastery}%` }}
                />
              </div>
            </div>
          </section>

          {/* Main White Revision Cards Container */}
          <section
            className="rounded-lg bg-light-surface-container-lowest p-5 flex flex-col items-center text-center gap-gutter-md lg:col-span-7"
            aria-labelledby="cards-heading"
          >
            <div className="w-14 h-14 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center">
              <MaterialIcon name="style" className="text-headline-lg" />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <h2 id="cards-heading" className="font-headline text-headline-md text-light-on-surface">
                การ์ดทบทวน (Revision Cards)
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                สรุปสูตรและคำศัพท์สำคัญเป็นใบเล็กๆ เพื่อทบทวนไวก่อนเข้าห้องสอบ
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowCreateForm((v) => !v)}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-md border-2 border-dashed border-accent-orange-bright bg-light-surface-container-lowest text-accent-orange hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <MaterialIcon name={showCreateForm ? 'close' : 'add'} className="text-title-md" />
              <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                {showCreateForm ? 'ปิดฟอร์มสร้างการ์ด' : 'สร้างการ์ดทบทวนใหม่'}
              </span>
            </button>

            {/* Create Custom Card Form */}
            {showCreateForm && (
              <form
                onSubmit={handleCreateSubmit}
                className="w-full rounded-md bg-light-surface-container-low p-4 flex flex-col gap-gutter-sm text-left border border-light-outline-variant"
              >
                <div className="flex flex-col gap-1">
                  <label htmlFor="card-title-input" className="font-label text-label-sm text-light-on-surface">
                    หัวข้อ / ชื่อสูตร
                  </label>
                  <input
                    id="card-title-input"
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder={`เช่น ข้อควรระวังเรื่อง${activeSubject.topicTitle}`}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="card-sub-input" className="font-label text-label-sm text-light-on-surface">
                    ข้อความสรุป / สูตรสั้นๆ
                  </label>
                  <input
                    id="card-sub-input"
                    type="text"
                    required
                    value={newSubtitle}
                    onChange={(e) => setNewSubtitle(e.target.value)}
                    placeholder="เช่น เปลี่ยนอุณหภูมิ → ค่า K เปลี่ยนตาม"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full min-h-[40px] rounded-full bg-accent-orange text-on-accent-orange font-label text-label-lg hover:bg-light-tertiary-container transition-colors cursor-pointer"
                >
                  บันทึกการ์ดทบทวน
                </button>
              </form>
            )}

            {/* Quick Cards List */}
            <div className="w-full flex flex-col gap-gutter-sm pt-gutter-xs text-left">
              {cards.map((card) => {
                const isExpanded = expandedCardId === card.id;
                const bgClass =
                  card.variant === 'periwinkle'
                    ? 'bg-light-surface-variant'
                    : 'bg-light-surface-container-low';

                return (
                  <div
                    key={card.id}
                    className={`w-full rounded-md ${bgClass} transition-colors duration-state-change ease-state-change overflow-hidden`}
                  >
                    <button
                      type="button"
                      onClick={() => handleCardToggle(card.id)}
                      aria-expanded={isExpanded}
                      className="w-full p-3.5 min-h-[56px] flex items-center justify-between gap-gutter-sm text-left hover:bg-light-surface-variant/80 transition-colors cursor-pointer"
                    >
                      <div className="flex flex-col min-w-0">
                        <span className="font-title text-title-md text-light-on-surface">
                          {card.title}
                        </span>
                        <span
                          className={`${
                            card.isMono ? 'font-mono text-light-primary' : 'font-body text-light-on-surface-variant'
                          } text-body-sm break-words`}
                        >
                          {card.subtitle}
                        </span>
                      </div>
                      <MaterialIcon
                        name={isExpanded ? 'expand_less' : 'chevron_right'}
                        className="text-light-on-surface-variant shrink-0"
                      />
                    </button>

                    {isExpanded && (
                      <div className="px-3.5 pb-3.5 pt-1 flex flex-col gap-2 border-t border-light-outline-variant/40">
                        <p className="font-body text-body-sm text-light-on-surface">
                          {card.detail}
                        </p>
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => navigate('summary')}
                            className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary hover:underline cursor-pointer"
                          >
                            <span>อ่านสรุปฉบับเต็ม</span>
                            <MaterialIcon name="arrow_forward" className="text-label-sm" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Blush Study Path Card */}
              <button
                type="button"
                onClick={() => navigate('study-path')}
                className="w-full rounded-md bg-blush-container p-3.5 min-h-[56px] flex items-center justify-between gap-gutter-sm text-left hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-light-on-surface">
                    ดูเส้นทางทบทวนทีละขั้น
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    4 ขั้นตอนสู่ความพร้อมสอบ{activeSubject.name}
                  </span>
                </div>
                <MaterialIcon name="route" className="text-light-on-surface shrink-0" />
              </button>
            </div>
          </section>
        </main>
      </div>

      <BottomNav />
    </div>
  );
};
