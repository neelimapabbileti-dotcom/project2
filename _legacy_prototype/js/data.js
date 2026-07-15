// ============================================================
//  ExamPlanner AI — Mock Data & App State
// ============================================================

const ExamPlannerData = (() => {

  // ── Current User ────────────────────────────────────────
  let currentUser = {
    name: 'Arjun Sharma',
    college: 'IIT Bombay',
    email: 'arjun.sharma@iitb.ac.in',
    avatar: 'AS',
    joinedDate: '2025-06-01',
    streakDays: 14,
    totalHoursStudied: 186,
    theme: 'light',
    notifications: true,
    reminders: true
  };

  // ── Subjects ─────────────────────────────────────────────
  let subjects = [
    { id: 1, name: 'Mathematics',       emoji: '📐', color: '#4F46E5', difficulty: 'hard',   priority: 'high',   chapters: ['Calculus','Linear Algebra','Probability','Statistics'], hours: 60, studied: 38 },
    { id: 2, name: 'Physics',           emoji: '⚛️', color: '#7C3AED', difficulty: 'hard',   priority: 'high',   chapters: ['Mechanics','Thermodynamics','Optics','Modern Physics'],  hours: 50, studied: 28 },
    { id: 3, name: 'Computer Science',  emoji: '💻', color: '#06B6D4', difficulty: 'medium', priority: 'high',   chapters: ['DSA','OS','DBMS','Networks','COA'],                       hours: 45, studied: 35 },
    { id: 4, name: 'Chemistry',         emoji: '🧪', color: '#10B981', difficulty: 'medium', priority: 'medium', chapters: ['Organic','Inorganic','Physical','Biochemistry'],          hours: 40, studied: 22 },
    { id: 5, name: 'English',           emoji: '📚', color: '#F59E0B', difficulty: 'easy',   priority: 'low',    chapters: ['Grammar','Comprehension','Writing','Literature'],         hours: 20, studied: 15 }
  ];

  // ── Exams ────────────────────────────────────────────────
  let exams = [
    { id: 1, subject: 'Mathematics',      subjectId: 1, date: '2026-07-28', time: '09:00', weightage: 40, revisionDays: 5, venue: 'Hall A' },
    { id: 2, subject: 'Physics',          subjectId: 2, date: '2026-08-02', time: '10:30', weightage: 35, revisionDays: 4, venue: 'Hall B' },
    { id: 3, subject: 'Computer Science', subjectId: 3, date: '2026-08-08', time: '09:00', weightage: 30, revisionDays: 3, venue: 'Lab 1' },
    { id: 4, subject: 'Chemistry',        subjectId: 4, date: '2026-08-15', time: '11:00', weightage: 30, revisionDays: 3, venue: 'Hall C' },
    { id: 5, subject: 'English',          subjectId: 5, date: '2026-08-20', time: '09:00', weightage: 25, revisionDays: 2, venue: 'Hall A' }
  ];

  // ── Availability ─────────────────────────────────────────
  let availability = {
    wakeUp: '06:30',
    sleep: '23:00',
    dailyHours: 8,
    weekdays: ['Mon','Tue','Wed','Thu','Fri'],
    weekends: ['Sat','Sun'],
    preferredSession: 'morning',
    breakDuration: 15,
    lunchBreak: true
  };

  // ── Study Plan (AI-generated) ─────────────────────────────
  let studyPlan = [
    {
      date: '2026-07-15', day: 'Tuesday',
      tasks: [
        { time: '07:00–09:00', subject: 'Mathematics',      topic: 'Calculus — Integration techniques', type: 'Study',    color: '#4F46E5', done: true  },
        { time: '09:15–10:45', subject: 'Physics',           topic: 'Mechanics — Laws of motion',        type: 'Study',    color: '#7C3AED', done: true  },
        { time: '11:00–12:00', subject: 'Computer Science',  topic: 'DSA — Arrays & Strings',            type: 'Practice', color: '#06B6D4', done: false },
        { time: '14:00–16:00', subject: 'Mathematics',       topic: 'Linear Algebra — Matrices',         type: 'Revision', color: '#4F46E5', done: false },
        { time: '16:15–17:15', subject: 'Chemistry',         topic: 'Organic — Reaction Mechanisms',     type: 'Study',    color: '#10B981', done: false }
      ]
    },
    {
      date: '2026-07-16', day: 'Wednesday',
      tasks: [
        { time: '07:00–09:00', subject: 'Physics',           topic: 'Thermodynamics — Laws & Cycles',    type: 'Study',    color: '#7C3AED', done: false },
        { time: '09:15–11:15', subject: 'Mathematics',       topic: 'Probability — Bayes Theorem',       type: 'Study',    color: '#4F46E5', done: false },
        { time: '11:30–13:00', subject: 'Computer Science',  topic: 'OS — Process Management',           type: 'Study',    color: '#06B6D4', done: false },
        { time: '14:00–15:30', subject: 'Chemistry',         topic: 'Physical — Thermochemistry',        type: 'Practice', color: '#10B981', done: false },
        { time: '15:45–17:00', subject: 'English',           topic: 'Comprehension & Writing',           type: 'Study',    color: '#F59E0B', done: false }
      ]
    },
    {
      date: '2026-07-17', day: 'Thursday',
      tasks: [
        { time: '07:00–09:30', subject: 'Mathematics',       topic: 'Statistics — Hypothesis Testing',   type: 'Study',    color: '#4F46E5', done: false },
        { time: '09:45–11:45', subject: 'Computer Science',  topic: 'DBMS — SQL & Normalization',        type: 'Study',    color: '#06B6D4', done: false },
        { time: '14:00–16:00', subject: 'Physics',           topic: 'Optics — Refraction & Lenses',     type: 'Practice', color: '#7C3AED', done: false },
        { time: '16:15–17:30', subject: 'Mathematics',       topic: 'Full mock test — Set A',            type: 'Mock',     color: '#4F46E5', done: false }
      ]
    },
    {
      date: '2026-07-18', day: 'Friday',
      tasks: [
        { time: '07:00–09:00', subject: 'Chemistry',         topic: 'Inorganic — Periodic Properties',   type: 'Study',    color: '#10B981', done: false },
        { time: '09:15–11:15', subject: 'Physics',           topic: 'Modern Physics — Quantum',          type: 'Study',    color: '#7C3AED', done: false },
        { time: '11:30–13:00', subject: 'Computer Science',  topic: 'Networks — TCP/IP Protocols',       type: 'Study',    color: '#06B6D4', done: false },
        { time: '14:00–15:30', subject: 'English',           topic: 'Literature Analysis',               type: 'Study',    color: '#F59E0B', done: false },
        { time: '15:45–17:30', subject: 'Mathematics',       topic: 'Full Revision — Calculus',          type: 'Revision', color: '#4F46E5', done: false }
      ]
    }
  ];

  // ── Progress ──────────────────────────────────────────────
  let progress = {
    weeklyHours: [
      { day: 'Mon', hours: 7.5 }, { day: 'Tue', hours: 8   },
      { day: 'Wed', hours: 6   }, { day: 'Thu', hours: 9   },
      { day: 'Fri', hours: 7   }, { day: 'Sat', hours: 10  }, { day: 'Sun', hours: 4 }
    ],
    consistency: generateConsistencyData(),
    badges: [
      { id: 1, emoji: '🔥', name: 'Streak Master',   desc: '14-day streak',        earned: true  },
      { id: 2, emoji: '📚', name: 'Bookworm',        desc: '100+ hours studied',   earned: true  },
      { id: 3, emoji: '🎯', name: 'On Target',       desc: '7-day plan adherence', earned: true  },
      { id: 4, emoji: '⚡', name: 'Speed Learner',   desc: '3 subjects in a day',  earned: true  },
      { id: 5, emoji: '🏆', name: 'First Exam',      desc: 'Passed first exam',    earned: false },
      { id: 6, emoji: '🧠', name: 'Deep Thinker',    desc: '10h of revision',      earned: false },
      { id: 7, emoji: '🌙', name: 'Night Owl',       desc: 'Studied past 11 PM',   earned: false },
      { id: 8, emoji: '🌟', name: 'All-rounder',     desc: '5 subjects studied',   earned: false }
    ],
    goals: [
      { text: 'Complete Mathematics syllabus',      pct: 63, deadline: '2026-07-25' },
      { text: 'Finish all mock tests for Physics',  pct: 40, deadline: '2026-07-30' },
      { text: 'Revise Computer Science DBMS unit',  pct: 80, deadline: '2026-08-05' }
    ]
  };

  function generateConsistencyData() {
    const arr = [];
    for (let i = 0; i < 84; i++) {
      const r = Math.random();
      arr.push(r < 0.15 ? 0 : r < 0.35 ? 1 : r < 0.55 ? 2 : r < 0.75 ? 3 : 4);
    }
    return arr;
  }

  // ── Recent Activity ───────────────────────────────────────
  let recentActivity = [
    { text: 'Completed Calculus — Integration chapter',         time: '2h ago',  color: '#4F46E5' },
    { text: 'Added Physics exam on Aug 2',                      time: '5h ago',  color: '#7C3AED' },
    { text: 'Generated new AI study plan',                      time: '1d ago',  color: '#06B6D4' },
    { text: 'Studied Mechanics for 2 hours',                    time: '1d ago',  color: '#7C3AED' },
    { text: 'Updated availability — added Saturday morning',    time: '2d ago',  color: '#10B981' }
  ];

  // ── Calendar Events ───────────────────────────────────────
  function getCalendarEvents(year, month) {
    // returns events array for a given month
    const events = [];

    // Exams
    exams.forEach(e => {
      const d = new Date(e.date);
      if (d.getFullYear() === year && d.getMonth() + 1 === month) {
        events.push({ day: d.getDate(), type: 'exam', text: e.subject + ' Exam', color: '#EF4444' });
      }
    });

    // Study sessions from plan
    studyPlan.forEach(day => {
      const d = new Date(day.date);
      if (d.getFullYear() === year && d.getMonth() + 1 === month) {
        day.tasks.forEach(t => {
          events.push({ day: d.getDate(), type: t.done ? 'done' : 'study', text: t.subject, color: t.color });
        });
      }
    });

    // Add some mock revision sessions
    const mockRevisions = [
      { day: 18, text: 'Math Revision',  type: 'revision', color: '#F59E0B' },
      { day: 19, text: 'CS Revision',    type: 'revision', color: '#F59E0B' },
      { day: 21, text: 'Phys Revision',  type: 'revision', color: '#F59E0B' },
      { day: 22, text: 'Chem Study',     type: 'study',    color: '#10B981' },
      { day: 23, text: 'CS Practice',    type: 'study',    color: '#06B6D4' },
      { day: 24, text: 'Math Mock',      type: 'study',    color: '#4F46E5' },
      { day: 25, text: 'Phys Study',     type: 'study',    color: '#7C3AED' }
    ];
    if (year === 2026 && month === 7) {
      mockRevisions.forEach(r => events.push(r));
    }

    return events;
  }

  // ── CRUD helpers ──────────────────────────────────────────
  function addSubject(s)  { s.id = Date.now(); s.studied = 0; subjects.push(s); }
  function delSubject(id) { subjects = subjects.filter(s => s.id !== id); }
  function addExam(e)     { e.id = Date.now(); exams.push(e); }
  function delExam(id)    { exams = exams.filter(e => e.id !== id); }
  function updateUser(u)  { Object.assign(currentUser, u); }
  function updateAvailability(a) { Object.assign(availability, a); }

  // ── Days until ────────────────────────────────────────────
  function daysUntil(dateStr) {
    const d = new Date(dateStr);
    const now = new Date();
    now.setHours(0,0,0,0);
    d.setHours(0,0,0,0);
    return Math.ceil((d - now) / 86400000);
  }

  return {
    get user()          { return currentUser; },
    get subjects()      { return subjects; },
    get exams()         { return exams; },
    get availability()  { return availability; },
    get studyPlan()     { return studyPlan; },
    get progress()      { return progress; },
    get recentActivity(){ return recentActivity; },
    getCalendarEvents,
    addSubject, delSubject,
    addExam, delExam,
    updateUser, updateAvailability,
    daysUntil
  };
})();
