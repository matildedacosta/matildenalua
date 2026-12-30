import { useCallback, useEffect, useRef, type RefObject } from 'react';

/**
 * Holds the CSS animations inside an element on their first frame and plays them once,
 * when enough of the element is visible. Without JavaScript they simply play on load, and
 * with reduced motion there are none, so the content is never left hidden.
 * Returns a function that plays them again.
 */
export function usePlayOnView(ref: RefObject<Element | null>, threshold: number) {
  // Kept here because getAnimations() no longer lists an animation once it has finished
  const animations = useRef<Animation[]>([]);

  const play = useCallback(() => {
    animations.current.forEach((animation) => {
      animation.currentTime = 0;
      animation.play();
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el?.getAnimations || !('IntersectionObserver' in window)) return;

    animations.current = el
      .getAnimations({ subtree: true })
      .filter((animation) => animation instanceof CSSAnimation);
    if (!animations.current.length) return;

    animations.current.forEach((animation) => {
      animation.pause();
      animation.currentTime = 0;
    });
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        play();
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold, play]);

  return play;
}
