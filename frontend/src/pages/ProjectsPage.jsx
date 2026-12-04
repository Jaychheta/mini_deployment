/**
 * ProjectsPage.jsx — Lists all of the user's projects.
 * Route: /projects
 *
 * Phase 3: "+ New Project" now links to /repositories (GitHub repo picker).
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { apiGet } from '../api/api';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [search,   setSearch]   = useState('');
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState('');

  useEffect(() => {
    apiGet('/projects')
      .then((res) => setProjects(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = projects.filter((p) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      (p.name || '').toLowerCase().includes(q) ||
      (p.repositoryUrl || p.repositoryName || '').toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <Navbar role="user" />
      <div className="container page-body">
        <div className="page-heading flex-between" style={{ flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1>Projects</h1>
            <p>All your connected repositories and active deployments.</p>
          </div>
          <Link to="/repositories" className="btn btn-primary">
            + New Project
          </Link>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Search Toolbar */}
        {!loading && projects.length > 0 && (
          <div className="card" style={{ padding: '14px 18px', marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <input
              type="text"
              className="form-input"
              placeholder="Search projects by name or repository..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ maxWidth: 340, padding: '8px 12px' }}
            />
            <span className="text-muted text-small">
              Showing {filtered.length} of {projects.length} project{projects.length === 1 ? '' : 's'}
            </span>
          </div>
        )}

        <div className="table-wrap">
          {loading ? (
            <div className="empty-state"><div className="spinner" /></div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📁</div>
              <div className="empty-state-text">
                {projects.length === 0
                  ? 'No projects yet. Connect GitHub to add one.'
                  : 'No projects match your search.'}
              </div>
              {projects.length === 0 && (
                <Link to="/repositories" className="btn btn-outline">
                  Select a Repository
                </Link>
              )}
            </div>
          ) : (
            filtered.map((p) => (
              <div className="project-row" key={p.id}>
                <div className="project-row-main">
                  <div className="project-row-avatar">{(p.name || 'P').slice(0, 2)}</div>
                  <div className="project-row-info">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <div className="project-row-name">{p.name}</div>
                      <span style={{
                        fontSize: '0.7rem', fontWeight: 600,
                        background: '#f3f4f6', color: '#4b5563',
                        padding: '1px 8px', borderRadius: 99, border: '1px solid #e5e7eb',
                      }}>
                        {p.branch || 'main'}
                      </span>
                      {p.activeDeploymentStatus === 'LIVE' && (
                        <span className="badge badge-live" style={{ fontSize: '0.68rem', padding: '1px 8px' }}>
                          <span className="badge-dot" /> Live
                        </span>
                      )}
                    </div>
                    <div className="project-row-repo">
                      {p.repositoryUrl || p.repositoryName}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {p.deploymentUrl && (
                    <a href={p.deploymentUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                      Open ↗
                    </a>
                  )}
                  <Link to={`/projects/${p.id}`} className="btn btn-ghost btn-sm">View Project →</Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
