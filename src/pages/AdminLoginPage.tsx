import React, { useState } from 'react';
import { BadrLogo } from '../components/BadrLogo';
import { Icon } from '../components/Icon';
import { useBadr } from '../context/BadrContext';

export const AdminLoginPage: React.FC = () => {
  const { navigate, loginAdmin } = useBadr();
  const [email, setEmail] = useState('a.benali@badrbank.dz');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [signingIn, setSigningIn] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetSent(false);
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('يرجى إدخال بريد إلكتروني مؤسساتي صحيح.');
      return;
    }
    if (!password.trim()) {
      setError('يرجى إدخال كلمة المرور للمتابعة.');
      return;
    }
    setError('');
    setSigningIn(true);
    window.setTimeout(() => {
      loginAdmin();
    }, 350);
  };

  const handleResetRequest = () => {
    setError('');
    setResetSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col w-full bg-surface-ivory text-on-surface overflow-x-hidden">
      <header className="bg-primary-dark text-on-primary-dark">
        <div className="max-w-[1280px] mx-auto px-md sm:px-lg h-12 flex items-center justify-between gap-md">
          <div className="flex items-center gap-sm min-w-0">
            <Icon name="verified_user" className="text-[17px] text-wheat-yellow shrink-0" />
            <span className="font-label text-label-sm text-on-primary-dark truncate">
              بوابة إدارة المحتوى — بنك الفلاحة والتنمية الريفية (BADR)
            </span>
          </div>
          <span className="font-mono text-mono-md text-wheat-yellow shrink-0">TLS 1.3</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-md sm:px-lg py-2xl">
        <div className="w-full max-w-[460px] bg-surface border border-outline-variant rounded-lg p-xl flex flex-col gap-lg badr-reveal">
          <div className="flex flex-col items-center text-center gap-sm pb-md border-b border-outline-variant">
            <BadrLogo size={52} />
            <div className="flex flex-col gap-xs">
              <span className="font-label text-label-sm text-banking-blue">
                ولوج إداري محمي · BADR CMS
              </span>
              <h1 className="font-display text-headline-lg text-on-surface text-balance">
                تسجيل الدخول إلى لوحة الإدارة
              </h1>
              <p className="font-body text-body-md text-on-surface-muted">
                مخصصة لإدارة الأخبار، المنشورات، الوكالات، والتوظيف.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-md" noValidate>
            <div className="flex flex-col gap-xs">
              <label htmlFor="admin-email" className="font-label text-label-md text-on-surface">
                البريد المؤسساتي
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="name@badrbank.dz"
                dir="ltr"
                className="px-md py-sm min-h-[44px] rounded border border-outline bg-surface text-on-surface placeholder:text-on-surface-muted font-mono text-mono-md"
              />
            </div>

            <div className="flex flex-col gap-xs">
              <div className="flex items-center justify-between gap-sm">
                <label htmlFor="admin-password" className="font-label text-label-md text-on-surface">
                  كلمة المرور
                </label>
                <button
                  type="button"
                  onClick={handleResetRequest}
                  className="font-label text-label-sm text-banking-blue hover:text-primary transition-colors"
                >
                  إعادة تعيين كلمة المرور
                </button>
              </div>
              <div className="relative flex items-center">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  dir="ltr"
                  className="w-full px-md py-sm pe-12 min-h-[44px] rounded border border-outline bg-surface text-on-surface font-mono text-mono-md"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="إظهار أو إخفاء كلمة المرور"
                  className="absolute end-sm p-xs text-on-surface-muted hover:text-primary transition-colors"
                >
                  <Icon name={showPassword ? 'visibility_off' : 'visibility'} className="text-[20px]" />
                </button>
              </div>
            </div>

            {error && (
              <div className="p-md rounded bg-error-container text-on-error-container flex items-center gap-sm font-label text-label-sm">
                <Icon name="error" className="text-[18px] shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {resetSent && (
              <div className="p-md rounded bg-tertiary-container text-on-tertiary-container flex items-center gap-sm font-label text-label-sm">
                <Icon name="mail" className="text-[18px] text-banking-blue shrink-0" />
                <span>تم تسجيل طلب إعادة التعيين لإرسال رابط التحقق إلى بريدك المؤسساتي.</span>
              </div>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="w-full inline-flex items-center justify-center gap-sm px-lg py-sm min-h-[46px] rounded bg-primary text-on-primary hover:bg-primary-dark disabled:opacity-70 transition-colors"
            >
              <Icon name="login" className="text-[18px]" />
              <span className="font-label text-label-lg">
                {signingIn ? 'جاري التحقق والدخول...' : 'تسجيل الدخول الآمن'}
              </span>
            </button>
          </form>

          <div className="pt-md border-t border-outline-variant flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-xs font-label text-label-md text-on-surface-muted hover:text-primary transition-colors"
            >
              <Icon name="arrow_forward" className="text-[17px]" />
              <span>العودة إلى الموقع</span>
            </button>
            <span className="font-mono text-label-sm text-on-surface-muted">BADR CMS</span>
          </div>
        </div>
      </main>
    </div>
  );
};
