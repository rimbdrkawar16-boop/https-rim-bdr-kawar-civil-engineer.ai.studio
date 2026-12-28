import React, { useEffect, useRef, useState } from 'react';

/**
 * Minimalist desktop-only monochrome custom cursor.
 * Automatically stays disabled on touch devices and reduced-motion preferences.
 */
export const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const hoveringRef = useRef(false);
  const pressedRef = useRef(false);
  const visibleRef = useRef(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduced.matches) return;

    setEnabled(true);
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      visibleRef.current = true;

      const el = e.target as HTMLElement | null;
      hoveringRef.current = Boolean(
        el?.closest('a, button, input, textarea, select, [role="button"], [role="tab"]')
      );
    };

    const onDown = () => {
      pressedRef.current = true;
    };
    const onUp = () => {
      pressedRef.current = false;
    };
    const onLeave = () => {
      visibleRef.current = false;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      const isVisible = visibleRef.current;
      const isHovering = hoveringRef.current;
      const isPressed = pressedRef.current;

      if (ringRef.current) {
        ringRef.current.style.opacity = isVisible ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${
          isPressed ? 0.8 : isHovering ? 1.5 : 1
        })`;
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = isVisible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${
          isHovering ? 0 : 1
        })`;
      }
      rafId = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden md:block">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-white/75 mix-blend-difference opacity-0 transition-opacity duration-200 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-white mix-blend-difference opacity-0 transition-opacity duration-150 will-change-transform"
      />
    </div>
  );
};
