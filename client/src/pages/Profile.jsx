import React from 'react';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'Student', email: 'student@example.com', college: 'College' };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/auth');
  };

  return (
    <div className="page-inner">
      <header className="page-header">
        <div>
          <h1 className="page-title">Profile Settings</h1>
          <p className="page-subtitle">Manage your personal profile and account credentials</p>
        </div>
      </header>

      <div className="card" style={{maxWidth: '600px'}}>
        <div style={{padding:'30px', display:'flex', flexDirection:'column', gap:'20px'}}>
          <div style={{display:'flex', alignItems:'center', gap:'20px'}}>
            <div style={{width:'80px', height:'80px', borderRadius:'99px', background:'var(--gradient)', color:'white', display:'flex', alignItems:'center', justifyContext:'center', justifyContent:'center', fontSize:'2rem', fontWeight:'bold'}}>
              {user.avatar || 'ST'}
            </div>
            <div>
              <h2 style={{fontSize:'1.5rem'}}>{user.name}</h2>
              <div style={{color:'var(--text-muted)'}}>{user.college}</div>
            </div>
          </div>

          <div style={{display:'flex', flexDirection:'column', gap:'12px', borderTop:'1px solid var(--border)', paddingTop:'20px'}}>
            <div><strong>Email Address:</strong> {user.email}</div>
            <div><strong>Joined Date:</strong> July 2026</div>
          </div>

          <button className="btn btn-primary" onClick={handleLogout} style={{alignSelf:'flex-start', background:'var(--danger)'}}>Log Out</button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
