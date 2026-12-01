import { education } from '../data/content.js';

export default function Education() {
  return (
    <div className="reveal">
      <p className="section-eyebrow mb-3">Education</p>
      <h2 className="section-title mb-12">My academic journey</h2>

      <div className="relative pl-8 sm:pl-0">
        {/* Timeline line (desktop: left-aligned card layout) */}
        <div
          className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-purple-500 via-indigo-500 to-transparent sm:left-[7px]"
          aria-hidden="true"
        />

        <ol className="space-y-10" role="list">
          <li className="relative sm:pl-12">
            {/* Timeline node */}
            <span
              className="absolute left-[-4px] sm:left-0 top-2 h-4 w-4 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 shadow-[0_0_14px_rgba(168,85,247,0.8)]"
              aria-hidden="true"
            />

            <article className="glass-card p-8 max-w-3xl">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-700/40 bg-purple-900/25 px-3 py-1 text-xs font-medium text-purple-300 mb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" aria-hidden="true" />
                    {education.status}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white leading-snug">
                    {education.college}
                  </h3>
                  <p className="text-purple-300/90 mt-1">{education.city}</p>
                </div>
              </div>

              <p className="text-gray-300 font-medium mb-1">{education.degree}</p>
              <p className="text-gray-500 text-sm mb-6">{education.university}</p>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-white/[0.03] border border-purple-900/30 p-4">
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Semester</p>
                  <p className="font-display text-lg font-bold text-white">{education.semester}</p>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-purple-900/30 p-4">
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">CGPA</p>
                  <p className="font-display text-lg font-bold gradient-text">{education.cgpa}</p>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-purple-900/30 p-4">
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Affiliation</p>
                  <p className="font-display text-lg font-bold text-white">VTU</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {education.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-indigo-800/40 bg-indigo-950/30 px-3 py-1 text-xs text-indigo-300/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </li>
        </ol>
      </div>
    </div>
  );
}
