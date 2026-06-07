// src/components/LoginPage.jsx
import React from 'react';

export default function LoginPage({ onSignIn, loading }) {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: '#f8f7f4',
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      <div style={{
        background: '#fff', borderRadius: 16, padding: '48px 40px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)', maxWidth: 400, width: '100%',
        textAlign: 'center', border: '0.5px solid #e5e3dc',
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: 14,
          background: '#1a1a1a', display: 'flex', alignItems: 'center',
          justifyContent: 'center', margin: '0 auto 24px',
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
            <path d="M6 12v5c3 3 9 3 12 0v-5"/>
          </svg>
        </div>

        <h1 style={{ fontSize: 22, fontWeight: 600, color: '#1a1a1a', margin: '0 0 8px' }}>
          GPA Calculator
        </h1>
        <p style={{ fontSize: 14, color: '#6b6b6b', margin: '0 0 32px', lineHeight: 1.6 }}>
          Upload transcripts, track grades, and calculate unweighted, weighted, and academic GPA across all semesters.
        </p>

        <button
          onClick={onSignIn}
          disabled={loading}
          style={{
            width: '100%', padding: '12px 20px', borderRadius: 10,
            border: '0.5px solid #d4d2cb', background: '#fff',
            fontSize: 14, fontWeight: 500, color: '#1a1a1a',
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#f8f7f4'}
          onMouseLeave={e => e.currentTarget.style.background = '#fff'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          {loading ? 'Signing in...' : 'Continue with Google'}
        </button>

        <p style={{ fontSize: 12, color: '#9b9b9b', margin: '24px 0 0', lineHeight: 1.5 }}>
          Your data is saved securely to your personal account via Firebase.
        </p>
      </div>
    </div>
  );
}
