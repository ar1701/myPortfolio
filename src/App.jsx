import React, { useState } from 'react';
import ThemeToggle from './components/ThemeToggle';
import AnimatedBackground from './components/AnimatedBackground';
import { aboutData, skillsData, experienceData, projectsData, achievementsData } from './data';
import { 
  Code2, 
  ExternalLink,
  Award,
  ChevronRight,
  ChevronLeft,
  Terminal,
  Cpu,
  Database,
  BrainCircuit,
  FolderOpen,
  FileCode2,
  FileJson,
  FileText,
  Activity,
  User,
  History,
  LayoutDashboard,
  Download,
  Camera
} from 'lucide-react';

import DashboardSection from './components/sections/DashboardSection';
import AboutSection from './components/sections/AboutSection';
import SkillsSection from './components/sections/SkillsSection';
import ExperienceSection from './components/sections/ExperienceSection';
import ProjectsSection from './components/sections/ProjectsSection';
import AchievementsSection from './components/sections/AchievementsSection';
import GlimpsesSection from './components/sections/GlimpsesSection';

function App() {
  const [activeTab, setActiveTab] = useState('hero');

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    
    // For mobile: smooth scroll to the section
    if (window.innerWidth <= 768) {
      const el = document.getElementById(tabId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const Footer = () => (
    <footer style={{ 
      padding: '48px 24px', 
      borderTop: '1px dashed var(--mat-border)', 
      textAlign: 'center',
      color: 'var(--text-secondary)',
      fontSize: '13px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      alignItems: 'center',
      marginTop: '24px'
    }}>
      <div style={{ display: 'flex', gap: '24px', fontSize: '20px', color: 'var(--text-primary)' }}>
        <a href="https://github.com/ar1701" target="_blank" rel="noreferrer" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-primary)'} onMouseOut={e => e.currentTarget.style.color = 'inherit'}>
          <i className="fab fa-github"></i>
        </a>
        <a href="https://www.linkedin.com/in/ayush-raj-b5145b252/" target="_blank" rel="noreferrer" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-primary)'} onMouseOut={e => e.currentTarget.style.color = 'inherit'}>
          <i className="fab fa-linkedin"></i>
        </a>
        <a href="mailto:ayushraj1701@gmail.com" style={{ color: 'inherit', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-primary)'} onMouseOut={e => e.currentTarget.style.color = 'inherit'}>
          <i className="fas fa-envelope"></i>
        </a>
      </div>
      <div style={{ fontFamily: 'var(--font-heading)', marginTop: '8px', fontSize: '15px' }}>
        <span style={{ color: 'var(--accent-primary)' }}>Ayush</span>_OS © {new Date().getFullYear()}
      </div>
      <div style={{ opacity: 0.6, fontSize: '12px', fontFamily: 'monospace' }}>
        System.exit(0); // Engineered with React & Vite
      </div>
    </footer>
  );

  const tabs = [
    { id: 'hero', label: 'Dashboard', icon: <LayoutDashboard size={16} /> },
    { id: 'about', label: 'About_Me.js', icon: <User size={16} /> },
    { id: 'skills', label: 'Skills.yml', icon: <FileCode2 size={16} /> },
    { id: 'experience', label: 'Experience.json', icon: <FileJson size={16} /> },
    { id: 'projects', label: 'Projects.tsx', icon: <FolderOpen size={16} /> },
    { id: 'achievements', label: 'Achievements.md', icon: <Award size={16} /> },
    { id: 'glimpses', label: 'Glimpses.png', icon: <Camera size={16} /> }
  ];

  const renderContentForTab = (tabId) => {
    switch(tabId) {
      case 'about':
        return <AboutSection />;
      case 'skills':
        return <SkillsSection />;
      
      case 'experience':
        return <ExperienceSection />;

      case 'projects':
        return <ProjectsSection />;

      case 'achievements':
        return <AchievementsSection />;

      case 'glimpses':
        return <GlimpsesSection />;

      case 'hero':
      default:
        return <DashboardSection />;
    }
  };

  return (
    <div className="app-container">
      <AnimatedBackground />
      <div className="bg-glow" />
      
      {/* Mobile Sticky Navbar */}
      <header className="mobile-sticky-navbar" style={{ 
        position: 'sticky', 
        top: 0, 
        zIndex: 1000, 
        padding: '16px 24px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        borderBottom: '1px solid var(--mat-border)', 
        background: 'var(--nav-bg)', 
        backdropFilter: 'blur(12px)' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Terminal size={20} color="var(--accent-primary)" />
          <span style={{ fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: '18px', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Ayush_OS</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
           <a href="/assets/docs/Ayush_Raj_Resume.pdf" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
             <Download size={14} /> Resume
           </a>
           <ThemeToggle />
        </div>
      </header>

      {/* Sidebar (Explorer) */}
      <aside className="sidebar-explorer" style={{ 
        width: '260px', 
        background: 'var(--bg-secondary)', 
        borderRight: '1px solid var(--mat-border)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 10
      }}>
        <div style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--mat-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Terminal size={20} color="var(--accent-primary)" />
            <span style={{ fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: '18px', letterSpacing: '-0.02em' }}>Ayush_OS</span>
          </div>
          <ThemeToggle />
        </div>
        
        <nav aria-label="Portfolio sections" style={{ padding: '16px 12px', flex: 1, overflowY: 'auto' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px', paddingLeft: '12px' }}>
            Explorer
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 12px',
                  borderRadius: '6px',
                  background: activeTab === tab.id ? 'var(--mat-border)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '14px',
                  fontWeight: activeTab === tab.id ? 600 : 500,
                  transition: 'all 0.2s ease',
                  width: '100%'
                }}
                onMouseOver={e => { if (activeTab !== tab.id) { e.currentTarget.style.background = 'var(--mat-surface)'; e.currentTarget.style.color = 'var(--text-primary)'; } }}
                onMouseOut={e => { if (activeTab !== tab.id) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; } }}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        <div style={{ padding: '16px', borderTop: '1px solid var(--mat-border)' }}>
          <a href="/assets/docs/Ayush_Raj_Resume.pdf" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', gap: '8px' }}>
            <Download size={16} /> Open Resume
          </a>
        </div>
        
        <div style={{ padding: '16px', borderTop: '1px solid var(--mat-border)', fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></div>
          System Online
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content-area" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* Topbar (Tabs) */}
        <div className="desktop-topbar" style={{ 
          height: '48px', 
          background: 'var(--bg-tertiary)', 
          borderBottom: '1px solid var(--mat-border)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          gap: '4px'
        }}>
          {tabs.filter(t => t.id === activeTab).map(tab => (
            <div key={tab.id} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              background: 'var(--bg-primary)',
              borderTop: '2px solid var(--accent-primary)',
              borderLeft: '1px solid var(--mat-border)',
              borderRight: '1px solid var(--mat-border)',
              borderBottom: '1px solid transparent',
              color: 'var(--text-primary)',
              fontSize: '13px',
              fontWeight: 500,
              borderTopLeftRadius: '4px',
              borderTopRightRadius: '4px',
              transform: 'translateY(1px)' // cover bottom border
            }}>
              {tab.icon} {tab.label}
            </div>
          ))}
        </div>

        {/* Desktop Content Viewer */}
        <div className="desktop-content-viewer" style={{ flex: 1, overflowY: 'auto', position: 'relative' }}>
          <div style={{ minHeight: '100%' }}>
            {renderContentForTab(activeTab)}
          </div>
        </div>

        {/* Mobile Content Viewer (All Sections) */}
        <div className="mobile-content-viewer" style={{ flex: 1, overflowY: 'auto', position: 'relative' }}>
          
          {tabs.map(tab => (
            <div key={tab.id} id={tab.id} style={{ borderBottom: '1px solid var(--mat-border)' }}>
              {renderContentForTab(tab.id)}
            </div>
          ))}
          
          <Footer />
        </div>

      </main>

      <style>{`
        /* Custom Scrollbar for IDE */
        ::-webkit-scrollbar {
          width: 10px;
          height: 10px;
        }
        ::-webkit-scrollbar-track {
          background: var(--bg-primary);
        }
        ::-webkit-scrollbar-thumb {
          background: var(--mat-border);
          border: 2px solid var(--bg-primary);
          border-radius: 6px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: var(--text-muted);
        }

        /* Mobile Adjustments Handled in index.css */
      `}</style>
    </div>
  );
}

export default App;
