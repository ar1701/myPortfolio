import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, MapPin, Briefcase, GraduationCap, Sparkles, Clock } from 'lucide-react';
import { profileData } from '../../data';

const DashboardSection = () => {
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="hero-section">
      {/* Left: Crisp Value Proposition & CTAs */}
      <div>
        <div className="hero-status-pill">
          <span className="brand-dot" aria-hidden="true" />
          <span>
            Currently at <strong>{profileData.currentRole}</strong> · Open to SWE &amp; AI roles
          </span>
        </div>

        <h1 className="hero-title">
          Engineering <span className="text-gradient">AI products</span> &amp; resilient systems.
        </h1>

        <p className="hero-description">
          Hi, I&apos;m <strong>{profileData.name}</strong> — a Software Engineer and CSE graduate from{' '}
          <strong>CUSAT (9.6+ CGPA)</strong>. From shipping <strong>VectorAI</strong> (an end-to-end WhatsApp AI
          assistant) to leading an international Mars Rover team at the <strong>European Rover Challenge</strong> in
          Poland, I turn hard engineering problems into working software.
        </p>

        <div className="hero-cta-row">
          <a href="#projects" className="btn btn-primary">
            Explore Selected Work <ArrowRight size={16} />
          </a>
          <a
            href={profileData.resume}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
          >
            <Download size={15} /> Resume (PDF)
          </a>
        </div>

        <div className="hero-socials">
          <a
            href={profileData.github}
            target="_blank"
            rel="noreferrer"
            className="social-icon-btn"
            aria-label="GitHub"
            title="GitHub"
          >
            <i className="fab fa-github" />
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noreferrer"
            className="social-icon-btn"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <i className="fab fa-linkedin" />
          </a>
          <a
            href={`mailto:${profileData.email}`}
            className="social-icon-btn"
            aria-label="Email"
            title={profileData.email}
          >
            <i className="fas fa-envelope" />
          </a>
          <a
            href={profileData.instagram}
            target="_blank"
            rel="noreferrer"
            className="social-icon-btn"
            aria-label="Instagram"
            title="Instagram"
          >
            <i className="fab fa-instagram" />
          </a>
        </div>
      </div>

      {/* Right: Proof-of-Work Bento */}
      <div className="hero-visual">
        <div className="surface-card identity-card">
          <div className="identity-top">
            <div className="identity-avatar">
              <img src={profileData.avatar} alt={profileData.name} />
            </div>
            <div className="identity-meta">
              <h2>{profileData.name}</h2>
              <p>Software Engineer · Full-Stack, AI/ML &amp; Robotics</p>
            </div>
          </div>

          <div className="identity-tag-row">
            <span className="identity-tag">
              <Briefcase size={12} color="var(--accent-primary)" /> IBM India (HDM-Db2)
            </span>
            <span className="identity-tag">
              <GraduationCap size={12} color="var(--accent-emerald)" /> CUSAT &apos;26
            </span>
            <span className="identity-tag">
              <Sparkles size={12} color="var(--accent-amber)" /> 2x Hackathon Winner
            </span>
            <span className="identity-tag">
              <MapPin size={12} color="var(--accent-cyan)" /> {profileData.location}
            </span>
            {istTime && (
              <span className="identity-tag">
                <Clock size={12} color="var(--accent-primary)" /> {istTime} IST
              </span>
            )}
          </div>
        </div>

        <div className="hero-stats-grid">
          {profileData.stats.map((stat, idx) => (
            <div key={idx} className="surface-card hero-stat-card">
              <span className="hero-stat-value" style={{ color: stat.accent }}>
                {stat.value}
              </span>
              <span className="hero-stat-label">{stat.label}</span>
              <span className="hero-stat-sub">{stat.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DashboardSection;
