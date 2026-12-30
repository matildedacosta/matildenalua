import { useCallback, useEffect, type RefObject } from 'react';
import { isOnScreen, restartAnimations } from '@/lib/animations';

/**
 * Holds the CSS animations of the matching elements inside `ref` on their first frame and plays
 * them once, when enough of `ref` is visible. Without JavaScript they simply play on load, and
 * with reduced motion there are none, so the content is never left hidden.
 * Returns a function that plays them again.
 */
export function usePlayOnView(
  ref: RefObject<HTMLElement | null>,
  selector: string,
  threshold: number
) {
  const play = useCallback(
    () => restartAnimations([...(ref.current?.querySelectorAll<HTMLElement>(selector) ?? [])]),
    [ref, selector]
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || isOnScreen(el)) return;

    const animations = play();
    animations.forEach((animation) => animation.pause());

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        animations.forEach((animation) => animation.play());
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold, play]);

  return play;
}
