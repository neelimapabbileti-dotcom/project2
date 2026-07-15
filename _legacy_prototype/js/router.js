// ============================================================
//  ExamPlanner AI — Router & Navigation
// ============================================================

const Router = (() => {
  let currentPage = null;
  let isLoggedIn = false;
  let sidebarOpen = false;

  const publicPages  = ['splash','login','landing'];
  const protectedPages = ['dashboard','subjects','exams','availability','planner','calendar','progress','profile'];

  // Map from page id → sidebar nav item text
  const pageTitles = {
    dashboard:    'Dashboard',
    subjects:     'Subjects',
    exams:        'Exam Schedule',
    availability: 'Availability',
    planner:      'AI Planner',
    calendar:     'Calendar',
    progress:     'Progress',
    profile:      'Profile'
  };

  function navigate(pageId, skipTransition = false) {
    const isProtected = protectedPages.includes(pageId);
    if (isProtected && !isLoggedIn) { navigate('login'); return; }

    if (!skipTransition && currentPage) {
      const overlay = document.getElementById('page-transition-overlay');
      if (overlay) {
        overlay.classList.add('active');
        setTimeout(() => {
          _doNavigate(pageId);
          overlay.classList.remove('active');
        }, 120);
        return;
      }
    }
    _doNavigate(pageId);
  }

  function _doNavigate(pageId) {
    // Hide all
    document.querySelectorAll('.page').forEach(p => {
      p.classList.remove('active');
      p.style.display = 'none';
    });

    const page = document.getElementById('page-' + pageId);
    if (!page) { console.warn('Page not found:', pageId); return; }

    page.style.display = 'flex';
    page.classList.add('active');
    currentPage = pageId;

    // Scroll to top
    window.scrollTo(0, 0);

    // Update sidebar active state
    updateSidebarActive(pageId);

    // Update bottom nav active state
    updateBottomNavActive(pageId);

    // Update topbar title
    const titleEl = document.getElementById('topbar-page-title');
    if (titleEl && pageTitles[pageId]) titleEl.textContent = pageTitles[pageId];

    const showNav = protectedPages.includes(pageId);
    const sidebar = document.getElementById('sidebar');
    const bottomNav = document.getElementById('bottom-nav');
    if (sidebar)   sidebar.style.display   = showNav ? '' : 'none';
    if (bottomNav) bottomNav.style.display = showNav ? '' : 'none';

    // Trigger page-specific render
    renderPage(pageId);

    // Close mobile sidebar
    closeSidebar();
  }

  function renderPage(id) {
    const fn = {
      dashboard:    () => typeof DashboardPage    !== 'undefined' && DashboardPage.render(),
      subjects:     () => typeof SubjectsPage     !== 'undefined' && SubjectsPage.render(),
      exams:        () => typeof ExamsPage        !== 'undefined' && ExamsPage.render(),
      availability: () => typeof AvailabilityPage !== 'undefined' && AvailabilityPage.render(),
      planner:      () => typeof PlannerPage      !== 'undefined' && PlannerPage.render(),
      calendar:     () => typeof CalendarPage     !== 'undefined' && CalendarPage.render(),
      progress:     () => typeof ProgressPage     !== 'undefined' && ProgressPage.render(),
      profile:      () => typeof ProfilePage      !== 'undefined' && ProfilePage.render()
    }[id];
    if (fn) requestAnimationFrame(fn);
  }

  function login()  { isLoggedIn = true; }
  function logout() { isLoggedIn = false; navigate('login'); }

  function updateSidebarActive(pageId) {
    document.querySelectorAll('.nav-item[data-page]').forEach(el => {
      el.classList.toggle('active', el.dataset.page === pageId);
    });
  }

  function updateBottomNavActive(pageId) {
    document.querySelectorAll('.bn-item[data-page]').forEach(el => {
      el.classList.toggle('active', el.dataset.page === pageId);
    });
  }

  function toggleSidebar() {
    sidebarOpen = !sidebarOpen;
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sidebar) sidebar.classList.toggle('open', sidebarOpen);
    if (overlay) overlay.style.display = sidebarOpen ? 'block' : 'none';
  }

  function closeSidebar() {
    sidebarOpen = false;
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.style.display = 'none';
  }

  return { navigate, login, logout, toggleSidebar, closeSidebar, get current() { return currentPage; }, get loggedIn() { return isLoggedIn; } };
})();

// ── Toast Notification ───────────────────────────────────────
function showToast(message, type = 'info', duration = 3000) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = { info: 'ℹ️', success: '✅', error: '❌', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span style="font-size:1rem">${icons[type]||icons.info}</span><span>${message}</span>`;
  container.appendChild(toast);

  const timer = setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 300);
  }, duration);

  toast.addEventListener('click', () => {
    clearTimeout(timer);
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 300);
  });
}

// ── Modal helper ─────────────────────────────────────────────
function showModal(titleText, bodyHTML, footer = '') {
  // Remove any existing
  document.getElementById('global-modal')?.remove();

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'global-modal';
  overlay.innerHTML = `
    <div class="modal anim-scale-in">
      <div class="modal-header">
        <h3 class="modal-title">${titleText}</h3>
        <button class="modal-close" onclick="closeModal()">✕</button>
      </div>
      <div class="modal-body">${bodyHTML}</div>
      ${footer ? `<div class="modal-footer" style="margin-top:24px;display:flex;gap:10px;justify-content:flex-end;">${footer}</div>` : ''}
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
}

function closeModal() {
  document.getElementById('global-modal')?.remove();
}

// ── Format date helper ───────────────────────────────────────
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatDateShort(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
}

function getMonthName(m) {
  return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1];
}

// ── Countdown helper ─────────────────────────────────────────
function countdownClass(days) {
  if (days <= 5)  return 'countdown-urgent';
  if (days <= 14) return 'countdown-soon';
  return 'countdown-ok';
}

// ── Animate numbers ──────────────────────────────────────────
function animateNumber(el, from, to, duration = 1000) {
  const start = Date.now();
  const tick = () => {
    const pct = Math.min((Date.now() - start) / duration, 1);
    const ease = 1 - Math.pow(1 - pct, 3);
    el.textContent = Math.round(from + (to - from) * ease);
    if (pct < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// ── Animate progress bars ────────────────────────────────────
function animateProgressBars() {
  document.querySelectorAll('.progress-fill[data-pct]').forEach(bar => {
    const pct = bar.dataset.pct;
    setTimeout(() => { bar.style.width = pct + '%'; }, 100);
  });
}
