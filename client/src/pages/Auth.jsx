import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Auth() {
  const [tab, setTab] = useState('login');
  const navigate = useNavigate();

  // Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  
  // Signup State
  const [suName, setSuName] = useState('');
  const [suCollege, setSuCollege] = useState('');
  const [suEmail, setSuEmail] = useState('');
  const [suPass, setSuPass] = useState('');
  const [suConfirm, setSuConfirm] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const doLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email: loginEmail,
        password: loginPass
      });
      localStorage.setItem('user', JSON.stringify(res.data));
      navigate('/app/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
    setLoading(false);
  };

  const doSignup = async (e) => {
    e.preventDefault();
    setError('');
    if (suPass !== suConfirm) {
      return setError('Passwords do not match');
    }
    setLoading(true);
    try {
      const avatar = suName.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase() || 'ST';
      const res = await axios.post('http://localhost:5000/api/auth/register', {
        name: suName,
        college: suCollege,
        email: suEmail,
        password: suPass,
        avatar
      });
      localStorage.setItem('user', JSON.stringify(res.data));
      navigate('/app/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-panel-left">
        <div className="auth-left-content">
          <div className="auth-left-logo">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
              <rect x="2" y="3" width="20" height="17" rx="3" fill="white" opacity=".2"/>
              <path d="M6 7h12M6 11h8M6 15h5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </div>
          <h1 className="auth-left-title">ExamPlanner AI</h1>
          <p className="auth-left-sub">Your AI-powered study companion.</p>
        </div>
      </div>

      <div className="auth-panel-right">
        <div className="auth-form-wrap">
          <div className="auth-tabs">
            <div className={`auth-tab ${tab === 'login' ? 'active' : ''}`} onClick={() => setTab('login')}>Sign In</div>
            <div className={`auth-tab ${tab === 'signup' ? 'active' : ''}`} onClick={() => setTab('signup')}>Sign Up</div>
          </div>

          {error && <div style={{color:'red', marginBottom:'15px'}}>{error}</div>}

          {tab === 'login' && (
            <div>
              <h2 className="auth-form-title">Welcome back!</h2>
              <form onSubmit={doLogin} style={{display:'flex', flexDirection:'column', gap:'16px'}}>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input className="form-control" type="email" value={loginEmail} onChange={e=>setLoginEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input className="form-control" type="password" value={loginPass} onChange={e=>setLoginPass(e.target.value)} required />
                </div>
                <button className="btn btn-primary btn-lg w-full" type="submit" disabled={loading}>
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>
            </div>
          )}

          {tab === 'signup' && (
            <div>
              <h2 className="auth-form-title">Create account</h2>
              <form onSubmit={doSignup} style={{display:'flex', flexDirection:'column', gap:'14px'}}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-control" value={suName} onChange={e=>setSuName(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">College</label>
                  <input className="form-control" value={suCollege} onChange={e=>setSuCollege(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input className="form-control" type="email" value={suEmail} onChange={e=>setSuEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input className="form-control" type="password" value={suPass} onChange={e=>setSuPass(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm Password</label>
                  <input className="form-control" type="password" value={suConfirm} onChange={e=>setSuConfirm(e.target.value)} required />
                </div>
                <button className="btn btn-primary btn-lg w-full" type="submit" disabled={loading}>
                  {loading ? 'Creating account...' : 'Create Account'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Auth;
