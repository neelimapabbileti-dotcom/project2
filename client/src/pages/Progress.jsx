import React from 'react';

function Progress() {
  return (
    <div className="page-inner">
      <header className="page-header">
        <div>
          <h1 className="page-title">Progress Tracking</h1>
          <p className="page-subtitle">Track your revision completions and score metrics</p>
        </div>
      </header>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Completed Tasks</h2>
          </div>
          <div style={{padding:'20px', textAlign:'center'}}>
            <div style={{fontSize:'3rem', fontWeight:'bold', color:'var(--success)'}}>84%</div>
            <div style={{color:'var(--text-muted)'}}>Syllabus coverage</div>
          </div>
        </div>
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Time Spent</h2>
          </div>
          <div style={{padding:'20px', textAlign:'center'}}>
            <div style={{fontSize:'3rem', fontWeight:'bold', color:'var(--primary)'}}>38.5 hrs</div>
            <div style={{color:'var(--text-muted)'}}>Study time this week</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Progress;
