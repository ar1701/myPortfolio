import React, { useEffect, useState } from 'react';
import { GitBranch, ExternalLink, Activity, Star } from 'lucide-react';
import { profileData } from '../../data';

const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  C: '#555555',
  'C++': '#f34b7d',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Jupyter: '#DA5B0B'
};

const formatRelative = (iso) => {
  if (!iso) return '';
  const diffMs = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diffMs / 86400000);
  if (days <= 0) return 'today';
  if (days === 1) return '1d ago';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
};

const GitHubActivity = () => {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [contributions, setContributions] = useState([]);
  const [totalContribs, setTotalContribs] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;
    const username = 'ar1701';

    const fetchAll = async () => {
      try {
        const [userRes, reposRes, contribRes] = await Promise.allSettled([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=5`),
          fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
        ]);

        if (!active) return;

        let gotAny = false;

        if (userRes.status === 'fulfilled' && userRes.value.ok) {
          const data = await userRes.value.json();
          setProfile(data);
          gotAny = true;
        }

        if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
          const data = await reposRes.value.json();
          if (Array.isArray(data)) {
            setRepos(data);
            gotAny = true;
          }
        }

        if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
          const data = await contribRes.value.json();
          if (Array.isArray(data?.contributions)) {
            setContributions(data.contributions.slice(-196));
            const total = data.contributions.reduce((sum, d) => sum + (d.count || 0), 0);
            setTotalContribs(total);
            gotAny = true;
          }
        }

        setStatus(gotAny ? 'ready' : 'unavailable');
      } catch {
        if (active) setStatus('unavailable');
      }
    };

    fetchAll();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="github" className="section-wrapper section-wrapper--compact reveal">
      <div className="section-header">
        <span className="section-eyebrow">Live Telemetry</span>
        <h2 className="section-title">
          Open-source &amp; <span className="text-gradient">GitHub activity</span>.
        </h2>
        <p className="section-subtitle">
          Real-time snapshot pulled directly from GitHub for{' '}
          <a
            href={profileData.github}
            target="_blank"
            rel="noreferrer"
            style={{ color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)' }}
          >
            @ar1701
          </a>
          .
        </p>
      </div>

      <div className="github-bento">
        <div className="surface-card github-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Activity size={18} color="var(--accent-primary)" />
              <h3 style={{ fontSize: '16.5px' }}>Contribution Graph</h3>
            </div>
            <a
              href={profileData.github}
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: '12.5px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              github.com/ar1701 <ExternalLink size={12} />
            </a>
          </div>

          <div className="github-stats-row">
            <div className="github-mini-metric">
              <strong>{profile?.public_repos ?? '—'}</strong>
              <span>Public Repos</span>
            </div>
            <div className="github-mini-metric">
              <strong>{totalContribs !== null ? totalContribs : '—'}</strong>
              <span>Yearly Commits</span>
            </div>
            <div className="github-mini-metric">
              <strong>{profile?.followers ?? '—'}</strong>
              <span>Followers</span>
            </div>
          </div>

          {contributions.length > 0 ? (
            <div className="heatmap-scroll">
              <div className="heatmap-grid" aria-label="GitHub contribution heatmap">
                {contributions.map((day) => (
                  <div
                    key={day.date}
                    className="heatmap-cell"
                    data-level={day.level ?? 0}
                    title={`${day.date}: ${day.count} contribution${day.count === 1 ? '' : 's'}`}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div
              style={{
                padding: '28px 16px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-chip)',
                border: '1px dashed var(--border-subtle)',
                textAlign: 'center',
                fontSize: '13px',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono)'
              }}
            >
              {status === 'loading'
                ? 'Syncing live contribution data...'
                : 'Live GitHub stats unavailable right now (offline or rate-limited). Visit github.com/ar1701.'}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
            <span>Last 28 weeks</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              Less
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span key={lvl} className="heatmap-cell" data-level={lvl} style={{ display: 'inline-block' }} />
              ))}
              More
            </span>
          </div>
        </div>

        <div className="surface-card github-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <GitBranch size={18} color="var(--accent-emerald)" />
            <h3 style={{ fontSize: '16.5px' }}>Recently Updated Repos</h3>
          </div>

          {repos.length > 0 ? (
            <div className="repo-list">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="repo-item"
                >
                  <div style={{ minWidth: 0 }}>
                    <div className="repo-name">{repo.name}</div>
                    {repo.description && <div className="repo-desc">{repo.description}</div>}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', flexShrink: 0 }}>
                    {repo.language && (
                      <span className="repo-lang">
                        <span
                          className="repo-lang-dot"
                          style={{ background: LANG_COLORS[repo.language] || '#818cf8' }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span style={{ fontSize: '10.5px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      {repo.stargazers_count > 0 && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                          <Star size={10} /> {repo.stargazers_count}
                        </span>
                      )}
                      {formatRelative(repo.pushed_at)}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div
              style={{
                padding: '28px 16px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-chip)',
                border: '1px dashed var(--border-subtle)',
                textAlign: 'center',
                fontSize: '13px',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono)'
              }}
            >
              {status === 'loading'
                ? 'Loading recent repositories...'
                : 'Visit github.com/ar1701 to explore repositories.'}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GitHubActivity;
