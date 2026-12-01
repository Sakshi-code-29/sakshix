import { useEffect } from 'react';

/**
 * Adds .is-visible to every .reveal element when it scrolls into view.
 * Applied once at app level; respects prefers-reduced-motion via CSS.
 */
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));

    // Catch elements mounted later (e.g. tab switches)
    const mutation = new MutationObserver(() => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el));
    });
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mutation.disconnect();
    };
  }, []);
}
