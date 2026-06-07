// src/components/CourseTable.jsx
import React, { useState } from 'react';
import { ALL_GRADES } from '../utils/gpaUtils';

const badge = (label, bg, color) => (
  <span style={{
    display: 'inline-block', fontSize: 11, padding: '2px 8px',
    borderRadius: 99, fontWeight: 500, background: bg, color,
  }}>{label}</span>
);

export default function CourseTable({ courses, onChangeGrade, onDelete, filterYear }) {
  const [showAP, setShowAP] = useState(true);
  const [showPE, setShowPE] = useState(true);
  const [showCore, setShowCore] = useState(true);

  const visible = courses.filter((c) => {
    if (filterYear && c.year !== filterYear) return false;
    if (c.isAP && !showAP) return false;
    if (c.isPE && !showPE) return false;
    if (!c.isAP && !c.isPE && !showCore) return false;
    return true;
  });

  const thStyle = {
    textAlign: 'left', padding: '9px 10px', fontSize: 11,
    fontWeight: 600, color: '#6b6b6b', borderBottom: '0.5px solid #e5e3dc',
    textTransform: 'uppercase', letterSpacing: '0.05em',
  };
  const tdStyle = { padding: '8px 10px', fontSize: 13, color: '#1a1a1a', borderBottom: '0.5px solid #f0eeea' };

  return (
    <div>
      {/* Filters */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 14, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: 11, color: '#6b6b6b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Show:</span>
        {[
          { key: 'AP', val: showAP, set: setShowAP, bg: '#E6F1FB', color: '#0C447C' },
          { key: 'PE / Athletics', val: showPE, set: setShowPE, bg: '#F1EFE8', color: '#444441' },
          { key: 'Core', val: showCore, set: setShowCore, bg: '#EAF3DE', color: '#27500A' },
        ].map(({ key, val, set, bg, color }) => (
          <label key={key} style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 13 }}>
            <input
              type="checkbox" checked={val} onChange={(e) => set(e.target.checked)}
              style={{ accentColor: '#1a1a1a' }}
            />
            <span style={{
              display: 'inline-block', fontSize: 11, padding: '2px 8px',
              borderRadius: 99, fontWeight: 500, background: bg, color,
              opacity: val ? 1 : 0.4,
            }}>{key}</span>
          </label>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: 12, color: '#9b9b9b' }}>
          {visible.length} courses
        </span>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto', borderRadius: 10, border: '0.5px solid #e5e3dc' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 720 }}>
          <thead>
            <tr style={{ background: '#f8f7f4' }}>
              <th style={{ ...thStyle, width: '28%' }}>Course</th>
              <th style={{ ...thStyle, width: '9%' }}>Grade</th>
              <th style={{ ...thStyle, width: '7%' }}>Pts</th>
              <th style={{ ...thStyle, width: '8%' }}>W.Pts</th>
              <th style={{ ...thStyle, width: '7%' }}>Credits</th>
              <th style={{ ...thStyle, width: '8%' }}>Year</th>
              <th style={{ ...thStyle, width: '7%' }}>Sem</th>
              <th style={{ ...thStyle, width: '10%' }}>Type</th>
              <th style={{ ...thStyle, width: '8%' }}>Academic</th>
              <th style={{ ...thStyle, width: '14%' }}>Edit</th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 && (
              <tr>
                <td colSpan={10} style={{ ...tdStyle, textAlign: 'center', color: '#9b9b9b', padding: 32 }}>
                  No courses match the current filters.
                </td>
              </tr>
            )}
            {visible.map((c) => (
              <tr key={c.id} style={{ transition: 'background 0.1s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#fafaf8'}
                onMouseLeave={e => e.currentTarget.style.background = ''}
              >
                <td style={tdStyle}>{c.course}</td>
                <td style={{ ...tdStyle, fontWeight: 600 }}>{c.grade}</td>
                <td style={tdStyle}>{c.points !== null ? c.points.toFixed(1) : '—'}</td>
                <td style={{ ...tdStyle, color: c.isAP ? '#0C447C' : 'inherit' }}>
                  {c.wPoints !== null ? c.wPoints.toFixed(1) : '—'}
                </td>
                <td style={tdStyle}>{c.credits}</td>
                <td style={tdStyle}>Gr {c.year}</td>
                <td style={tdStyle}>S{c.sem}</td>
                <td style={tdStyle}>
                  {c.isAP
                    ? badge('AP', '#E6F1FB', '#0C447C')
                    : c.isPE
                    ? badge('PE', '#F1EFE8', '#444441')
                    : badge('Core', '#EAF3DE', '#27500A')}
                </td>
                <td style={tdStyle}>
                  {c.isPE
                    ? <span style={{ color: '#9b9b9b' }}>No</span>
                    : <span style={{ color: '#27500A' }}>Yes</span>}
                </td>
                <td style={tdStyle}>
                  <select
                    value={c.grade}
                    onChange={(e) => onChangeGrade(c.id, e.target.value)}
                    style={{
                      fontSize: 12, padding: '3px 6px', borderRadius: 6,
                      border: '0.5px solid #d4d2cb', background: '#fff',
                      color: '#1a1a1a', cursor: 'pointer', width: 64,
                    }}
                  >
                    {ALL_GRADES.map((g) => <option key={g}>{g}</option>)}
                  </select>
                  {onDelete && (
                    <button
                      onClick={() => onDelete(c.id)}
                      style={{
                        marginLeft: 6, background: 'none', border: 'none',
                        cursor: 'pointer', color: '#c0392b', fontSize: 14, padding: 2,
                      }}
                      title="Remove course"
                    >✕</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
