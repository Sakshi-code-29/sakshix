import { about, education, personal } from '../data/content.js';

export default function About() {
  return (
    <div className="grid gap-12 lg:grid-cols-5 lg:gap-16 items-start">
      <div className="lg:col-span-3 reveal">
        <p className="section-eyebrow mb-3">About Me</p>
        <h2 className="section-title mb-8">A little bit about who I am</h2>

        <div className="space-y-5 text-gray-300 leading-relaxed">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3" role="list">
          {about.highlights.map((h) => (
            <li
              key={h.label}
              className="flex items-center gap-3 rounded-xl border border-purple-900/30 bg-purple-950/20 px-4 py-3 text-sm text-gray-300"
            >
              <span className="text-lg" aria-hidden="true">{h.icon}</span>
              <span className="font-medium">{h.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Profile card */}
      <aside className="lg:col-span-2 reveal" aria-label="Profile summary">
        <div className="glass-card p-8 sticky top-28">

          {/* Profile photo */}
          <div className="flex flex-col items-center mb-7">
            <div className="relative mb-4">
              {/* glow ring */}
              <div className="absolute inset-0 rounded-full blur-xl bg-purple-500/30 scale-110" aria-hidden="true" />
              <div
                className="relative h-28 w-28 rounded-full overflow-hidden"
                style={{
                  border: '2.5px solid transparent',
                  background: 'linear-gradient(#0d0520,#0d0520) padding-box, linear-gradient(135deg,#a855f7,#6366f1) border-box',
                  boxShadow: '0 0 24px rgba(168,85,247,0.4)',
                }}
              >
                <img
                  src="/images/sakshi-profile.webp"
                  alt="Sakshi S Kabbakki"
                  className="w-full h-full"
                  style={{ objectFit: 'cover', objectPosition: 'center 12%' }}
                  loading="lazy"
                />
              </div>
            </div>
            <p className="font-semibold text-white text-center">{personal.name}</p>
            <p className="text-sm text-purple-300 text-center mt-0.5">{personal.role.split(' | ')[0]}</p>
          </div>

          <dl className="space-y-3 text-sm">
            {[
              ['Education', 'B.E. — CSE'],
              ['Semester', '3rd (Pursuing)'],
              ['CGPA', education.cgpa],
              ['University', 'VTU'],
              ['Location', personal.location],
            ].map(([term, value]) => (
              <div key={term} className="flex items-baseline justify-between gap-4 border-b border-purple-900/20 pb-2.5">
                <dt className="text-gray-500 shrink-0">{term}</dt>
                <dd className="text-gray-200 text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          <a
            href={`mailto:${personal.email}`}
            className="btn-primary w-full justify-center mt-7 text-sm"
          >
            ✉️ &nbsp;Say Hello
          </a>
        </div>
      </aside>
    </div>
  );
}
