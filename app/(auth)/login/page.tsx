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
          padding: 2rem;
          border-radius: 0.5rem;
          box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 400px;
        }

        h1 {
          font-size: 1.875rem;
          font-weight: 700;
          margin: 0 0 0.5rem 0;
          color: var(--primary, #0F766E);
        }

        p {
          color: var(--text-secondary, #6B7280);
          margin: 0 0 1.5rem 0;
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .input {
          padding: 0.75rem 1rem;
          border: 1px solid var(--border, #E5E7EB);
          border-radius: 0.375rem;
          font-size: 1rem;
        }

        .btn-primary {
          padding: 0.75rem 1rem;
          background-color: var(--primary, #0F766E);
          color: white;
          border: none;
          border-radius: 0.375rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-primary:hover {
          opacity: 0.9;
        }
      `}</style>
    </div>
  );
}
