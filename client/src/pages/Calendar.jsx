import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Calendar() {
  const [exams, setExams] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (user && user.token) {
      axios.get('http://localhost:5000/api/exams', {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      .then(res => setExams(res.data))
      .catch(err => console.error(err));
    }
  }, []);

  return (
    <div className="page-inner">
      <header className="page-header">
        <div>
          <h1 className="page-title">Calendar</h1>
          <p className="page-subtitle">Visual study timeline and deadlines</p>
        </div>
      </header>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">July 2026</h2>
        </div>
        <div style={{padding: '20px'}}>
          <div style={{display:'grid', gridTemplateColumns:'repeat(7, 1fr)', gap:'8px', textAlign:'center', fontWeight:'bold', marginBottom:'10px', color:'var(--text-secondary)'}}>
            <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
          </div>
          <div style={{display:'grid', gridTemplateColumns:'repeat(7, 1fr)', gap:'8px', minHeight:'300px'}}>
            {Array.from({length: 31}, (_, i) => {
              const day = i + 1;
              const dateStr = `2026-07-${day < 10 ? '0' + day : day}`;
              const daysExams = exams.filter(e => new Date(e.date).getDate() === day);

              return (
                <div key={day} style={{border:'1px solid var(--border)', borderRadius:'8px', padding:'6px', display:'flex', flexDirection:'column', minHeight:'70px', background: daysExams.length ? 'rgba(79,70,229,0.05)' : 'white'}}>
                  <span style={{fontSize:'0.85rem', fontWeight:'500'}}>{day}</span>
                  {daysExams.map(ex => (
                    <div key={ex._id} style={{background:'var(--primary)', color:'white', fontSize:'0.7rem', padding:'2px 4px', borderRadius:'4px', marginTop:'4px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>
                      📝 {ex.subject}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Calendar;
