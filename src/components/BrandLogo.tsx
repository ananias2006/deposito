import React from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'header',
  compact = false,
}) => {
  const isFooter = variant === 'footer';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Mascot House Emblem inspired by Depósito Baratão official identity */}
      <svg
        viewBox="0 0 84 76"
        className={compact ? 'w-11 h-10 shrink-0' : 'w-14 h-12 md:w-16 md:h-14 shrink-0'}
        aria-hidden="true"
      >
        {/* Orange House Silhouette */}
        <path
          d="M42 4L4 34h10v36h56V34h10L42 4z"
          fill="#F58220"
          stroke={isFooter ? '#FFFFFF' : '#061F49'}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Chimney */}
        <path
          d="M58 14v12h9V14h-9z"
          fill="#F58220"
          stroke={isFooter ? '#FFFFFF' : '#061F49'}
          strokeWidth="2.2"
        />
        {/* Builder Mascot Head & Helmet */}
        <circle cx="42" cy="40" r="14" fill="#FCD5B5" stroke="#061F49" strokeWidth="2" />
        {/* Blue Hard Hat */}
        <path
          d="M27 36c0-9 6.7-15 15-15s15 6 15 15H27z"
          fill="#082D63"
          stroke="#061F49"
          strokeWidth="2"
        />
        <path
          d="M24 36h36"
          stroke="#061F49"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Friendly Face */}
        <circle cx="37" cy="40" r="2.2" fill="#061F49" />
        <circle cx="47" cy="40" r="2.2" fill="#061F49" />
        <path
          d="M36 46c2 2.8 10 2.8 12 0"
          fill="none"
          stroke="#061F49"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Overall / Shirt */}
        <path
          d="M25 68c1-9 7-14 17-14s16 5 17 14H25z"
          fill="#082D63"
          stroke="#061F49"
          strokeWidth="2"
        />
        <path
          d="M34 55v13M50 55v13"
          stroke="#F58220"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-[11px] font-extrabold tracking-[0.14em] uppercase ${
            isFooter ? 'text-[#F58220]' : 'text-[#F58220]'
          }`}
        >
          DEPÓSITO
        </span>
        <span
          className={`font-display font-extrabold tracking-tight leading-[0.95] ${
            compact ? 'text-xl' : 'text-2xl md:text-[28px]'
          } ${isFooter ? 'text-white' : 'text-[#061F49]'}`}
        >
          Baratão
        </span>
        <span
          className={`mt-1 text-[9px] md:text-[10px] font-bold tracking-[0.1em] uppercase px-1.5 py-0.5 rounded-[2px] inline-block w-fit ${
            isFooter
              ? 'bg-white/10 text-white/90'
              : 'bg-[#061F49] text-white'
          }`}
        >
          MATERIAIS P/ CONSTRUÇÃO
        </span>
      </div>
    </div>
  );
};
