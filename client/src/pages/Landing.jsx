import React from 'react';
import { useNavigate } from 'react-router-dom';

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page" style={{display: 'block'}}>
      <header className="landing-nav">
        <div className="landing-brand">
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
            <rect x="2" y="3" width="20" height="17" rx="3" fill="#4F46E5" />
            <path d="M6 7h12M6 11h8M6 15h5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          ExamPlanner AI
        </div>
        <div className="landing-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it Works</a>
          <button className="btn btn-primary" onClick={() => navigate('/auth')}>Get Started</button>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">✨ V2.0 Now Live</div>
          <h1 className="hero-title">Plan Smarter. <span className="text-gradient">Score Better.</span></h1>
          <p className="hero-subtitle">The ultimate AI-powered study companion that adapts to your schedule, tracks progress, and helps you ace every exam without the burnout.</p>
          <div className="hero-cta-group">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/auth')}>Start Planning Free</button>
            <button className="btn btn-ghost btn-lg">View Demo</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="mockup-frame">
            <div className="mockup-header">
              <span className="mockup-dot" style={{background:'#ef4444'}}></span>
              <span className="mockup-dot" style={{background:'#eab308'}}></span>
              <span className="mockup-dot" style={{background:'#22c55e'}}></span>
            </div>
            <div className="mockup-body">
              <div style={{display:'flex', gap:'10px', marginBottom:'15px'}}>
                <div style={{width:'40px', height:'40px', borderRadius:'10px', background:'var(--gradient)'}}></div>
                <div style={{flex:1}}>
                  <div style={{width:'60%', height:'12px', background:'#e5e7eb', borderRadius:'4px', marginBottom:'8px'}}></div>
                  <div style={{width:'40%', height:'12px', background:'#e5e7eb', borderRadius:'4px'}}></div>
                </div>
              </div>
              <div style={{width:'100%', height:'80px', background:'#f3f4f6', borderRadius:'8px', marginBottom:'10px'}}></div>
              <div style={{width:'100%', height:'40px', background:'#f3f4f6', borderRadius:'8px'}}></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;
