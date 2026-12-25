/**
 * Scrolls an element into view, offset by the fixed navbar height so the
 * element isn't hidden behind it.
 */
export const scrollToElement = (el: HTMLElement) => {
  const header = document.querySelector('header');
  const headerHeight = header ? header.getBoundingClientRect().height : 80;
  const top =
    el.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
  window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
};
