import Link from 'next/link';
import React from 'react';

interface BrandMarkProps {
  href?: string;
  inverted?: boolean;
  subtitle?: string;
}

export function BrandMark({
  href = '/',
  inverted = false,
  subtitle = 'COLOMBO · SRI LANKA',
}: BrandMarkProps) {
  const content = (
    <span className="inline-flex items-center gap-3">
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border ${
          inverted
            ? 'border-[#7FA99B] bg-[#164B4F] text-white'
            : 'border-[#164B4F] bg-[#164B4F] text-white'
        }`}
        aria-hidden="true"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="square" d="M7 5v14h10" />
          <path strokeLinecap="square" d="M12 5v9h5" opacity={0.65} />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[15px] font-semibold tracking-[0.14em] ${
            inverted ? 'text-white' : 'text-[#183234]'
          }`}
        >
          LUMERA MEDICAL
        </span>
        <span
          className={`mt-1 text-[10px] font-medium tracking-[0.16em] ${
            inverted ? 'text-[#DCE5E1]' : 'text-[#647775]'
          }`}
        >
          {subtitle}
        </span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center focus-visible:outline-none">
      {content}
    </Link>
  );
}
