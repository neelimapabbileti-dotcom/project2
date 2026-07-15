import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Exams() {
  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [activeTab, setActiveTab] = useState('standard'); // standard or temporary
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [subjectId, setSubjectId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [weightage, setWeightage] = useState(20);
  const [revisionDays, setRevisionDays] = useState(3);
  const [venue, setVenue] = useState('');
  const [isTemporary, setIsTemporary] = useState(false);

  const user = JSON.parse(localStorage.getItem('user'));

  const fetchData = () => {
    if (user && user.token) {
      // Fetch exams
      axios.get('http://localhost:5000/api/exams', {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      .then(res => setExams(res.data))
      .catch(err => console.error(err));

      // Fetch subjects for dropdown selection
      axios.get('http://localhost:5000/api/subjects', {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      .then(res => {
        setSubjects(res.data);
        if (res.data.length > 0) {
          setSubjectId(res.data[0]._id);
        }
      })
      .catch(err => console.error(err));
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddExam = async (e) => {
    e.preventDefault();
    try {
      const selectedSub = subjects.find(s => s._id === subjectId);
      if (!selectedSub) return alert('Please select a subject');

      await axios.post('http://localhost:5000/api/exams', {
        subject: selectedSub.name,
        subjectId,
        date,
        time,
        weightage: Number(weightage),
        revisionDays: Number(revisionDays),
        venue,
        isTemporary: isTemporary || activeTab === 'temporary'
      }, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      setShowModal(false);
      setDate('');
      setTime('');
      setVenue('');
      fetchData();
    } catch (err) {
      alert('Error scheduling exam');
    }
  };

  const filteredExams = exams.filter(e => e.isTemporary === (activeTab === 'temporary'));

  return (
    <div className="page-inner">
      <header className="page-header">
        <div>
          <h1 className="page-title">Exam Schedule</h1>
          <p className="page-subtitle">Track upcoming exams and revision counts</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Add Exam</button>
      </header>

      {/* Schedule Tabs */}
      <div className="auth-tabs" style={{marginBottom:'20px', maxWidth:'400px'}}>
        <div className={`auth-tab ${activeTab === 'standard' ? 'active' : ''}`} onClick={() => setActiveTab('standard')}>Standard Schedule</div>
        <div className={`auth-tab ${activeTab === 'temporary' ? 'active' : ''}`} onClick={() => setActiveTab('temporary')}>Temporary Schedule</div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">{activeTab === 'standard' ? 'Official Exam Dates' : 'Temporary / Draft Schedule'}</h2>
        </div>
        <div style={{padding: '20px'}}>
          {filteredExams.length === 0 ? (
            <div style={{color:'var(--text-muted)'}}>No exams added to this schedule yet. Click "+ Add Exam" above to schedule one!</div>
          ) : (
            <div style={{display:'flex', flexDirection:'column', gap:'12px'}}>
              {filteredExams.map(e => (
                <div key={e._id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', background:'#f8f7ff', padding:'15px', borderRadius:'12px', borderLeft:'5px solid var(--primary)'}}>
                  <div>
                    <h3 style={{fontSize:'1.1rem'}}>{e.subject}</h3>
                    <div style={{fontSize:'0.85rem', color:'var(--text-muted)'}}>
                      Date: {new Date(e.date).toLocaleDateString()} | Time: {e.time}
                    </div>
                  </div>
                  <div style={{textAlign:'right'}}>
                    <div style={{fontWeight:'bold', color:'var(--primary)'}}>{e.weightage}% Weight</div>
                    <div style={{fontSize:'0.85rem', color:'var(--text-muted)'}}>Venue: {e.venue || 'TBA'}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" style={{position:'fixed', top:0, left:0, right:0, bottom:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000}}>
          <div className="modal-content" style={{background:'white', padding:'30px', borderRadius:'16px', maxWidth:'500px', width:'100%', boxShadow:'var(--shadow-lg)'}}>
            <h2>Schedule New Exam</h2>
            <form onSubmit={handleAddExam} style={{display:'flex', flexDirection:'column', gap:'12px', marginTop:'15px'}}>
              <div className="form-group">
                <label className="form-label">Subject</label>
                {subjects.length === 0 ? (
                  <div style={{color:'red', fontSize:'0.85rem'}}>Please add subjects first!</div>
                ) : (
                  <select className="form-control" value={subjectId} onChange={e=>setSubjectId(e.target.value)} required>
                    {subjects.map(s => <option key={s._id} value={s._id}>{s.emoji} {s.name}</option>)}
                  </select>
                )}
              </div>
              <div style={{display:'flex', gap:'10px'}}>
                <div className="form-group" style={{flex:1}}>
                  <label className="form-label">Date</label>
                  <input className="form-control" type="date" value={date} onChange={e=>setDate(e.target.value)} required />
                </div>
                <div className="form-group" style={{flex:1}}>
                  <label className="form-label">Time</label>
                  <input className="form-control" type="time" value={time} onChange={e=>setTime(e.target.value)} required />
                </div>
              </div>
              <div style={{display:'flex', gap:'10px'}}>
                <div className="form-group" style={{flex:1}}>
                  <label className="form-label">Weightage (%)</label>
                  <input className="form-control" type="number" min="0" max="100" value={weightage} onChange={e=>setWeightage(e.target.value)} required />
                </div>
                <div className="form-group" style={{flex:1}}>
                  <label className="form-label">Revision Days</label>
                  <input className="form-control" type="number" min="1" value={revisionDays} onChange={e=>setRevisionDays(e.target.value)} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Venue</label>
                <input className="form-control" value={venue} onChange={e=>setVenue(e.target.value)} placeholder="e.g. Hall A" />
              </div>
              <div className="form-group">
                <label className="form-label">Schedule Type</label>
                <select className="form-control" value={isTemporary ? 'true' : 'false'} onChange={e=>setIsTemporary(e.target.value === 'true')}>
                  <option value="false">Standard Schedule</option>
                  <option value="true">Temporary / Draft Schedule</option>
                </select>
              </div>
              <div style={{display:'flex', gap:'10px', marginTop:'15px', justifyContent:'flex-end'}}>
                <button className="btn btn-ghost" type="button" onClick={()=>setShowModal(false)}>Cancel</button>
                <button className="btn btn-primary" type="submit" disabled={subjects.length === 0}>Save Exam</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Exams;
