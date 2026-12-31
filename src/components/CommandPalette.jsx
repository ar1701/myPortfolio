import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  ArrowUpRight,
  FolderOpen,
  Briefcase,
  User,
  Cpu,
  Award,
  Camera,
  Mail,
  FileText,
  Network,
  Copy,
  Check,
  X,
  Terminal,
  Activity
} from 'lucide-react';
import { profileData, projectsData } from '../data';

const CommandPalette = ({ open, onClose, onSelectProject }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const actions = useMemo(() => {
    const navItems = [
      { id: 'nav-hero', group: 'Navigate', label: 'Overview / Hero', hint: '#hero', icon: <User size={15} />, run: () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-projects', group: 'Navigate', label: 'Featured Projects', hint: '#projects', icon: <FolderOpen size={15} />, run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-exp', group: 'Navigate', label: 'Experience Timeline', hint: '#experience', icon: <Briefcase size={15} />, run: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-about', group: 'Navigate', label: 'About Me', hint: '#about', icon: <User size={15} />, run: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-skills', group: 'Navigate', label: 'Technical Skills', hint: '#skills', icon: <Cpu size={15} />, run: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-ach', group: 'Navigate', label: 'Recognition & Leadership', hint: '#achievements', icon: <Award size={15} />, run: () => document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-glimpses', group: 'Navigate', label: 'Glimpses Gallery', hint: '#glimpses', icon: <Camera size={15} />, run: () => document.getElementById('glimpses')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-github', group: 'Navigate', label: 'Live GitHub Activity', hint: '#github', icon: <Activity size={15} />, run: () => document.getElementById('github')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-terminal', group: 'Navigate', label: 'Interactive Terminal', hint: '#terminal', icon: <Terminal size={15} />, run: () => document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth' }) }
    ];

    const archItems = projectsData
      .filter((p) => p.architecture)
      .map((proj) => ({
        id: `arch-${proj.title}`,
        group: 'System Architectures',
        label: `${proj.title} — Architecture Diagram`,
        hint: 'Inspect',
        icon: <Network size={15} color="var(--accent-primary)" />,
        run: () => onSelectProject(proj)
      }));

    const quickItems = [
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Open Resume (PDF)',
        hint: 'External',
        icon: <FileText size={15} />,
        run: () => window.open(profileData.resume, '_blank', 'noreferrer')
      },
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: copied ? 'Email Copied!' : `Copy Email (${profileData.email})`,
        hint: 'Clipboard',
        icon: copied ? <Check size={15} color="#10b981" /> : <Copy size={15} />,
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profileData.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            window.location.href = `mailto:${profileData.email}`;
          }
        }
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        label: 'Visit GitHub Profile',
        hint: 'ar1701',
        icon: <ArrowUpRight size={15} />,
        run: () => window.open(profileData.github, '_blank', 'noreferrer')
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        label: 'Visit LinkedIn Profile',
        hint: 'External',
        icon: <ArrowUpRight size={15} />,
        run: () => window.open(profileData.linkedin, '_blank', 'noreferrer')
      },
      {
        id: 'act-contact',
        group: 'Quick Actions',
        label: 'Jump to Contact',
        hint: '#contact',
        icon: <Mail size={15} />,
        run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
      }
    ];

    return [...navItems, ...archItems, ...quickItems];
  }, [onSelectProject, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        const item = filtered[selectedIndex];
        item.run();
        if (!item.keepOpen) onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  if (!open) return null;

  const grouped = filtered.reduce((acc, item, idx) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push({ ...item, flatIndex: idx });
    return acc;
  }, {});

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
    >
      <div className="cmd-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={17} color="var(--text-muted)" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Jump to section, inspect architecture, or open resume..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            style={{ color: 'var(--text-muted)', display: 'flex', padding: '4px' }}
          >
            <X size={16} />
          </button>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', fontSize: '13.5px', color: 'var(--text-muted)' }}>
              No matching commands for “{query}”
            </div>
          ) : (
            Object.entries(grouped).map(([group, items]) => (
              <div key={group}>
                <div className="cmd-group-label">{group}</div>
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cmd-item ${item.flatIndex === selectedIndex ? 'selected' : ''}`}
                    onMouseEnter={() => setSelectedIndex(item.flatIndex)}
                    onClick={() => {
                      item.run();
                      if (!item.keepOpen) onClose();
                    }}
                  >
                    <span className="cmd-item-left">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    <span className="cmd-item-hint">{item.hint}</span>
                  </button>
                ))}
              </div>
            ))
          )}
        </div>

        <div
          style={{
            padding: '10px 16px',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '11.5px',
            fontFamily: 'var(--font-mono)',
            color: 'var(--text-muted)'
          }}
        >
          <span>↑↓ Navigate · ↵ Select</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
