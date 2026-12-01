import { projects } from '../data/content.js';

function PlaceholderCard({ index, delay = 0 }) {
  return (
    <article
      className="glass-card relative overflow-hidden p-7 flex flex-col min-h-56 items-center justify-center text-center group reveal"
      style={{ transitionDelay: `${delay}ms` }}
      aria-label={`Project placeholder ${index + 1}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(20rem_circle_at_center,rgba(168,85,247,0.08),transparent_70%)]"
        aria-hidden="true"
      />

      {/* Dashed border ring */}
      <div
        className="mb-5 h-16 w-16 rounded-2xl flex items-center justify-center border-2 border-dashed border-purple-800/60"
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="w-7 h-7 text-purple-700/70"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
      </div>

      <span className="text-xs font-semibold tracking-widest text-purple-600/80 uppercase mb-2">
        Project {index + 1}
      </span>
      <p className="text-sm text-gray-600">
        Your next project goes here. Add details in{' '}
        <code className="text-purple-700/80 font-mono">src/data/content.js</code>.
      </p>
    </article>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="glass-card relative overflow-hidden p-7 flex flex-col group">
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(22rem_circle_at_top_right,rgba(99,102,241,0.1),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-4 mb-4">
        <h3 className="text-lg font-semibold text-white leading-snug">{project.name}</h3>
        <div className="flex gap-2 shrink-0">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub repository`}
              className="h-9 w-9 flex items-center justify-center rounded-lg border border-purple-800/40 bg-white/5 hover:bg-white/10 hover:border-purple-500/60 transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-gray-400" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} live demo`}
              className="h-9 w-9 flex items-center justify-center rounded-lg border border-purple-800/40 bg-white/5 hover:bg-white/10 hover:border-purple-500/60 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-gray-400" aria-hidden="true">
                <path d="M12.232 4.232a2.5 2.5 0 0 1 3.536 3.536l-1.225 1.224a.75.75 0 0 0 1.061 1.06l1.224-1.224a4 4 0 0 0-5.656-5.656l-3 3a4 4 0 0 0 .225 5.865.75.75 0 0 0 .977-1.138 2.5 2.5 0 0 1-.142-3.667l3-3Z" />
                <path d="M11.603 7.963a.75.75 0 0 0-.977 1.138 2.5 2.5 0 0 1 .142 3.667l-3 3a2.5 2.5 0 0 1-3.536-3.536l1.225-1.224a.75.75 0 0 0-1.061-1.06l-1.224 1.224a4 4 0 1 0 5.656 5.656l3-3a4 4 0 0 0-.225-5.865Z" />
              </svg>
            </a>
          )}
        </div>
      </div>

      <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {(project.tech ?? []).map((t) => (
          <span key={t} className="rounded-full border border-indigo-800/40 bg-indigo-950/30 px-2.5 py-0.5 text-xs text-indigo-300/90">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  const hasRealProjects = projects.some((p) => p.status !== 'placeholder');

  return (
    <div>
      <div className="reveal">
        <p className="section-eyebrow mb-3">Projects</p>
        <h2 className="section-title mb-4">Things I've built</h2>
        <p className="text-gray-400 max-w-2xl mb-12">
          {hasRealProjects
            ? 'A selection of projects from my work and learning journey.'
            : 'Projects I build as I grow will appear here. Watch this space!'}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) =>
          project.status === 'placeholder' ? (
            <PlaceholderCard key={project.id} index={i} delay={i * 90} />
          ) : (
            <div
              key={project.id}
              className="reveal"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          )
        )}
      </div>

      {/* Add-projects hint */}
      <p className="mt-10 text-center text-sm text-gray-600">
        Add projects by editing{' '}
        <code className="font-mono text-purple-700/80">src/data/content.js</code>
      </p>
    </div>
  );
}
