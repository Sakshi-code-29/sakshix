import { useState, useEffect, useCallback } from 'react';
import { navLinks, personal } from '../data/content.js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      // Highlight the active section
      const sections = navLinks.map((l) => l.href.replace('#', ''));
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top - 90 <= 0) current = id;
        }
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const initials = personal.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('');

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0118]/80 backdrop-blur-xl border-b border-purple-900/30 shadow-[0_4px_30px_rgba(126,34,206,0.12)]'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8"
        aria-label="Primary navigation"
      >
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 font-display font-bold text-xl tracking-tight text-white group"
          aria-label="Go to top"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-sm font-bold shadow-[0_0_16px_rgba(139,92,246,0.5)] group-hover:shadow-[0_0_28px_rgba(139,92,246,0.75)] transition-shadow duration-300">
            {initials}
          </span>
          <span className="hidden sm:block">
            <span className="gradient-text">{personal.name.split(' ')[0]}</span>
            &nbsp;{personal.name.split(' ').slice(1).join(' ')}
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  active === link.href.replace('#', '')
                    ? 'text-purple-300'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
                {active === link.href.replace('#', '') && (
                  <span
                    className="absolute left-1/2 -bottom-0.5 -translate-x-1/2 h-0.5 w-4 rounded-full bg-purple-400"
                    aria-hidden="true"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden lg:inline-flex btn-primary text-sm py-2.5 px-5"
          aria-label="Contact Sakshi"
        >
          Get in Touch
        </a>

        {/* Hamburger */}
        <button
          className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-lg border border-purple-900/40 bg-white/5 hover:bg-white/10 transition-colors"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span
            className={`block h-0.5 w-5 rounded bg-gray-300 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
          />
          <span
            className={`block h-0.5 w-5 rounded bg-gray-300 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block h-0.5 w-5 rounded bg-gray-300 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-[#0d0519]/95 backdrop-blur-xl border-t border-purple-900/30`}
        aria-hidden={!menuOpen}
      >
        <ul className="flex flex-col p-4 gap-1" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={closeMenu}
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active === link.href.replace('#', '')
                    ? 'bg-purple-500/15 text-purple-300'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a href="#contact" onClick={closeMenu} className="btn-primary w-full justify-center text-sm py-2.5">
              Get in Touch
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
