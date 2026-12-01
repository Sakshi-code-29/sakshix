import { skills } from '../data/content.js';

/**
 * Skill icons rendered as clean monogram tiles (no external icon deps).
 */
function SkillIcon({ icon, color }) {
  return (
    <span
      className="relative flex h-14 w-14 items-center justify-center rounded-xl font-display text-xl font-bold"
      style={{
        color,
        background: `${color}1a`,
        border: `1px solid ${color}55`,
        boxShadow: `0 0 18px ${color}33`,
      }}
      aria-hidden="true"
    >
      {icon}
    </span>
  );
}

export default function Skills() {
  return (
    <div>
      <div className="reveal">
        <p className="section-eyebrow mb-3">Technical Skills</p>
        <h2 className="section-title mb-4">Tools of my trade</h2>
        <p className="text-gray-400 max-w-2xl mb-12">
          The languages and concepts I work with as I grow as a developer.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, i) => (
          <article
            key={skill.name}
            className="glass-card group p-7 relative overflow-hidden reveal"
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            {/* hover gradient wash */}
            <div
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: `radial-gradient(20rem circle at top right, ${skill.color}14, transparent 70%)` }}
              aria-hidden="true"
            />
            <div className="flex items-start justify-between mb-5">
              <SkillIcon icon={skill.icon} color={skill.color} />
              <span
                className="h-2.5 w-2.5 rounded-full mt-2"
                style={{ background: skill.color, boxShadow: `0 0 10px ${skill.color}` }}
                aria-hidden="true"
              />
            </div>

            <h3 className="text-lg font-semibold text-white mb-2">{skill.name}</h3>
            <p className="text-sm text-gray-400 leading-relaxed">{skill.description}</p>
          </article>
        ))}
      </div>

      {/* Currently learning strip */}
      <div className="mt-10 rounded-2xl border border-indigo-800/30 bg-indigo-950/20 p-6 flex flex-col sm:flex-row items-center gap-4">
        <span className="text-2xl" aria-hidden="true">📚</span>
        <p className="text-sm text-gray-300 text-center sm:text-left">
          <span className="font-semibold text-white">Currently learning:</span> Object-Oriented
          Programming with Java, alongside C and Python practice.
        </p>
      </div>
    </div>
  );
}
