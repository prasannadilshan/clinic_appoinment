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
            ? 'border-[#A7E3BF] bg-[#2E7D5B] text-white'
            : 'border-[#2E7D5B] bg-[#2E7D5B] text-white'
        }`}
        aria-hidden="true"
      >
        <svg className="h-5 w-5" viewBox="0 0 32 32" fill="none">
          <path
            d="M8 7v17h14"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="square"
          />
          <path
            d="M14 9c5 0 8.5 3 8.5 8-5 0-8.5-3-8.5-8Z"
            fill="#A7E3BF"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[15px] font-semibold tracking-[0.14em] ${
            inverted ? 'text-white' : 'text-[#163626]'
          }`}
        >
          LUMERA MEDICAL
        </span>
        <span
          className={`mt-1 text-[10px] font-medium tracking-[0.16em] ${
            inverted ? 'text-[#D1EAD7]' : 'text-[#4C6B5B]'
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
