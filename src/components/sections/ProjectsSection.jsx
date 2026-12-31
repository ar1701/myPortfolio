import React, { useState, useMemo } from 'react';
import { ExternalLink, Network, Sparkles, ChevronDown } from 'lucide-react';
import { projectsData } from '../../data';

const FILTERS = [
  { id: 'all', label: 'All Work' },
  { id: 'ai', label: 'AI / LLM' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'robotics', label: 'Robotics' }
];

const matchesFilter = (proj, filter) => {
  if (filter === 'all') return true;
  const hay = `${proj.title} ${proj.tags.join(' ')}`.toLowerCase();
  if (filter === 'ai') return /ai|ml|groq|openrouter|sarvam|gemini|vit|ocr|llm/.test(hay);
  if (filter === 'fullstack') return /react|node|express|mongodb|supabase|razorpay/.test(hay);
  if (filter === 'robotics') return /ros2|gazebo|nav2|slam|robot|rover/.test(hay);
  return true;
};

const ProjectsSection = ({ onSelectArchitecture }) => {
  const [filter, setFilter] = useState('all');
  const [expandedMap, setExpandedMap] = useState({});

  const toggleProject = (title) => {
    setExpandedMap((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const featuredProjects = useMemo(
    () => projectsData.filter((p) => p.featured !== false && matchesFilter(p, filter)),
    [filter]
  );
  const archiveProjects = useMemo(
    () => projectsData.filter((p) => p.featured === false && matchesFilter(p, filter)),
    [filter]
  );

  return (
    <section id="projects" className="section-wrapper reveal">
      <div className="section-header">
        <span className="section-eyebrow">Selected Work</span>
        <h2 className="section-title">
          Case studies &amp; <span className="text-gradient">shipped systems</span>.
        </h2>
        <p className="section-subtitle">
          Production apps, applied AI pipelines, and autonomous robotics. Click{' '}
          <strong style={{ color: 'var(--text-primary)' }}>Architecture</strong> on any project to inspect its system
          design diagram.
        </p>
      </div>

      <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            className={`filter-pill ${filter === f.id ? 'active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="projects-spotlight-grid">
        {featuredProjects.map((proj, idx) => {
          const isFlagship = filter === 'all' && idx === 0;
          return (
            <article
              key={proj.title}
              className={`surface-card project-card ${isFlagship ? 'project-card--flagship' : ''}`}
            >
              <div
                className="project-media"
                style={proj.imageBg ? { background: proj.imageBg } : undefined}
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  loading={isFlagship ? 'eager' : 'lazy'}
                  style={
                    proj.imageFit === 'contain'
                      ? { objectFit: 'contain', padding: '14px' }
                      : undefined
                  }
                />
                {isFlagship && (
                  <span className="project-media-badge">
                    <Sparkles size={12} color="#fbbf24" /> Flagship Product
                  </span>
                )}
                {!isFlagship && proj.tags?.[0] && (
                  <span className="project-media-badge">{proj.tags[0]}</span>
                )}
              </div>

              <div className="project-body">
                <div className="project-title-row">
                  <h3 className="project-title">{proj.title}</h3>
                  {proj.demo && (
                    <a
                      href={proj.demo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${proj.title} live demo`}
                      style={{ color: 'var(--text-muted)', display: 'inline-flex', padding: '4px' }}
                    >
                      <ExternalLink size={17} />
                    </a>
                  )}
                </div>

                {proj.problem ? (
                  <div className={`project-details-wrap ${expandedMap[proj.title] ? 'is-expanded' : ''}`}>
                    <div className="project-details">
                      <p>
                        <strong>Problem:</strong> {proj.problem}
                      </p>
                      <p>
                        <strong>Solution:</strong> {proj.solution}
                      </p>
                      <p>
                        <strong>Engineering:</strong> {proj.engineering}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="project-details-toggle"
                      onClick={() => toggleProject(proj.title)}
                      aria-expanded={Boolean(expandedMap[proj.title])}
                    >
                      <span>{expandedMap[proj.title] ? 'Hide details' : 'Read details'}</span>
                      <ChevronDown
                        size={14}
                        style={{
                          transform: expandedMap[proj.title] ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.25s ease'
                        }}
                      />
                    </button>
                  </div>
                ) : (
                  <p className="project-details">{proj.desc}</p>
                )}

                <div className="project-tags">
                  {proj.tags.slice(0, isFlagship ? 9 : 6).map((tag) => (
                    <span key={tag} className="tech-chip">
                      {tag}
                    </span>
                  ))}
                  {!isFlagship && proj.tags.length > 6 && (
                    <span className="tech-chip">+{proj.tags.length - 6}</span>
                  )}
                </div>

                <div className="project-actions">
                  {proj.architecture && (
                    <button
                      type="button"
                      onClick={() => onSelectArchitecture(proj)}
                      className="btn btn-accent btn-sm"
                    >
                      <Network size={14} /> Architecture
                    </button>
                  )}
                  {proj.demo && (
                    <a
                      href={proj.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      Live Demo <ExternalLink size={13} />
                    </a>
                  )}
                  {proj.repo && (
                    <a
                      href={proj.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <i className="fab fa-github" /> Source
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {archiveProjects.length > 0 && (
        <div style={{ marginTop: '56px' }}>
          <h3
            style={{
              fontSize: '14px',
              fontFamily: 'var(--font-mono)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--text-muted)',
              marginBottom: '16px'
            }}
          >
            More Shipped Projects
          </h3>
          <div className="archive-grid">
            {archiveProjects.map((proj) => (
              <div key={proj.title} className="surface-card archive-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                  <h4 style={{ fontSize: '17px' }}>{proj.title}</h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {proj.demo && (
                      <a
                        href={proj.demo}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: 'var(--accent-primary)', fontSize: '13px', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        Demo <ExternalLink size={12} />
                      </a>
                    )}
                    {proj.repo && (
                      <a
                        href={proj.repo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${proj.title} GitHub repository`}
                        style={{ color: 'var(--text-secondary)', fontSize: '15px' }}
                      >
                        <i className="fab fa-github" />
                      </a>
                    )}
                  </div>
                </div>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.58, flex: 1 }}>
                  {proj.desc}
                </p>
                <div className="project-tags">
                  {proj.tags.map((tag) => (
                    <span key={tag} className="tech-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
