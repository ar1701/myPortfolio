import React from 'react';
import { Compass, Layers, Cpu, Rocket } from 'lucide-react';
import { aboutData } from '../../data';

const AboutSection = () => {
  return (
    <section id="about" className="section-wrapper reveal">
      <div className="section-header">
        <span className="section-eyebrow">About</span>
        <h2 className="section-title">
          Building across software, AI &amp; <span className="text-gradient">physical systems</span>.
        </h2>
        <p className="section-subtitle">
          A quick snapshot of how I think, what I enjoy building, and the path that shaped my engineering style.
        </p>
      </div>

      <div className="about-grid">
        <div className="surface-card about-story-card">
          <p>{aboutData.text1}</p>
          <p>{aboutData.text2}</p>

          <div className="about-highlights">
            <div className="about-mini-stat">
              <strong>
                <Layers size={14} style={{ display: 'inline', marginRight: '6px', color: 'var(--accent-primary)', verticalAlign: '-2px' }} />
                End-to-End Products
              </strong>
              <span>From architecture &amp; APIs to polished React UIs</span>
            </div>
            <div className="about-mini-stat">
              <strong>
                <Cpu size={14} style={{ display: 'inline', marginRight: '6px', color: 'var(--accent-emerald)', verticalAlign: '-2px' }} />
                Hardware &amp; Robotics
              </strong>
              <span>ROS2, SLAM, Nav2, STM32 &amp; ESP32 firmware</span>
            </div>
            <div className="about-mini-stat">
              <strong>
                <Rocket size={14} style={{ display: 'inline', marginRight: '6px', color: 'var(--accent-amber)', verticalAlign: '-2px' }} />
                Bias for Shipping
              </strong>
              <span>Live users, real billing, and fast iteration</span>
            </div>
            <div className="about-mini-stat">
              <strong>
                <Compass size={14} style={{ display: 'inline', marginRight: '6px', color: 'var(--accent-cyan)', verticalAlign: '-2px' }} />
                Beyond Tech
              </strong>
              <span>Rubik&apos;s Cube, books, cricket &amp; travel</span>
            </div>
          </div>
        </div>

        <div className="surface-card about-side-card">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Currently Optimizing For
            </span>
            <h3 style={{ fontSize: '20px' }}>High-impact Software &amp; AI Engineering</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {aboutData.beyondTech}
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-chip)',
              border: '1px solid var(--border-subtle)',
              padding: '16px'
            }}
          >
            <img
              className="coder-gif"
              src="/assets/images/coder.gif"
              alt="Developer coding illustration"
              style={{ height: '160px', objectFit: 'contain' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
