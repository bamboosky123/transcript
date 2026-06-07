// src/components/GPATrendChart.jsx
import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { semesterGPAs } from '../utils/gpaUtils';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#fff', border: '0.5px solid #e5e3dc', borderRadius: 8,
      padding: '10px 14px', fontSize: 13, boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    }}>
      <div style={{ fontWeight: 600, marginBottom: 6, color: '#1a1a1a' }}>{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} style={{ color: p.color, display: 'flex', gap: 8, justifyContent: 'space-between' }}>
          <span>{p.name}</span>
          <span style={{ fontWeight: 600 }}>{p.value?.toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
};

export default function GPATrendChart({ courses }) {
  const data = semesterGPAs(courses);

  if (!data.length) {
    return (
      <div style={{ textAlign: 'center', color: '#9b9b9b', padding: 48, fontSize: 14 }}>
        No semester data available yet.
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 20, marginBottom: 16, flexWrap: 'wrap' }}>
        {[
          { key: 'unweighted', color: '#378ADD', label: 'Unweighted GPA' },
          { key: 'weighted', color: '#1D9E75', label: 'Weighted GPA (AP +1)' },
          { key: 'academic', color: '#BA7517', label: 'Academic GPA (no PE)' },
        ].map(({ color, label }) => (
          <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#6b6b6b' }}>
            <span style={{ width: 20, height: 3, background: color, borderRadius: 2, display: 'inline-block' }} />
            {label}
          </span>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 8, right: 16, left: -8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0eeea" />
          <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#6b6b6b' }} />
          <YAxis domain={[1.5, 5]} tick={{ fontSize: 12, fill: '#6b6b6b' }} />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone" dataKey="unweighted" name="Unweighted"
            stroke="#378ADD" strokeWidth={2} dot={{ r: 5, fill: '#378ADD' }}
            activeDot={{ r: 7 }}
          />
          <Line
            type="monotone" dataKey="weighted" name="Weighted"
            stroke="#1D9E75" strokeWidth={2} strokeDasharray="5 3"
            dot={{ r: 5, fill: '#1D9E75' }} activeDot={{ r: 7 }}
          />
          <Line
            type="monotone" dataKey="academic" name="Academic"
            stroke="#BA7517" strokeWidth={2} strokeDasharray="2 4"
            dot={{ r: 5, fill: '#BA7517' }} activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
