import React from 'react';

const HIGHLIGHTS = [
  'IBM · HDM-Db2',
  'ERC Poland · World Rank #18',
  'VectorAI',
  '9.6+ CGPA · CUSAT',
  '2x Hackathon Winner',
  'React & Node.js',
  'ROS2 · SLAM · Nav2',
  'PostgreSQL & MongoDB',
  'Groq · OpenRouter · Sarvam AI',
  'Docker & CI/CD',
  'STM32 & ESP32',
  '250+ DSA Solved'
];

const TechMarquee = () => {
  const renderGroup = (keyPrefix) => (
    <div className="marquee-group" aria-hidden={keyPrefix === 'dup'}>
      {HIGHLIGHTS.map((item) => (
        <span key={`${keyPrefix}-${item}`} className="marquee-item">
          <span>{item}</span>
          <span className="marquee-sep" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee-ribbon" aria-label="Highlights and technologies">
      <div className="marquee-track">
        {renderGroup('main')}
        {renderGroup('dup')}
      </div>
    </div>
  );
};

export default TechMarquee;
