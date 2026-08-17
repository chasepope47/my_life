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
          grid-template-columns: 260px 1fr;
          min-height: 100vh;
          background: linear-gradient(135deg, #FFFBF7 0%, #FAF5F0 40%, #F3EBE0 100%);
        }

        @media (prefers-color-scheme: dark) {
          .app-container {
            background: linear-gradient(135deg, #1A1410 0%, #2A2015 50%, #1F1810 100%);
          }
        }

        /* Sidebar */
        .sidebar {
          background: linear-gradient(180deg, rgba(255, 253, 251, 0.98) 0%, rgba(250, 245, 240, 0.96) 100%);
          backdrop-filter: blur(20px);
          border-right: 1px solid #E8DFD5;
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          position: sticky;
          top: 0;
          max-height: 100vh;
          overflow-y: auto;
          box-shadow: 4px 0px 16px rgba(0, 0, 0, 0.05);
        }

        @media (prefers-color-scheme: dark) {
          .sidebar {
            background: linear-gradient(180deg, rgba(26, 20, 16, 0.98) 0%, rgba(42, 32, 21, 0.96) 100%);
            border-right: 1px solid #3A2F28;
          }
        }

        .sidebar-header {
          margin-bottom: 0.25rem;
        }

        .sidebar-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary, #0F172A);
          margin: 0;
          letter-spacing: -0.5px;
        }

        .sidebar-subtitle {
          font-size: 0.875rem;
          color: var(--text-tertiary, #94A3B8);
          margin: 0.5rem 0 0 0;
          font-weight: 500;
        }

        /* Phase Indicator */
        .phase-indicator {
          background: linear-gradient(135deg, var(--primary, #0F766E) 0%, var(--primary-light, #14B8A6) 100%);
          color: white;
          padding: 1.5rem;
          border-radius: 0.75rem;
          box-shadow: var(--shadow-lg, 0 12px 24px rgba(0, 0, 0, 0.12));
        }

        .phase-label {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          opacity: 0.85;
          margin-bottom: 0.75rem;
          font-weight: 600;
        }

        .phase-title {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 1rem;
          letter-spacing: -0.3px;
        }

        .progress-bar {
          height: 6px;
          background-color: rgba(255, 255, 255, 0.25);
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 1rem;
          backdrop-filter: blur(2px);
        }

        .progress-fill {
          height: 100%;
          background-color: white;
          border-radius: 3px;
          transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .progress-text {
          font-size: 0.875rem;
          opacity: 0.95;
          font-weight: 500;
        }

        /* Navigation */
        .nav {
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.875rem;
          padding: 0.875rem 1rem;
          border-radius: 0.5rem;
          color: var(--text-secondary, #475569);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          position: relative;
        }

        .nav-item:hover {
          background-color: rgba(243, 235, 224, 0.6);
          color: var(--text-primary, #0F172A);
          transform: translateX(4px);
        }

        .nav-item.active {
          background: linear-gradient(135deg, var(--primary, #0F766E) 0%, var(--primary-light, #14B8A6) 100%);
          color: white;
          font-weight: 600;
          box-shadow: var(--shadow-md, 0 4px 12px rgba(0, 0, 0, 0.08));
        }

        .nav-icon {
          font-size: 1.25rem;
        }

        .nav-label {
          font-size: 0.95rem;
          letter-spacing: -0.2px;
        }

        /* Quick Stats */
        .quick-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border, #E2E8F0);
        }

        .stat {
          text-align: center;
          padding: 0.75rem;
          background: linear-gradient(135deg, rgba(250, 245, 240, 0.5) 0%, rgba(243, 235, 224, 0.3) 100%);
          border-radius: 0.5rem;
          transition: all 0.2s ease;
        }

        .stat:hover {
          background: linear-gradient(135deg, rgba(250, 245, 240, 0.8) 0%, rgba(243, 235, 224, 0.6) 100%);
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, var(--primary, #0F766E) 0%, var(--primary-light, #14B8A6) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .stat-label {
          font-size: 0.75rem;
          color: var(--text-tertiary, #94A3B8);
          margin-top: 0.5rem;
          font-weight: 500;
        }

        /* Logout Button */
        .logout-btn {
          margin-top: auto;
          padding: 0.875rem 1rem;
          border: 1px solid #E8DFD5;
          background: linear-gradient(135deg, rgba(250, 245, 240, 0.5) 0%, rgba(243, 235, 224, 0.3) 100%);
          color: var(--text-secondary, #475569);
          border-radius: 0.5rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .logout-btn:hover {
          background: linear-gradient(135deg, rgba(250, 245, 240, 0.8) 0%, rgba(243, 235, 224, 0.6) 100%);
          color: var(--text-primary, #0F172A);
          border-color: var(--primary-lighter, #5EEAD4);
        }

        /* Main Layout */
        .main-layout {
          display: flex;
          flex-direction: column;
          background: transparent;
        }

        .app-header {
          padding: 2rem;
          border-bottom: 1px solid #E8DFD5;
          background: linear-gradient(180deg, rgba(255, 253, 251, 0.95) 0%, rgba(250, 245, 240, 0.8) 100%);
          backdrop-filter: blur(10px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }

        @media (prefers-color-scheme: dark) {
          .app-header {
            background: linear-gradient(180deg, rgba(26, 20, 16, 0.95) 0%, rgba(42, 32, 21, 0.8) 100%);
            border-bottom: 1px solid #3A2F28;
          }
        }

        .header-content {
          max-width: 1400px;
          margin: 0 auto;
        }

        .header-title {
          font-size: 1.875rem;
          font-weight: 700;
          color: var(--text-primary, #0F172A);
          margin: 0;
          letter-spacing: -0.5px;
        }

        .header-subtitle {
          font-size: 0.9rem;
          color: var(--text-tertiary, #94A3B8);
          margin: 0.5rem 0 0 0;
          font-weight: 500;
        }

        .main-content {
          flex: 1;
          padding: 2rem;
          max-width: 1400px;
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
