import React from 'react';
import { skillsData } from '../../data';

const SkillsSection = () => {
  return (
    <section id="skills" className="section-wrapper reveal">
      <div className="section-header">
        <span className="section-eyebrow">Capabilities</span>
        <h2 className="section-title">
          Technical <span className="text-gradient">stack &amp; tools</span>.
        </h2>
        <p className="section-subtitle">
          Core languages, cloud databases, LLM tooling, robotics frameworks, and deployment infrastructure I use to
          ship reliable systems.
        </p>
      </div>

      <div className="skills-bento">
        {skillsData.map((group) => (
          <div key={group.category} className="surface-card skill-card">
            <div className="skill-card-head">
              <div className="skill-icon-box">
                <i className={group.icon} />
              </div>
              <h3 className="skill-card-title">{group.category}</h3>
            </div>
            <div className="skill-chips-wrap">
              {group.items.map((item) => (
                <span key={item} className="tech-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
