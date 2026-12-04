import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  GradeLevel,
  RevisionCard,
  SUBJECTS,
  SubjectData,
  SubjectId,
} from '../data/curriculum';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../lib/firebase';

export type ScreenId =
  | 'login'
  | 'welcome'
  | 'home'
  | 'summary'
  | 'quiz'
  | 'subject-detail'
  | 'study-path';

export interface QuizAnswerState {
  [questionId: string]: string;
}

interface StudyPersistedState {
  grade: GradeLevel;
  selectedSubjects: SubjectId[];
  activeSubjectId: SubjectId;
  savedSummaries: SubjectId[];
  customCards: Record<SubjectId, RevisionCard[]>;
  quizAnswers: Record<SubjectId, QuizAnswerState>;
  completedSteps: Record<SubjectId, string[]>;
}

const STORAGE_KEY = 'studysnap_state_v1';

const DEFAULT_STATE: StudyPersistedState = {
  grade: 'ม.5',
  selectedSubjects: ['chemistry', 'math', 'biology'],
  activeSubjectId: 'chemistry',
  savedSummaries: [],
  customCards: {
    chemistry: [],
    math: [],
    biology: [],
    english: [],
  },
  quizAnswers: {
    chemistry: {},
    math: {},
    biology: {},
    english: {},
  },
  completedSteps: {
    chemistry: [],
    math: [],
    biology: [],
    english: [],
  },
};

function loadInitialState(): StudyPersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyPersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      customCards: { ...DEFAULT_STATE.customCards, ...(parsed.customCards || {}) },
      quizAnswers: { ...DEFAULT_STATE.quizAnswers, ...(parsed.quizAnswers || {}) },
      completedSteps: { ...DEFAULT_STATE.completedSteps, ...(parsed.completedSteps || {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface StudyContextValue {
  screen: ScreenId;
  navigate: (screen: ScreenId, subjectId?: SubjectId) => void;
  user: User | null;
  authReady: boolean;
  authLoading: boolean;
  authError: string | null;
  isGuest: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  continueAsGuest: () => void;
  grade: GradeLevel;
  setGrade: (grade: GradeLevel) => void;
  selectedSubjects: SubjectId[];
  toggleSubject: (id: SubjectId) => void;
  activeSubjectId: SubjectId;
  setActiveSubjectId: (id: SubjectId) => void;
  activeSubject: SubjectData;
  orderedSelectedSubjects: SubjectData[];
  savedSummaries: SubjectId[];
  toggleSaveSummary: (id: SubjectId) => void;
  getCardsForSubject: (id: SubjectId) => RevisionCard[];
  addCustomCard: (id: SubjectId, card: Omit<RevisionCard, 'id'>) => void;
  quizAnswers: Record<SubjectId, QuizAnswerState>;
  answerQuizQuestion: (subjectId: SubjectId, questionId: string, optionId: string) => void;
  resetSubjectQuiz: (subjectId: SubjectId) => void;
  getSubjectMastery: (id: SubjectId) => number;
  getQuizStats: (id: SubjectId) => { answered: number; correct: number; total: number; scorePct: number };
  markStepCompleted: (subjectId: SubjectId, stepId: string) => void;
  completedSteps: Record<SubjectId, string[]>;
}

const StudyContext = createContext<StudyContextValue | null>(null);

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [screen, setScreen] = useState<ScreenId>('login');
  const [state, setState] = useState<StudyPersistedState>(loadInitialState);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [profileReady, setProfileReady] = useState(false);
  const screenRef = useRef<ScreenId>(screen);
  screenRef.current = screen;

  // Persist local guest state
  useEffect(() => {
    if (!user) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // ignore quota errors
      }
    }
  }, [state, user]);

  // Firebase Auth listener + Firestore realtime sync
  useEffect(() => {
    let unsubProfile: (() => void) | null = null;
    let unsubCards: (() => void) | null = null;
    let unsubProgress: (() => void) | null = null;

    const cleanupListeners = () => {
      if (unsubProfile) unsubProfile();
      if (unsubCards) unsubCards();
      if (unsubProgress) unsubProgress();
      unsubProfile = null;
      unsubCards = null;
      unsubProgress = null;
      setProfileReady(false);
    };

    const unsubAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      cleanupListeners();

      if (!firebaseUser) {
        setUser(null);
        setAuthReady(true);
        return;
      }

      setUser(firebaseUser);
      setIsGuest(false);
      setAuthError(null);

      const userPath = `users/${firebaseUser.uid}`;
      const userDocRef = doc(db, 'users', firebaseUser.uid);

      try {
        const snap = await getDoc(userDocRef);
        const isNewUser = !snap.exists();

        if (isNewUser) {
          const safeDisplayName = (firebaseUser.displayName || '').slice(0, 120);
          const safeEmail = (firebaseUser.email || '').slice(0, 200);
          const safePhoto = (firebaseUser.photoURL || '').slice(0, 500);

          await setDoc(userDocRef, {
            uid: firebaseUser.uid,
            displayName: safeDisplayName,
            email: safeEmail,
            photoURL: safePhoto,
            grade: state.grade,
            selectedSubjects: state.selectedSubjects,
            savedSummaries: state.savedSummaries,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }

        setProfileReady(true);
        setAuthReady(true);

        if (screenRef.current === 'login') {
          setScreen(isNewUser ? 'welcome' : 'home');
        }

        // Subscribe to user profile document
        unsubProfile = onSnapshot(
          userDocRef,
          (docSnap) => {
            if (!docSnap.exists()) return;
            const data = docSnap.data();
            const gradeVal = (data.grade as GradeLevel) || 'ม.5';
            const selected = Array.isArray(data.selectedSubjects) && data.selectedSubjects.length > 0
              ? (data.selectedSubjects as SubjectId[])
              : (['chemistry', 'math', 'biology'] as SubjectId[]);
            const saved = Array.isArray(data.savedSummaries)
              ? (data.savedSummaries as SubjectId[])
              : [];

            setState((prev) => ({
              ...prev,
              grade: gradeVal,
              selectedSubjects: selected,
              activeSubjectId: selected.includes(prev.activeSubjectId)
                ? prev.activeSubjectId
                : selected[0],
              savedSummaries: saved,
            }));
          },
          (error) => {
            handleFirestoreError(error, OperationType.GET, userPath);
          }
        );

        // Subscribe to custom revision cards
        const cardsPath = `users/${firebaseUser.uid}/customCards`;
        const cardsQuery = query(
          collection(db, cardsPath),
          where('uid', '==', firebaseUser.uid),
          orderBy('createdAt', 'desc')
        );
        unsubCards = onSnapshot(
          cardsQuery,
          (querySnap) => {
            const grouped: Record<SubjectId, RevisionCard[]> = {
              chemistry: [],
              math: [],
              biology: [],
              english: [],
            };
            querySnap.forEach((docItem) => {
              const d = docItem.data();
              const subId = d.subjectId as SubjectId;
              if (grouped[subId]) {
                grouped[subId].push({
                  id: docItem.id,
                  title: String(d.title || ''),
                  subtitle: String(d.subtitle || ''),
                  detail: String(d.detail || ''),
                  variant: 'periwinkle',
                });
              }
            });
            setState((prev) => ({ ...prev, customCards: grouped }));
          },
          (error) => {
            handleFirestoreError(error, OperationType.LIST, cardsPath);
          }
        );

        // Subscribe to subject progress
        const progressPath = `users/${firebaseUser.uid}/subjectProgress`;
        const progressQuery = query(
          collection(db, progressPath),
          where('uid', '==', firebaseUser.uid)
        );
        unsubProgress = onSnapshot(
          progressQuery,
          (querySnap) => {
            const nextQuiz: Record<SubjectId, QuizAnswerState> = {
              chemistry: {},
              math: {},
              biology: {},
              english: {},
            };
            const nextSteps: Record<SubjectId, string[]> = {
              chemistry: [],
              math: [],
              biology: [],
              english: [],
            };
            querySnap.forEach((docItem) => {
              const d = docItem.data();
              const subId = docItem.id as SubjectId;
              if (nextQuiz[subId]) {
                nextQuiz[subId] = (d.quizAnswers as QuizAnswerState) || {};
                nextSteps[subId] = Array.isArray(d.completedSteps)
                  ? (d.completedSteps as string[])
                  : [];
              }
            });
            setState((prev) => ({
              ...prev,
              quizAnswers: nextQuiz,
              completedSteps: nextSteps,
            }));
          },
          (error) => {
            handleFirestoreError(error, OperationType.LIST, progressPath);
          }
        );
      } catch (error) {
        setAuthReady(true);
        handleFirestoreError(error, OperationType.WRITE, userPath);
      }
    });

    return () => {
      cleanupListeners();
      unsubAuth();
    };
  }, []);

  const signInWithGoogle = async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError('คุณปิดหน้าต่างเข้าสู่ระบบก่อนดำเนินการเสร็จสิ้น');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('เบราว์เซอร์บล็อกหน้าต่างป๊อปอัป กรุณาอนุญาตป๊อปอัปแล้วลองใหม่อีกครั้ง');
      } else {
        setAuthError('ไม่สามารถเข้าสู่ระบบด้วย Google ได้ กรุณาลองใหม่อีกครั้ง');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const signOutUser = async () => {
    setAuthError(null);
    await signOut(auth);
    setIsGuest(false);
    setScreen('login');
  };

  const continueAsGuest = () => {
    setAuthError(null);
    setIsGuest(true);
    setScreen('welcome');
  };

  const navigate = (nextScreen: ScreenId, subjectId?: SubjectId) => {
    if (subjectId) {
      setState((prev) => ({ ...prev, activeSubjectId: subjectId }));
    }
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const syncUserProfileFields = async (fields: Record<string, unknown>) => {
    if (!user || !profileReady) return;
    const path = `users/${user.uid}`;
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        ...fields,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const setGrade = (grade: GradeLevel) => {
    setState((prev) => ({ ...prev, grade }));
    void syncUserProfileFields({ grade });
  };

  const toggleSubject = (id: SubjectId) => {
    setState((prev) => {
      const exists = prev.selectedSubjects.includes(id);
      if (exists && prev.selectedSubjects.length === 1) {
        return prev;
      }
      const nextSelected = exists
        ? prev.selectedSubjects.filter((s) => s !== id)
        : [...prev.selectedSubjects, id];
      const nextActive = nextSelected.includes(prev.activeSubjectId)
        ? prev.activeSubjectId
        : nextSelected[0];
      void syncUserProfileFields({ selectedSubjects: nextSelected });
      return {
        ...prev,
        selectedSubjects: nextSelected,
        activeSubjectId: nextActive,
      };
    });
  };

  const setActiveSubjectId = (id: SubjectId) => {
    setState((prev) => ({ ...prev, activeSubjectId: id }));
  };

  const toggleSaveSummary = (id: SubjectId) => {
    setState((prev) => {
      const exists = prev.savedSummaries.includes(id);
      const nextSaved = exists
        ? prev.savedSummaries.filter((s) => s !== id)
        : [...prev.savedSummaries, id];
      void syncUserProfileFields({ savedSummaries: nextSaved });
      return {
        ...prev,
        savedSummaries: nextSaved,
      };
    });
  };

  const getCardsForSubject = (id: SubjectId): RevisionCard[] => {
    const subject = SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
    const custom = state.customCards[id] || [];
    return [...custom, ...subject.cards];
  };

  const persistSubjectProgress = async (
    subjectId: SubjectId,
    quizAnswers: QuizAnswerState,
    completedSteps: string[]
  ) => {
    if (!user || !profileReady) return;
    const path = `users/${user.uid}/subjectProgress/${subjectId}`;
    const docRef = doc(db, 'users', user.uid, 'subjectProgress', subjectId);
    try {
      await setDoc(docRef, {
        uid: user.uid,
        subjectId,
        quizAnswers,
        completedSteps: completedSteps.slice(0, 10),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const addCustomCard = (id: SubjectId, card: Omit<RevisionCard, 'id'>) => {
    const cardId = `card_${Date.now()}`;
    const safeTitle = card.title.trim().slice(0, 160);
    const safeSubtitle = card.subtitle.trim().slice(0, 300);
    const safeDetail = (card.detail || '').trim().slice(0, 600);

    const newCard: RevisionCard = {
      id: cardId,
      title: safeTitle,
      subtitle: safeSubtitle,
      detail: safeDetail,
      variant: 'periwinkle',
    };

    setState((prev) => {
      const nextSteps = Array.from(new Set([...(prev.completedSteps[id] || []), 'cards']));
      const nextQuiz = prev.quizAnswers[id] || {};
      if (user && profileReady) {
        const cardPath = `users/${user.uid}/customCards/${cardId}`;
        void setDoc(doc(db, 'users', user.uid, 'customCards', cardId), {
          uid: user.uid,
          subjectId: id,
          title: safeTitle,
          subtitle: safeSubtitle,
          detail: safeDetail,
          createdAt: serverTimestamp(),
        }).catch((error) => handleFirestoreError(error, OperationType.CREATE, cardPath));

        void persistSubjectProgress(id, nextQuiz, nextSteps);
      }
      return {
        ...prev,
        customCards: {
          ...prev.customCards,
          [id]: [newCard, ...(prev.customCards[id] || [])],
        },
        completedSteps: {
          ...prev.completedSteps,
          [id]: nextSteps,
        },
      };
    });
  };

  const answerQuizQuestion = (subjectId: SubjectId, questionId: string, optionId: string) => {
    setState((prev) => {
      const nextAnswers = {
        ...(prev.quizAnswers[subjectId] || {}),
        [questionId]: optionId,
      };
      const subject = SUBJECTS.find((s) => s.id === subjectId);
      const answeredCount = Object.keys(nextAnswers).length;
      const steps = new Set(prev.completedSteps[subjectId] || []);
      if (subject && answeredCount >= subject.quiz.length) {
        steps.add('quiz');
        steps.add('ready');
      }
      const nextSteps = Array.from(steps);
      void persistSubjectProgress(subjectId, nextAnswers, nextSteps);
      return {
        ...prev,
        quizAnswers: {
          ...prev.quizAnswers,
          [subjectId]: nextAnswers,
        },
        completedSteps: {
          ...prev.completedSteps,
          [subjectId]: nextSteps,
        },
      };
    });
  };

  const resetSubjectQuiz = (subjectId: SubjectId) => {
    setState((prev) => {
      const nextSteps = prev.completedSteps[subjectId] || [];
      void persistSubjectProgress(subjectId, {}, nextSteps);
      return {
        ...prev,
        quizAnswers: {
          ...prev.quizAnswers,
          [subjectId]: {},
        },
      };
    });
  };

  const markStepCompleted = (subjectId: SubjectId, stepId: string) => {
    setState((prev) => {
      const current = prev.completedSteps[subjectId] || [];
      if (current.includes(stepId)) return prev;
      const nextSteps = [...current, stepId];
      void persistSubjectProgress(subjectId, prev.quizAnswers[subjectId] || {}, nextSteps);
      return {
        ...prev,
        completedSteps: {
          ...prev.completedSteps,
          [subjectId]: nextSteps,
        },
      };
    });
  };

  const getQuizStats = (id: SubjectId) => {
    const subject = SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
    const answers = state.quizAnswers[id] || {};
    const total = subject.quiz.length;
    let answered = 0;
    let correct = 0;
    for (const q of subject.quiz) {
      const selected = answers[q.id];
      if (selected) {
        answered++;
        const opt = q.options.find((o) => o.id === selected);
        if (opt?.isCorrect) correct++;
      }
    }
    const scorePct = answered > 0 ? Math.round((correct / total) * 100) : subject.initialMastery;
    return { answered, correct, total, scorePct };
  };

  const getSubjectMastery = (id: SubjectId) => {
    const subject = SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
    const answers = state.quizAnswers[id] || {};
    const answeredCount = Object.keys(answers).length;
    if (answeredCount === 0) return subject.initialMastery;
    const { correct, total } = getQuizStats(id);
    if (answeredCount === total) {
      return Math.max(20, Math.round((correct / total) * 100));
    }
    return Math.min(
      100,
      Math.round(subject.initialMastery * 0.5 + (correct / total) * 100 * 0.5 + (answeredCount / total) * 20)
    );
  };

  const activeSubject =
    SUBJECTS.find((s) => s.id === state.activeSubjectId) || SUBJECTS[0];

  const orderedSelectedSubjects = SUBJECTS.filter((s) =>
    state.selectedSubjects.includes(s.id)
  ).sort((a, b) => getSubjectMastery(a.id) - getSubjectMastery(b.id));

  return (
    <StudyContext.Provider
      value={{
        screen,
        navigate,
        user,
        authReady,
        authLoading,
        authError,
        isGuest,
        signInWithGoogle,
        signOutUser,
        continueAsGuest,
        grade: state.grade,
        setGrade,
        selectedSubjects: state.selectedSubjects,
        toggleSubject,
        activeSubjectId: state.activeSubjectId,
        setActiveSubjectId,
        activeSubject,
        orderedSelectedSubjects,
        savedSummaries: state.savedSummaries,
        toggleSaveSummary,
        getCardsForSubject,
        addCustomCard,
        quizAnswers: state.quizAnswers,
        answerQuizQuestion,
        resetSubjectQuiz,
        getSubjectMastery,
        getQuizStats,
        markStepCompleted,
        completedSteps: state.completedSteps,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
};

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
}
