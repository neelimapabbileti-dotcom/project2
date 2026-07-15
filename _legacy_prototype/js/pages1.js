// ============================================================
//  ExamPlanner AI — Pages: Auth, Dashboard, Subjects, Exams
// ============================================================

/* ═══════════════════════════════════════════════════════════
   AUTH PAGE
   ═══════════════════════════════════════════════════════════ */
const AuthPage = (() => {

  function switchTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    document.getElementById('login-form').style.display  = tab === 'login'  ? 'block' : 'none';
    document.getElementById('signup-form').style.display = tab === 'signup' ? 'block' : 'none';
  }

  function doLogin() {
    const email = document.getElementById('login-email').value.trim();
    const pass  = document.getElementById('login-pass').value.trim();
    const btn   = document.getElementById('login-btn');

    clearErrors('login');

    let valid = true;
    if (!email) { showError('login-email-err', 'Email is required'); valid = false; }
    else if (!email.includes('@')) { showError('login-email-err', 'Enter a valid email'); valid = false; }
    if (!pass)  { showError('login-pass-err',  'Password is required'); valid = false; }
    else if (pass.length < 6) { showError('login-pass-err', 'Password must be at least 6 characters'); valid = false; }
    if (!valid) return;

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Signing in…';

    setTimeout(() => {
      // Dynamically set user info from email
      const nameParts = email.split('@')[0].split(/[._-]/);
      const newName = nameParts.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || 'Student';
      const avatar = newName.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();

      ExamPlannerData.updateUser({
        name: newName,
        email: email,
        avatar: avatar
      });

      // Update sidebar display
      const sn = document.getElementById('sidebar-user-name');
      const se = document.getElementById('sidebar-user-email');
      const sa = document.getElementById('sidebar-avatar');
      if (sn) sn.textContent = newName;
      if (se) se.textContent = email;
      if (sa) sa.textContent = avatar;

      Router.login();
      Router.navigate('dashboard');
      showToast(`Welcome back, ${newName.split(' ')[0]}! 👋`, 'success');
    }, 1200);
  }

  function doSignup() {
    const name    = document.getElementById('su-name').value.trim();
    const college = document.getElementById('su-college').value.trim();
    const email   = document.getElementById('su-email').value.trim();
    const pass    = document.getElementById('su-pass').value.trim();
    const confirm = document.getElementById('su-confirm').value.trim();
    const btn     = document.getElementById('signup-btn');

    clearErrors('signup');

    let valid = true;
    if (!name)    { showError('su-name-err',    'Full name is required'); valid = false; }
    if (!college) { showError('su-college-err', 'College name is required'); valid = false; }
    if (!email)   { showError('su-email-err',   'Email is required'); valid = false; }
    else if (!email.includes('@')) { showError('su-email-err', 'Enter a valid email'); valid = false; }
    if (!pass)    { showError('su-pass-err',    'Password is required'); valid = false; }
    else if (pass.length < 6) { showError('su-pass-err', 'Must be 6+ characters'); valid = false; }
    if (pass !== confirm) { showError('su-confirm-err', 'Passwords do not match'); valid = false; }
    if (!valid) return;

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Creating account…';

    setTimeout(() => {
      const avatar = name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase() || 'ST';
      ExamPlannerData.updateUser({ name, college, email, avatar });

      // Update sidebar display
      const sn = document.getElementById('sidebar-user-name');
      const se = document.getElementById('sidebar-user-email');
      const sa = document.getElementById('sidebar-avatar');
      if (sn) sn.textContent = name;
      if (se) se.textContent = email;
      if (sa) sa.textContent = avatar;

      Router.login();
      Router.navigate('dashboard');
      showToast(`Account created! Welcome, ${name.split(' ')[0]}! 🎉`, 'success');
    }, 1400);
  }

  function guestLogin() {
    Router.login();
    Router.navigate('dashboard');
    showToast('Continuing as guest 👤', 'info');
  }

  function showError(id, msg) { const el = document.getElementById(id); if (el) { el.textContent = msg; el.style.display = 'block'; } }
  function clearErrors(prefix) {
    document.querySelectorAll(`[id^="${prefix}-"][id$="-err"], [id^="su-"][id$="-err"]`).forEach(el => { el.textContent = ''; el.style.display = 'none'; });
  }

  return { switchTab, doLogin, doSignup, guestLogin };
})();


/* ═══════════════════════════════════════════════════════════
   DASHBOARD PAGE
   ═══════════════════════════════════════════════════════════ */
const DashboardPage = (() => {

  function render() {
    const u   = ExamPlannerData.user;
    const subs = ExamPlannerData.subjects;
    const exms = ExamPlannerData.exams;
    const act  = ExamPlannerData.recentActivity;
    const plan = ExamPlannerData.studyPlan;

    // Welcome
    document.getElementById('dash-greeting').textContent = getGreeting() + ', ' + u.name.split(' ')[0] + '!';
    document.getElementById('dash-date').textContent = new Date().toLocaleDateString('en-US', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
    document.getElementById('dash-avatar').textContent = u.avatar;

    // Stat cards
    const todayPlan = plan[0] || { tasks: [] };
    const doneTasks = todayPlan.tasks.filter(t => t.done).length;
    const totalTasks = todayPlan.tasks.length;
    const todayHours = totalTasks > 0 ? (totalTasks * 1.5).toFixed(1) : '0';

    const statEls = document.querySelectorAll('.dash-stat-val');
    if (statEls[0]) animateNumber(statEls[0], 0, u.totalHoursStudied, 800);
    if (statEls[1]) animateNumber(statEls[1], 0, subs.length, 600);
    if (statEls[2]) animateNumber(statEls[2], 0, exms.length, 600);
    if (statEls[3]) statEls[3].textContent = todayHours + 'h';

    // Streak
    const streakEl = document.getElementById('dash-streak-val');
    if (streakEl) animateNumber(streakEl, 0, u.streakDays, 700);

    // Today's tasks
    const todayTasksEl = document.getElementById('dash-today-tasks');
    if (todayTasksEl) {
      todayTasksEl.innerHTML = todayPlan.tasks.slice(0, 4).map(t => `
        <div class="activity-item">
          <div class="activity-dot" style="background:${t.color}"></div>
          <div>
            <div style="font-weight:600;font-size:0.85rem">${t.subject}</div>
            <div style="font-size:0.75rem;color:var(--text-muted)">${t.time} — ${t.type}</div>
          </div>
          ${t.done ? '<span class="badge badge-success" style="margin-left:auto">Done</span>' : '<span class="badge badge-primary" style="margin-left:auto">Pending</span>'}
        </div>
      `).join('') || '<div class="text-muted text-sm text-center" style="padding:20px">No tasks for today</div>';
    }

    // Upcoming exams
    const upExamsEl = document.getElementById('dash-upcoming-exams');
    if (upExamsEl) {
      const upcoming = exms
        .map(e => ({ ...e, days: ExamPlannerData.daysUntil(e.date) }))
        .filter(e => e.days >= 0)
        .sort((a,b) => a.days - b.days)
        .slice(0, 4);

      upExamsEl.innerHTML = upcoming.map(e => {
        const d = new Date(e.date);
        return `
        <div class="exam-item">
          <div class="exam-date-box">
            <div class="exam-date-day">${d.getDate()}</div>
            <div class="exam-date-mon">${getMonthName(d.getMonth()+1)}</div>
          </div>
          <div class="exam-info">
            <div class="exam-name">${e.subject}</div>
            <div class="exam-meta">${e.time} · ${e.venue}</div>
          </div>
          <span class="countdown ${countdownClass(e.days)}">${e.days === 0 ? 'Today!' : e.days + 'd'}</span>
        </div>`;
      }).join('') || '<div class="text-muted text-sm" style="padding:16px">No upcoming exams</div>';
    }

    // Subject overview
    const subOverviewEl = document.getElementById('dash-subject-overview');
    if (subOverviewEl) {
      subOverviewEl.innerHTML = subs.map(s => {
        const pct = Math.round((s.studied / s.hours) * 100);
        return `
        <div style="display:flex;flex-direction:column;gap:6px">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.85rem">
            <span style="font-weight:600">${s.emoji} ${s.name}</span>
            <span style="color:var(--primary);font-weight:700">${pct}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:0;background:${s.color}" data-pct="${pct}"></div>
          </div>
          <div style="font-size:0.72rem;color:var(--text-muted)">${s.studied}h / ${s.hours}h studied</div>
        </div>`;
      }).join('');
    }

    // Recent activity
    const actEl = document.getElementById('dash-activity');
    if (actEl) {
      actEl.innerHTML = act.map(a => `
        <div class="activity-item">
          <div class="activity-dot" style="background:${a.color}"></div>
          <div style="font-size:0.85rem;flex:1">${a.text}</div>
          <div class="activity-time">${a.time}</div>
        </div>`).join('');
    }

    setTimeout(animateProgressBars, 200);
  }

  function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  }

  return { render };
})();


/* ═══════════════════════════════════════════════════════════
   SUBJECTS PAGE
   ═══════════════════════════════════════════════════════════ */
const SubjectsPage = (() => {

  const COLORS = ['#4F46E5','#7C3AED','#06B6D4','#10B981','#F59E0B','#EF4444','#EC4899','#8B5CF6'];
  let selectedColor = COLORS[0];
  let chapters = [];

  function render() {
    const grid = document.getElementById('subjects-grid');
    if (!grid) return;
    const subs = ExamPlannerData.subjects;

    if (subs.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <div class="empty-icon">📚</div>
          <div class="empty-title">No subjects yet</div>
          <div class="empty-desc">Add your first subject to get started with ExamPlanner AI</div>
          <button class="btn btn-primary" onclick="SubjectsPage.openAdd()">+ Add Subject</button>
        </div>`;
      return;
    }

    grid.innerHTML = subs.map(s => {
      const pct = Math.round((s.studied / s.hours) * 100);
      const diffClass = { easy: 'diff-easy', medium: 'diff-medium', hard: 'diff-hard' }[s.difficulty] || 'diff-medium';
      return `
      <div class="subject-card">
        <div class="subject-card-top" style="background:${s.color}">
          <span class="subject-emoji">${s.emoji}</span>
          <div class="subject-name">${s.name}</div>
          <div class="subject-type">${s.chapters.length} chapters · ${s.hours}h estimated</div>
        </div>
        <div class="subject-card-body">
          <div class="subject-meta">
            <div class="subject-meta-row">
              <span class="subject-meta-label">Difficulty</span>
              <span class="difficulty-badge ${diffClass}">${s.difficulty.charAt(0).toUpperCase()+s.difficulty.slice(1)}</span>
            </div>
            <div class="subject-meta-row">
              <span class="subject-meta-label">Priority</span>
              <span class="priority-${s.priority}" style="font-size:0.8rem">${s.priority.charAt(0).toUpperCase()+s.priority.slice(1)}</span>
            </div>
            <div class="subject-meta-row">
              <span class="subject-meta-label">Progress</span>
              <span class="subject-meta-val">${pct}%</span>
            </div>
          </div>
          <div class="subject-progress" style="margin-top:10px">
            <div class="progress-bar">
              <div class="progress-fill" data-pct="${pct}" style="width:0;background:${s.color}"></div>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin:8px 0">
            ${s.chapters.slice(0,3).map(c => `<span class="chip">${c}</span>`).join('')}
            ${s.chapters.length > 3 ? `<span class="chip">+${s.chapters.length-3}</span>` : ''}
          </div>
          <div class="subject-actions">
            <button class="btn btn-secondary btn-sm" style="flex:1" onclick="SubjectsPage.viewSubject(${s.id})">View</button>
            <button class="btn btn-ghost btn-sm" onclick="SubjectsPage.deleteSubject(${s.id})" style="color:var(--danger);border-color:rgba(239,68,68,0.3)">Delete</button>
          </div>
        </div>
      </div>`;
    }).join('');

    setTimeout(animateProgressBars, 200);
  }

  function openAdd() {
    selectedColor = COLORS[0];
    chapters = [];
    showModal(
      '📚 Add New Subject',
      `<form id="add-subject-form" onsubmit="return false" style="display:flex;flex-direction:column;gap:16px">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Subject Name *</label>
            <input id="sub-name" class="form-control" placeholder="e.g. Mathematics" required>
            <span class="form-error" id="sub-name-err"></span>
          </div>
          <div class="form-group">
            <label class="form-label">Emoji Icon</label>
            <input id="sub-emoji" class="form-control" placeholder="📐" maxlength="2" value="📖">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Difficulty</label>
            <select id="sub-difficulty" class="form-control">
              <option value="easy">Easy</option>
              <option value="medium" selected>Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Priority</label>
            <select id="sub-priority" class="form-control">
              <option value="high">High</option>
              <option value="medium" selected>Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Estimated Study Hours</label>
          <input id="sub-hours" type="number" class="form-control" placeholder="e.g. 40" min="1" max="200">
        </div>
        <div class="form-group">
          <label class="form-label">Chapters</label>
          <div class="chips-input-wrap">
            <div style="display:flex;gap:8px">
              <input id="sub-chapter-input" class="form-control" placeholder="Type chapter and press Enter" style="flex:1">
              <button class="btn btn-secondary btn-sm" onclick="SubjectsPage.addChapter()" type="button">Add</button>
            </div>
            <div class="chips-container" id="sub-chapters-chips"></div>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Color</label>
          <div class="color-picker-row" id="sub-color-picker">
            ${COLORS.map((c,i) => `<div class="color-dot ${i===0?'selected':''}" style="background:${c}" onclick="SubjectsPage.selectColor('${c}', this)" data-color="${c}"></div>`).join('')}
          </div>
        </div>
      </form>`,
      `<button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
       <button class="btn btn-primary" onclick="SubjectsPage.submitAdd()">Add Subject</button>`
    );

    document.getElementById('sub-chapter-input')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); SubjectsPage.addChapter(); }
    });
  }

  function selectColor(color, el) {
    selectedColor = color;
    document.querySelectorAll('#sub-color-picker .color-dot').forEach(d => d.classList.remove('selected'));
    el.classList.add('selected');
  }

  function addChapter() {
    const inp = document.getElementById('sub-chapter-input');
    if (!inp) return;
    const val = inp.value.trim();
    if (!val || chapters.includes(val)) { inp.value = ''; return; }
    chapters.push(val);
    inp.value = '';
    renderChips();
  }

  function renderChips() {
    const container = document.getElementById('sub-chapters-chips');
    if (!container) return;
    container.innerHTML = chapters.map((c,i) => `
      <span class="chip">${c} <button class="chip-remove" onclick="SubjectsPage.removeChip(${i})">✕</button></span>
    `).join('');
  }

  function removeChip(i) { chapters.splice(i, 1); renderChips(); }

  function submitAdd() {
    const name = document.getElementById('sub-name')?.value.trim();
    if (!name) {
      const err = document.getElementById('sub-name-err');
      if (err) err.textContent = 'Subject name is required';
      return;
    }
    ExamPlannerData.addSubject({
      name,
      emoji:      document.getElementById('sub-emoji')?.value || '📖',
      color:      selectedColor,
      difficulty: document.getElementById('sub-difficulty')?.value || 'medium',
      priority:   document.getElementById('sub-priority')?.value || 'medium',
      hours:      parseInt(document.getElementById('sub-hours')?.value) || 30,
      chapters:   [...chapters]
    });
    closeModal();
    render();
    showToast(`Subject "${name}" added! 📚`, 'success');
  }

  function deleteSubject(id) {
    const sub = ExamPlannerData.subjects.find(s => s.id === id);
    if (!sub) return;
    if (confirm(`Delete "${sub.name}"? This cannot be undone.`)) {
      ExamPlannerData.delSubject(id);
      render();
      showToast(`"${sub.name}" deleted.`, 'info');
    }
  }

  function viewSubject(id) {
    const sub = ExamPlannerData.subjects.find(s => s.id === id);
    if (!sub) return;
    const pct = Math.round((sub.studied / sub.hours) * 100);
    showModal(
      `${sub.emoji} ${sub.name}`,
      `<div style="display:flex;flex-direction:column;gap:16px">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <div class="stat-card" style="padding:14px">
            <div class="stat-card-lbl">Difficulty</div>
            <div class="stat-card-val" style="font-size:1.3rem">${sub.difficulty}</div>
          </div>
          <div class="stat-card" style="padding:14px">
            <div class="stat-card-lbl">Priority</div>
            <div class="stat-card-val" style="font-size:1.3rem">${sub.priority}</div>
          </div>
          <div class="stat-card" style="padding:14px">
            <div class="stat-card-lbl">Studied</div>
            <div class="stat-card-val" style="font-size:1.3rem">${sub.studied}h</div>
          </div>
          <div class="stat-card" style="padding:14px">
            <div class="stat-card-lbl">Remaining</div>
            <div class="stat-card-val" style="font-size:1.3rem">${sub.hours - sub.studied}h</div>
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:0.85rem;font-weight:600">
            <span>Overall Progress</span><span style="color:var(--primary)">${pct}%</span>
          </div>
          <div class="progress-bar progress-bar-lg">
            <div class="progress-fill" style="width:${pct}%;background:${sub.color}"></div>
          </div>
        </div>
        <div>
          <div style="font-weight:700;margin-bottom:8px;font-size:0.9rem">Chapters</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${sub.chapters.map(c => `<span class="chip">${c}</span>`).join('')}
          </div>
        </div>
      </div>`
    );
  }

  return { render, openAdd, submitAdd, addChapter, removeChip, selectColor, deleteSubject, viewSubject };
})();


/* ═══════════════════════════════════════════════════════════
   EXAMS PAGE
   ═══════════════════════════════════════════════════════════ */
const ExamsPage = (() => {

  function render() {
    const list = document.getElementById('exams-timeline');
    if (!list) return;

    const exams = ExamPlannerData.exams
      .map(e => ({ ...e, days: ExamPlannerData.daysUntil(e.date) }))
      .sort((a,b) => new Date(a.date) - new Date(b.date));

    if (exams.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📅</div>
          <div class="empty-title">No exams scheduled</div>
          <div class="empty-desc">Add your exam schedule to start planning your study sessions</div>
          <button class="btn btn-primary" onclick="ExamsPage.openAdd()">+ Add Exam</button>
        </div>`;
      return;
    }

    list.innerHTML = exams.map(e => {
      const d = new Date(e.date);
      const sub = ExamPlannerData.subjects.find(s => s.name === e.subject);
      const color = sub ? sub.color : '#4F46E5';
      return `
      <div class="exam-timeline-item">
        <div class="exam-timeline-dot" style="background:${color}"></div>
        <div class="exam-card">
          <div class="exam-card-date" style="background:${color}">
            <div class="exam-card-month">${getMonthName(d.getMonth()+1)}</div>
            <div class="exam-card-day">${d.getDate()}</div>
          </div>
          <div class="exam-card-info">
            <div class="exam-card-name">${e.subject}</div>
            <div class="exam-card-meta">
              <span>🕐 ${e.time}</span>
              <span>📍 ${e.venue}</span>
              <span>📊 ${e.weightage}% weightage</span>
              <span>📅 ${e.revisionDays} revision days</span>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
            <span class="countdown ${countdownClass(e.days)}">${e.days === 0 ? 'Today!' : e.days > 0 ? e.days + ' days left' : 'Passed'}</span>
            <div class="exam-card-actions">
              <button class="btn btn-ghost btn-sm" onclick="ExamsPage.deleteExam(${e.id})" style="color:var(--danger)">Delete</button>
            </div>
          </div>
        </div>
      </div>`;
    }).join('');
  }

  function openAdd() {
    const subOptions = ExamPlannerData.subjects.map(s => `<option value="${s.name}">${s.emoji} ${s.name}</option>`).join('');
    showModal(
      '📅 Add Exam',
      `<form style="display:flex;flex-direction:column;gap:16px" onsubmit="return false">
        <div class="form-group">
          <label class="form-label">Subject *</label>
          <select id="exam-subject" class="form-control">
            <option value="">Select subject…</option>
            ${subOptions}
          </select>
          <span class="form-error" id="exam-subject-err"></span>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Exam Date *</label>
            <input id="exam-date" type="date" class="form-control">
            <span class="form-error" id="exam-date-err"></span>
          </div>
          <div class="form-group">
            <label class="form-label">Exam Time</label>
            <input id="exam-time" type="time" class="form-control" value="09:00">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Weightage (%)</label>
            <input id="exam-weightage" type="number" class="form-control" placeholder="e.g. 30" min="1" max="100" value="30">
          </div>
          <div class="form-group">
            <label class="form-label">Revision Days</label>
            <input id="exam-revision" type="number" class="form-control" placeholder="e.g. 3" min="1" max="30" value="3">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Venue</label>
          <input id="exam-venue" class="form-control" placeholder="e.g. Hall A">
        </div>
      </form>`,
      `<button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
       <button class="btn btn-primary" onclick="ExamsPage.submitAdd()">Add Exam</button>`
    );
  }

  function submitAdd() {
    const subject  = document.getElementById('exam-subject')?.value;
    const date     = document.getElementById('exam-date')?.value;
    const time     = document.getElementById('exam-time')?.value || '09:00';
    const weightage= parseInt(document.getElementById('exam-weightage')?.value) || 30;
    const revision = parseInt(document.getElementById('exam-revision')?.value) || 3;
    const venue    = document.getElementById('exam-venue')?.value || 'TBD';

    let valid = true;
    if (!subject) { const el = document.getElementById('exam-subject-err'); if (el) el.textContent = 'Select a subject'; valid = false; }
    if (!date)    { const el = document.getElementById('exam-date-err');    if (el) el.textContent = 'Select exam date'; valid = false; }
    if (!valid) return;

    ExamPlannerData.addExam({ subject, date, time, weightage, revisionDays: revision, venue });
    closeModal();
    render();
    showToast(`Exam added for ${subject} on ${formatDateShort(date)}! 📅`, 'success');
  }

  function deleteExam(id) {
    const exam = ExamPlannerData.exams.find(e => e.id === id);
    if (!exam) return;
    if (confirm(`Delete ${exam.subject} exam? This cannot be undone.`)) {
      ExamPlannerData.delExam(id);
      render();
      showToast('Exam removed.', 'info');
    }
  }

  return { render, openAdd, submitAdd, deleteExam };
})();
