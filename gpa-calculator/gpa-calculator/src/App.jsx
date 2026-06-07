// src/App.jsx
import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { useCourses } from './hooks/useCourses';
import LoginPage from './components/LoginPage';
import GPASummaryCards from './components/GPASummaryCards';
import CourseTable from './components/CourseTable';
import GPATrendChart from './components/GPATrendChart';
import TranscriptUploader from './components/TranscriptUploader';
import AddCourseForm from './components/AddCourseForm';
import { exportToExcel } from './utils/exportExcel';

const TABS = ['All Courses', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'GPA Trend'];

function Spinner() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: '#f8f7f4',
    }}>
      <div style={{ fontSize: 14, color: '#6b6b6b' }}>Loading…</div>
    </div>
  );
}

export default function App() {
  const { user, loading: authLoading, signInWithGoogle, logout } = useAuth();
  const { courses, loading: coursesLoading, importCourses, changeGrade, addOne, removeOne } = useCourses(user?.uid);
  const [activeTab, setActiveTab] = useState('All Courses');
  const [showUploader, setShowUploader] = useState(false);
  const [savingStatus, setSavingStatus] = useState('');

  if (authLoading) return <Spinner />;
  if (!user) return <LoginPage onSignIn={signInWithGoogle} loading={authLoading} />;

  const handleParsed = async (parsedCourses) => {
    setSavingStatus('Saving to Firebase…');
    await importCourses(parsedCourses);
    setSavingStatus('');
    setShowUploader(false);
    setActiveTab('All Courses');
  };

  const handleAddOne = async (data) => {
    setSavingStatus('Saving…');
    await addOne(data);
    setSavingStatus('');
  };

  const handleGradeChange = async (id, grade) => {
    await changeGrade(id, grade);
  };

  const tabYear = activeTab === 'Grade 9' ? 9
    : activeTab === 'Grade 10' ? 10
    : activeTab === 'Grade 11' ? 11
    : activeTab === 'Grade 12' ? 12
    : null;

  const tabStyle = (tab) => ({
    padding: '10px 18px', fontSize: 13, background: 'none',
    border: 'none', cursor: 'pointer', fontWeight: activeTab === tab ? 600 : 400,
    color: activeTab === tab ? '#1a1a1a' : '#6b6b6b',
    borderBottom: activeTab === tab ? '2px solid #1a1a1a' : '2px solid transparent',
    transition: 'all 0.15s',
  });

  return (
    <div style={{
      minHeight: '100vh', background: '#f8f7f4',
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      {/* ── Header ── */}
      <div style={{
        background: '#fff', borderBottom: '0.5px solid #e5e3dc',
        padding: '0 24px',
      }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8, background: '#1a1a1a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>
            <span style={{ fontSize: 15, fontWeight: 600, color: '#1a1a1a' }}>GPA Calculator</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {savingStatus && (
              <span style={{ fontSize: 12, color: '#6b6b6b' }}>{savingStatus}</span>
            )}
            <button
              onClick={() => exportToExcel(courses, user.displayName)}
              style={{
                padding: '7px 14px', borderRadius: 8, border: '0.5px solid #d4d2cb',
                background: '#fff', fontSize: 13, cursor: 'pointer', color: '#1a1a1a',
                display: 'flex', alignItems: 'center', gap: 6,
              }}
            >
              ↓ Export Excel
            </button>
            <button
              onClick={() => setShowUploader((v) => !v)}
              style={{
                padding: '7px 14px', borderRadius: 8, border: '0.5px solid #d4d2cb',
                background: showUploader ? '#1a1a1a' : '#fff',
                color: showUploader ? '#fff' : '#1a1a1a',
                fontSize: 13, cursor: 'pointer',
              }}
            >
              ↑ Upload Transcript
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 8 }}>
              {user.photoURL && (
                <img src={user.photoURL} alt="avatar" style={{ width: 28, height: 28, borderRadius: '50%' }} />
              )}
              <span style={{ fontSize: 13, color: '#1a1a1a' }}>{user.displayName?.split(' ')[0]}</span>
              <button
                onClick={logout}
                style={{ fontSize: 12, color: '#9b9b9b', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main ── */}
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '28px 24px' }}>

        {/* Student info */}
        <div style={{ marginBottom: 20 }}>
          <h1 style={{ fontSize: 22, fontWeight: 600, color: '#1a1a1a', margin: '0 0 4px' }}>
            {user.displayName || 'Student'}
          </h1>
          <div style={{ fontSize: 13, color: '#6b6b6b' }}>
            Academic Transcript · {courses.length} courses loaded
          </div>
        </div>

        {/* Upload panel */}
        {showUploader && (
          <TranscriptUploader onParsed={handleParsed} />
        )}

        {/* GPA Summary */}
        {courses.length > 0 && <GPASummaryCards courses={courses} />}

        {/* Tabs */}
        <div style={{ borderBottom: '0.5px solid #e5e3dc', marginBottom: 20, display: 'flex', gap: 0, overflowX: 'auto' }}>
          {TABS.map((tab) => (
            <button key={tab} style={tabStyle(tab)} onClick={() => setActiveTab(tab)}>{tab}</button>
          ))}
        </div>

        {/* Tab content */}
        {coursesLoading ? (
          <div style={{ textAlign: 'center', color: '#9b9b9b', padding: 48, fontSize: 14 }}>
            Loading courses from Firebase…
          </div>
        ) : courses.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#9b9b9b', padding: 48 }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>📋</div>
            <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 6 }}>No courses yet</div>
            <div style={{ fontSize: 13 }}>Upload a transcript or add courses manually to get started.</div>
          </div>
        ) : activeTab === 'GPA Trend' ? (
          <GPATrendChart courses={courses} />
        ) : (
          <>
            <AddCourseForm onAdd={handleAddOne} />
            <CourseTable
              courses={courses}
              onChangeGrade={handleGradeChange}
              onDelete={removeOne}
              filterYear={tabYear}
            />
          </>
        )}
      </div>
    </div>
  );
}
