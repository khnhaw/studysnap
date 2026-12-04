/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { MaterialIcon } from './components/MaterialIcon';
import { StudyProvider, useStudy } from './context/StudyContext';
import { HomeScreen } from './screens/HomeScreen';
import { LoginScreen } from './screens/LoginScreen';
import { QuizProgressScreen } from './screens/QuizProgressScreen';
import { StudyPathScreen } from './screens/StudyPathScreen';
import { SubjectDetailScreen } from './screens/SubjectDetailScreen';
import { SummaryScreen } from './screens/SummaryScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';

const StudySnapRouter: React.FC = () => {
  const { screen, authReady } = useStudy();

  if (!authReady) {
    return (
      <div className="min-h-screen w-full bg-light-primary-container flex flex-col items-center justify-center gap-gutter-md p-page-margin">
        <div className="inline-flex items-center gap-gutter-sm px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface">
          <span className="w-7 h-7 rounded-full bg-accent-orange text-on-accent-orange flex items-center justify-center">
            <MaterialIcon name="menu_book" className="text-label-lg" />
          </span>
          <span className="font-title text-title-md">StudySnap</span>
        </div>
        <span className="w-6 h-6 rounded-full border-2 border-light-on-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  switch (screen) {
    case 'login':
      return <LoginScreen />;
    case 'welcome':
      return <WelcomeScreen />;
    case 'home':
      return <HomeScreen />;
    case 'summary':
      return <SummaryScreen />;
    case 'quiz':
      return <QuizProgressScreen />;
    case 'subject-detail':
      return <SubjectDetailScreen />;
    case 'study-path':
      return <StudyPathScreen />;
    default:
      return <LoginScreen />;
  }
};

export default function App() {
  return (
    <ErrorBoundary>
      <StudyProvider>
        <StudySnapRouter />
      </StudyProvider>
    </ErrorBoundary>
  );
}
