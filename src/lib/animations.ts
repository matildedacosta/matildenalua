/**
 * Starts the CSS animations of these elements from the beginning, even if they had already
 * finished, and returns them. With reduced motion there are none, so nothing happens.
 */
export function restartAnimations(elements: HTMLElement[]) {
  elements.forEach((el) => (el.style.animationName = 'none'));
  // Reading a style makes the browser apply the line above before it is undone
  elements.forEach((el) => getComputedStyle(el).animationName);
  elements.forEach((el) => (el.style.animationName = ''));

  return elements.flatMap((el) =>
    el.getAnimations().filter((animation) => animation instanceof CSSAnimation)
  );
}

export function isOnScreen(el: Element) {
  const { top, bottom } = el.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
}
