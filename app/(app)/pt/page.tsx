'use client';

import React, { useState } from 'react';

interface PainLog {
  id: string;
  date: string;
  beforePain: number;
  afterPain: number;
  notes: string;
}

interface Milestone {
  id: string;
  title: string;
  targetDate: string;
  description: string;
  completed: boolean;
}

export default function PTPage() {
  const [activeTab, setActiveTab] = useState('exercises');
  const [painLogs, setPainLogs] = useState<PainLog[]>([
    { id: '1', date: 'Aug 16', beforePain: 5, afterPain: 3, notes: 'Good session' },
    { id: '2', date: 'Aug 15', beforePain: 4, afterPain: 2, notes: 'Quad sets felt strong' },
    { id: '3', date: 'Aug 14', beforePain: 6, afterPain: 4, notes: 'More stiffness today' },
  ]);

  const [milestones, setMilestones] = useState<Milestone[]>([
    { id: '1', title: 'Full weight-bearing walk', targetDate: 'Aug 30, 2026', description: 'Walk without crutches for 10 minutes', completed: true },
    { id: '2', title: 'Start light cardio', targetDate: 'Sep 15, 2026', description: 'Begin stationary bike 15 min/day', completed: false },
    { id: '3', title: 'Return to running', targetDate: 'Oct 30, 2026', description: 'Run for 20 consecutive minutes', completed: false },
  ]);

  const [beforePain, setBeforePain] = useState(4);
  const [afterPain, setAfterPain] = useState(2);
  const [painNotes, setPainNotes] = useState('');

  const handleAddPainLog = () => {
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    setPainLogs([
      { id: Date.now().toString(), date: today, beforePain, afterPain, notes: painNotes },
      ...painLogs,
    ]);
    setBeforePain(4);
    setAfterPain(2);
    setPainNotes('');
  };

  const toggleMilestone = (id: string) => {
    setMilestones(milestones.map(m => m.id === id ? { ...m, completed: !m.completed } : m));
  };

  return (
    <div className="pt-page">
      {/* Phase Indicator */}
      <div className="phase-card">
        <div className="phase-label">Recovery Phase</div>
        <div className="phase-title">Phase 2: Strength Building</div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '62.5%' }}></div>
        </div>
        <div className="phase-info">Week 5 of 8 • 4 weeks remaining</div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'exercises' ? 'active' : ''}`}
          onClick={() => setActiveTab('exercises')}
        >
          📋 Exercises
        </button>
        <button
          className={`tab ${activeTab === 'pain' ? 'active' : ''}`}
          onClick={() => setActiveTab('pain')}
        >
          📊 Pain Tracking
        </button>
        <button
          className={`tab ${activeTab === 'milestones' ? 'active' : ''}`}
          onClick={() => setActiveTab('milestones')}
        >
          🎯 Milestones
        </button>
        <button
          className={`tab ${activeTab === 'photos' ? 'active' : ''}`}
          onClick={() => setActiveTab('photos')}
        >
          📸 Progress Photos
        </button>
      </div>

      {/* Exercises Tab */}
      {activeTab === 'exercises' && (
        <div className="tab-content">
          <div className="section-card">
            <h3>Today's Exercises</h3>
            <div className="exercise-grid">
              <div className="exercise-card">
                <div className="exercise-icon">🦵</div>
                <div className="exercise-info">
                  <div className="exercise-name">Quad Sets</div>
                  <div className="exercise-sets">3 sets × 15 reps</div>
                </div>
                <button className="btn-check">✓ Logged</button>
              </div>
              <div className="exercise-card">
                <div className="exercise-icon">⚖️</div>
                <div className="exercise-info">
                  <div className="exercise-name">Single-Leg Balance</div>
                  <div className="exercise-sets">2 sets × 30s</div>
                </div>
                <button className="btn-pending">○ Pending</button>
              </div>
              <div className="exercise-card">
                <div className="exercise-icon">🔄</div>
                <div className="exercise-info">
                  <div className="exercise-name">Hamstring Curls</div>
                  <div className="exercise-sets">3 sets × 12 reps</div>
                </div>
                <button className="btn-pending">○ Pending</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pain Tracking Tab */}
      {activeTab === 'pain' && (
        <div className="tab-content">
          <div className="section-card">
            <h3>Log Pain Level</h3>
            <div className="pain-form">
              <div className="form-group">
                <label>Before PT: {beforePain}/10</label>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={beforePain}
                  onChange={(e) => setBeforePain(parseInt(e.target.value))}
                  className="slider"
                />
              </div>
              <div className="form-group">
                <label>After PT: {afterPain}/10</label>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={afterPain}
                  onChange={(e) => setAfterPain(parseInt(e.target.value))}
                  className="slider"
                />
              </div>
              <div className="form-group">
                <textarea
                  placeholder="Notes (optional)"
                  value={painNotes}
                  onChange={(e) => setPainNotes(e.target.value)}
                  className="textarea"
                />
              </div>
              <button onClick={handleAddPainLog} className="btn-submit">
                Log Pain Level
              </button>
            </div>

            <h3 style={{ marginTop: '2rem' }}>Pain History</h3>
            <div className="pain-list">
              {painLogs.map(log => (
                <div key={log.id} className="pain-item">
                  <div className="pain-date">{log.date}</div>
                  <div className="pain-data">
                    <span className="pain-before">{log.beforePain}/10 before</span>
                    <span className="arrow">→</span>
                    <span className="pain-after">{log.afterPain}/10 after</span>
                  </div>
                  {log.notes && <div className="pain-notes">{log.notes}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Milestones Tab */}
      {activeTab === 'milestones' && (
        <div className="tab-content">
          <div className="section-card">
            <h3>Recovery Milestones</h3>
            <div className="milestone-list">
              {milestones.map(milestone => (
                <div key={milestone.id} className={`milestone-item ${milestone.completed ? 'completed' : ''}`}>
                  <input
                    type="checkbox"
                    checked={milestone.completed}
                    onChange={() => toggleMilestone(milestone.id)}
                    className="checkbox"
                  />
                  <div className="milestone-content">
                    <div className="milestone-title">{milestone.title}</div>
                    <div className="milestone-date">Target: {milestone.targetDate}</div>
                    <div className="milestone-description">{milestone.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Photos Tab */}
      {activeTab === 'photos' && (
        <div className="tab-content">
          <div className="section-card">
            <h3>Progress Photos</h3>
            <div className="upload-area">
              <div className="upload-icon">📸</div>
              <p>No photos uploaded yet</p>
              <button className="btn-upload">Upload Progress Photo</button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .pt-page {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .phase-card {
          background: linear-gradient(135deg, var(--primary, #0F766E) 0%, var(--primary-light, #14B8A6) 100%);
          color: white;
          padding: 1.5rem;
          border-radius: 0.875rem;
          box-shadow: 0 8px 24px rgba(15, 118, 110, 0.2);
        }

        .phase-label {
          font-size: 0.75rem;
          text-transform: uppercase;
          opacity: 0.9;
          margin-bottom: 0.5rem;
        }

        .phase-title {
          font-size: 1.5rem;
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
          transition: width 0.3s ease;
        }

        .phase-info {
          font-size: 0.9rem;
          opacity: 0.95;
        }

        .tabs {
          display: flex;
          gap: 0.5rem;
          border-bottom: 2px solid var(--border, #E5E7EB);
          overflow-x: auto;
        }

        .tab {
          padding: 1rem 1.5rem;
          background: none;
          border: none;
          border-bottom: 3px solid transparent;
          color: var(--text-secondary, #6B7280);
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .tab:hover {
          color: var(--text-primary, #1F2937);
        }

        .tab.active {
          color: var(--primary, #0F766E);
          border-bottom-color: var(--primary, #0F766E);
        }

        .tab-content {
          animation: fadeIn 0.2s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .section-card {
          background: linear-gradient(135deg, var(--bg-base, #FFFFFF) 0%, rgba(248, 250, 251, 0.9) 100%);
          border: 1px solid var(--border, #E2E8F0);
          border-radius: 0.875rem;
          padding: 1.5rem;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
          backdrop-filter: blur(8px);
        }

        .section-card h3 {
          margin: 0 0 1.5rem 0;
          font-size: 1.25rem;
          color: var(--text-primary, #1F2937);
        }

        .exercise-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
        }

        .exercise-card {
          background-color: var(--bg-base, #FAFAF8);
          border: 1px solid var(--border, #E5E7EB);
          border-radius: 0.375rem;
          padding: 1.25rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .exercise-icon {
          font-size: 2rem;
        }

        .exercise-info {
          flex: 1;
        }

        .exercise-name {
          font-weight: 600;
          color: var(--text-primary, #1F2937);
        }

        .exercise-sets {
          font-size: 0.875rem;
          color: var(--text-secondary, #6B7280);
          margin-top: 0.25rem;
        }

        .btn-check {
          padding: 0.5rem 1rem;
          background-color: #059669;
          color: white;
          border: none;
          border-radius: 0.25rem;
          font-weight: 500;
          cursor: pointer;
        }

        .btn-pending {
          padding: 0.5rem 1rem;
          background-color: transparent;
          border: 1px solid var(--border, #E5E7EB);
          color: var(--text-secondary, #6B7280);
          border-radius: 0.25rem;
          font-weight: 500;
          cursor: pointer;
        }

        .pain-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          background-color: var(--bg-base, #FAFAF8);
          padding: 1.5rem;
          border-radius: 0.375rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          font-weight: 600;
          color: var(--text-primary, #1F2937);
        }

        .slider {
          width: 100%;
          height: 8px;
          cursor: pointer;
          accent-color: var(--primary, #0F766E);
        }

        .textarea {
          padding: 0.75rem;
          border: 1px solid var(--border, #E5E7EB);
          border-radius: 0.25rem;
          font-family: inherit;
          resize: none;
          height: 100px;
        }

        .btn-submit {
          padding: 0.75rem 1.5rem;
          background-color: var(--primary, #0F766E);
          color: white;
          border: none;
          border-radius: 0.375rem;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s ease;
        }

        .btn-submit:hover {
          opacity: 0.9;
        }

        .pain-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .pain-item {
          background-color: var(--bg-base, #FAFAF8);
          border: 1px solid var(--border, #E5E7EB);
          border-radius: 0.375rem;
          padding: 1rem;
        }

        .pain-date {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-secondary, #6B7280);
          margin-bottom: 0.5rem;
        }

        .pain-data {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .pain-before {
          color: #EA580C;
        }

        .pain-after {
          color: #059669;
        }

        .arrow {
          color: var(--text-secondary, #6B7280);
        }

        .pain-notes {
          font-size: 0.875rem;
          color: var(--text-secondary, #6B7280);
        }

        .milestone-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .milestone-item {
          display: flex;
          gap: 1rem;
          background-color: var(--bg-base, #FAFAF8);
          border: 1px solid var(--border, #E5E7EB);
          border-radius: 0.375rem;
          padding: 1.25rem;
        }

        .milestone-item.completed {
          opacity: 0.6;
        }

        .milestone-item.completed .milestone-title {
          text-decoration: line-through;
          color: var(--text-secondary, #6B7280);
        }

        .checkbox {
          width: 20px;
          height: 20px;
          cursor: pointer;
          accent-color: var(--primary, #0F766E);
          flex-shrink: 0;
          margin-top: 0.25rem;
        }

        .milestone-content {
          flex: 1;
        }

        .milestone-title {
          font-weight: 600;
          color: var(--text-primary, #1F2937);
          margin-bottom: 0.25rem;
        }

        .milestone-date {
          font-size: 0.875rem;
          color: var(--text-secondary, #6B7280);
          margin-bottom: 0.5rem;
        }

        .milestone-description {
          font-size: 0.875rem;
          color: var(--text-secondary, #6B7280);
        }

        .upload-area {
          text-align: center;
          padding: 2rem;
          background-color: var(--bg-base, #FAFAF8);
          border: 2px dashed var(--border, #E5E7EB);
          border-radius: 0.375rem;
        }

        .upload-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .upload-area p {
          color: var(--text-secondary, #6B7280);
          margin-bottom: 1rem;
        }

        .btn-upload {
          padding: 0.75rem 1.5rem;
          background-color: var(--primary, #0F766E);
          color: white;
          border: none;
          border-radius: 0.375rem;
          font-weight: 600;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .exercise-grid {
            grid-template-columns: 1fr;
          }

          .tabs {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
}
