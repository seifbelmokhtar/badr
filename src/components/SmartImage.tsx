import React, { useEffect, useState } from 'react';
import { Icon } from './Icon';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  fallbackIcon?: string;
  loading?: 'eager' | 'lazy';
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = '',
  fallbackIcon = 'account_balance',
  loading = 'eager',
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-sm bg-primary-container text-primary p-lg text-center ${wrapperClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Icon name={fallbackIcon} className="text-[32px] opacity-75" />
        <span className="font-label text-label-sm text-on-primary-container max-w-[220px]">
          {alt}
        </span>
      </div>
    );
  }

  const shouldFill = className.includes('h-full') || wrapperClassName.includes('h-');

  return (
    <div
      className={`relative overflow-hidden bg-surface-ivory ${
        shouldFill ? 'w-full h-full' : 'w-full'
      } ${wrapperClassName}`}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        className={`block ${className} transition-opacity duration-500 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </div>
  );
};
