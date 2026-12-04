import React, { useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { useStudy } from '../context/StudyContext';
import { MASCOT_IMAGE_URL } from '../data/curriculum';

export const LoginScreen: React.FC = () => {
  const { signInWithGoogle, continueAsGuest, authLoading, authError } = useStudy();
  const [imgError, setImgError] = useState(false);

  const features = [
    {
      icon: 'auto_awesome',
      bg: 'bg-light-surface-variant text-light-primary',
      title: 'จัดแผนอ่านสอบตามจุดอ่อน',
      desc: 'เรียงลำดับบทเรียนที่ควรทบทวนก่อนตามคะแนนและวันสอบ',
    },
    {
      icon: 'style',
      bg: 'bg-blush-container text-on-blush-container',
      title: 'ชีทสรุปและแฟลชการ์ดส่วนตัว',
      desc: 'บันทึกสูตรสำคัญและการ์ดทบทวนไว้ดูได้ทุกอุปกรณ์',
    },
    {
      icon: 'quiz',
      bg: 'bg-light-secondary-container text-light-on-secondary-container',
      title: 'เก็บสถิติแบบทดสอบ 5 ข้อ',
      desc: 'รู้ทันทีว่าจุดไหนผิดบ่อย พร้อมคำอธิบายละเอียดหลังตอบ',
    },
  ];

  return (
    <div className="min-h-screen w-full bg-light-primary-container flex flex-col justify-between">
      <div className="w-full max-w-md lg:max-w-5xl mx-auto flex-1 flex flex-col justify-center p-page-margin lg:py-10 lg:px-8 gap-gutter-xl">
        <main className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center gap-gutter-lg">
          {/* Left Column / Top Brand + Orange Hero */}
          <header className="flex flex-col gap-gutter-md lg:col-span-6">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface">
                <span className="w-6 h-6 rounded-full bg-accent-orange text-on-accent-orange flex items-center justify-center">
                  <MaterialIcon name="menu_book" className="text-label-lg" />
                </span>
                <span className="font-title text-title-md text-light-on-surface whitespace-nowrap shrink-0">
                  StudySnap
                </span>
              </div>
              <span className="px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap shrink-0">
                ม.1 – ม.6
              </span>
            </div>

            <div className="rounded-lg bg-accent-orange text-on-accent-orange p-5 lg:p-6 flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-light-surface-container-lowest bg-light-surface-variant shrink-0 flex items-center justify-center">
                  {!imgError ? (
                    <img
                      src={MASCOT_IMAGE_URL}
                      alt="มาสคอต StudySnap"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <MaterialIcon name="school" className="text-headline-lg text-light-primary" />
                  )}
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-accent-orange text-balance">
                    สรุปไว พร้อมสอบ
                  </h1>
                  <p className="font-body text-body-sm lg:text-body-md text-on-accent-orange text-pretty">
                    เข้าสู่ระบบด้วยบัญชี Google เพื่อบันทึกแผนอ่านสอบ การ์ดทบทวน และผลคะแนนไว้ในคลาวด์
                  </p>
                </div>
              </div>
            </div>

            {/* Feature Highlights (visible cleanly on desktop, compact on mobile) */}
            <div className="hidden lg:flex flex-col gap-gutter-sm rounded-lg bg-light-primary/45 border border-light-on-primary/15 p-5">
              {features.map((feat) => (
                <div key={feat.title} className="flex items-start gap-gutter-md">
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${feat.bg}`}
                  >
                    <MaterialIcon name={feat.icon} className="text-title-md" />
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-light-on-primary">
                      {feat.title}
                    </span>
                    <span className="font-body text-body-sm text-light-on-primary/85">
                      {feat.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </header>

          {/* Right Column / White Floating Login Card */}
          <section
            aria-labelledby="login-heading"
            className="lg:col-span-6 rounded-lg bg-light-surface-container-lowest p-5 lg:p-7 flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-xs text-center lg:text-left">
              <div className="w-12 h-12 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center mx-auto lg:mx-0 mb-1">
                <MaterialIcon name="account_circle" className="text-headline-lg" />
              </div>
              <h2 id="login-heading" className="font-headline text-headline-md text-light-on-surface">
                เข้าสู่ระบบ StudySnap
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                ซิงก์ระดับชั้น วิชาที่เรียน การ์ดสูตรที่สร้างเอง และประวัติทำข้อสอบได้อย่างปลอดภัย
              </p>
            </div>

            {/* Mobile compact feature list */}
            <div className="flex lg:hidden flex-col gap-gutter-sm">
              {features.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-md bg-light-surface-container-low p-3 flex items-center gap-gutter-md"
                >
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${feat.bg}`}
                  >
                    <MaterialIcon name={feat.icon} className="text-title-md" />
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-title-md text-light-on-surface">
                      {feat.title}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {feat.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {authError && (
              <div
                role="alert"
                className="rounded-md bg-light-error-container border border-light-error/30 p-3 flex items-start gap-gutter-sm text-light-on-error-container"
              >
                <MaterialIcon name="error" className="text-title-md shrink-0 mt-0.5" />
                <span className="font-body text-body-sm">{authError}</span>
              </div>
            )}

            <div className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                disabled={authLoading}
                onClick={signInWithGoogle}
                className="w-full min-h-[50px] inline-flex items-center justify-center gap-3 px-5 py-3 rounded-full bg-light-surface-container-lowest border-2 border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low active:scale-[0.99] transition-all duration-state-change ease-state-change text-light-on-surface disabled:opacity-60 cursor-pointer"
              >
                {authLoading ? (
                  <>
                    <span className="w-5 h-5 rounded-full border-2 border-light-primary border-t-transparent animate-spin" />
                    <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                      กำลังเชื่อมต่อบัญชี Google...
                    </span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                      />
                    </svg>
                    <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                      เข้าสู่ระบบด้วย Google
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={authLoading}
                onClick={continueAsGuest}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-surface-container-low hover:bg-light-surface-variant text-light-on-surface-variant transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                  ทดลองใช้งานแบบไม่เข้าสู่ระบบ
                </span>
                <MaterialIcon name="arrow_forward" className="text-label-lg" />
              </button>
            </div>

            <p className="font-body text-body-sm text-light-outline text-center">
              ข้อมูลการเรียนของคุณถูกจัดเก็บเป็นส่วนตัวเฉพาะบัญชีของคุณเท่านั้น
            </p>
          </section>
        </main>
      </div>
    </div>
  );
};
