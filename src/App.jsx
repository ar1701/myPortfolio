import React, { useState, useEffect, useCallback } from 'react';
import { ExternalLink, X, Mail, Copy, Check, ArrowUpRight, Download } from 'lucide-react';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import TechMarquee from './components/TechMarquee';
import CommandPalette from './components/CommandPalette';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import DashboardSection from './components/sections/DashboardSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ExperienceSection from './components/sections/ExperienceSection';
import AboutSection from './components/sections/AboutSection';
import SkillsSection from './components/sections/SkillsSection';
import AchievementsSection from './components/sections/AchievementsSection';
import GlimpsesSection from './components/sections/GlimpsesSection';
import GitHubActivity from './components/sections/GitHubActivity';
import TerminalPlayground from './components/sections/TerminalPlayground';
import { profileData } from './data';

const SECTION_IDS = ['hero', 'projects', 'experience', 'about', 'skills', 'achievements', 'glimpses', 'github', 'terminal', 'contact'];

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activeArch, setActiveArch] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Global spotlight cursor coordinates on .surface-card elements
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const handlePointerMove = (e) => {
      const card = e.target.closest?.('.surface-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  // Scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll reveal animations
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Active nav section tracking
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Global Cmd/Ctrl+K shortcut & Escape for modal
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape' && activeArch) {
        setActiveArch(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArch]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  }, []);

  return (
    <div className="site-shell">
      <div
        className="scroll-progress"
        style={{ width: '100%', transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
      <AnimatedBackground />
      <Navbar activeSection={activeSection} onOpenCommand={() => setCmdOpen(true)} />

      <main>
        <DashboardSection />
        <TechMarquee />

        <ProjectsSection onSelectArchitecture={(proj) => setActiveArch(proj)} />
        <div className="section-divider" />

        <ExperienceSection />
        <div className="section-divider" />

        <AboutSection />
        <div className="section-divider" />

        <SkillsSection />
        <div className="section-divider" />

        <AchievementsSection />
        <div className="section-divider" />

        <GitHubActivity />
        <div className="section-divider" />

        <GlimpsesSection />
        <div className="section-divider" />

        <TerminalPlayground onSelectArchitecture={(proj) => setActiveArch(proj)} />

        {/* Contact CTA Section */}
        <section id="contact" className="section-wrapper section-wrapper--compact reveal">
          <div className="surface-card contact-cta-card">
            <span className="section-eyebrow" style={{ marginBottom: '-4px' }}>
              Get In Touch
            </span>
            <h2>
              Let&apos;s build something <span className="text-gradient">meaningful</span> together.
            </h2>
            <p>
              I&apos;m always excited to discuss software engineering roles, AI product ideas, or interesting
              collaborations.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', marginTop: '6px' }}>
              <a href={`mailto:${profileData.email}`} className="btn btn-primary">
                <Mail size={16} /> Say Hello
              </a>
              <button type="button" onClick={handleCopyEmail} className="btn btn-secondary">
                {copiedEmail ? (
                  <>
                    <Check size={15} color="var(--accent-emerald)" /> Copied {profileData.email}
                  </>
                ) : (
                  <>
                    <Copy size={15} /> Copy Email
                  </>
                )}
              </button>
              <a href={profileData.resume} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <Download size={15} /> Resume
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="brand-dot" aria-hidden="true" />
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--text-primary)' }}>
            {profileData.name}
          </span>
          <span>· © {new Date().getFullYear()}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <a href={profileData.github} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            GitHub <ArrowUpRight size={13} />
          </a>
          <a href={profileData.linkedin} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            LinkedIn <ArrowUpRight size={13} />
          </a>
          <a href={`mailto:${profileData.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            Email <ArrowUpRight size={13} />
          </a>
        </div>
      </footer>

      {/* Global Command Palette */}
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onSelectProject={(proj) => setActiveArch(proj)}
      />

      {/* Shared System Architecture Modal */}
      {activeArch && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeArch.title} system architecture`}
          onClick={() => setActiveArch(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '16px',
                borderBottom: '1px solid var(--border-subtle)',
                paddingBottom: '14px'
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--accent-primary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: '4px'
                  }}
                >
                  System Architecture
                </div>
                <h3 style={{ fontSize: '23px' }}>{activeArch.title}</h3>
              </div>
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={() => setActiveArch(null)}
                aria-label="Close architecture modal"
              >
                <X size={17} />
              </button>
            </div>

            <div
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '16px'
              }}
            >
              <ArchitectureDiagram architecture={activeArch.architecture} title={activeArch.title} />
            </div>

            {activeArch.problem && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '12px',
                  fontSize: '13.5px',
                  lineHeight: 1.55,
                  color: 'var(--text-secondary)'
                }}
              >
                <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', background: 'var(--bg-chip)', border: '1px solid var(--border-subtle)' }}>
                  <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>Problem</strong>
                  {activeArch.problem}
                </div>
                <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', background: 'var(--bg-chip)', border: '1px solid var(--border-subtle)' }}>
                  <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>Solution</strong>
                  {activeArch.solution}
                </div>
                <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', background: 'var(--bg-chip)', border: '1px solid var(--border-subtle)' }}>
                  <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>Engineering</strong>
                  {activeArch.engineering}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div className="project-tags">
                {activeArch.tags.map((tag) => (
                  <span key={tag} className="tech-chip">
                    {tag}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                {activeArch.demo && (
                  <a href={activeArch.demo} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                    Live Demo <ExternalLink size={13} />
                  </a>
                )}
                {activeArch.repo && (
                  <a href={activeArch.repo} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                    <i className="fab fa-github" /> Source
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
