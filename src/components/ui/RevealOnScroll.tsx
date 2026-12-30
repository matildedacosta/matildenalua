'use client';

import { useEffect } from 'react';
import { isOnScreen, restartAnimations } from '@/lib/animations';

/**
 * Makes every element with the `rv` class wait to fade in until it is scrolled into view.
 * The animation itself is CSS (globals.css): without JavaScript the elements are simply visible.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    const waiting = new Map<Element, Animation[]>();
    const elements = [...document.querySelectorAll<HTMLElement>('[class~="rv"], [class*=":rv"]')];
    elements
      .filter((el) => !isOnScreen(el))
      .forEach((el) => {
        const animations = restartAnimations([el]);
        animations.forEach((animation) => animation.pause());
        if (animations.length) waiting.set(el, animations);
      });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          waiting.get(entry.target)?.forEach((animation) => animation.play());
        });
      },
      { threshold: 0.1 }
    );
    waiting.forEach((_, el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
