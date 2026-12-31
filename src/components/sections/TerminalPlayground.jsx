import React, { useState, useRef, useEffect } from 'react';
import { Terminal } from 'lucide-react';
import { profileData, aboutData, skillsData, experienceData, projectsData, achievementsData } from '../../data';

const QUICK_COMMANDS = ['help', 'whoami', 'projects', 'arch vectorai', 'experience', 'sudo hire ayush'];

const ALL_COMMANDS = [
  'help',
  'whoami',
  'about',
  'skills',
  'experience',
  'projects',
  'arch vectorai',
  'arch saarthi',
  'arch wastebuddy',
  'arch preventive ai',
  'arch mobile robot simulation',
  'achievements',
  'resume',
  'contact',
  'sudo hire ayush',
  'rover',
  'ls',
  'clear'
];

const INITIAL_LINES = [
  { type: 'accent', text: 'Ayush Raj Interactive Shell v2.0 — type "help" or click a quick command below.' },
  { type: 'muted', text: 'Tip: Try "arch vectorai" to open a live system diagram, or "sudo hire ayush".' }
];

const TerminalPlayground = ({ onSelectArchitecture }) => {
  const [lines, setLines] = useState(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  const execute = (raw) => {
    const cmd = raw.trim();
    const lower = cmd.toLowerCase();

    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev.slice(0, 29)]);
    setHistIdx(-1);

    if (lower === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    const output = [{ type: 'cmd', text: cmd }];

    if (lower === 'help') {
      output.push(
        { type: 'accent', text: 'Available commands:' },
        { type: 'text', text: '  whoami        → Quick intro & current role' },
        { type: 'text', text: '  about         → Full background & interests' },
        { type: 'text', text: '  skills        → Grouped technical stack' },
        { type: 'text', text: '  experience    → Internship timeline' },
        { type: 'text', text: '  projects      → Shipped products & links' },
        { type: 'text', text: '  arch <name>   → Open architecture modal (e.g. arch vectorai)' },
        { type: 'text', text: '  achievements  → Awards, ERC Poland & leadership' },
        { type: 'text', text: '  resume        → Open Resume (PDF) in new tab' },
        { type: 'text', text: '  contact       → Email, GitHub & LinkedIn' },
        { type: 'text', text: '  rover         → Horizon Mars Rover highlights' },
        { type: 'text', text: '  clear         → Clear terminal output' }
      );
    } else if (lower === 'whoami') {
      output.push(
        { type: 'accent', text: `${profileData.name} — ${profileData.role}` },
        { type: 'text', text: `${profileData.currentRole} | ${profileData.education} (${profileData.cgpa} CGPA)` },
        { type: 'text', text: 'Focus: Full-stack products, applied AI/LLM pipelines, and autonomous robotics.' }
      );
    } else if (lower === 'about') {
      output.push(
        { type: 'text', text: aboutData.text1 },
        { type: 'text', text: aboutData.text2 },
        { type: 'muted', text: `Beyond tech: ${aboutData.beyondTech}` }
      );
    } else if (lower === 'skills') {
      skillsData.forEach((group) => {
        output.push({ type: 'text', text: `[${group.category}] ${group.items.join(', ')}` });
      });
    } else if (lower === 'experience') {
      experienceData.forEach((exp) => {
        output.push({
          type: 'text',
          text: `• ${exp.title} @ ${exp.company} (${exp.period}) [${exp.locationType}]`
        });
      });
    } else if (lower === 'projects' || lower === 'ls') {
      projectsData.forEach((p, idx) => {
        const tag = p.featured !== false ? 'featured' : 'archive';
        const archNote = p.architecture ? ' · [arch available]' : '';
        output.push({ type: 'text', text: `  ${idx + 1}. ${p.title} (${tag})${archNote}` });
      });
      output.push({ type: 'muted', text: 'Run "arch vectorai" or "arch saarthi" to inspect architecture diagrams.' });
    } else if (lower.startsWith('arch ')) {
      const target = lower.replace('arch ', '').trim();
      const match = projectsData.find(
        (p) => p.architecture && p.title.toLowerCase().includes(target)
      );
      if (match) {
        output.push({ type: 'accent', text: `Opening system architecture diagram for ${match.title}...` });
        onSelectArchitecture?.(match);
      } else {
        output.push({
          type: 'warn',
          text: `No architecture diagram matched "${target}". Try: vectorai, saarthi, wastebuddy, preventive ai, mobile robot.`
        });
      }
    } else if (lower === 'achievements') {
      achievementsData.forEach((cat) => {
        output.push({ type: 'accent', text: `▸ ${cat.title}` });
        cat.details.forEach((d) => {
          output.push({ type: 'text', text: `  - ${d.replace(/<[^>]+>/g, '')}` });
        });
      });
    } else if (lower === 'contact') {
      output.push(
        { type: 'text', text: `Email:    ${profileData.email}` },
        { type: 'text', text: `GitHub:   ${profileData.github}` },
        { type: 'text', text: `LinkedIn: ${profileData.linkedin}` }
      );
    } else if (lower === 'resume') {
      output.push({ type: 'accent', text: 'Opening Ayush_Raj_Resume.pdf...' });
      window.open(profileData.resume, '_blank', 'noreferrer');
    } else if (lower === 'rover') {
      output.push(
        { type: 'accent', text: 'Horizon Mars Rover Team — CUSAT' },
        { type: 'text', text: '• Team Lead overseeing all subsystems' },
        { type: 'text', text: '• Represented India at European Rover Challenge 2024 (Poland)' },
        { type: 'text', text: '• Secured World Rank #18' },
        { type: 'text', text: '• Built URDF/XML models, ROS2 robotic arm control, and Nav2/SLAM autonomy' }
      );
    } else if (lower === 'sudo hire ayush') {
      output.push(
        { type: 'accent', text: '[sudo] access granted — great taste confirmed.' },
        { type: 'text', text: `Reach out directly at ${profileData.email}` },
        { type: 'text', text: `Or connect on LinkedIn: ${profileData.linkedin}` },
        { type: 'warn', text: 'Bonus: Coffee chats about AI systems, backend scale, or rovers always welcome!' }
      );
    } else {
      output.push({
        type: 'warn',
        text: `command not found: ${cmd}. Type "help" to see available commands.`
      });
    }

    setLines((prev) => [...prev, ...output]);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      execute(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput('');
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const lower = input.trim().toLowerCase();
      if (!lower) return;
      const match = ALL_COMMANDS.find((c) => c.startsWith(lower));
      if (match) setInput(match);
    }
  };

  return (
    <section id="terminal" className="section-wrapper section-wrapper--compact reveal">
      <div className="section-header">
        <span className="section-eyebrow">Interactive Shell</span>
        <h2 className="section-title">
          Prefer a <span className="text-gradient">terminal</span>?
        </h2>
        <p className="section-subtitle">
          A bonus CLI playground for engineers &amp; interviewers. Supports Tab autocomplete, ↑↓ history, and live
          commands to inspect architecture diagrams.
        </p>
      </div>

      <div className="terminal-shell" onClick={() => inputRef.current?.focus()}>
        <div className="terminal-header">
          <div className="terminal-dots" aria-hidden="true">
            <span className="terminal-dot" style={{ background: '#ef4444' }} />
            <span className="terminal-dot" style={{ background: '#f59e0b' }} />
            <span className="terminal-dot" style={{ background: '#10b981' }} />
          </div>
          <div className="terminal-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Terminal size={13} /> visitor@ayush-portfolio:~
          </div>
          <div style={{ width: '48px' }} />
        </div>

        <div className="terminal-body" ref={bodyRef}>
          {lines.map((line, i) => {
            if (line.type === 'cmd') {
              return (
                <div key={i} className="term-line">
                  <span className="term-prompt">visitor@ayush</span>
                  <span className="term-muted">:~$ </span>
                  <span className="term-cmd">{line.text}</span>
                </div>
              );
            }
            const cls =
              line.type === 'accent'
                ? 'term-accent'
                : line.type === 'warn'
                ? 'term-warn'
                : line.type === 'muted'
                ? 'term-muted'
                : '';
            return (
              <div key={i} className={`term-line ${cls}`}>
                {line.text}
              </div>
            );
          })}
        </div>

        <div className="term-input-row">
          <span className="term-prompt">visitor@ayush</span>
          <span className="term-muted">:~$</span>
          <input
            ref={inputRef}
            type="text"
            className="term-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command (e.g. help, arch vectorai)..."
            aria-label="Interactive portfolio terminal input"
            autoComplete="off"
            spellCheck="false"
          />
        </div>
      </div>

      <div className="term-quick-row">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="term-chip"
            onClick={() => execute(cmd)}
          >
            $ {cmd}
          </button>
        ))}
      </div>
    </section>
  );
};

export default TerminalPlayground;
