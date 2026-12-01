import useReveal from '../hooks/useReveal.jsx';

/**
 * Scroll-reveal section wrapper.
 */
export default function Section({ id, children }) {
  useReveal();
  return (
    <section id={id} className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28 scroll-mt-20">
      {children}
    </section>
  );
}
