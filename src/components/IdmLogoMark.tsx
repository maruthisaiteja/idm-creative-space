import React from 'react';
import idmMarkPng from '../assets/images/idm-mark.png';
import idmLogoFullPng from '../assets/images/idm-logo-full.png';

interface IdmLogoMarkProps {
  variant?: 'mark' | 'full';
  size?: 'sm' | 'md' | 'lg';
  showSubtext?: boolean;
  tone?: 'light' | 'dark';
  className?: string;
}

export const IdmLogoMark: React.FC<IdmLogoMarkProps> = ({
  variant = 'mark',
  size = 'md',
  showSubtext = true,
  tone = 'light',
  className = '',
}) => {
  if (variant === 'full') {
    const widthClass =
      size === 'lg' ? 'w-32 sm:w-40' : size === 'sm' ? 'w-20' : 'w-28';
    return (
      <img
        src={idmLogoFullPng}
        alt="IDM Creative Space"
        className={`h-auto select-none object-contain ${widthClass} ${className}`}
      />
    );
  }

  const markHeight = size === 'sm' ? 'h-9' : size === 'lg' ? 'h-14' : 'h-11';
  const titleColor = tone === 'dark' ? '#FFFFFF' : '#092344';
  const subColor = tone === 'dark' ? 'rgba(255, 255, 255, 0.7)' : '#526074';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src={idmMarkPng}
        alt="IDM mark"
        className={`${markHeight} w-auto shrink-0 object-contain`}
      />

      {showSubtext && (
        <span className="flex flex-col leading-none text-left">
          <span
            className="font-display font-semibold tracking-[-0.02em]"
            style={{
              color: titleColor,
              fontSize: size === 'sm' ? '14.5px' : size === 'lg' ? '18px' : '15.5px',
            }}
          >
            IDM Creative Space
          </span>
          <span
            className="mt-1 text-[11px] font-medium tracking-[-0.01em]"
            style={{ color: subColor }}
          >
            Digital Growth Studio
          </span>
        </span>
      )}
    </span>
  );
};
