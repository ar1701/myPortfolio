import React, { useState } from 'react';
import { Award, ChevronDown, Building2, Globe } from 'lucide-react';
import { experienceData } from '../../data';

const ExperienceSection = () => {
  const [expandedIdx, setExpandedIdx] = useState(0);

  const toggleExpand = (idx) => {
    setExpandedIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="experience" className="section-wrapper reveal">
      <div className="section-header">
        <span className="section-eyebrow">Experience</span>
        <h2 className="section-title">
          Where I&apos;ve built &amp; <span className="text-gradient">shipped</span>.
        </h2>
        <p className="section-subtitle">
          Five internships spanning hybrid cloud data platforms, full-stack AI products, embedded firmware, and Mars
          Rover robotics.
        </p>
      </div>

      <div className="exp-timeline">
        {experienceData.map((exp, idx) => {
          const isOpen = expandedIdx === idx;
          return (
            <article
              key={`${exp.company}-${exp.title}`}
              className={`surface-card exp-card ${isOpen ? 'expanded' : ''}`}
              onClick={() => toggleExpand(idx)}
            >
              <div className="exp-header">
                <div className="exp-company-wrap">
                  <div className="exp-logo">
                    <img src={exp.image} alt={exp.company} loading="lazy" />
                  </div>
                  <div>
                    <h3 className="exp-title">{exp.title}</h3>
                    <div className="exp-meta">
                      <span className="exp-company">{exp.company}</span>
                      {exp.locationType && (
                        <span className="exp-location-badge">
                          {exp.locationType === 'Remote' ? <Globe size={11} /> : <Building2 size={11} />}
                          {exp.locationType}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="exp-right">
                  <span className="exp-period">{exp.period}</span>
                  <button
                    type="button"
                    className="exp-chevron"
                    aria-label={isOpen ? 'Collapse details' : 'Expand details'}
                    aria-expanded={isOpen}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleExpand(idx);
                    }}
                  >
                    <ChevronDown size={16} />
                  </button>
                </div>
              </div>

              <div className="exp-body">
                <div className="exp-body-inner">
                  <ul className="exp-bullets">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i} dangerouslySetInnerHTML={{ __html: bullet }} />
                    ))}
                  </ul>
                  {exp.cert && (
                    <a
                      href={exp.cert}
                      target="_blank"
                      rel="noreferrer"
                      className="exp-cert-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Award size={14} /> View Internship Certificate
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ExperienceSection;
