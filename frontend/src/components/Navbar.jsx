/**
 * Navbar.jsx — Top navigation bar.
 *
 * Shows different links for USER and ADMIN roles.
 * Reads the active route to highlight the current nav item.
 *
 * @param {'user' | 'admin'} role
 */

import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ role = 'user' }) {
  const { user, logout } = useAuth();

  const userLinks = [
    { to: '/dashboard',   label: 'Dashboard' },
    { to: '/projects',    label: 'Projects' },
    { to: '/deployments', label: 'Deployments' },
  ];

  const adminLinks = [
    { to: '/admin/dashboard',   label: 'Dashboard' },
    { to: '/admin/users',       label: 'Users' },
    { to: '/admin/projects',    label: 'Projects' },
    { to: '/admin/deployments', label: 'Deployments' },
  ];

  const links = role === 'admin' ? adminLinks : userLinks;
  const initials = (user?.name || 'U')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-inner">
          {/* Brand */}
          <NavLink to={role === 'admin' ? '/admin/dashboard' : '/dashboard'} className="navbar-brand" style={{ textDecoration: 'none' }}>
            <div className="navbar-brand-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
            </div>
            <span>Mini Deploy</span>
            {role === 'admin' && (
              <span style={{
                fontSize: '0.7rem', fontWeight: 600,
                background: '#fef3c7', color: '#92400e',
                padding: '2px 8px', borderRadius: 99, border: '1px solid #fde68a',
              }}>
                Admin
              </span>
            )}
          </NavLink>

          {/* Nav links */}
          <ul className="navbar-links">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right side: user pill + logout */}
          <div className="navbar-right">
            {user && (
              <div className="navbar-user-pill">
                <span className="navbar-avatar">{initials}</span>
                <span className="navbar-user">{user.name}</span>
              </div>
            )}
            <button
              className="btn btn-sm"
              style={{ background: '#fff', color: '#374151', borderColor: '#d1d5db' }}
              onClick={logout}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
