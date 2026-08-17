/**
 * app/(app)/dashboard/page.tsx
 * Main Daily Tracker hub showing PT exercises, nutrition, and tasks
 */

'use client';

import React, { useState } from 'react';

interface PTSession {
  id: string;
  name: string;
  reps?: number;
  sets?: number;
  painBefore: number;
  painAfter: number;
  completed: boolean;
}

interface Meal {
  id: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  name: string;
  completed: boolean;
}

interface Task {
  id: string;
  title: string;
  category: 'pt' | 'nutrition' | 'personal';
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
}

export default function DashboardPage() {
  // Mock data for demo
  const [ptSessions, setPtSessions] = useState<PTSession[]>([
    { id: '1', name: 'Quad Sets', reps: 15, sets: 3, painBefore: 4, painAfter: 2, completed: false },
    { id: '2', name: 'Single-Leg Balance', reps: 30, sets: 2, painBefore: 3, painAfter: 2, completed: true },
    { id: '3', name: 'Hamstring Curls', reps: 12, sets: 3, painBefore: 3, painAfter: 1, completed: false },
  ]);

  const [meals, setMeals] = useState<Meal[]>([
    { id: '1', type: 'breakfast', name: 'Oatmeal + berries (42g protein)', completed: true },
    { id: '2', type: 'lunch', name: 'Chicken + rice + veggies', completed: false },
    { id: '3', type: 'snack', name: 'Greek yogurt', completed: false },
    { id: '4', type: 'dinner', name: 'Salmon + sweet potato', completed: false },
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Complete PT exercises', category: 'pt', priority: 'high', completed: false },
    { id: '2', title: 'Log all meals', category: 'nutrition', priority: 'high', completed: false },
    { id: '3', title: 'Drink 8 glasses of water', category: 'nutrition', priority: 'medium', completed: false },
    { id: '4', title: 'Upload progress photo', category: 'pt', priority: 'medium', completed: false },
    { id: '5', title: 'Review recovery goals', category: 'personal', priority: 'low', completed: false },
  ]);

  const hydrationGlasses = 6;
  const hydrationGoal = 8;

  const togglePTSession = (id: string) => {
    setPtSessions(ptSessions.map(s => s.id === id ? { ...s, completed: !s.completed } : s));
  };

  const toggleMeal = (id: string) => {
    setMeals(meals.map(m => m.id === id ? { ...m, completed: !m.completed } : m));
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'pt': return '🏃';
      case 'nutrition': return '🥗';
      case 'personal': return '✓';
      default: return '•';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#EA580C';
      case 'medium': return '#B45309';
      case 'low': return '#6B7280';
      default: return '#9CA3AF';
    }
  };

  return (
    <div className="dashboard">
      {/* Quick Summary */}
      <div className="summary-cards">
        <div className="summary-card">
          <div className="card-icon">🏃</div>
          <div className="card-content">
            <div className="card-value">3 exercises</div>
            <div className="card-label">scheduled today</div>
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon">🥗</div>
          <div className="card-content">
            <div className="card-value">4 meals</div>
            <div className="card-label">to log</div>
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon">💧</div>
          <div className="card-content">
            <div className="card-value">{hydrationGlasses}/8</div>
            <div className="card-label">glasses logged</div>
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon">✓</div>
          <div className="card-content">
            <div className="card-value">{tasks.filter(t => t.completed).length}/{tasks.length}</div>
            <div className="card-label">tasks done</div>
          </div>
        </div>
      </div>

      {/* PT Exercises */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">🏃 PT Exercises</h2>
          <span className="section-count">{ptSessions.filter(s => s.completed).length}/{ptSessions.length}</span>
        </div>

        <div className="exercise-list">
          {ptSessions.map(session => (
            <div key={session.id} className={`exercise-item ${session.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={session.completed}
                onChange={() => togglePTSession(session.id)}
                className="checkbox"
              />
              <div className="exercise-content">
                <div className="exercise-name">{session.name}</div>
                <div className="exercise-meta">
                  {session.sets && <span>{session.sets} sets × {session.reps} reps</span>}
                  <span className="pain-badge">Pain: {session.painBefore}/10 → {session.painAfter}/10</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Nutrition */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">🥗 Nutrition Goals</h2>
          <span className="section-count">{meals.filter(m => m.completed).length}/{meals.length}</span>
        </div>

        <div className="meal-list">
          {meals.map(meal => (
            <div key={meal.id} className={`meal-item ${meal.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={meal.completed}
                onChange={() => toggleMeal(meal.id)}
                className="checkbox"
              />
              <div className="meal-content">
                <div className="meal-type">{meal.type.charAt(0).toUpperCase() + meal.type.slice(1)}</div>
                <div className="meal-name">{meal.name}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Hydration */}
        <div className="hydration-section">
          <div className="hydration-header">💧 Hydration Progress</div>
          <div className="hydration-tracker">
            {Array.from({ length: hydrationGoal }).map((_, i) => (
              <div
                key={i}
                className={`glass ${i < hydrationGlasses ? 'filled' : 'empty'}`}
                title={`Glass ${i + 1}`}
              />
            ))}
          </div>
          <div className="hydration-text">{hydrationGlasses} of {hydrationGoal} glasses</div>
        </div>
      </section>

      {/* Daily Tasks */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Daily Tasks</h2>
          <span className="section-count">{tasks.filter(t => t.completed).length}/{tasks.length}</span>
        </div>

        <div className="task-list">
          {tasks.map(task => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="checkbox"
              />
              <div className="task-content">
                <div className="task-title">{task.title}</div>
                <div className="task-meta">
                  <span className="task-category">{getCategoryIcon(task.category)} {task.category.toUpperCase()}</span>
                  <span
                    className="task-priority"
                    style={{ borderLeftColor: getPriorityColor(task.priority) }}
                  >
                    {task.priority}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style jsx>{`
        .dashboard {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        /* Summary Cards */
        .summary-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .summary-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          background-color: var(--bg-base, #FFFFFF);
          border: 1px solid var(--border, #E2E8F0);
          border-radius: 0.75rem;
          padding: 1.5rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .summary-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--primary, #0F766E), var(--primary-light, #14B8A6));
        }

        .summary-card:hover {
          box-shadow: var(--shadow-md, 0 4px 12px rgba(0, 0, 0, 0.08));
          border-color: var(--primary-lighter, #5EEAD4);
          transform: translateY(-2px);
        }

        .card-icon {
          font-size: 2.5rem;
        }

        .card-content {
          flex: 1;
        }

        .card-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary, #0F172A);
          letter-spacing: -0.3px;
        }

        .card-label {
          font-size: 0.875rem;
          color: var(--text-tertiary, #94A3B8);
          margin-top: 0.25rem;
          font-weight: 500;
        }

        /* Section */
        .section {
          background-color: var(--bg-base, #FFFFFF);
          border: 1px solid var(--border, #E2E8F0);
          border-radius: 0.75rem;
          padding: 2rem;
          margin-bottom: 2rem;
          box-shadow: var(--shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
          transition: all 0.2s ease;
        }

        .section:hover {
          box-shadow: var(--shadow-md, 0 4px 12px rgba(0, 0, 0, 0.08));
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--border, #E2E8F0);
          padding-bottom: 1rem;
        }

        .section-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary, #0F172A);
          margin: 0;
          letter-spacing: -0.3px;
        }

        .section-count {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--primary, #0F766E);
          background: linear-gradient(135deg, rgba(15, 118, 110, 0.1) 0%, rgba(20, 184, 166, 0.05) 100%);
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          border: 1px solid rgba(15, 118, 110, 0.15);
        }

        /* Exercise List */
        .exercise-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .exercise-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem;
          background-color: var(--bg-secondary, #F8FAFB);
          border: 1px solid var(--border, #E2E8F0);
          border-radius: 0.5rem;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .exercise-item:hover {
          box-shadow: var(--shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
          background-color: var(--bg-base, #FFFFFF);
          border-color: var(--primary-lighter, #5EEAD4);
        }

        .exercise-item.completed {
          opacity: 0.55;
          background-color: var(--bg-tertiary, #F1F5F9);
        }

        .exercise-item.completed .exercise-name {
          text-decoration: line-through;
          color: var(--text-tertiary, #94A3B8);
        }

        .checkbox {
          width: 22px;
          height: 22px;
          cursor: pointer;
          accent-color: var(--primary, #0F766E);
          flex-shrink: 0;
          border-radius: 0.375rem;
        }

        .exercise-content {
          flex: 1;
        }

        .exercise-name {
          font-weight: 700;
          color: var(--text-primary, #0F172A);
          margin-bottom: 0.5rem;
          letter-spacing: -0.2px;
        }

        .exercise-meta {
          display: flex;
          gap: 1rem;
          font-size: 0.85rem;
          color: var(--text-secondary, #475569);
        }

        .pain-badge {
          background: linear-gradient(135deg, rgba(234, 88, 12, 0.1) 0%, rgba(249, 115, 22, 0.05) 100%);
          color: #EA580C;
          padding: 0.375rem 0.75rem;
          border-radius: 0.375rem;
          font-weight: 600;
          border: 1px solid rgba(234, 88, 12, 0.2);
        }

        /* Meal List */
        .meal-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .meal-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background-color: var(--bg-base, #FAFAF8);
          border: 1px solid var(--border, #E5E7EB);
          border-radius: 0.375rem;
          transition: all 0.2s ease;
        }

        .meal-item:hover {
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }

        .meal-item.completed {
          opacity: 0.6;
        }

        .meal-item.completed .meal-name {
          text-decoration: line-through;
          color: var(--text-secondary, #6B7280);
        }

        .meal-content {
          flex: 1;
        }

        .meal-type {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-tertiary, #9CA3AF);
          margin-bottom: 0.25rem;
          font-weight: 600;
        }

        .meal-name {
          font-weight: 500;
          color: var(--text-primary, #1F2937);
        }

        /* Hydration */
        .hydration-section {
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border, #E5E7EB);
        }

        .hydration-header {
          font-weight: 600;
          color: var(--text-primary, #1F2937);
          margin-bottom: 1rem;
        }

        .hydration-tracker {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(40px, 1fr));
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .glass {
          aspect-ratio: 1;
          border: 2px solid var(--border, #E2E8F0);
          border-radius: 0.375rem;
          background-color: var(--bg-tertiary, #F1F5F9);
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .glass.filled {
          background: linear-gradient(135deg, var(--primary, #0F766E) 0%, var(--primary-light, #14B8A6) 100%);
          border-color: var(--primary, #0F766E);
          box-shadow: 0 4px 8px rgba(15, 118, 110, 0.15);
        }

        .glass:hover {
          transform: scale(1.08);
          box-shadow: var(--shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
        }

        .hydration-text {
          font-size: 0.875rem;
          color: var(--text-secondary, #6B7280);
          text-align: center;
        }

        /* Task List */
        .task-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .task-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background-color: var(--bg-base, #FAFAF8);
          border: 1px solid var(--border, #E5E7EB);
          border-radius: 0.375rem;
          transition: all 0.2s ease;
        }

        .task-item:hover {
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }

        .task-item.completed {
          opacity: 0.6;
        }

        .task-item.completed .task-title {
          text-decoration: line-through;
          color: var(--text-secondary, #6B7280);
        }

        .task-content {
          flex: 1;
        }

        .task-title {
          font-weight: 500;
          color: var(--text-primary, #1F2937);
          margin-bottom: 0.5rem;
        }

        .task-meta {
          display: flex;
          gap: 0.75rem;
          font-size: 0.75rem;
        }

        .task-category {
          background-color: rgba(15, 118, 110, 0.1);
          color: var(--primary, #0F766E);
          padding: 0.25rem 0.5rem;
          border-radius: 0.25rem;
          font-weight: 500;
        }

        .task-priority {
          padding-left: 0.5rem;
          border-left: 3px solid;
          font-weight: 500;
          text-transform: capitalize;
        }

        /* Mobile */
        @media (max-width: 768px) {
          .summary-cards {
            grid-template-columns: 1fr;
          }

          .section {
            padding: 1rem;
          }

          .section-title {
            font-size: 1.125rem;
          }

          .exercise-meta,
          .task-meta {
            flex-direction: column;
            gap: 0.25rem;
          }
        }
      `}</style>
    </div>
  );
}
