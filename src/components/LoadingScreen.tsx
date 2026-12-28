import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 720;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - pct, 3);
      setProgress(Math.round(eased * 100));

      if (pct < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        window.setTimeout(onComplete, 420);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <div
      aria-hidden={leaving}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAFAFA] dark:bg-[#080808] text-[#0A0A0A] dark:text-[#F5F5F5] transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6 px-6">
        <div className="relative flex items-center justify-center w-20 h-20 border border-black/15 dark:border-white/15">
          <span className="font-serif text-3xl tracking-[0.06em] font-medium">
            RK
          </span>
        </div>

        <div className="text-center space-y-1.5">
          <p className="text-[12px] tracking-[0.22em] text-[#525252] dark:text-[#A3A3A3]">
            RIM BDR KAWAR
          </p>
        </div>

        <div className="w-44 h-[1px] bg-black/12 dark:bg-white/12 overflow-hidden">
          <div
            className="h-full bg-[#0A0A0A] dark:bg-[#F5F5F5] origin-left transition-transform duration-75 ease-out"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>
    </div>
  );
};
