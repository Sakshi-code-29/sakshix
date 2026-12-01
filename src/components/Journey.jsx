import { learningJourney } from '../data/content.js';

export default function Journey() {
  return (
    <div>
      <div className="reveal">
        <p className="section-eyebrow mb-3">Learning Journey</p>
        <h2 className="section-title mb-4">What I'm focused on right now</h2>
        <p className="text-gray-400 max-w-2xl mb-12">
          Every great developer starts with strong fundamentals. Here's what I'm actively investing in.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {learningJourney.map((item, i) => (
          <article
            key={i}
            className="glass-card group p-7 relative overflow-hidden reveal"
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(20rem_circle_at_top_right,rgba(168,85,247,0.07),transparent_70%)]"
              aria-hidden="true"
            />

            <div className="flex items-start gap-5">
              <div className="flex-shrink-0 h-14 w-14 rounded-xl bg-gradient-to-br from-purple-900/60 to-indigo-900/60 border border-purple-800/30 flex items-center justify-center text-2xl">
                {item.icon}
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Progress call-out */}
      <div className="mt-10 glass-card p-6 flex flex-col sm:flex-row items-center gap-5">
        <div className="text-4xl" aria-hidden="true">🌱</div>
        <div>
          <p className="font-semibold text-white mb-1">The journey continues</p>
          <p className="text-sm text-gray-400">
            I approach learning with curiosity and consistency — a little progress every day compounds into big
            results.
          </p>
        </div>
      </div>
    </div>
  );
}
