import React, { useEffect } from 'react';
import { useBadr } from '../context/BadrContext';
import { Icon } from './Icon';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'max-w-[640px]',
}) => {
  const { tr } = useBadr();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-xs sm:p-md bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badr-modal-title"
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidthClass} max-h-[90dvh] sm:max-h-[88dvh] flex flex-col bg-surface border border-outline-variant rounded-t-xl sm:rounded-lg overflow-hidden badr-reveal`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-md sm:px-xl py-md sm:py-lg bg-surface-ivory border-b border-outline-variant flex items-start justify-between gap-sm sm:gap-md shrink-0">
          <div className="flex flex-col gap-xs min-w-0">
            {subtitle && (
              <span className="font-label text-label-sm text-primary">{subtitle}</span>
            )}
            <h2
              id="badr-modal-title"
              className="font-headline text-title-lg sm:text-headline-md text-on-surface-ivory text-balance"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tr('إغلاق', 'Fermer', 'Close')}
            className="w-10 h-10 rounded flex items-center justify-center text-on-surface-muted hover:bg-surface hover:text-primary transition-colors duration-state-change shrink-0"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </div>
        <div className="p-md sm:p-xl overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};
