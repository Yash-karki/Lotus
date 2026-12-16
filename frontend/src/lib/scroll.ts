export function nativeScrollTo(
  target: string | number,
  offset = 0
) {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const behavior: ScrollBehavior =
    reducedMotion ? "auto" : "smooth";

  if (typeof target === "number") {
    window.scrollTo({
      top: Math.max(0, target + offset),
      behavior,
    });

    return;
  }

  const element = document.querySelector(target);

  if (!element) return;

  const position =
    element.getBoundingClientRect().top +
    window.scrollY +
    offset;

  window.scrollTo({
    top: Math.max(0, position),
    behavior,
  });
}