import React from 'react';
import { MaterialIcon } from './MaterialIcon';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'เกิดข้อผิดพลาดในการเชื่อมต่อระบบ',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('StudySnap ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-light-primary-container flex items-center justify-center p-page-margin">
          <div className="w-full max-w-md rounded-lg bg-light-surface-container-lowest p-6 flex flex-col items-center text-center gap-gutter-md">
            <div className="w-14 h-14 rounded-full bg-light-error-container text-light-error flex items-center justify-center">
              <MaterialIcon name="error_outline" className="text-headline-lg" />
            </div>
            <h1 className="font-headline text-headline-md text-light-on-surface">
              ขออภัย เกิดข้อผิดพลาดชั่วคราว
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              ไม่สามารถโหลดข้อมูลบางส่วนได้ กรุณาลองรีเฟรชหน้าใหม่อีกครั้ง
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full min-h-[44px] rounded-full bg-accent-orange text-on-accent-orange font-label text-label-lg hover:bg-light-tertiary-container transition-colors cursor-pointer"
            >
              โหลดหน้าใหม่
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
