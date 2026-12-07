import React, { useRef, useState } from 'react';

export function OrnamentalDivider({
  tone = 'light',
  className = '',
}: {
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const lineColor = tone === 'dark' ? 'bg-[#B8893B]/45' : 'bg-[#B8893B]/60';
  const accentColor = tone === 'dark' ? 'text-[#D9AE62]' : 'text-[#8A611E]';

  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <span className={`h-px flex-1 ${lineColor}`} />
      <svg
        width="26"
        height="14"
        viewBox="0 0 26 14"
        fill="none"
        className={`shrink-0 ${accentColor}`}
      >
        <path
          d="M13 1L16.5 7L13 13L9.5 7L13 1Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="3" cy="7" r="1.4" fill="currentColor" />
        <circle cx="23" cy="7" r="1.4" fill="currentColor" />
      </svg>
      <span className={`h-px flex-1 ${lineColor}`} />
    </div>
  );
}

export function HeritageSeal({
  className = '',
  tone = 'light',
}: {
  className?: string;
  tone?: 'light' | 'dark';
}) {
  const strokeColor = tone === 'dark' ? '#D9AE62' : '#6B1E1E';
  const textColor = tone === 'dark' ? '#F3EAD8' : '#2B1E16';
  const fillBg = tone === 'dark' ? '#1F3A2E' : '#F3EAD8';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      aria-label="Old Madras Baking Company Heritage Stamp"
    >
      <svg
        viewBox="0 0 160 160"
        className="w-full h-full animate-seal-spin"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <path
            id="ombc-seal-path"
            d="M 80, 80 m -58, 0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
          />
        </defs>
        <circle cx="80" cy="80" r="76" fill={fillBg} stroke={strokeColor} strokeWidth="1.2" />
        <circle
          cx="80"
          cy="80"
          r="70"
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.7"
          strokeDasharray="2 3"
        />
        <circle cx="80" cy="80" r="42" fill="none" stroke={strokeColor} strokeWidth="0.9" />
        <text
          fill={textColor}
          fontSize="10.2"
          fontWeight="600"
          letterSpacing="3.1"
          fontFamily="DM Sans, sans-serif"
        >
          <textPath href="#ombc-seal-path" startOffset="0%">
            OLD MADRAS BAKING CO · BAKED DAILY ·
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <span
          className="font-serif text-xs font-semibold tracking-wider"
          style={{ color: strokeColor }}
        >
          OMBC
        </span>
        <span
          className="text-[9px] tracking-[0.18em] uppercase mt-0.5"
          style={{ color: textColor }}
        >
          Madras
        </span>
      </div>
    </div>
  );
}

interface HeritagePhotoFrameProps {
  src?: string;
  alt: string;
  placeholderLabel?: string;
  itemTitle?: string;
  className?: string;
  imgClassName?: string;
}

export function HeritagePhotoFrame({
  src,
  alt,
  placeholderLabel,
  itemTitle,
  className = '',
  imgClassName = '',
}: HeritagePhotoFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center p-6 text-center bg-[#EAE0CA] border border-[#B8893B]/45 overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-2 border border-[#B8893B]/30 pointer-events-none"
          aria-hidden="true"
        />
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          className="text-[#8A611E] mb-3 opacity-85"
          aria-hidden="true"
        >
          <path
            d="M8 29C8 19.6 15.2 12 24 12C32.8 12 40 19.6 40 29"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M5 32H43" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M17 19C19 16.8 21.5 16 24 16"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M16 36H32"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeDasharray="2 3"
            strokeLinecap="round"
          />
        </svg>
        {itemTitle && (
          <p className="font-serif text-base font-semibold text-[#2B1E16] max-w-[18ch]">
            {itemTitle}
          </p>
        )}
        <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-[#6B1E1E] font-medium">
          {placeholderLabel || 'Photo Pending · Fresh Batch'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`heritage-photo ${imgClassName}`}
      loading="lazy"
    />
  );
}

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.22,
  onClick,
  ...rest
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !window.matchMedia('(pointer: fine)').matches)
    ) {
      return;
    }
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 80ms linear',
      }}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
}
