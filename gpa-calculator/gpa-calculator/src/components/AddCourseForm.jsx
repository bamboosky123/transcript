// src/components/AddCourseForm.jsx
import React, { useState } from 'react';
import { ALL_GRADES } from '../utils/gpaUtils';

const defaultForm = { course: '', grade: 'A', credits: 5, year: 9, sem: 1 };

export default function AddCourseForm({ onAdd }) {
  const [form, setForm] = useState(defaultForm);
  const [open, setOpen] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = () => {
    if (!form.course.trim()) return;
    onAdd({ ...form, credits: Number(form.credits), year: Number(form.year), sem: Number(form.sem) });
    setForm(defaultForm);
    setOpen(false);
  };

  const inputStyle = {
    fontSize: 13, padding: '7px 10px', borderRadius: 8,
    border: '0.5px solid #d4d2cb', background: '#fff',
    color: '#1a1a1a', width: '100%', boxSizing: 'border-box',
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6, fontSize: 13,
          padding: '8px 14px', borderRadius: 8, border: '0.5px solid #d4d2cb',
          background: '#fff', cursor: 'pointer', color: '#1a1a1a',
          marginBottom: 16,
        }}
      >
        + Add course manually
      </button>
    );
  }

  return (
    <div style={{
      background: '#f8f7f4', borderRadius: 12, padding: 20,
      border: '0.5px solid #e5e3dc', marginBottom: 20,
    }}>
      <div style={{ fontSize: 14, fontWeight: 500, color: '#1a1a1a', marginBottom: 14 }}>Add a course</div>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 10, marginBottom: 14 }}>
        <div>
          <label style={{ fontSize: 11, color: '#6b6b6b', display: 'block', marginBottom: 4 }}>Course name</label>
          <input style={inputStyle} value={form.course} onChange={set('course')} placeholder="e.g. AP Calculus AB" />
        </div>
        <div>
          <label style={{ fontSize: 11, color: '#6b6b6b', display: 'block', marginBottom: 4 }}>Grade</label>
          <select style={inputStyle} value={form.grade} onChange={set('grade')}>
            {ALL_GRADES.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: 11, color: '#6b6b6b', display: 'block', marginBottom: 4 }}>Credits</label>
          <input style={inputStyle} type="number" value={form.credits} onChange={set('credits')} min={1} max={10} step={0.5} />
        </div>
        <div>
          <label style={{ fontSize: 11, color: '#6b6b6b', display: 'block', marginBottom: 4 }}>Year</label>
          <select style={inputStyle} value={form.year} onChange={set('year')}>
            {[9, 10, 11, 12].map((y) => <option key={y}>{y}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: 11, color: '#6b6b6b', display: 'block', marginBottom: 4 }}>Sem</label>
          <select style={inputStyle} value={form.sem} onChange={set('sem')}>
            <option value={1}>1</option>
            <option value={2}>2</option>
          </select>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={handleSubmit}
          style={{
            padding: '8px 18px', borderRadius: 8, border: 'none',
            background: '#1a1a1a', color: '#fff', fontSize: 13,
            fontWeight: 500, cursor: 'pointer',
          }}
        >
          Add course
        </button>
        <button
          onClick={() => setOpen(false)}
          style={{
            padding: '8px 14px', borderRadius: 8, border: '0.5px solid #d4d2cb',
            background: '#fff', fontSize: 13, cursor: 'pointer', color: '#6b6b6b',
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
