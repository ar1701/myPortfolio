import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Network, X } from 'lucide-react';
import { projectsData } from '../../data';
import ArchitectureDiagram from '../ArchitectureDiagram';

const ProjectsSection = () => {
  const [activeArch, setActiveArch] = useState(null);

  const featuredProjects = projectsData.filter(p => p.featured !== false);
  const archiveProjects = projectsData.filter(p => p.featured === false);

  useEffect(() => {
    if (!activeArch) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveArch(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArch]);

  return (
    <div className="fade-in" style={{ padding: '24px' }}>
      <h2 style={{ fontSize: '32px', fontFamily: 'var(--font-heading)', marginBottom: '8px' }}>{">"} ls ./projects --featured</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '28px' }}>
        Highlighted engineering case studies across AI products, applied ML, and robotics. Click <strong>Architecture</strong> on any project to inspect its system design.
      </p>

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <button 
          onClick={() => document.getElementById('projects-gallery').scrollBy({ left: -340, behavior: 'smooth' })}
          aria-label="Scroll projects left"
          style={{ 
            position: 'absolute', 
            left: '-20px', 
            zIndex: 10, 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            background: 'var(--mat-surface)', 
            border: '1px solid var(--mat-border)',
            color: 'var(--text-primary)',
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            cursor: 'pointer',
            boxShadow: 'var(--mat-shadow-lg)'
          }}
          onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--accent-primary)'; e.currentTarget.style.color = 'var(--accent-primary)'; }}
          onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--mat-border)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
        >
          <ChevronLeft size={20} />
        </button>

        <div id="projects-gallery" className="gallery-container" style={{ flex: 1 }}>
          {featuredProjects.map((proj, idx) => (
            <div key={idx} className="omni-block gallery-card" style={{ padding: '0', display: 'flex', flexDirection: 'column', background: 'var(--mat-surface)', flexShrink: 0 }}>
              <div style={{ height: '190px', width: '100%', overflow: 'hidden', borderBottom: '1px solid var(--mat-border)' }}>
                <img src={proj.image} alt={proj.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }} onMouseOver={e => e.currentTarget.style.transform='scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform='scale(1)'} />
              </div>
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>{proj.title}</h3>
                {proj.problem ? (
                  <div style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: 1.55, flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <p style={{ margin: 0 }}><strong style={{ color: 'var(--text-primary)' }}>Problem:</strong> {proj.problem}</p>
                    <p style={{ margin: 0 }}><strong style={{ color: 'var(--text-primary)' }}>Solution:</strong> {proj.solution}</p>
                    <p style={{ margin: 0 }}><strong style={{ color: 'var(--text-primary)' }}>Engineering:</strong> {proj.engineering}</p>
                  </div>
                ) : (
                  <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6, flex: 1 }}>{proj.desc}</p>
                )}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '16px 0' }}>
                  {proj.tags.map((tag, i) => (
                    <span key={i} className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', fontSize: '11px' }}>{tag}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {proj.architecture && (
                    <button
                      type="button"
                      onClick={() => setActiveArch(proj)}
                      className="btn btn-secondary"
                      style={{ width: '100%', padding: '8px', fontSize: '13px', justifyContent: 'center', gap: '6px', borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)' }}
                    >
                      <Network size={14} /> View Architecture
                    </button>
                  )}
                  <div style={{ display: 'flex', gap: '12px' }}>
                    {proj.demo && (
                      <a href={proj.demo} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ flex: 1, padding: '8px', fontSize: '13px', justifyContent: 'center' }}>Visit <ExternalLink size={14}/></a>
                    )}
                    {proj.repo && (
                      <a href={proj.repo} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ flex: 1, padding: '8px', fontSize: '13px', justifyContent: 'center' }}>Source <i className="fab fa-github"></i></a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={() => document.getElementById('projects-gallery').scrollBy({ left: 340, behavior: 'smooth' })}
          aria-label="Scroll projects right"
          style={{ 
            position: 'absolute', 
            right: '-20px', 
            zIndex: 10, 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            background: 'var(--mat-surface)', 
            border: '1px solid var(--mat-border)',
            color: 'var(--text-primary)',
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            cursor: 'pointer',
            boxShadow: 'var(--mat-shadow-lg)'
          }}
          onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--accent-primary)'; e.currentTarget.style.color = 'var(--accent-primary)'; }}
          onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--mat-border)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {archiveProjects.length > 0 && (
        <div style={{ marginTop: '48px' }}>
          <h3 style={{ fontSize: '20px', fontFamily: 'var(--font-heading)', marginBottom: '16px', color: 'var(--text-secondary)' }}>
            {">"} ls ./projects/archive
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {archiveProjects.map((proj, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', background: 'var(--mat-surface)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                  <h4 style={{ fontSize: '17px', margin: 0 }}>{proj.title}</h4>
                  <div style={{ display: 'flex', gap: '10px', fontSize: '13px' }}>
                    {proj.demo && (
                      <a href={proj.demo} target="_blank" rel="noreferrer" style={{ color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        Demo <ExternalLink size={12} />
                      </a>
                    )}
                    {proj.repo && (
                      <a href={proj.repo} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <i className="fab fa-github"></i>
                      </a>
                    )}
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.55, margin: 0, flex: 1 }}>{proj.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {proj.tags.map((tag, i) => (
                    <span key={i} className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', fontSize: '11px' }}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Architecture Diagram Modal */}
      {activeArch && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeArch.title} system architecture`}
          onClick={() => setActiveArch(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            background: 'rgba(0, 0, 0, 0.72)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '820px',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: 'var(--bg-primary)',
              border: '1px solid var(--mat-border)',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', borderBottom: '1px solid var(--mat-border)', paddingBottom: '14px' }}>
              <div>
                <div style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px' }}>
                  System Architecture
                </div>
                <h3 style={{ fontSize: '22px', margin: 0 }}>{activeArch.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArch(null)}
                aria-label="Close architecture modal"
                style={{
                  background: 'var(--mat-surface)',
                  border: '1px solid var(--mat-border)',
                  borderRadius: '8px',
                  width: '34px',
                  height: '34px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-primary)',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: 'var(--mat-surface)', border: '1px solid var(--mat-border)', borderRadius: '12px', padding: '16px' }}>
              <ArchitectureDiagram architecture={activeArch.architecture} title={activeArch.title} />
            </div>

            {activeArch.problem && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', fontSize: '13.5px', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--mat-surface)', border: '1px solid var(--mat-border)' }}>
                  <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>Problem</strong>
                  {activeArch.problem}
                </div>
                <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--mat-surface)', border: '1px solid var(--mat-border)' }}>
                  <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>Solution</strong>
                  {activeArch.solution}
                </div>
                <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--mat-surface)', border: '1px solid var(--mat-border)' }}>
                  <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>Engineering</strong>
                  {activeArch.engineering}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {activeArch.tags.map((tag, i) => (
                  <span key={i} className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', fontSize: '11px' }}>{tag}</span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                {activeArch.demo && (
                  <a href={activeArch.demo} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '8px 14px', fontSize: '13px', gap: '6px' }}>Visit <ExternalLink size={14} /></a>
                )}
                {activeArch.repo && (
                  <a href={activeArch.repo} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '8px 14px', fontSize: '13px', gap: '6px' }}>Source <i className="fab fa-github"></i></a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsSection;
