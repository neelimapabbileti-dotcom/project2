import React, { useState } from 'react';

function Availability() {
  const [dailyHours, setDailyHours] = useState(8);
  const [wakeUp, setWakeUp] = useState('06:30');
  const [sleep, setSleep] = useState('23:00');

  const handleSave = (e) => {
    e.preventDefault();
    alert('Availability settings saved!');
  };

  return (
    <div className="page-inner">
      <header className="page-header">
        <div>
          <h1 className="page-title">Availability</h1>
          <p className="page-subtitle">Configure your daily study schedules and buffers</p>
        </div>
      </header>

      <div className="card" style={{maxWidth: '600px'}}>
        <div className="card-header">
          <h2 className="card-title">Daily Study Time</h2>
        </div>
        <form onSubmit={handleSave} style={{padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px'}}>
          <div className="form-group">
            <label className="form-label">Target Daily Study Hours</label>
            <input className="form-control" type="number" min="1" max="24" value={dailyHours} onChange={e=>setDailyHours(e.target.value)} />
          </div>
          <div style={{display:'flex', gap:'15px'}}>
            <div className="form-group" style={{flex:1}}>
              <label className="form-label">Wake Up Time</label>
              <input className="form-control" type="time" value={wakeUp} onChange={e=>setWakeUp(e.target.value)} />
            </div>
            <div className="form-group" style={{flex:1}}>
              <label className="form-label">Sleep Time</label>
              <input className="form-control" type="time" value={sleep} onChange={e=>setSleep(e.target.value)} />
            </div>
          </div>
          <button className="btn btn-primary" type="submit" style={{marginTop:'10px'}}>Save Settings</button>
        </form>
      </div>
    </div>
  );
}

export default Availability;
