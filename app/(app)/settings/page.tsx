'use client';

import React, { useState } from 'react';

export default function SettingsPage() {
  const [reminders, setReminders] = useState({
    ptReminders: true,
    mealReminders: true,
    hydrationReminders: true,
    photoReminders: false,
  });

  const [notifications, setNotifications] = useState({
    push: true,
    email: false,
    sms: false,
  });

  const [userInfo, setUserInfo] = useState({
    name: 'Chase Pope',
    email: 'chase@example.com',
    phone: '(555) 123-4567',
    surgeryDate: '2026-07-15',
  });

  const toggleReminder = (key: keyof typeof reminders) => {
    setReminders({ ...reminders, [key]: !reminders[key] });
  };

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications({ ...notifications, [key]: !notifications[key] });
  };

  return (
    <div className="settings-page">
      <h1>Settings</h1>

      {/* User Profile */}
      <section className="settings-section">
        <h2>Profile</h2>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={userInfo.name}
            onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
            className="input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={userInfo.email}
            onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
            className="input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            value={userInfo.phone}
            onChange={(e) => setUserInfo({ ...userInfo, phone: e.target.value })}
            className="input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="surgery-date">Surgery Date</label>
          <input
            id="surgery-date"
            type="date"
            value={userInfo.surgeryDate}
            onChange={(e) => setUserInfo({ ...userInfo, surgeryDate: e.target.value })}
            className="input"
          />
        </div>
        <button className="btn-save">Save Changes</button>
      </section>

      {/* Reminders */}
      <section className="settings-section">
        <h2>Reminders</h2>
        <p className="section-description">Choose which reminders you'd like to receive</p>

        <div className="toggle-list">
          <div className="toggle-item">
            <div className="toggle-info">
              <h3>PT Exercise Reminders</h3>
              <p>Get reminded when it's time for your physical therapy exercises</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={reminders.ptReminders}
                onChange={() => toggleReminder('ptReminders')}
              />
              <span className="switch"></span>
            </label>
          </div>

          <div className="toggle-item">
            <div className="toggle-info">
              <h3>Meal Reminders</h3>
              <p>Get reminded to log your meals throughout the day</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={reminders.mealReminders}
                onChange={() => toggleReminder('mealReminders')}
              />
              <span className="switch"></span>
            </label>
          </div>

          <div className="toggle-item">
            <div className="toggle-info">
              <h3>Hydration Reminders</h3>
              <p>Get reminded to drink water throughout the day</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={reminders.hydrationReminders}
                onChange={() => toggleReminder('hydrationReminders')}
              />
              <span className="switch"></span>
            </label>
          </div>

          <div className="toggle-item">
            <div className="toggle-info">
              <h3>Progress Photo Reminders</h3>
              <p>Get reminded to upload weekly progress photos</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={reminders.photoReminders}
                onChange={() => toggleReminder('photoReminders')}
              />
              <span className="switch"></span>
            </label>
          </div>
        </div>
      </section>

      {/* Notifications */}
      <section className="settings-section">
        <h2>Notification Preferences</h2>
        <p className="section-description">Choose how you'd like to receive notifications</p>

        <div className="toggle-list">
          <div className="toggle-item">
            <div className="toggle-info">
              <h3>Push Notifications</h3>
              <p>Receive notifications on your device</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notifications.push}
                onChange={() => toggleNotification('push')}
              />
              <span className="switch"></span>
            </label>
          </div>

          <div className="toggle-item">
            <div className="toggle-info">
              <h3>Email Notifications</h3>
              <p>Receive weekly summaries via email</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notifications.email}
                onChange={() => toggleNotification('email')}
              />
              <span className="switch"></span>
            </label>
          </div>

          <div className="toggle-item">
            <div className="toggle-info">
              <h3>SMS Notifications</h3>
              <p>Receive text message notifications</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notifications.sms}
                onChange={() => toggleNotification('sms')}
              />
              <span className="switch"></span>
            </label>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="settings-section">
        <h2>About</h2>
        <div className="info-box">
          <p><strong>App Version:</strong> 0.1.0</p>
          <p><strong>Last Updated:</strong> August 17, 2026</p>
          <p><strong>Support Email:</strong> support@recoveryapp.com</p>
        </div>
      </section>

      <style jsx>{`
        .settings-page {
          max-width: 600px;
        }

        .settings-page h1 {
          font-size: 1.875rem;
          font-weight: 700;
          color: var(--text-primary, #1F2937);
          margin-bottom: 2rem;
        }

        .settings-section {
          background: linear-gradient(135deg, var(--bg-base, #FFFFFF) 0%, rgba(248, 250, 251, 0.9) 100%);
          border: 1px solid var(--border, #E2E8F0);
          border-radius: 0.875rem;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
          backdrop-filter: blur(8px);
        }

        .settings-section h2 {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary, #1F2937);
          margin: 0 0 0.5rem 0;
        }

        .section-description {
          font-size: 0.875rem;
          color: var(--text-secondary, #6B7280);
          margin: 0 0 1.5rem 0;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .form-group label {
          font-weight: 600;
          color: var(--text-primary, #1F2937);
        }

        .input {
          padding: 0.75rem;
          border: 1px solid var(--border, #E5E7EB);
          border-radius: 0.375rem;
          font-size: 1rem;
          background-color: var(--bg-base, #FAFAF8);
          color: var(--text-primary, #1F2937);
        }

        .input:focus {
          outline: none;
          border-color: var(--primary, #0F766E);
          box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.1);
        }

        .btn-save {
          padding: 0.75rem 1.5rem;
          background-color: var(--primary, #0F766E);
          color: white;
          border: none;
          border-radius: 0.375rem;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s ease;
          margin-top: 1rem;
        }

        .btn-save:hover {
          opacity: 0.9;
        }

        .toggle-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .toggle-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          background: linear-gradient(135deg, var(--bg-secondary, #F8FAFB) 0%, rgba(241, 245, 249, 0.6) 100%);
          border: 1px solid var(--border, #E2E8F0);
          border-radius: 0.5rem;
          gap: 1rem;
          transition: all 0.2s ease;
        }

        .toggle-item:hover {
          box-shadow: 0 4px 12px rgba(15, 118, 110, 0.08);
          background: linear-gradient(135deg, var(--bg-base, #FFFFFF) 0%, rgba(248, 250, 251, 0.5) 100%);
          border-color: var(--primary-lighter, #5EEAD4);
        }

        .toggle-info h3 {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-primary, #1F2937);
          margin: 0 0 0.25rem 0;
        }

        .toggle-info p {
          font-size: 0.875rem;
          color: var(--text-secondary, #6B7280);
          margin: 0;
        }

        .toggle-switch {
          position: relative;
          display: inline-block;
          width: 50px;
          height: 26px;
          flex-shrink: 0;
        }

        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .switch {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: var(--border, #E5E7EB);
          transition: 0.3s;
          border-radius: 26px;
        }

        .switch:before {
          position: absolute;
          content: '';
          height: 20px;
          width: 20px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: 0.3s;
          border-radius: 50%;
        }

        input:checked + .switch {
          background-color: var(--primary, #0F766E);
        }

        input:checked + .switch:before {
          transform: translateX(24px);
        }

        .info-box {
          background: linear-gradient(135deg, var(--bg-secondary, #F8FAFB) 0%, rgba(241, 245, 249, 0.6) 100%);
          border: 1px solid var(--border, #E2E8F0);
          border-radius: 0.5rem;
          padding: 1rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }

        .info-box p {
          font-size: 0.95rem;
          color: var(--text-primary, #1F2937);
          margin: 0.5rem 0;
        }

        .info-box strong {
          color: var(--text-primary, #1F2937);
        }

        @media (max-width: 768px) {
          .toggle-item {
            flex-direction: column;
            align-items: flex-start;
          }

          .toggle-switch {
            align-self: flex-end;
            margin-top: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
}
