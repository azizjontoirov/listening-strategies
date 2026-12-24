/**
 * Home View — Editorial Acoustic Studio Dashboard
 * Features photorealistic studio headphones hero, anti-fatigue Daily Micro-Goal,
 * freemium Unit overview (2 Free per Unit, rest Pro), and Owner Console link.
 */

import { icons } from './icons.js?v=7';
import { storage } from '../services/storage.js?v=11';
import { entitlements } from '../services/entitlements.js?v=11';
import { calculateIeltsBand } from '../engine/grading.js';
import { getBookStats, getUnitProgress } from '../data/index.js';

export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderHomeView(units, { onNavigate, onOpenAccount }) {
  const attempts = storage.getAllAttempts();
  const keywords = storage.getAllKeywords();
  const streak = storage.getStudyStreak();
  const today = storage.getTodayProgress();
  const listenMinToday = storage.getTodayListeningMinutes();
  const stats = getBookStats(units);
  const isPro = entitlements.isPro();
  const freePerUnit = entitlements.getFreeCountPerUnit();

  const completedIds = Object.keys(attempts);
  const completedCount = completedIds.length;
  let totalScore = 0;
  let totalQuestions = 0;
  completedIds.forEach((id) => {
    totalScore += attempts[id].bestScore || 0;
    totalQuestions += attempts[id].bestTotal || 0;
  });
  const avgPct = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;
  const estBand = totalQuestions > 0 ? calculateIeltsBand(totalScore, totalQuestions).toFixed(1) : '—';

  // Recommend next UNLOCKED incomplete activity
  let nextAct = { unitId: units[0]?.id || 'unit-1', actId: units[0]?.activities[0]?.id || 'u1-a01', label: 'Start Unit 1 · Activity 1' };
  outer: for (const u of units) {
    for (let i = 0; i < u.activities.length; i++) {
      const a = u.activities[i];
      if (!attempts[a.id] && entitlements.canAccessActivity(u.id, i)) {
        nextAct = { unitId: u.id, actId: a.id, label: `Continue: Unit ${u.number} · ${a.num}` };
        break outer;
      }
    }
  }

  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <section class="hero-studio">
      <div class="hero-copy">
        <div class="hero-eyebrow">
          <span class="dot"></span>
          <span>Listening Strategies for the IELTS Test · Acoustic Studio</span>
        </div>
        <h1 class="hero-h1">
          Train Your Ear Like a <span class="highlight-ink">Real CD-IELTS</span> Studio.
        </h1>
        <p class="hero-lead">
          All <strong>${stats.totalUnits} Units</strong> (${stats.totalActivities} interactive modules &amp; 4 Full Mock Tests),
          <strong>${stats.totalAudios} matched HD audios</strong>, crisp redrawn maps &amp; charts, authentic CD-IELTS exam mode,
          live highlighter, mistake diagnostics, and your personal <strong>Keyword Table (Mashq Daftari)</strong>.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" data-go-activity="${esc(nextAct.unitId)}:${esc(nextAct.actId)}">
            ${icons.headphones}
            <span>${esc(nextAct.label)}</span>
          </button>
          ${!isPro ? `
            <button class="btn btn-dark" id="hero-unlock-pro-btn">
              ${icons.lock}
              <span>Unlock All 125 · Pro</span>
            </button>
          ` : `
            <button class="btn btn-dark" data-go-route="notebook">
              ${icons.notebook}
              <span>Keyword Notebook (${keywords.length})</span>
            </button>
          `}
          <button class="btn btn-secondary" data-go-route="mastery">
            ${icons.sparkles}
            <span>Mastery Playbook</span>
          </button>
        </div>
        <div class="hero-metrics">
          <div class="metric-box">
            <div class="metric-val">${completedCount}<span class="muted" style="font-size:0.9rem">/${stats.totalActivities}</span></div>
            <div class="metric-lbl">Completed Sessions</div>
          </div>
          <div class="metric-box">
            <div class="metric-val">${totalQuestions > 0 ? `${avgPct}%` : '—'} <span class="muted" style="font-size:0.85rem">${totalQuestions > 0 ? `(Band ${estBand})` : ''}</span></div>
            <div class="metric-lbl">Studio Accuracy</div>
          </div>
          <div class="metric-box">
            <div class="metric-val">${keywords.length} <span class="muted" style="font-size:0.85rem">· ${streak.current}d</span></div>
            <div class="metric-lbl">Keywords · Study Streak</div>
          </div>
        </div>
      </div>

      <div class="hero-visual-wrap">
        <div class="hero-photo-stage hp-float">
          <img
            src="assets/images/hero-headphones.jpg"
            alt="Studio monitor headphones for IELTS Listening practice"
            class="hero-photo-img"
          />
          <div class="hero-photo-pill">
            <span class="hero-mini-eq"><span></span><span></span><span></span><span></span></span>
            <span>${stats.totalAudios} MP3 · HD STUDIO</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Anti-Fatigue Daily Micro-Goal Strip -->
    <section class="daily-goal-strip">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
        <span style="font-size:1.35rem">${today.doneToday >= today.goal ? '🎯' : '🎧'}</span>
        <div>
          <div style="font-weight:800;font-size:0.92rem">
            ${today.doneToday >= today.goal
              ? `Today’s Healthy Pace Reached (${today.doneToday}/${today.goal} sessions)! Give your ears a short rest.`
              : `Today’s Healthy Focus Goal: ${today.doneToday} / ${today.goal} sessions`
            }
          </div>
          <div class="muted" style="font-size:0.78rem">
            Short, consistent 15–20 min sessions outperform marathon cramming · Today’s active listening: <strong class="mono">${listenMinToday} min</strong>
          </div>
        </div>
      </div>
      <div class="daily-goal-bar">
        <div class="progress-track"><div class="progress-fill" style="width:${today.pct}%;background:var(--teal)"></div></div>
      </div>
    </section>

    <div class="section-head">
      <div>
        <h2>Complete Course Curriculum · Units 1–7</h2>
        <p>${isPro
          ? 'Pro Active — all 125 exercises, 120 MP3s & 4 Mock Exams are unlocked for your personal account.'
          : `First ${freePerUnit} listenings in every Unit are FREE (21 free sessions). Unlock Pro anytime for full access.`
        }</p>
      </div>
      <span class="mono muted" style="font-size:0.8rem">${stats.totalQuestions.toLocaleString()} gradable items</span>
    </div>

    <section class="units-grid">
      ${units.map((u) => {
        const prog = getUnitProgress(u, attempts);
        const audioCount = u.activities.filter((a) => Boolean(a.audio)).length;
        const lockedCount = Math.max(0, u.activities.length - freePerUnit);
        return `
          <article class="unit-card" style="--unit-color:${u.accentColor}" data-open-unit="${esc(u.id)}" tabindex="0" role="button">
            <div class="unit-card-top">
              <span class="unit-badge">${esc(u.badge || 'UNIT 0' + u.number)}</span>
              <span class="unit-audio-pill">
                ${icons.headphones}
                ${audioCount > 0 ? `${audioCount}/${u.activities.length} MP3` : '4 Full Mocks'}
              </span>
            </div>
            <h3>${esc(u.title)}</h3>
            <p>${esc(u.subtitle)}</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${isPro
                ? `<span class="act-free-badge">ALL ${u.activities.length} UNLOCKED ★</span>`
                : `<span class="act-free-badge">${Math.min(freePerUnit, u.activities.length)} FREE</span>
                   ${lockedCount > 0 ? `<span class="act-lock-badge">${icons.lock} ${lockedCount} PRO</span>` : ''}`
              }
            </div>
            <div class="unit-progress-wrap">
              <div class="unit-progress-meta">
                <span>${prog.done}/${prog.total} done</span>
                <span>${prog.avgPct !== null ? `Avg ${prog.avgPct}%` : `${prog.totalQuestions} Qs`}</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${prog.pct}%"></div>
              </div>
            </div>
          </article>
        `;
      }).join('')}
    </section>

    <section class="feature-strip">
      <div class="feature-card">
        <div class="feature-icon" style="background:var(--accent-soft);color:var(--accent)">${icons.headphones}</div>
        <h4>Acoustic Deck + Anti-Fatigue Pacer</h4>
        <p>Live frequency visualizer, A–B micro-listening loop, Focus Zen Mode, Warm Eye-Care night theme &amp; gentle Ear-Rest break reminders.</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon" style="background:var(--teal-soft);color:var(--teal)">${icons.highlighter}</div>
        <h4>Smart Highlighter &amp; Keyword Capture</h4>
        <p>Select any text in questions or tapescripts to highlight in 3 colors, attach notes, or 1-click send straight into your Keyword Table.</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon" style="background:var(--indigo-soft);color:var(--indigo)">${icons.notebook}</div>
        <h4>Personal Account &amp; Mashq Daftari</h4>
        <p>Private per-account progress, mistake diagnostics, Flashcard self-test mode, CSV &amp; printable study sheets.</p>
      </div>
    </section>

    <footer class="studio-footer">
      <div>
        <strong>Listening Strategies · Acoustic Lab</strong>
        <span class="muted"> · © 2026 Interactive IELTS Listening Studio</span>
      </div>
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <button type="button" class="link-btn" id="footer-account-btn" style="color:var(--ink-secondary)">My Account / Pro</button>
        <button type="button" class="link-btn" data-go-route="mastery" style="color:var(--ink-secondary)">Mastery Playbook</button>
        <a href="https://t.me/azizjon_dev" target="_blank" rel="noopener noreferrer" class="social-brand-pill social-tg" title="Telegram: @azizjon_dev">
          <span class="social-brand-ico">${icons.telegram}</span>
          <span>@azizjon_dev</span>
        </a>
        <a href="https://instagram.com/azizjon_dev" target="_blank" rel="noopener noreferrer" class="social-brand-pill social-ig" title="Instagram: @azizjon_dev">
          <span class="social-brand-ico">${icons.instagram}</span>
          <span>@azizjon_dev</span>
        </a>
      </div>
    </footer>
  `;

  wrap.querySelectorAll('[data-open-unit]').forEach((card) => {
    const go = () => onNavigate(`unit/${card.dataset.openUnit}`);
    card.addEventListener('click', go);
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
  wrap.querySelectorAll('[data-go-route]').forEach((btn) => {
    btn.addEventListener('click', () => onNavigate(btn.dataset.goRoute));
  });
  wrap.querySelectorAll('[data-go-activity]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [uId, aId] = btn.dataset.goActivity.split(':');
      onNavigate(`activity/${uId}/${aId}`);
    });
  });
  wrap.querySelector('#hero-unlock-pro-btn')?.addEventListener('click', () => onOpenAccount?.('upgrade'));
  wrap.querySelector('#footer-account-btn')?.addEventListener('click', () => onOpenAccount?.('login'));

  return wrap;
}
