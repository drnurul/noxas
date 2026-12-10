'use client';

import { useId } from 'react';

export function NoxasIconMark({ className = 'w-10 h-10', ringed = false }) {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="48"
          y1="32"
          x2="464"
          y2="480"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#087BFF" />
          <stop offset="55%" stopColor="#1E96FF" />
          <stop offset="100%" stopColor="#58C4FF" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="124" fill={`url(#${gradId})`} />
      {ringed && (
        <rect
          x="6"
          y="6"
          width="500"
          height="500"
          rx="118"
          stroke="white"
          strokeOpacity="0.45"
          strokeWidth="12"
        />
      )}
      <path
        d="M174 392V120H210L304 318V120H338V392H302L208 194V392H174Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export default function NoxasLogo({
  variant = 'onBlue',
  size = 'sm',
  showTagline = true,
}) {
  const isLarge = size === 'lg';

  const wordmarkColor =
    variant === 'onLight' ? 'text-[#081633]' : 'text-white';
  const taglineColor =
    variant === 'onLight'
      ? 'text-[#087BFF]'
      : variant === 'onDark'
      ? 'text-[#58C4FF]'
      : 'text-[#D6F3FF]';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <NoxasIconMark
        ringed={variant === 'onBlue'}
        className={
          isLarge
            ? 'w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_10px_22px_rgba(8,123,255,0.38)]'
            : 'w-9 h-9 sm:w-10 sm:h-10 drop-shadow-[0_6px_14px_rgba(3,26,70,0.32)]'
        }
      />
      <span className="flex flex-col items-start justify-center">
        <span
          className={`font-logo-display uppercase leading-[0.84] tracking-[0.06em] ${wordmarkColor} ${
            isLarge ? 'text-[34px] sm:text-[40px]' : 'text-[26px] sm:text-[28px]'
          }`}
        >
          NOXAS
        </span>
        {showTagline && (
          <span
            className={`font-hero-sans font-semibold uppercase leading-none ${taglineColor} ${
              isLarge
                ? 'mt-1.5 text-[10px] sm:text-[11px] tracking-[0.23em]'
                : 'mt-1 text-[8px] sm:text-[8.5px] tracking-[0.21em]'
            }`}
          >
            CODE. CREATE. GROW.
          </span>
        )}
      </span>
    </span>
  );
}
