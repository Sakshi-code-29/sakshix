import { achievements } from '../data/content.js';

export default function Achievements() {
  const isEmpty = achievements.length === 0;

  return (
    <div className="reveal">
      <p className="section-eyebrow mb-3">Achievements</p>
      <h2 className="section-title mb-4">Milestones &amp; recognition</h2>
      <p className="text-gray-400 max-w-2xl mb-12">
        Academic achievements, certifications, hackathons and coding accomplishments.
      </p>

      {isEmpty ? (
        <div className="rounded-2xl border border-dashed border-purple-900/40 bg-purple-950/10 p-14 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-dashed border-purple-800/40 mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="w-7 h-7 text-purple-700/60"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35M18.75 4.236c.982.143 1.954.317 2.916.52a6.003 6.003 0 0 1-5.395 5.491m2.479-5.491V4.5a24.65 24.65 0 0 0-5.728-.72" />
            </svg>
          </div>
          <p className="text-gray-500 mb-2 font-medium">Your achievements will appear here.</p>
          <p className="text-sm text-gray-600">
            Add certifications, hackathons and academic accomplishments in{' '}
            <code className="font-mono text-purple-700/80">src/data/content.js</code>.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <article
              key={i}
              className="glass-card group p-7 relative overflow-hidden reveal"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(18rem_circle_at_top_right,rgba(250,204,21,0.07),transparent_60%)]"
                aria-hidden="true"
              />
              {a.tag && (
                <span className="inline-block rounded-full border border-yellow-700/40 bg-yellow-900/20 px-2.5 py-0.5 text-xs text-yellow-300 mb-4">
                  {a.tag}
                </span>
              )}
              <h3 className="font-semibold text-white mb-2 leading-snug">{a.title}</h3>
              {a.description && <p className="text-sm text-gray-400 mb-3">{a.description}</p>}
              {a.date && <p className="text-xs text-gray-600">{a.date}</p>}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
