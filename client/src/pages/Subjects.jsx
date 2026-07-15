import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('📚');
  const [difficulty, setDifficulty] = useState('medium');
  const [priority, setPriority] = useState('medium');
  const [hours, setHours] = useState(40);
  const [chapters, setChapters] = useState('');
  const [color, setColor] = useState('#4F46E5');

  const user = JSON.parse(localStorage.getItem('user'));

  const fetchSubjects = () => {
    if (user && user.token) {
      axios.get('http://localhost:5000/api/subjects', {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      .then(res => setSubjects(res.data))
      .catch(err => console.error(err));
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleAddSubject = async (e) => {
    e.preventDefault();
    try {
      const parsedChapters = chapters.split(',').map(c => c.trim()).filter(Boolean);
      await axios.post('http://localhost:5000/api/subjects', {
        name, emoji, color, difficulty, priority, chapters: parsedChapters, hours: Number(hours)
      }, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setShowModal(false);
      setName('');
      setChapters('');
      fetchSubjects();
    } catch (err) {
      alert('Error adding subject');
    }
  };

  return (
    <div className="page-inner">
      <header className="page-header">
        <div>
          <h1 className="page-title">Subjects</h1>
          <p className="page-subtitle">Manage your syllabus and prioritize topics</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Add Subject</button>
      </header>
      
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Your Subjects</h2>
        </div>
        <div style={{padding: '20px'}}>
          {subjects.length === 0 ? (
            <div style={{color:'var(--text-muted)'}}>No subjects added yet.</div>
          ) : (
            <div className="dashboard-grid">
              {subjects.map(s => (
                <div key={s._id} className="subject-card" style={{borderColor: s.color, borderWidth: '2px', borderStyle: 'solid', padding: '16px', borderRadius: '12px'}}>
                  <div className="subject-emoji" style={{fontSize:'2rem'}}>{s.emoji}</div>
                  <h3 style={{marginTop:'10px', fontSize:'1.1rem'}}>{s.name}</h3>
                  <div style={{fontSize:'0.85rem', color:'var(--text-muted)', marginTop:'5px'}}>Difficulty: {s.difficulty}</div>
                  <div style={{fontSize:'0.85rem', color:'var(--text-muted)'}}>Priority: {s.priority}</div>
                  <div style={{fontSize:'0.85rem', color:'var(--text-muted)'}}>Hours: {s.hours} hrs</div>
                  {s.chapters && s.chapters.length > 0 && (
                    <div style={{marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '4px'}}>
                      {s.chapters.map((ch, idx) => (
                        <span key={idx} style={{background: 'rgba(79,70,229,0.1)', color: 'var(--primary)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.75rem'}}>{ch}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" style={{position:'fixed', top:0, left:0, right:0, bottom:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000}}>
          <div className="modal-content" style={{background:'white', padding:'30px', borderRadius:'16px', maxWidth:'500px', width:'100%', boxShadow:'var(--shadow-lg)'}}>
            <h2>Add New Subject</h2>
            <form onSubmit={handleAddSubject} style={{display:'flex', flexDirection:'column', gap:'12px', marginTop:'15px'}}>
              <div className="form-group">
                <label className="form-label">Subject Name</label>
                <input className="form-control" value={name} onChange={e=>setName(e.target.value)} required placeholder="e.g. Mathematics" />
              </div>
              <div style={{display:'flex', gap:'10px'}}>
                <div className="form-group" style={{flex:1}}>
                  <label className="form-label">Emoji</label>
                  <input className="form-control" value={emoji} onChange={e=>setEmoji(e.target.value)} required />
                </div>
                <div className="form-group" style={{flex:1}}>
                  <label className="form-label">Color</label>
                  <input className="form-control" type="color" value={color} onChange={e=>setColor(e.target.value)} required />
                </div>
              </div>
              <div style={{display:'flex', gap:'10px'}}>
                <div className="form-group" style={{flex:1}}>
                  <label className="form-label">Difficulty</label>
                  <select className="form-control" value={difficulty} onChange={e=>setDifficulty(e.target.value)}>
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <div className="form-group" style={{flex:1}}>
                  <label className="form-label">Priority</label>
                  <select className="form-control" value={priority} onChange={e=>setPriority(e.target.value)}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Study Hours</label>
                <input className="form-control" type="number" value={hours} onChange={e=>setHours(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Chapters (comma separated)</label>
                <input className="form-control" value={chapters} onChange={e=>setChapters(e.target.value)} placeholder="e.g. Calculus, Algebra" />
              </div>
              <div style={{display:'flex', gap:'10px', marginTop:'15px', justifyContent:'flex-end'}}>
                <button className="btn btn-ghost" type="button" onClick={()=>setShowModal(false)}>Cancel</button>
                <button className="btn btn-primary" type="submit">Save Subject</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Subjects;
