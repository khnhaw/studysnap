import React from 'react';
import { ScreenId, useStudy } from '../context/StudyContext';
import { MaterialIcon } from './MaterialIcon';

export const BottomNav: React.FC = () => {
  const { screen, navigate } = useStudy();

  const navItems: {
    id: ScreenId;
    label: string;
    icon: string;
    isCenter?: boolean;
  }[] = [
    { id: 'home', label: 'หน้าหลัก', icon: 'home' },
    { id: 'study-path', label: 'เส้นทาง', icon: 'route' },
    { id: 'summary', label: 'สรุปบทเรียน', icon: 'article', isCenter: true },
    { id: 'subject-detail', label: 'การ์ด', icon: 'style' },
    { id: 'quiz', label: 'ข้อสอบ', icon: 'quiz' },
  ];

  return (
    <nav
      aria-label="เมนูหลัก"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-3 py-1.5 grid grid-cols-5 items-center gap-gutter-xs z-30 shadow-lg shadow-light-primary/20"
    >
      {navItems.map((item) => {
        const isActive = screen === item.id;

        if (item.isCenter) {
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={item.label}
              className="flex flex-col items-center justify-center min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-full"
            >
              <span
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-transform duration-state-change ease-state-change active:scale-95 ${
                  isActive
                    ? 'bg-accent-orange-bright text-on-accent-orange ring-2 ring-light-primary/25'
                    : 'bg-accent-orange text-on-accent-orange hover:bg-light-tertiary-container'
                }`}
              >
                <MaterialIcon name={item.icon} filled={isActive} className="text-headline-md" />
              </span>
            </button>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => navigate(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 min-h-[44px] rounded-full transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
              isActive
                ? 'text-accent-orange'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <MaterialIcon name={item.icon} filled={isActive} className="text-title-md" />
            <span className="font-label text-label-sm whitespace-nowrap shrink-0">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
