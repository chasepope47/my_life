'use client';

import React, { useState } from 'react';

interface MealEntry {
  id: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  name: string;
  protein: number;
  calories: number;
  logged: boolean;
}

interface HydrationLog {
  id: string;
  time: string;
  amount: number;
}

export default function NutritionPage() {
  const [activeTab, setActiveTab] = useState('meals');

  const [meals, setMeals] = useState<MealEntry[]>([
    { id: '1', type: 'breakfast', name: 'Oatmeal + berries', protein: 12, calories: 320, logged: true },
    { id: '2', type: 'lunch', name: 'Chicken + rice + veggies', protein: 35, calories: 650, logged: false },
    { id: '3', type: 'snack', name: 'Greek yogurt', protein: 18, calories: 160, logged: false },
    { id: '4', type: 'dinner', name: 'Salmon + sweet potato', protein: 40, calories: 720, logged: false },
  ]);

  const [hydration, setHydration] = useState<HydrationLog[]>([
    { id: '1', time: '8:00 AM', amount: 8 },
    { id: '2', time: '11:30 AM', amount: 8 },
    { id: '3', time: '2:00 PM', amount: 8 },
    { id: '4', time: '5:00 PM', amount: 8 },
  ]);

  const [supplements, setSupplements] = useState([
    { id: '1', name: 'Vitamin D', dose: '2000 IU', taken: true },
    { id: '2', name: 'Omega-3', dose: '1000mg', taken: true },
    { id: '3', name: 'Glucosamine', dose: '1500mg', taken: false },
  ]);

  const toggleMeal = (id: string) => {
    setMeals(meals.map(m => m.id === id ? { ...m, logged: !m.logged } : m));
  };

  const toggleSupplement = (id: string) => {
    setSupplements(supplements.map(s => s.id === id ? { ...s, taken: !s.taken } : s));
  };

  const addHydration = () => {
    const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    setHydration([...hydration, { id: Date.now().toString(), time, amount: 8 }]);
  };

  const totalProtein = meals.reduce((sum, meal) => sum + (meal.logged ? meal.protein : 0), 0);
  const totalCalories = meals.reduce((sum, meal) => sum + (meal.logged ? meal.calories : 0), 0);

  return (
    <div className="nutrition-page">
      {/* Nutrition Summary */}
      <div className="summary-grid">
        <div className="summary-box">
          <div className="summary-label">Protein Today</div>
          <div className="summary-value">{totalProtein}g</div>
          <div className="summary-target">Goal: 120g/day</div>
        </div>
        <div className="summary-box">
          <div className="summary-label">Calories Today</div>
          <div className="summary-value">{totalCalories}</div>
          <div className="summary-target">Goal: 2200 cal/day</div>
        </div>
        <div className="summary-box">
          <div className="summary-label">Water Today</div>
          <div className="summary-value">{hydration.length * 8} oz</div>
          <div className="summary-target">Goal: 64 oz/day</div>
        </div>
        <div className="summary-box">
          <div className="summary-label">Supplements</div>
          <div className="summary-value">{supplements.filter(s => s.taken).length}/{supplements.length}</div>
          <div className="summary-target">Taken today</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'meals' ? 'active' : ''}`}
          onClick={() => setActiveTab('meals')}
        >
          🍽️ Meals
        </button>
        <button
          className={`tab ${activeTab === 'hydration' ? 'active' : ''}`}
          onClick={() => setActiveTab('hydration')}
        >
          💧 Hydration
        </button>
        <button
          className={`tab ${activeTab === 'supplements' ? 'active' : ''}`}
          onClick={() => setActiveTab('supplements')}
        >
          💊 Supplements
        </button>
      </div>

      {/* Meals Tab */}
      {activeTab === 'meals' && (
        <div className="tab-content">
          <div className="section-card">
            <h3>Today's Meals</h3>
            <div className="meal-categories">
              {['breakfast', 'lunch', 'dinner', 'snack'].map(mealType => (
                <div key={mealType} className="meal-category">
                  <h4 className="category-title">
                    {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
                  </h4>
                  <div className="meal-list">
                    {meals
                      .filter(m => m.type === mealType)
                      .map(meal => (
                        <div key={meal.id} className={`meal-entry ${meal.logged ? 'logged' : ''}`}>
                          <input
                            type="checkbox"
                            checked={meal.logged}
                            onChange={() => toggleMeal(meal.id)}
                            className="checkbox"
                          />
                          <div className="meal-info">
                            <div className="meal-name">{meal.name}</div>
                            <div className="meal-stats">
                              {meal.protein}g protein • {meal.calories} cal
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hydration Tab */}
      {activeTab === 'hydration' && (
        <div className="tab-content">
          <div className="section-card">
            <h3>Hydration Tracking</h3>
            <div className="hydration-tracker">
              <div className="hydration-grid">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className={`glass ${i < hydration.length ? 'filled' : 'empty'}`}
                    title={`Glass ${i + 1}`}
                  />
                ))}
              </div>
              <div className="hydration-progress">{hydration.length} of 8 glasses logged</div>
            </div>

            <button onClick={addHydration} className="btn-add">
              + Log 8 oz
            </button>

            <h3 style={{ marginTop: '2rem' }}>Hydration Log</h3>
            <div className="hydration-list">
              {hydration.map(log => (
                <div key={log.id} className="hydration-item">
                  <span className="time">{log.time}</span>
                  <span className="amount">+{log.amount} oz</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Supplements Tab */}
      {activeTab === 'supplements' && (
        <div className="tab-content">
          <div className="section-card">
            <h3>Daily Supplements</h3>
            <div className="supplement-list">
              {supplements.map(supp => (
                <div key={supp.id} className={`supplement-item ${supp.taken ? 'taken' : ''}`}>
                  <input
                    type="checkbox"
                    checked={supp.taken}
                    onChange={() => toggleSupplement(supp.id)}
                    className="checkbox"
                  />
                  <div className="supplement-info">
                    <div className="supplement-name">{supp.name}</div>
                    <div className="supplement-dose">{supp.dose}</div>
                  </div>
                  <div className={`status ${supp.taken ? 'taken' : 'pending'}`}>
                    {supp.taken ? '✓' : '○'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .nutrition-page {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .summary-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .summary-box {
          background: linear-gradient(135deg, var(--bg-base, #FFFFFF) 0%, rgba(248, 250, 251, 0.8) 100%);
          border: 1px solid var(--border, #E2E8F0);
          border-radius: 0.875rem;
          padding: 1.5rem;
          text-align: center;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .summary-box:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(15, 118, 110, 0.1);
          border-color: var(--primary-lighter, #5EEAD4);
        }

        .summary-label {
          font-size: 0.875rem;
          color: var(--text-secondary, #6B7280);
          margin-bottom: 0.5rem;
        }

        .summary-value {
          font-size: 2rem;
          font-weight: 700;
          color: var(--primary, #0F766E);
          margin-bottom: 0.5rem;
        }

        .summary-target {
          font-size: 0.75rem;
          color: var(--text-tertiary, #9CA3AF);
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

        .meal-categories {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .meal-category {
          border-bottom: 1px solid var(--border, #E5E7EB);
          padding-bottom: 1.5rem;
        }

        .meal-category:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .category-title {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary, #1F2937);
          margin: 0 0 1rem 0;
        }

        .meal-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .meal-entry {
          display: flex;
          gap: 1rem;
          align-items: center;
          padding: 1rem;
          background-color: var(--bg-base, #FAFAF8);
          border: 1px solid var(--border, #E5E7EB);
          border-radius: 0.375rem;
        }

        .meal-entry.logged {
          opacity: 0.6;
        }

        .meal-entry.logged .meal-name {
          text-decoration: line-through;
          color: var(--text-secondary, #6B7280);
        }

        .checkbox {
          width: 20px;
          height: 20px;
          cursor: pointer;
          accent-color: var(--primary, #0F766E);
          flex-shrink: 0;
        }

        .meal-info {
          flex: 1;
        }

        .meal-name {
          font-weight: 600;
          color: var(--text-primary, #1F2937);
        }

        .meal-stats {
          font-size: 0.875rem;
          color: var(--text-secondary, #6B7280);
          margin-top: 0.25rem;
        }

        .hydration-tracker {
          background-color: var(--bg-base, #FAFAF8);
          padding: 1.5rem;
          border-radius: 0.375rem;
          text-align: center;
        }

        .hydration-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(40px, 1fr));
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .glass {
          aspect-ratio: 1;
          border: 2px solid var(--border, #E5E7EB);
          border-radius: 0.25rem;
          background-color: var(--bg-secondary, #F3F1EF);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .glass.filled {
          background-color: var(--primary, #0F766E);
          border-color: var(--primary, #0F766E);
        }

        .glass:hover {
          transform: scale(1.05);
        }

        .hydration-progress {
          font-weight: 600;
          color: var(--text-primary, #1F2937);
        }

        .btn-add {
          padding: 0.75rem 1.5rem;
          background-color: var(--primary, #0F766E);
          color: white;
          border: none;
          border-radius: 0.375rem;
          font-weight: 600;
          cursor: pointer;
          margin-top: 1rem;
          transition: opacity 0.2s ease;
        }

        .btn-add:hover {
          opacity: 0.9;
        }

        .hydration-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .hydration-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem 1rem;
          background-color: var(--bg-base, #FAFAF8);
          border: 1px solid var(--border, #E5E7EB);
          border-radius: 0.375rem;
        }

        .time {
          font-weight: 500;
          color: var(--text-primary, #1F2937);
        }

        .amount {
          font-weight: 600;
          color: var(--primary, #0F766E);
        }

        .supplement-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .supplement-item {
          display: flex;
          gap: 1rem;
          align-items: center;
          padding: 1rem;
          background-color: var(--bg-base, #FAFAF8);
          border: 1px solid var(--border, #E5E7EB);
          border-radius: 0.375rem;
        }

        .supplement-item.taken {
          opacity: 0.6;
        }

        .supplement-info {
          flex: 1;
        }

        .supplement-name {
          font-weight: 600;
          color: var(--text-primary, #1F2937);
        }

        .supplement-dose {
          font-size: 0.875rem;
          color: var(--text-secondary, #6B7280);
          margin-top: 0.25rem;
        }

        .status {
          font-size: 1.5rem;
          font-weight: 700;
        }

        .status.taken {
          color: #059669;
        }

        .status.pending {
          color: var(--text-tertiary, #9CA3AF);
        }

        @media (max-width: 768px) {
          .summary-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
