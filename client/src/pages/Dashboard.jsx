import React from 'react';

function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'Student' };

  return (
    <div className="page-inner">
      <header className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {user.name.split(' ')[0]}!</h1>
          <p className="page-subtitle">Here's your study overview for today</p>
        </div>
        <div className="top-actions">
          <button className="btn btn-primary">Generate Plan</button>
        </div>
      </header>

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
      </div>
      
      <div className="card" style={{marginTop: '20px'}}>
        <div className="card-header">
          <h2 className="card-title">Today's Plan</h2>
        </div>
        <div style={{padding: '20px', color: 'var(--text-muted)'}}>
          Please build your plan to see today's tasks.
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
