'use client';

import React, { useState, useSyncExternalStore } from 'react';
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

interface AnimatedClinicImageProps {
  className?: string;
  caption?: string;
  priority?: boolean;
}

export function AnimatedClinicImage({
  className = '',
  caption = 'LUMERA MEDICAL Ward Place Clinic Tour — compact animated preview (272 KB WebP).',
  priority = false,
}: AnimatedClinicImageProps) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [pausedByUser, setPausedByUser] = useState(false);
  const showStatic = prefersReducedMotion || pausedByUser;

  return (
    <div className={className}>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#DCE5E1] bg-[#E8F1EE]">
        {showStatic ? (
          <Image
            src="/images/clinic/hero-clinic.jpg"
            alt="Sunlit architectural reception and waiting sanctuary at LUMERA MEDICAL"
            fill
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 460px"
            className="object-cover"
          />
        ) : (
          <Image
            src="/images/clinic/clinic-tour-animated.webp"
            alt="Animated architectural tour across LUMERA MEDICAL reception, consultation room, courtyard lounge, and diagnostic suite"
            fill
            unoptimized
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 460px"
            className="object-cover"
          />
        )}
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-3 text-xs text-[#647775]">
        <p className="leading-snug">{caption}</p>
        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setPausedByUser((p) => !p)}
            aria-pressed={pausedByUser}
            className="shrink-0 rounded-sm border border-[#DCE5E1] bg-white px-2.5 py-1 text-[11px] font-medium text-[#183234] transition-colors hover:border-[#164B4F] hover:text-[#164B4F]"
          >
            {pausedByUser ? 'Play Preview' : 'Pause Motion'}
          </button>
        )}
      </div>
    </div>
  );
}
