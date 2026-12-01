import { useEffect, useState } from 'react';
import { personal } from '../data/content.js';

/* ─── Animated code badge (now smaller, floats over the photo) ───────────── */
const CODE_LINES = [
  'class Sakshi:',
  '    cgpa    = 8.8',
  '    skills  = ["C","Java","Python"]',
  '    goal    = "Build & Innovate"',
];

function CodeBadge() {
  const [displayed, setDisplayed] = useState([]);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (lineIdx >= CODE_LINES.length) { setDone(true); return; }
    const line = CODE_LINES[lineIdx];
    if (charIdx < line.length) {
      const t = setTimeout(() => {
        setDisplayed((prev) => {
          const copy = [...prev];
          copy[lineIdx] = (copy[lineIdx] ?? '') + line[charIdx];
          return copy;
        });
        setCharIdx((c) => c + 1);
      }, 48);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => { setLineIdx((i) => i + 1); setCharIdx(0); }, 90);
      return () => clearTimeout(t);
    }
  }, [lineIdx, charIdx, done]);

  return (
    <div
      className="rounded-xl overflow-hidden border border-purple-800/50 bg-[#0a0120]/90 backdrop-blur-sm shadow-[0_8px_32px_rgba(126,34,206,0.35)]"
      aria-hidden="true"
    >
      {/* chrome */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-white/5 border-b border-purple-900/30">
        <span className="h-2 w-2 rounded-full bg-red-500/70" />
        <span className="h-2 w-2 rounded-full bg-yellow-500/70" />
        <span className="h-2 w-2 rounded-full bg-green-500/70" />
        <span className="ml-2 text-[10px] text-gray-500 font-mono">sakshi.py</span>
      </div>
      {/* lines */}
      <div className="px-4 py-3 font-mono text-xs leading-6">
        {CODE_LINES.map((_, i) => {
          const content = displayed[i] ?? '';
          const isCurrent = i === lineIdx && !done;
          const color = i === 0 ? 'text-purple-400' : content.includes('=') ? 'text-blue-300' : 'text-indigo-300';
          return (
            <div key={i} className="flex">
              <span className="select-none text-gray-600 w-4 mr-3 text-right shrink-0">{i + 1}</span>
              <span className={`${color} whitespace-pre`}>
                {content}
                {isCurrent && <span className="caret" aria-hidden="true" />}
              </span>
            </div>
          );
        })}
        {done && (
          <div className="flex mt-0.5">
            <span className="select-none text-gray-600 w-4 mr-3 text-right shrink-0">{CODE_LINES.length + 1}</span>
            <span className="text-green-400 text-[10px]">▶ Running…</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Profile photo with glow frame ─────────────────────────────────────── */
function ProfileVisual({ mounted }) {
  return (
    <div
      className={`relative flex justify-center items-start transition-all duration-1000 delay-300 ${
        mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      {/* Outer ambient glow */}
      <div
        className="absolute inset-0 rounded-[2rem] blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(168,85,247,0.28) 0%, rgba(99,102,241,0.18) 50%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      {/* Spinning conic-gradient border ring */}
      <div className="relative" style={{ padding: '3px', borderRadius: '1.75rem' }}>
        {/* animated border layer */}
        <div
          className="absolute inset-0 rounded-[1.75rem] pointer-events-none"
          style={{
            background:
              'conic-gradient(from 0deg, #a855f7, #6366f1, #a855f7, #818cf8, #a855f7)',
            padding: '3px',
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            animation: 'border-spin 6s linear infinite',
          }}
          aria-hidden="true"
        />

        {/* Inner card with photo */}
        <div
          className="relative overflow-hidden float-slow"
          style={{
            borderRadius: '1.6rem',
            width: 'clamp(240px, 38vw, 340px)',
            aspectRatio: '3 / 4',
            boxShadow:
              '0 0 0 1px rgba(168,85,247,0.25), 0 24px 60px rgba(99,102,241,0.3), inset 0 1px 0 rgba(255,255,255,0.08)',
          }}
        >
          {/* Background fill for letterbox areas */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(160deg, #130829 0%, #0d0520 50%, #0a0118 100%)',
            }}
            aria-hidden="true"
          />

          <img
            src="/images/sakshi-profile.webp"
            alt="Sakshi S Kabbakki - Computer Science Engineering Student"
            className="relative w-full h-full transition-transform duration-700 ease-out hover:scale-105"
            style={{
              objectFit: 'cover',
              objectPosition: 'center 12%',
            }}
            loading="eager"
            fetchPriority="high"
          />

          {/* Subtle bottom-to-top gradient overlay so text chips sit cleanly */}
          <div
            className="absolute bottom-0 inset-x-0 h-28 pointer-events-none"
            style={{
              background:
                'linear-gradient(to top, rgba(10,1,24,0.75) 0%, transparent 100%)',
            }}
            aria-hidden="true"
          />

          {/* Status badge */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap flex items-center gap-1.5 rounded-full border border-purple-700/50 bg-[#0a0118]/80 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-purple-200 shadow-lg">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
            Available for opportunities
          </div>
        </div>
      </div>

      {/* Floating code badge — bottom-right overlap */}
      <div
        className="absolute -bottom-6 -right-4 w-56 sm:w-64 z-10 transition-all duration-1000 delay-700"
        style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(16px)' }}
      >
        <CodeBadge />
      </div>

      {/* Floating CGPA chip — top-left overlap */}
      <div
        className="absolute -top-4 -left-4 z-10 transition-all duration-700 delay-500"
        style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(-12px)' }}
        aria-hidden="true"
      >
        <div className="flex items-center gap-2 rounded-2xl border border-purple-700/50 bg-[#0d0520]/90 backdrop-blur-sm px-4 py-2.5 shadow-[0_8px_24px_rgba(126,34,206,0.3)]">
          <span className="text-lg">🎓</span>
          <div>
            <p className="text-[10px] text-gray-500 leading-none mb-0.5">CGPA</p>
            <p className="text-sm font-bold gradient-text leading-none">8.8 / 10</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Hero section ───────────────────────────────────────────────────────── */
export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center scroll-mt-0"
      aria-label="Introduction"
    >
      {/* Decorative orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="hero-grid" />
        <div className="absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-purple-700/15 blur-3xl" />
        <div className="absolute top-20 right-0 h-[400px] w-[400px] rounded-full bg-indigo-700/12 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-[350px] w-[350px] rounded-full bg-violet-800/10 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-28 pb-24 flex flex-col xl:flex-row items-center gap-16 xl:gap-24">

        {/* ── Left: Text ───────────────────────────────────────────────── */}
        <div className="flex-1 text-center xl:text-left order-2 xl:order-1">

          {/* Greeting */}
          <div className={`transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="inline-flex items-center gap-2 section-eyebrow mb-5">
              <span>👋</span> Hi, I'm Sakshi
            </span>
          </div>

          {/* Name */}
          <h1
            className={`font-display text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none mb-6 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <span className="text-white block">Sakshi</span>
            <span className="gradient-text block">S Kabbakki</span>
          </h1>

          {/* Role badges */}
          <div
            className={`flex flex-wrap gap-2 justify-center xl:justify-start mb-6 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-700/50 bg-purple-900/25 px-3.5 py-1 text-sm font-medium text-purple-200">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true"><path d="M11.5 2A1.5 1.5 0 0 0 10 3.5v9A1.5 1.5 0 0 0 11.5 14h1A1.5 1.5 0 0 0 14 12.5v-9A1.5 1.5 0 0 0 12.5 2h-1ZM3.5 2A1.5 1.5 0 0 0 2 3.5v9A1.5 1.5 0 0 0 3.5 14h1A1.5 1.5 0 0 0 6 12.5v-9A1.5 1.5 0 0 0 4.5 2h-1Z"/></svg>
              Aspiring Software Developer
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-700/50 bg-indigo-900/25 px-3.5 py-1 text-sm font-medium text-indigo-200">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true"><path d="M7 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0Z"/><path fillRule="evenodd" d="M3.5 2A1.5 1.5 0 0 0 2 3.5v9A1.5 1.5 0 0 0 3.5 14h9a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 12.5 2h-9ZM3 3.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5v-5Z" clipRule="evenodd"/></svg>
              CSE Student · VTU · 3rd Sem
            </span>
          </div>

          {/* Intro */}
          <p
            className={`text-gray-400 text-base sm:text-lg leading-relaxed max-w-lg mx-auto xl:mx-0 mb-10 transition-all duration-700 delay-[400ms] ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {personal.intro}
          </p>

          {/* CTA buttons */}
          <div
            className={`flex flex-wrap gap-4 justify-center xl:justify-start transition-all duration-700 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <a href="#projects" className="btn-primary pulse-glow">
              <span>Explore My Projects</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                <path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#contact" className="btn-ghost">
              Contact Me
            </a>
          </div>

          {/* Stat chips */}
          <div
            className={`mt-10 flex flex-wrap gap-3 justify-center xl:justify-start transition-all duration-700 delay-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {[
              { label: 'CGPA',      value: '8.8 / 10',      cls: 'border-purple-700/40 bg-purple-900/20' },
              { label: 'Languages', value: 'C · Java · Python', cls: 'border-indigo-700/40 bg-indigo-900/20' },
              { label: 'College',   value: 'PESITM',         cls: 'border-violet-700/40 bg-violet-900/20' },
            ].map((chip) => (
              <div key={chip.label} className={`flex items-center gap-2 rounded-full border ${chip.cls} px-4 py-2 text-sm`}>
                <span className="text-gray-400">{chip.label}:</span>
                <span className="font-semibold text-white">{chip.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Profile Photo ─────────────────────────────────────── */}
        <div className="flex-shrink-0 order-1 xl:order-2 pb-10 xl:pb-0">
          <ProfileVisual mounted={mounted} />
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-purple-400 transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">scroll</span>
        <span className="h-10 w-6 rounded-full border-2 border-current flex justify-center pt-2">
          <span className="h-1.5 w-1.5 rounded-full bg-current animate-bounce" />
        </span>
      </a>
    </section>
  );
}
