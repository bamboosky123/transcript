// src/components/GPASummaryCards.jsx
import React from 'react';
import { calcGPA } from '../utils/gpaUtils';

function GpaBar({ value, max, color }) {
  return (
    <div style={{ height: 6, borderRadius: 99, background: '#f0eeea', marginTop: 8, overflow: 'hidden' }}>
      <div style={{
        height: '100%', borderRadius: 99,
        width: `${Math.min((value / max) * 100, 100).toFixed(1)}%`,
        background: color, transition: 'width 0.4s ease',
      }} />
    </div>
  );
}

export default function GPASummaryCards({ courses }) {
  const uw = calcGPA(courses, false, false);
  const wt = calcGPA(courses, true, false);
  const ac = calcGPA(courses, false, true);

  const cards = [
    { label: 'Unweighted GPA', value: uw, max: 4, note: '4.0 scale', color: '#378ADD' },
    { label: 'Weighted GPA', value: wt, max: 5, note: 'AP courses +1 pt · 5.0 scale', color: '#1D9E75' },
    { label: 'Academic GPA', value: ac, max: 4, note: 'Excludes PE & athletics', color: '#BA7517' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 24 }}>
      {cards.map(({ label, value, max, note, color }) => (
        <div key={label} style={{
          background: '#f8f7f4', borderRadius: 12, padding: '16px 18px',
        }}>
          <div style={{ fontSize: 12, color: '#6b6b6b', marginBottom: 6 }}>{label}</div>
          <div style={{ fontSize: 30, fontWeight: 600, color: '#1a1a1a', letterSpacing: '-0.5px' }}>
            {value.toFixed(2)}
          </div>
          <GpaBar value={value} max={max} color={color} />
          <div style={{ fontSize: 11, color: '#9b9b9b', marginTop: 6 }}>{note}</div>
        </div>
      ))}
    </div>
  );
}
