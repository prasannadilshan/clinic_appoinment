'use client';

import React, { useSyncExternalStore } from 'react';
import Image from 'next/image';

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

interface AnimatedBackgroundImageProps {
  animatedSrc: string;
  staticSrc: string;
  overlayClassName?: string;
}

/**
 * Renders a subtle, low-contrast, pre-compressed animated WebP architectural
 * background image behind a solid light-green wash so foreground typography stays high-contrast.
 */
export function AnimatedBackgroundImage({
  animatedSrc,
  staticSrc,
  overlayClassName = 'bg-[#F3FAF4]/88',
}: AnimatedBackgroundImageProps) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Image
        src={prefersReducedMotion ? staticSrc : animatedSrc}
        alt=""
        fill
        unoptimized
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
}
