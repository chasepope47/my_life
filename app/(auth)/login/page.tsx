'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Call Supabase auth API
    console.log('Login:', email, password);
    router.push('/dashboard');
  };

  return (
    <div className="login-card">
      <h1>Recovery App</h1>
      <p>Track your ACL recovery progress</p>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input"
        />
        <button type="submit" className="btn-primary">
          Sign In
        </button>
      </form>

      <style jsx>{`
        .login-card {
          background: white;
          padding: 2.5rem;
          border-radius: 1rem;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          width: 100%;
          max-width: 420px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          backdrop-filter: blur(10px);
        }

        h1 {
          font-size: 2rem;
          font-weight: 800;
          margin: 0 0 0.5rem 0;
          color: var(--text-primary, #0F172A);
          letter-spacing: -0.5px;
        }

        p {
          color: var(--text-tertiary, #94A3B8);
          margin: 0 0 2rem 0;
          font-weight: 500;
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .input {
          padding: 0.875rem 1rem;
          border: 1px solid var(--border, #E2E8F0);
          border-radius: 0.5rem;
          font-size: 1rem;
          background-color: var(--bg-secondary, #F8FAFB);
          color: var(--text-primary, #0F172A);
          transition: all 0.2s ease;
        }

        .input::placeholder {
          color: var(--text-tertiary, #94A3B8);
        }

        .input:focus {
          outline: none;
          border-color: var(--primary, #0F766E);
          background-color: white;
          box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.1);
        }

        .btn-primary {
          padding: 0.875rem 1rem;
          background: linear-gradient(135deg, var(--primary, #0F766E) 0%, var(--primary-light, #14B8A6) 100%);
          color: white;
          border: none;
          border-radius: 0.5rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 8px 16px rgba(15, 118, 110, 0.2);
          font-size: 1rem;
          letter-spacing: -0.2px;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(15, 118, 110, 0.3);
        }

        .btn-primary:active {
          transform: translateY(0);
          box-shadow: 0 4px 8px rgba(15, 118, 110, 0.2);
        }
      `}</style>
    </div>
  );
}
