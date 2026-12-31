import React from 'react';
import { achievementsData } from '../../data';

const AchievementsSection = () => {
  return (
    <section id="achievements" className="section-wrapper reveal">
      <div className="section-header">
        <span className="section-eyebrow">Recognition</span>
        <h2 className="section-title">
          Awards, leadership &amp; <span className="text-gradient">milestones</span>.
        </h2>
        <p className="section-subtitle">
          Highlights from international robotics competitions, hackathons, student engineering leadership, and
          academics.
        </p>
      </div>

      <div className="achievements-grid">
        {achievementsData.map((ach) => (
          <div
            key={ach.title}
            className="surface-card achievement-card"
            style={{ '--card-accent': ach.color }}
          >
            <div className="achievement-head">
              <div className="achievement-icon">
                <i className={`fas ${ach.icon}`} />
              </div>
              <h3 style={{ fontSize: '18.5px', lineHeight: 1.25 }}>{ach.title}</h3>
            </div>
            <div className="achievement-list">
              {ach.details.map((detail, i) => (
                <div
                  key={i}
                  className="achievement-item"
                  dangerouslySetInnerHTML={{ __html: detail }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AchievementsSection;
