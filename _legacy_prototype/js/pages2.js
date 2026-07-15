// ============================================================
//  ExamPlanner AI — Pages: Availability, Planner, Calendar, Progress, Profile
// ============================================================

/* ═══════════════════════════════════════════════════════════
   AVAILABILITY PAGE
   ═══════════════════════════════════════════════════════════ */
const AvailabilityPage = (() => {

  const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  let selectedDays = new Set(['Mon','Tue','Wed','Thu','Fri']);
  let selectedSession = 'morning';
  let dailyHours = 8;

  function render() {
    const avail = ExamPlannerData.availability;
    selectedDays = new Set([...(avail.weekdays || []), ...(avail.weekends || [])]);
    selectedSession = avail.preferredSession || 'morning';
    dailyHours = avail.dailyHours || 8;

    // Set form values
    const wakeEl   = document.getElementById('avail-wakeup');
    const sleepEl  = document.getElementById('avail-sleep');
    const breakEl  = document.getElementById('avail-break');
    const hoursEl  = document.getElementById('avail-hours');
    const hoursVal = document.getElementById('avail-hours-val');

    if (wakeEl)   wakeEl.value  = avail.wakeUp || '06:30';
    if (sleepEl)  sleepEl.value = avail.sleep  || '23:00';
    if (breakEl)  breakEl.value = avail.breakDuration || 15;
    if (hoursEl)  { hoursEl.value = dailyHours; updateRangeBackground(hoursEl); }
    if (hoursVal) hoursVal.textContent = dailyHours + 'h / day';

    // Render day toggles
    renderDayToggles();
    // Render session chips
    renderSessionChips();
    // Render week preview
    renderWeekPreview();
  }

  function renderDayToggles() {
    const container = document.getElementById('avail-day-toggles');
    if (!container) return;
    container.innerHTML = DAYS.map(d => `
      <div class="day-toggle ${selectedDays.has(d) ? 'active' : ''}" onclick="AvailabilityPage.toggleDay('${d}')">${d}</div>
    `).join('');
  }

  function toggleDay(day) {
    if (selectedDays.has(day)) selectedDays.delete(day);
    else selectedDays.add(day);
    renderDayToggles();
    renderWeekPreview();
    saveAvailability();
  }

  function renderSessionChips() {
    const sessions = [
      { id: 'morning',   label: '🌅 Morning (6–12)' },
      { id: 'afternoon', label: '☀️ Afternoon (12–18)' },
      { id: 'evening',   label: '🌆 Evening (18–22)' },
      { id: 'night',     label: '🌙 Night (20–24)' }
    ];
    const container = document.getElementById('avail-session-chips');
    if (!container) return;
    container.innerHTML = sessions.map(s => `
      <div class="session-chip ${selectedSession === s.id ? 'active' : ''}" onclick="AvailabilityPage.selectSession('${s.id}')">${s.label}</div>
    `).join('');
  }

  function selectSession(session) {
    selectedSession = session;
    renderSessionChips();
    renderWeekPreview();
    saveAvailability();
  }

  function renderWeekPreview() {
    const container = document.getElementById('avail-week-preview');
    if (!container) return;

    const sessionSlots = {
      morning:   ['07:00–09:00','09:00–11:00','11:00–12:00'],
      afternoon: ['12:00–14:00','14:00–16:00','16:00–18:00'],
      evening:   ['18:00–20:00','20:00–22:00'],
      night:     ['20:00–22:00','22:00–00:00']
    };

    container.innerHTML = DAYS.map(d => {
      const active = selectedDays.has(d);
      const slots = active ? sessionSlots[selectedSession] || [] : [];
      return `
      <div class="week-day">
        <div class="week-day-name">${d}</div>
        ${active
          ? slots.map(s => `<div class="week-day-slot">${s}</div>`).join('')
          : `<div class="week-day-slot unavailable">Off</div>`
        }
      </div>`;
    }).join('');
  }

  function onHoursChange(val) {
    dailyHours = parseInt(val);
    const el = document.getElementById('avail-hours-val');
    if (el) el.textContent = dailyHours + 'h / day';
    updateRangeBackground(document.getElementById('avail-hours'));
    renderWeekPreview();
  }

  function updateRangeBackground(input) {
    if (!input) return;
    const pct = ((input.value - input.min) / (input.max - input.min)) * 100;
    input.style.setProperty('--val', pct + '%');
  }

  function saveAvailability() {
    const wakeUp = document.getElementById('avail-wakeup')?.value || '06:30';
    const sleep  = document.getElementById('avail-sleep')?.value  || '23:00';
    const breakD = parseInt(document.getElementById('avail-break')?.value) || 15;

    ExamPlannerData.updateAvailability({
      wakeUp, sleep,
      dailyHours,
      weekdays: DAYS.filter(d => selectedDays.has(d) && d !== 'Sat' && d !== 'Sun'),
      weekends: DAYS.filter(d => selectedDays.has(d) && (d === 'Sat' || d === 'Sun')),
      preferredSession: selectedSession,
      breakDuration: breakD
    });
  }

  function save() {
    saveAvailability();
    showToast('Availability saved! ✅', 'success');
  }

  return { render, toggleDay, selectSession, onHoursChange, save };
})();


/* ═══════════════════════════════════════════════════════════
   AI PLANNER PAGE
   ═══════════════════════════════════════════════════════════ */
const PlannerPage = (() => {

  let generating = false;

  function render() {
    renderInputSummary();
    renderPlan();
    renderRecommendations();
  }

  function renderInputSummary() {
    const subs  = ExamPlannerData.subjects;
    const exams = ExamPlannerData.exams;
    const avail = ExamPlannerData.availability;

    const el = document.getElementById('planner-summary');
    if (!el) return;

    el.innerHTML = `
      <div class="summary-grid">
        <div class="summary-item">
          <div class="summary-val">${subs.length}</div>
          <div class="summary-lbl">Subjects</div>
        </div>
        <div class="summary-item">
          <div class="summary-val">${exams.length}</div>
          <div class="summary-lbl">Exams</div>
        </div>
        <div class="summary-item">
          <div class="summary-val">${avail.dailyHours}h</div>
          <div class="summary-lbl">Daily Hours</div>
        </div>
        <div class="summary-item">
          <div class="summary-val">${[...new Set([...(avail.weekdays||[]),...(avail.weekends||[])])].length}</div>
          <div class="summary-lbl">Days/Week</div>
        </div>
        <div class="summary-item">
          <div class="summary-val">${avail.preferredSession || 'morning'}</div>
          <div class="summary-lbl">Session</div>
        </div>
        <div class="summary-item">
          <div class="summary-val">${avail.breakDuration || 15}m</div>
          <div class="summary-lbl">Break</div>
        </div>
      </div>`;
  }

  function renderPlan() {
    const container = document.getElementById('planner-plan');
    if (!container) return;

    const plan = ExamPlannerData.studyPlan;
    container.innerHTML = plan.map((day, idx) => {
      const totalHours = (day.tasks.length * 1.5).toFixed(1);
      return `
      <div class="plan-day">
        <div class="plan-day-header" onclick="PlannerPage.toggleDay(this)">
          <div>
            <div class="plan-day-date">${day.day}, ${formatDateShort(day.date)}</div>
            <div class="plan-day-hours">${day.tasks.length} sessions · ${totalHours}h total</div>
          </div>
          <span style="color:var(--text-muted);transition:transform 0.2s" class="plan-day-arrow">▼</span>
        </div>
        <div class="plan-day-tasks" ${idx > 0 ? 'style="display:none"' : ''}>
          ${day.tasks.map(t => `
            <div class="plan-task">
              <span class="plan-task-time">${t.time}</span>
              <div class="plan-task-dot" style="background:${t.color}"></div>
              <div class="plan-task-text">
                <div style="font-weight:600;font-size:0.85rem">${t.subject}</div>
                <div style="font-size:0.75rem;color:var(--text-muted)">${t.topic}</div>
              </div>
              <span class="plan-task-type" style="background:${t.color}20;color:${t.color}">${t.type}</span>
              ${t.done ? '✅' : ''}
            </div>`).join('')}
        </div>
      </div>`;
    }).join('');
  }

  function toggleDay(headerEl) {
    const tasksEl = headerEl.nextElementSibling;
    const arrow   = headerEl.querySelector('.plan-day-arrow');
    const isOpen  = tasksEl.style.display !== 'none';
    tasksEl.style.display = isOpen ? 'none' : 'flex';
    if (arrow) arrow.style.transform = isOpen ? 'rotate(0)' : 'rotate(180deg)';
  }

  function renderRecommendations() {
    const container = document.getElementById('planner-recs');
    if (!container) return;

    const subs = ExamPlannerData.subjects;
    const highPriority = subs.filter(s => s.priority === 'high' && s.difficulty === 'hard');

    const recs = [
      { icon: '⚡', title: 'Focus on High-Priority Subjects', text: `${highPriority.map(s=>s.name).join(', ')||'All subjects'} require maximum attention this week.` },
      { icon: '🔄', title: 'Spaced Repetition', text: 'Review yesterday\'s material for 15 minutes before each new session for better retention.' },
      { icon: '⏰', title: 'Pomodoro Technique', text: `With ${ExamPlannerData.availability.breakDuration}m breaks, use 45–50 min focus blocks for optimal concentration.` },
      { icon: '📝', title: 'Active Recall', text: 'After each study session, close your notes and write what you remember to solidify memory.' },
      { icon: '🌙', title: 'Sleep Priority', text: `Target ${ExamPlannerData.availability.sleep} bedtime. Sleep consolidates memories — don't sacrifice it!` },
      { icon: '📊', title: 'Track Progress Daily', text: 'Mark tasks complete in the Calendar to keep your streak and monitor completion rates.' }
    ];

    container.innerHTML = recs.map(r => `
      <div class="rec-card">
        <div class="rec-icon">${r.icon}</div>
        <div class="rec-title">${r.title}</div>
        <div class="rec-text">${r.text}</div>
      </div>`).join('');
  }

  function regenerate() {
    if (generating) return;
    generating = true;

    const btn = document.getElementById('planner-regen-btn');
    if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Regenerating…'; }

    const thinkingEl = document.getElementById('planner-thinking');
    if (thinkingEl) thinkingEl.style.display = 'flex';

    const planContainer = document.getElementById('planner-plan');
    if (planContainer) planContainer.innerHTML = `
      ${[1,2,3].map(() => `<div class="skeleton" style="height:80px;margin-bottom:10px"></div>`).join('')}
    `;

    setTimeout(() => {
      generating = false;
      if (thinkingEl) thinkingEl.style.display = 'none';
      if (btn) { btn.disabled = false; btn.innerHTML = '✨ Regenerate Plan'; }
      renderPlan();
      showToast('Study plan regenerated! ✨', 'success');
    }, 2500);
  }

  return { render, toggleDay, regenerate };
})();


/* ═══════════════════════════════════════════════════════════
   CALENDAR PAGE
   ═══════════════════════════════════════════════════════════ */
const CalendarPage = (() => {

  let currentYear  = 2026;
  let currentMonth = 7; // July
  let selectedDay  = null;

  function render() {
    renderCalendar();
  }

  function renderCalendar() {
    const monthEl = document.getElementById('cal-month-title');
    if (monthEl) monthEl.textContent = `${getMonthName(currentMonth)} ${currentYear}`;

    const events = ExamPlannerData.getCalendarEvents(currentYear, currentMonth);
    const evtMap = {};
    events.forEach(e => {
      if (!evtMap[e.day]) evtMap[e.day] = [];
      evtMap[e.day].push(e);
    });

    // Build calendar grid
    const firstDay = new Date(currentYear, currentMonth - 1, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();
    const prevDays = new Date(currentYear, currentMonth - 1, 0).getDate();
    const today = new Date();

    const container = document.getElementById('cal-days');
    if (!container) return;

    let cells = '';
    // Prev month padding
    for (let i = firstDay - 1; i >= 0; i--) {
      cells += `<div class="cal-day other-month"><div class="cal-day-num">${prevDays - i}</div></div>`;
    }
    // This month
    for (let d = 1; d <= daysInMonth; d++) {
      const isToday = today.getDate() === d && today.getMonth() + 1 === currentMonth && today.getFullYear() === currentYear;
      const dayEvents = evtMap[d] || [];
      const hasEvent = dayEvents.length > 0;
      const shown = dayEvents.slice(0, 3);
      cells += `
        <div class="cal-day ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}" onclick="CalendarPage.selectDay(${d})">
          <div class="cal-day-num">${isToday ? `<span style="background:var(--gradient);color:white;width:26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">${d}</span>` : d}</div>
          <div class="cal-events">
            ${shown.map(ev => `<div class="cal-event cal-event-${ev.type}" style="background:${ev.color}20;color:${ev.color}">${ev.text}</div>`).join('')}
            ${dayEvents.length > 3 ? `<div class="cal-event" style="color:var(--text-muted);font-size:0.6rem">+${dayEvents.length-3} more</div>` : ''}
          </div>
        </div>`;
    }
    // Next month padding
    const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;
    let next = 1;
    for (let i = firstDay + daysInMonth; i < totalCells; i++, next++) {
      cells += `<div class="cal-day other-month"><div class="cal-day-num">${next}</div></div>`;
    }

    container.innerHTML = cells;

    // Show today's detail by default
    const todayD = today.getDate();
    if (today.getMonth() + 1 === currentMonth && today.getFullYear() === currentYear) {
      selectDay(todayD);
    } else {
      selectDay(1);
    }
  }

  function selectDay(day) {
    selectedDay = day;
    const events = ExamPlannerData.getCalendarEvents(currentYear, currentMonth);
    const dayEvents = events.filter(e => e.day === day);

    const detailEl = document.getElementById('cal-detail-content');
    const detailDate = document.getElementById('cal-detail-date');
    if (!detailEl) return;

    const dateStr = `${getMonthName(currentMonth)} ${day}, ${currentYear}`;
    if (detailDate) detailDate.textContent = dateStr;

    if (dayEvents.length === 0) {
      detailEl.innerHTML = `
        <div class="empty-state" style="padding:32px 16px">
          <div class="empty-icon" style="font-size:2.5rem">📭</div>
          <div class="empty-title">No events</div>
          <div class="empty-desc">No study sessions or exams on this day</div>
        </div>`;
      return;
    }

    detailEl.innerHTML = dayEvents.map(ev => `
      <div class="cal-task-item">
        <div class="cal-task-checkbox ${ev.type==='done'?'done':''}" onclick="this.classList.toggle('done');this.innerHTML=this.classList.contains('done')?'✓':''">
          ${ev.type === 'done' ? '✓' : ''}
        </div>
        <div style="flex:1">
          <div style="font-weight:600;font-size:0.875rem">${ev.text}</div>
          <span class="cal-event cal-event-${ev.type}" style="display:inline-block;margin-top:4px;background:${ev.color}18;color:${ev.color};font-size:0.7rem;padding:2px 8px;border-radius:4px">${ev.type.charAt(0).toUpperCase()+ev.type.slice(1)}</span>
        </div>
      </div>`).join('');
  }

  function prevMonth() {
    currentMonth--;
    if (currentMonth < 1) { currentMonth = 12; currentYear--; }
    renderCalendar();
  }

  function nextMonth() {
    currentMonth++;
    if (currentMonth > 12) { currentMonth = 1; currentYear++; }
    renderCalendar();
  }

  return { render, selectDay, prevMonth, nextMonth };
})();


/* ═══════════════════════════════════════════════════════════
   PROGRESS PAGE
   ═══════════════════════════════════════════════════════════ */
const ProgressPage = (() => {

  function render() {
    renderBarChart();
    renderConsistency();
    renderSubjectProgress();
    renderBadges();
    renderGoals();
    renderStats();
  }

  function renderStats() {
    const u = ExamPlannerData.user;
    const progStatEls = document.querySelectorAll('.prog-stat-val');
    if (progStatEls[0]) animateNumber(progStatEls[0], 0, u.totalHoursStudied, 800);
    if (progStatEls[1]) animateNumber(progStatEls[1], 0, u.streakDays, 600);

    const subs = ExamPlannerData.subjects;
    const avgPct = Math.round(subs.reduce((a,s) => a + (s.studied/s.hours)*100, 0) / subs.length);
    if (progStatEls[2]) animateNumber(progStatEls[2], 0, avgPct, 700);
  }

  function renderBarChart() {
    const container = document.getElementById('prog-bar-chart');
    if (!container) return;
    const data = ExamPlannerData.progress.weeklyHours;
    const maxH = Math.max(...data.map(d => d.hours));
    container.innerHTML = data.map(d => {
      const pct = (d.hours / (maxH * 1.1)) * 100;
      return `
      <div class="bar-chart-item">
        <div class="bar" style="height:${pct}%;min-height:4px">
          <div class="bar-tooltip">${d.hours}h</div>
        </div>
        <div class="bar-label">${d.day}</div>
      </div>`;
    }).join('');
  }

  function renderConsistency() {
    const container = document.getElementById('prog-consistency');
    if (!container) return;
    const data = ExamPlannerData.progress.consistency;
    container.innerHTML = data.map(v => `
      <div class="con-dot con-${v}" title="${['0h','1–2h','3–4h','5–6h','7h+'][v]}"></div>
    `).join('');
  }

  function renderSubjectProgress() {
    const container = document.getElementById('prog-subjects');
    if (!container) return;
    const subs = ExamPlannerData.subjects;
    container.innerHTML = subs.map(s => {
      const pct = Math.round((s.studied / s.hours) * 100);
      return `
      <div class="subject-prog-item">
        <div class="subject-prog-header">
          <span class="subject-prog-name">${s.emoji} ${s.name}</span>
          <span class="subject-prog-pct">${pct}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" data-pct="${pct}" style="width:0;background:${s.color}"></div>
        </div>
        <div style="font-size:0.72rem;color:var(--text-muted)">${s.studied}h studied of ${s.hours}h</div>
      </div>`;
    }).join('');
    setTimeout(animateProgressBars, 200);
  }

  function renderBadges() {
    const container = document.getElementById('prog-badges');
    if (!container) return;
    const badges = ExamPlannerData.progress.badges;
    container.innerHTML = badges.map(b => `
      <div class="badge-card ${b.earned ? 'earned' : 'locked'}">
        <div class="badge-emoji">${b.emoji}</div>
        <div class="badge-name">${b.name}</div>
        <div class="badge-desc">${b.desc}</div>
        ${b.earned ? '<div class="badge badge-success" style="margin-top:8px">Earned!</div>' : '<div class="badge" style="margin-top:8px;background:rgba(156,163,175,0.1);color:var(--text-muted)">Locked</div>'}
      </div>`).join('');
  }

  function renderGoals() {
    const container = document.getElementById('prog-goals');
    if (!container) return;
    const goals = ExamPlannerData.progress.goals;
    container.innerHTML = goals.map(g => `
      <div class="card card-sm" style="margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <div style="font-weight:600;font-size:0.875rem;flex:1">${g.text}</div>
          <span style="color:var(--primary);font-weight:700;font-size:0.9rem">${g.pct}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" data-pct="${g.pct}" style="width:0"></div>
        </div>
        <div style="font-size:0.72rem;color:var(--text-muted);margin-top:4px">Deadline: ${formatDate(g.deadline)}</div>
      </div>`).join('');
    setTimeout(animateProgressBars, 300);
  }

  return { render };
})();


/* ═══════════════════════════════════════════════════════════
   PROFILE PAGE
   ═══════════════════════════════════════════════════════════ */
const ProfilePage = (() => {

  function render() {
    const u = ExamPlannerData.user;
    const el = id => document.getElementById(id);

    // Set values
    if (el('prof-avatar'))   el('prof-avatar').textContent   = u.avatar;
    if (el('prof-name'))     el('prof-name').textContent     = u.name;
    if (el('prof-college'))  el('prof-college').textContent  = u.college;
    if (el('prof-email'))    el('prof-email').textContent    = u.email;

    const statEls = document.querySelectorAll('.prof-stat-val');
    if (statEls[0]) animateNumber(statEls[0], 0, ExamPlannerData.subjects.length, 400);
    if (statEls[1]) animateNumber(statEls[1], 0, ExamPlannerData.exams.length, 400);
    if (statEls[2]) animateNumber(statEls[2], 0, u.totalHoursStudied, 700);
    if (statEls[3]) animateNumber(statEls[3], 0, u.streakDays, 500);
  }

  function editProfile() {
    const u = ExamPlannerData.user;
    showModal(
      '✏️ Edit Profile',
      `<form style="display:flex;flex-direction:column;gap:16px" onsubmit="return false">
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input id="edit-name" class="form-control" value="${u.name}">
        </div>
        <div class="form-group">
          <label class="form-label">College</label>
          <input id="edit-college" class="form-control" value="${u.college}">
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input id="edit-email" class="form-control" type="email" value="${u.email}">
        </div>
      </form>`,
      `<button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
       <button class="btn btn-primary" onclick="ProfilePage.saveProfile()">Save Changes</button>`
    );
  }

  function saveProfile() {
    const name    = document.getElementById('edit-name')?.value.trim();
    const college = document.getElementById('edit-college')?.value.trim();
    const email   = document.getElementById('edit-email')?.value.trim();
    if (!name) { showToast('Name cannot be empty', 'error'); return; }

    ExamPlannerData.updateUser({
      name, college, email,
      avatar: name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()
    });

    // Update sidebar user display
    const sidebarName = document.getElementById('sidebar-user-name');
    const sidebarEmail = document.getElementById('sidebar-user-email');
    if (sidebarName)  sidebarName.textContent  = name;
    if (sidebarEmail) sidebarEmail.textContent = email;

    closeModal();
    render();
    showToast('Profile updated! ✅', 'success');
  }

  function doLogout() {
    if (confirm('Are you sure you want to logout?')) {
      Router.logout();
      showToast('Logged out successfully. See you soon! 👋', 'info');
    }
  }

  function showNotImplemented(feature) {
    showToast(`${feature} — Coming soon! 🚀`, 'info');
  }

  return { render, editProfile, saveProfile, doLogout, showNotImplemented };
})();


/* ═══════════════════════════════════════════════════════════
   LANDING PAGE
   ═══════════════════════════════════════════════════════════ */
const LandingPage = (() => {

  function toggleFaq(el) {
    const item = el.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  }

  function init() {
    // Intersection observer for fade-in animations
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.animation = 'fadeUp 0.6s ease forwards';
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.feature-card, .step-card, .testimonial-card, .faq-item').forEach(el => {
      el.style.opacity = '0';
      observer.observe(el);
    });
  }

  return { toggleFaq, init };
})();
