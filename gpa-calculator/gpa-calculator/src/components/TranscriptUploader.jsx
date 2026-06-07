// src/components/TranscriptUploader.jsx
import React, { useState, useRef } from 'react';
import { parseTranscript } from '../utils/transcriptParser';

const ACCEPTED = '.pdf,.jpg,.jpeg,.png,.docx';

export default function TranscriptUploader({ onParsed }) {
  const [status, setStatus] = useState('idle'); // idle | parsing | done | error
  const [message, setMessage] = useState('');
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef();

  const handleFile = async (file) => {
    if (!file) return;
    setStatus('parsing');
    setMessage(`Parsing ${file.name}…`);
    try {
      const courses = await parseTranscript(file);
      setStatus('done');
      setMessage(`✓ Extracted ${courses.length} courses from "${file.name}"`);
      onParsed(courses);
    } catch (e) {
      setStatus('error');
      setMessage(`Error: ${e.message}`);
    }
  };

  const onInputChange = (e) => handleFile(e.target.files?.[0]);

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const statusColor = status === 'done' ? '#27500A' : status === 'error' ? '#c0392b' : '#6b6b6b';

  return (
    <div style={{ marginBottom: 24 }}>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        style={{
          border: `1.5px dashed ${dragging ? '#378ADD' : '#d4d2cb'}`,
          borderRadius: 12, padding: '28px 24px', textAlign: 'center',
          cursor: status === 'parsing' ? 'wait' : 'pointer',
          background: dragging ? '#f0f7ff' : '#fafaf8',
          transition: 'all 0.15s',
        }}
      >
        <div style={{ fontSize: 28, marginBottom: 8 }}>📄</div>
        <div style={{ fontSize: 14, fontWeight: 500, color: '#1a1a1a', marginBottom: 4 }}>
          {status === 'parsing' ? 'Parsing transcript with AI…' : 'Upload Transcript'}
        </div>
        <div style={{ fontSize: 12, color: '#9b9b9b' }}>
          PDF, JPG, PNG — drag & drop or click to browse
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED}
          style={{ display: 'none' }}
          onChange={onInputChange}
          disabled={status === 'parsing'}
        />
      </div>

      {message && (
        <div style={{ marginTop: 8, fontSize: 13, color: statusColor }}>
          {status === 'parsing' && (
            <span style={{ display: 'inline-block', animation: 'spin 1s linear infinite', marginRight: 6 }}>⏳</span>
          )}
          {message}
        </div>
      )}
    </div>
  );
}
