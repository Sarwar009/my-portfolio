/**
 * Smooth scroll to an element with animation
 * @param {string} elementId - The ID of the element to scroll to
 * @param {number} duration - Duration of the animation in milliseconds
 */
export const smoothScrollTo = (elementId, duration = 1000) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  const start = window.scrollY || document.documentElement.scrollTop;
  const target = element.getBoundingClientRect().top + start;
  const distance = target - start;
  let startTime = null;

  const easeInOutQuad = (t, b, c, d) => {
    t /= d / 2;
    if (t < 1) return (c / 2) * t * t + b;
    t--;
    return (-c / 2) * (t * (t - 2) - 1) + b;
  };

  const scroll = (currentTime) => {
    if (startTime === null) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const run = easeInOutQuad(elapsed, start, distance, duration);

    window.scrollTo(0, run);

    if (elapsed < duration) {
      requestAnimationFrame(scroll);
    }
  };

  requestAnimationFrame(scroll);
};
