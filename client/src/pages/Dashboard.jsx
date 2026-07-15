import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'Student' };
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState([]);
  const [exams, setExams] = useState([]);
  const [todayPlan, setTodayPlan] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [planGenerated, setPlanGenerated] = useState(false);

  useEffect(() => {
    if (user && user.token) {
      axios.get('http://localhost:5000/api/subjects', {
        headers: { Authorization: `Bearer ${user.token}` }
      }).then(res => setSubjects(res.data)).catch(() => {});

      axios.get('http://localhost:5000/api/exams', {
        headers: { Authorization: `Bearer ${user.token}` }
      }).then(res => setExams(res.data)).catch(() => {});
    }
  }, []);

  const generatePlan = () => {
    setIsGenerating(true);

    setTimeout(() => {
      // Sort subjects by priority and difficulty
      const sorted = [...subjects].sort((a, b) => {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        const diffOrder = { hard: 0, medium: 1, easy: 2 };
        return (priorityOrder[a.priority] - priorityOrder[b.priority]) ||
               (diffOrder[a.difficulty] - diffOrder[b.difficulty]);
      });

      // Find the nearest upcoming exam
      const today = new Date();
      const upcomingExam = exams
        .filter(e => new Date(e.date) >= today)
        .sort((a, b) => new Date(a.date) - new Date(b.date))[0];

      const typeMap = { hard: 'Deep Study', medium: 'Study', easy: 'Light Review' };
      const times = ['07:00–09:00', '09:15–10:45', '11:00–12:30', '14:00–16:00', '16:15–17:30'];

      const plan = sorted.slice(0, 5).map((s, i) => {
        const chap = s.chapters && s.chapters.length > 0
          ? s.chapters[i % s.chapters.length]
          : 'Core Topics';
        return {
          time: times[i] || `${(7 + i * 2)}:00–${(9 + i * 2)}:00`,
          subject: s.name,
          emoji: s.emoji,
          topic: `${chap}`,
          type: typeMap[s.difficulty] || 'Study',
          color: s.color || '#4F46E5',
        };
      });

      setTodayPlan(plan);
      setPlanGenerated(true);
      setIsGenerating(false);
    }, 1500);
  };

  // Calculate next exam countdown
  const today = new Date();
  const nextExam = exams
    .filter(e => new Date(e.date) >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date))[0];
  const daysToExam = nextExam
    ? Math.ceil((new Date(nextExam.date) - today) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <div className="page-inner">
      <header className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {user.name.split(' ')[0]}! 👋</h1>
          <p className="page-subtitle">Here's your study overview for today</p>
        </div>
        <div className="top-actions">
          <button
            className="btn btn-primary"
            onClick={generatePlan}
            disabled={isGenerating || subjects.length === 0}
            style={{ minWidth: '160px', position: 'relative' }}
          >
            {isGenerating ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{
                  width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.4)',
                  borderTopColor: 'white', borderRadius: '50%',
                  display: 'inline-block', animation: 'spin 0.8s linear infinite'
                }} />
                Generating...
              </span>
            ) : planGenerated ? '🔄 Regenerate Plan' : '✨ Generate Plan'}
          </button>
        </div>
      </header>

      {/* Stats Row */}
      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Study Streak</h2>
          </div>
          <div className="stat-card">
            <div className="stat-value">🔥 14</div>
            <div className="stat-label">Days in a row</div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Total Hours</h2>
          </div>
          <div className="stat-card">
            <div className="stat-value">⏱️ 186</div>
            <div className="stat-label">Hours studied</div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Subjects</h2>
          </div>
          <div className="stat-card">
            <div className="stat-value">📚 {subjects.length}</div>
            <div className="stat-label">Active subjects</div>
          </div>
        </div>

        <div className="card" style={{ cursor: nextExam ? 'pointer' : 'default' }}
          onClick={() => nextExam && navigate('/app/exams')}>
          <div className="card-header">
            <h2 className="card-title">Next Exam</h2>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: daysToExam <= 7 ? 'var(--danger)' : 'var(--primary)' }}>
              {nextExam ? `📅 ${daysToExam}d` : '—'}
            </div>
            <div className="stat-label">
              {nextExam ? `${nextExam.subject}` : 'No upcoming exams'}
            </div>
          </div>
        </div>
      </div>

      {/* Today's Plan */}
      <div className="card" style={{ marginTop: '20px' }}>
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 className="card-title">📋 Today's Study Plan</h2>
          {planGenerated && (
            <span style={{
              background: 'rgba(79,70,229,0.1)', color: 'var(--primary)',
              padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600'
            }}>
              AI Generated ✨
            </span>
          )}
        </div>

        {!planGenerated ? (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
            {subjects.length === 0 ? (
              <>
                <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>📖</div>
                <p style={{ marginBottom: '16px' }}>Add some subjects first to generate a plan.</p>
                <button className="btn btn-primary" onClick={() => navigate('/app/subjects')}>
                  + Add Subjects
                </button>
              </>
            ) : (
              <>
                <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🤖</div>
                <p style={{ marginBottom: '16px', maxWidth: '400px', margin: '0 auto 16px' }}>
                  Click <strong>✨ Generate Plan</strong> to create a personalized study schedule based on your {subjects.length} subjects.
                </p>
                <button className="btn btn-primary" onClick={generatePlan} disabled={isGenerating}>
                  {isGenerating ? 'Generating...' : '✨ Generate Plan'}
                </button>
              </>
            )}
          </div>
        ) : (
          <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {todayPlan.map((task, idx) => (
              <div key={idx} style={{
                display: 'flex', gap: '15px', alignItems: 'center',
                padding: '14px 16px', background: `${task.color}0d`,
                borderRadius: '12px', borderLeft: `4px solid ${task.color}`,
                transition: 'transform 0.15s ease'
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}
              >
                <div style={{ fontSize: '1.5rem', minWidth: '36px', textAlign: 'center' }}>{task.emoji}</div>
                <div style={{ fontWeight: '700', minWidth: '110px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{task.time}</div>
                <div style={{ flex: 1 }}>
                  <span style={{
                    background: `${task.color}22`, color: task.color,
                    padding: '2px 10px', borderRadius: '6px',
                    fontSize: '0.75rem', fontWeight: '700', marginRight: '10px'
                  }}>
                    {task.subject}
                  </span>
                  <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>{task.topic}</span>
                </div>
                <div style={{
                  fontSize: '0.8rem', color: 'white', background: task.color,
                  padding: '3px 10px', borderRadius: '20px', fontWeight: '600',
                  whiteSpace: 'nowrap'
                }}>
                  {task.type}
                </div>
              </div>
            ))}

            <div style={{ marginTop: '10px', padding: '12px 16px', background: '#f8f7ff', borderRadius: '10px', fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              💡 Plan prioritized based on subject difficulty and priority. Click <strong style={{ color: 'var(--primary)', cursor: 'pointer' }} onClick={() => navigate('/app/planner')}>AI Planner</strong> for a full weekly schedule.
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

export default Dashboard;
