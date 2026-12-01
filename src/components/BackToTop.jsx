import { useState, useEffect } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-40 h-12 w-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow-[0_0_24px_rgba(139,92,246,0.5)] flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_36px_rgba(139,92,246,0.8)] hover:-translate-y-1 ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path fillRule="evenodd" d="M10 17a.75.75 0 0 1-.75-.75V6.46l-3.72 3.72a.75.75 0 1 1-1.06-1.061l5-5a.75.75 0 0 1 1.06 0l5 5A.75.75 0 0 1 14.47 10.18L10.75 6.46v9.79A.75.75 0 0 1 10 17Z" clipRule="evenodd" />
      </svg>
    </button>
  );
}
