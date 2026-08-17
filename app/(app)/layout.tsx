/**
 * app/(app)/layout.tsx
 * Main authenticated app layout with sidebar and header
 */

'use client';

import React, { ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/pt', label: 'PT Recovery', icon: '🏃' },
    { href: '/nutrition', label: 'Nutrition', icon: '🥗' },
    { href: '/settings', label: 'Settings', icon: '⚙️' },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1 className="sidebar-title">Recovery</h1>
          <p className="sidebar-subtitle">Track your progress</p>
        </div>

        {/* Phase Indicator */}
        <div className="phase-indicator">
          <div className="phase-label">Recovery Phase</div>
          <div className="phase-title">Phase 2: Strength</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '62.5%' }}></div>
          </div>
          <div className="progress-text">Week 5 of 8</div>
        </div>

        {/* Navigation */}
        <nav className="nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-item ${isActive(item.href) ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Quick Stats */}
        <div className="quick-stats">
          <div className="stat">
            <div className="stat-value">3/5</div>
            <div className="stat-label">PT this week</div>
          </div>
          <div className="stat">
            <div className="stat-value">6/8</div>
            <div className="stat-label">Water glasses</div>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={async () => {
            // TODO: Call logout API
            router.push('/auth/login');
          }}
          className="logout-btn"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <div className="main-layout">
        <header className="app-header">
          <div className="header-content">
            <h2 className="header-title">Recovery Dashboard</h2>
            <p className="header-subtitle">Tuesday, August 20, 2026</p>
          </div>
        </header>

        <main className="main-content">
          {children}
        </main>
      </div>

      <style jsx>{`
        .app-container {
          display: grid;
          grid-template-columns: 250px 1fr;
          min-height: 100vh;
          background-color: var(--bg-base, #FAFAF8);
        }

        /* Sidebar */
        .sidebar {
          background-color: var(--bg-secondary, #F3F1EF);
          border-right: 1px solid var(--border, #E5E7EB);
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          position: sticky;
          top: 0;
          max-height: 100vh;
          overflow-y: auto;
        }

        .sidebar-header {
          margin-bottom: 0.5rem;
        }

        .sidebar-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary, #1F2937);
          margin: 0;
        }

        .sidebar-subtitle {
          font-size: 0.875rem;
          color: var(--text-secondary, #6B7280);
          margin: 0.25rem 0 0 0;
        }

        /* Phase Indicator */
        .phase-indicator {
          background: linear-gradient(135deg, var(--primary, #0F766E) 0%, var(--primary-light, #14B8A6) 100%);
          color: white;
          padding: 1.5rem;
          border-radius: 0.375rem;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
        }

        .phase-label {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          opacity: 0.9;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        .phase-title {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .progress-bar {
          height: 8px;
          background-color: rgba(255, 255, 255, 0.3);
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 0.75rem;
        }

        .progress-fill {
          height: 100%;
          background-color: white;
          border-radius: 4px;
          transition: width 0.3s ease;
        }

        .progress-text {
          font-size: 0.875rem;
          opacity: 0.95;
        }

        /* Navigation */
        .nav {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border-radius: 0.375rem;
          color: var(--text-secondary, #6B7280);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .nav-item:hover {
          background-color: var(--bg-tertiary, #EEEBE7);
          color: var(--text-primary, #1F2937);
        }

        .nav-item.active {
          background-color: var(--primary, #0F766E);
          color: white;
        }

        .nav-icon {
          font-size: 1.25rem;
        }

        .nav-label {
          font-size: 0.95rem;
        }

        /* Quick Stats */
        .quick-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border, #E5E7EB);
        }

        .stat {
          text-align: center;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary, #0F766E);
        }

        .stat-label {
          font-size: 0.75rem;
          color: var(--text-secondary, #6B7280);
          margin-top: 0.25rem;
        }

        /* Logout Button */
        .logout-btn {
          margin-top: auto;
          padding: 0.75rem 1rem;
          border: 1px solid var(--border, #E5E7EB);
          background-color: transparent;
          color: var(--text-secondary, #6B7280);
          border-radius: 0.375rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .logout-btn:hover {
          background-color: var(--bg-tertiary, #EEEBE7);
          color: var(--text-primary, #1F2937);
        }

        /* Main Layout */
        .main-layout {
          display: flex;
          flex-direction: column;
        }

        .app-header {
          padding: 1.5rem 2rem;
          border-bottom: 1px solid var(--border, #E5E7EB);
          background-color: var(--bg-base, #FAFAF8);
        }

        .header-content {
          max-width: 1200px;
          margin: 0 auto;
        }

        .header-title {
          font-size: 1.875rem;
          font-weight: 700;
          color: var(--text-primary, #1F2937);
          margin: 0;
        }

        .header-subtitle {
          font-size: 0.875rem;
          color: var(--text-secondary, #6B7280);
          margin: 0.5rem 0 0 0;
        }

        .main-content {
          flex: 1;
          padding: 2rem;
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .app-container {
            grid-template-columns: 1fr;
          }

          .sidebar {
            display: none;
            /* Or show as drawer if needed */
          }

          .main-content {
            padding: 1rem;
          }

          .app-header {
            padding: 1rem 1.5rem;
          }

          .header-title {
            font-size: 1.5rem;
          }
        }

        /* Dark mode adjustments handled by CSS variables */
        @media (prefers-color-scheme: dark) {
          :root {
            --bg-base: #0F172A;
            --bg-secondary: #1E293B;
            --bg-tertiary: #334155;
            --primary: #06D6D0;
            --text-primary: #F8FAFC;
            --text-secondary: #CBD5E1;
            --border: #334155;
          }
        }
      `}</style>
    </div>
  );
}
