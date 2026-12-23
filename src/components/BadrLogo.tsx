import React from 'react';

interface BadrLogoProps {
  size?: number;
  variant?: 'default' | 'reversed' | 'monochrome' | 'sidebar' | 'detailed';
  className?: string;
}

export const BadrLogo: React.FC<BadrLogoProps> = ({
  size = 44,
  variant = 'default',
  className = '',
}) => {
  const ringStroke =
    variant === 'reversed'
      ? '#FFFFFF'
      : variant === 'monochrome'
        ? '#343A40'
        : variant === 'sidebar'
          ? '#DCCB65'
          : '#006B45';

  const wreathStroke =
    variant === 'monochrome'
      ? '#343A40'
      : '#DCCB65';

  const coreFill =
    variant === 'reversed' || variant === 'sidebar'
      ? '#FFFFFF'
      : variant === 'monochrome'
        ? '#343A40'
        : '#006B45';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <circle
        cx="44"
        cy="44"
        r="40"
        stroke={ringStroke}
        strokeWidth={variant === 'detailed' ? '2' : '2.5'}
      />
      <path
        d="M22 62C15 51 15 36 22 25M66 62C73 51 73 36 66 25"
        stroke={wreathStroke}
        strokeWidth={variant === 'detailed' ? '2.5' : '3'}
        strokeLinecap="round"
      />
      {variant === 'detailed' && (
        <>
          <path
            d="M18 52L25 48M16 42L24 40M19 32L26 33"
            stroke={wreathStroke}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M70 52L63 48M72 42L64 40M69 32L62 33"
            stroke={wreathStroke}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </>
      )}
      <circle cx="44" cy="20" r="3.5" fill={coreFill} />
      <path
        d="M44 27C37 27 33 32 33 38C33 43 37 47 44 47C51 47 55 43 55 38C55 32 51 27 44 27ZM44 39.5C42 39.5 40.5 38 40.5 36C40.5 34 42 32.5 44 32.5C46 32.5 47.5 34 47.5 36C47.5 38 46 39.5 44 39.5Z"
        fill={coreFill}
      />
      <path
        d="M31 48C31 57 37 64 44 64C51 64 57 57 57 48M44 47V64"
        stroke={coreFill}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
};
