/**
 * Main Application Entry, Hash Router, Paywall Gate, Personal Account Nav,
 * Warm Eye-Care Theme Toggle & Owner Admin Route (#admin)
 */

import { ALL_UNITS, findUnit, findActivity } from './data/index.js?v=9';
import { storage } from './services/storage.js?v=15';
import { authService } from './services/authService.js?v=15';
import { entitlements } from './services/entitlements.js?v=15';
import { extractActivityQuestions } from './engine/grading.js';
import { icons } from './ui/icons.js?v=12';
import { renderHomeView, esc } from './ui/homeView.js?v=15';
import { renderUnitView } from './ui/unitView.js?v=15';
import { renderActivityView } from './ui/activityView.js?v=15';
import { renderNotebookView } from './ui/notebookView.js?v=15';
import { renderMasteryView } from './ui/masteryView.js?v=15';
import { renderAdminView } from './ui/adminView.js?v=15';
import { openAccountModal } from './ui/accountModal.js?v=15';

const appRoot = document.getElementById('app');
const toastRoot = document.getElementById('toast-root');
let activeDestroy = null;

function showToast(message) {
  if (!toastRoot) return;
  const pill = document.createElement('div');
  pill.className = 'toast-pill';
  pill.textContent = message;
  toastRoot.appendChild(pill);
  setTimeout(() => {
    pill.style.opacity = '0';
    pill.style.transition = 'opacity 0.25s ease';
    setTimeout(() => pill.remove(), 260);
  }, 3000);
}

function applyPrefsToBody() {
  const prefs = storage.getPrefs();
  document.body.dataset.contrast = prefs.contrast || 'standard';
  document.documentElement.dataset.font = prefs.fontSize || '100';
  document.body.dataset.font = prefs.fontSize || '100';
  document.body.dataset.theme = prefs.theme || 'light';
}

function parseHash() {
  const raw = (window.location.hash || '#home').replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  if (!parts.length || parts[0] === 'home') return { name: 'home' };
  if (parts[0] === 'unit' && parts[1]) return { name: 'unit', unitId: parts[1] };
  if (parts[0] === 'activity' && parts[1] && parts[2]) {
    return { name: 'activity', unitId: parts[1], activityId: parts[2] };
  }
  if (parts[0] === 'notebook') return { name: 'notebook' };
  if (parts[0] === 'mastery') return { name: 'mastery' };
  if (parts[0] === 'admin') return { name: 'admin' };
  if (parts[0] === 'activate' && parts[1]) return { name: 'activate', key: parts[1] };
  return { name: 'home' };
}

function navigate(routePath) {
  const nextHash = '#' + routePath.replace(/^#/, '');
  if (window.location.hash === nextHash) {
    renderApp();
  } else {
    window.location.hash = nextHash;
  }
}

function handleOpenAccount(defaultTab = 'login', lockedContext = null, prefillKey = '') {
  openAccountModal({
    defaultTab,
    lockedContext,
    prefillKey,
    onSuccess: () => renderApp(),
    onToast: showToast,
  });
}

function renderLockedActivityGate(unit, activity) {
  const qCount = extractActivityQuestions(activity).length;
  const el = document.createElement('div');
  el.innerHTML = `
    <div style="margin-bottom:12px">
      <button type="button" class="btn btn-ghost btn-sm" id="gate-back-unit">
        ${icons.arrowLeft}<span>Back to Unit ${unit.number}</span>
      </button>
    </div>
    <section class="locked-gate-card">
      <div class="locked-gate-icon">${icons.lock}</div>
      <div class="mono" style="font-size:0.76rem;font-weight:800;color:var(--accent);letter-spacing:0.08em">
        UNIT ${unit.number} · ${unit.isPracticeTestUnit ? esc(activity.num) : `ACTIVITY ${esc(activity.num)}`} · PRO STUDIO
      </div>
      <h1 style="font-family:var(--font-display);font-size:1.5rem;margin:8px 0 8px">${esc(activity.title)}</h1>
      <p class="muted" style="margin:0 0 18px;font-size:0.92rem">
        ${esc(activity.skillTag || unit.title)} · <strong>${qCount} questions</strong>${activity.duration ? ` · HD MP3 (${esc(activity.duration)})` : ''}
      </p>
      <p style="font-size:0.9rem;color:var(--ink-secondary);margin:0 0 22px">
        The first <strong>3 listenings</strong> in every Unit are open for free. Sign in to your personal account and activate Pro to unlock all 125 exercises &amp; 4 Mock Exams.
      </p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button type="button" class="btn btn-primary" id="gate-unlock-btn">${icons.lock}<span>Unlock Pro / Activate Key</span></button>
        <button type="button" class="btn btn-secondary" id="gate-try-free-btn">Try Free Activity 1</button>
      </div>
    </section>
  `;
  el.querySelector('#gate-back-unit')?.addEventListener('click', () => navigate(`unit/${unit.id}`));
  el.querySelector('#gate-unlock-btn')?.addEventListener('click', () => {
    handleOpenAccount('upgrade', {
      unitTitle: `Unit ${unit.number} · ${unit.shortTitle || unit.title}`,
      actNum: activity.num,
    });
  });
  el.querySelector('#gate-try-free-btn')?.addEventListener('click', () => {
    const first = unit.activities[0];
    if (first) navigate(`activity/${unit.id}/${first.id}`);
  });
  return el;
}

function renderShell(route) {
  const kwCount = storage.getAllKeywords().length;
  const streak = storage.getStudyStreak();
  const prefs = storage.getPrefs();
  const user = authService.getCurrentUser();
  const isPro = entitlements.isPro();
  const isUnitsArea = route.name === 'home' || route.name === 'unit' || route.name === 'activity';

  return `
    <header class="top-nav">
      <div class="top-nav-inner">
        <button type="button" class="brand-lockup" data-nav="home">
          <span class="brand-mark">${icons.brand3dHeadphones}</span>
          <span>
            <div class="brand-title">Listening Strategies</div>
            <div class="brand-sub">Acoustic Lab · IELTS Studio</div>
          </span>
        </button>

        <nav class="nav-links" aria-label="Main Navigation">
          <button type="button" class="nav-link ${isUnitsArea ? 'active' : ''}" data-nav="home">
            ${icons.headphones}<span>Studio &amp; Units</span>
          </button>
          <button type="button" class="nav-link ${route.name === 'notebook' ? 'active' : ''}" data-nav="notebook">
            ${icons.notebook}<span>Keyword Notebook</span>
            ${kwCount > 0 ? `<span class="nav-badge-count">${kwCount}</span>` : ''}
          </button>
          <button type="button" class="nav-link ${route.name === 'mastery' ? 'active' : ''}" data-nav="mastery">
            ${icons.sparkles}<span>Mastery Playbook</span>
          </button>
          <button type="button" class="nav-link ${route.unitId === 'unit-7' ? 'active' : ''}" data-nav="unit/unit-7">
            ${icons.trophy}<span>Mock Exams</span>
          </button>
        </nav>

        <div class="nav-right">
          <button type="button" class="theme-orb-btn" id="btn-theme-toggle" title="Toggle Warm Eye-Care Night Studio Theme">
            ${prefs.theme === 'eyecare' ? icons.sunNatural : icons.moonNatural}
          </button>
          <span class="streak-pill" title="Active Study Streak">
            🔥 ${streak.current}d
          </span>
          <button type="button" class="account-chip-btn ${isPro ? 'is-pro' : ''}" id="btn-nav-account">
            ${user
              ? `<span class="account-chip-name">${esc(user.name.split(' ')[0])}</span>${isPro ? '<span>★</span>' : ''}`
              : `<span>Sign In</span>`
            }
          </button>
        </div>
      </div>
      <div class="scroll-progress-bar" id="scroll-progress-bar"></div>
    </header>

    <main id="view-outlet" class="page-shell"></main>

    <!-- Mobile Bottom Navigation -->
    <nav class="mobile-bottom-nav" aria-label="Mobile Navigation">
      <button type="button" class="mobile-nav-btn ${route.name === 'home' || (route.name === 'unit' && route.unitId !== 'unit-7') || route.name === 'activity' ? 'active' : ''}" data-nav="home">
        ${icons.headphones}<span>Units</span>
      </button>
      <button type="button" class="mobile-nav-btn ${route.unitId === 'unit-7' ? 'active' : ''}" data-nav="unit/unit-7">
        ${icons.trophy}<span>Mocks</span>
      </button>
      <button type="button" class="mobile-nav-btn ${route.name === 'notebook' ? 'active' : ''}" data-nav="notebook">
        ${icons.notebook}<span>Notebook</span>
      </button>
      <button type="button" class="mobile-nav-btn ${route.name === 'mastery' ? 'active' : ''}" data-nav="mastery">
        ${icons.sparkles}<span>Playbook</span>
      </button>
    </nav>
  `;
}

function renderApp() {
  if (activeDestroy) {
    try { activeDestroy(); } catch { /* noop */ }
    activeDestroy = null;
  }
  document.body.classList.remove('zen-focus');

  applyPrefsToBody();
  const route = parseHash();
  appRoot.innerHTML = renderShell(route);

  appRoot.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.nav));
  });
  appRoot.querySelector('#btn-nav-account')?.addEventListener('click', () => {
    handleOpenAccount('login');
  });
  appRoot.querySelector('#btn-theme-toggle')?.addEventListener('click', () => {
    const nextTheme = storage.getPrefs().theme === 'eyecare' ? 'light' : 'eyecare';
    storage.updatePrefs({ theme: nextTheme });
    applyPrefsToBody();
    const btn = document.getElementById('btn-theme-toggle');
    if (btn) btn.innerHTML = nextTheme === 'eyecare' ? icons.sunNatural : icons.moonNatural;
    showToast(nextTheme === 'eyecare' ? 'Warm Eye-Care Night Studio enabled' : 'Daylight Studio Paper enabled');
  });

  const outlet = document.getElementById('view-outlet');
  const ctx = {
    onNavigate: navigate,
    onToast: showToast,
    onOpenAccount: handleOpenAccount,
  };

  if (route.name === 'unit') {
    const unit = findUnit(route.unitId);
    if (unit) {
      outlet.appendChild(renderUnitView(unit, ctx));
    } else {
      outlet.appendChild(renderHomeView(ALL_UNITS, ctx));
    }
  } else if (route.name === 'activity') {
    const { unit, activity } = findActivity(route.unitId, route.activityId);
    if (unit && activity) {
      const actIdx = unit.activities.findIndex((a) => a.id === activity.id);
      if (!entitlements.canAccessActivity(unit.id, actIdx)) {
        outlet.appendChild(renderLockedActivityGate(unit, activity));
      } else {
        const view = renderActivityView(unit, activity, ctx);
        outlet.appendChild(view.el);
        activeDestroy = view.destroy;
      }
    } else {
      outlet.innerHTML = `<div class="feature-card"><h3>Activity not found</h3><p class="muted">Could not locate ${esc(route.activityId)}.</p></div>`;
    }
  } else if (route.name === 'notebook') {
    outlet.appendChild(renderNotebookView(ALL_UNITS, ctx));
  } else if (route.name === 'mastery') {
    outlet.appendChild(renderMasteryView(ctx));
  } else if (route.name === 'admin') {
    outlet.appendChild(renderAdminView(ctx));
  } else if (route.name === 'activate') {
    outlet.appendChild(renderHomeView(ALL_UNITS, ctx));
    setTimeout(() => handleOpenAccount('upgrade', null, route.key), 50);
  } else {
    outlet.appendChild(renderHomeView(ALL_UNITS, ctx));
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

window.addEventListener('hashchange', renderApp);
window.addEventListener('scroll', () => {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
  bar.style.width = `${pct.toFixed(1)}%`;
}, { passive: true });
authService.subscribe(() => renderApp());
storage.subscribe((topic) => {
  if (topic === 'keywords') {
    const badge = document.querySelector('.nav-badge-count');
    const cnt = storage.getAllKeywords().length;
    if (badge) badge.textContent = String(cnt);
  }
});

// Boot (initialize Supabase cloud session & sync user progress first if configured)
authService.init().then(async () => {
  await storage.pullFromCloud();
  renderApp();
}).catch(() => renderApp());
