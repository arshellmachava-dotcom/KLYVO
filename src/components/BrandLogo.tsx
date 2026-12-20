import { useState } from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export function BrandLogo({ size = 'sm' }: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  const dimensions =
    size === 'md' ? 'h-12 w-[148px] rounded-xl' : 'h-11 w-[128px] rounded-lg';

  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden bg-[#1203BE] shrink-0 select-none ${dimensions}`}
    >
      {!hasError ? (
        <img
          src="/assets/aistudio/0_20260517_114531_0000_b96853dd.png"
          alt="Klyvo"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover object-center scale-[0.88]"
        />
      ) : (
        <span className="font-display text-lg font-bold tracking-tight text-white px-3">
          Klyvo
        </span>
      )}
    </span>
  );
}
