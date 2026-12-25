/**
 * Unit View — Unit Strategy Playbook & Freemium Activity Playlist (First 2 Free, Rest Pro)
 */

import { icons } from './icons.js';
import { esc } from './homeView.js';
import { storage } from '../services/storage.js?v=20';
import { entitlements } from '../services/entitlements.js?v=20';
import { extractActivityQuestions } from '../engine/grading.js';
import { getUnitProgress } from '../data/index.js';

export function renderUnitView(unit, { onNavigate, onOpenAccount }) {
  const attempts = storage.getAllAttempts();
  const prog = getUnitProgress(unit, attempts);
  const isPro = entitlements.isPro();
  let activeFilter = 'all';

  const wrap = document.createElement('div');

  const draw = () => {
    const indexed = unit.activities.map((act, idx) => ({ act, idx }));
    const filtered = indexed.filter(({ act, idx }) => {
      const att = attempts[act.id];
      const unlocked = entitlements.canAccessActivity(unit.id, idx);
      if (activeFilter === 'free') return unlocked;
      if (activeFilter === 'todo') return !att && unlocked;
      if (activeFilter === 'done') return Boolean(att);
      if (activeFilter === 'review') return Boolean(att) && (att.percent || 0) < 80;
      return true;
    });

    wrap.innerHTML = `
      <div style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <button class="btn btn-ghost btn-sm" data-back-home>
          ${icons.arrowLeft}
          <span>All Units</span>
        </button>
        ${!isPro ? `
          <button class="btn btn-primary btn-sm" id="unit-unlock-btn">
            ${icons.lock}<span>Unlock All ${unit.activities.length} in Unit ${unit.number} · Pro</span>
          </button>
        ` : ''}
      </div>

      <section class="unit-header-card" style="--unit-color:${unit.accentColor}">
        <div class="unit-card-top">
          <span class="unit-badge">${esc(unit.badge || 'UNIT 0' + unit.number)}</span>
          <span class="mono muted" style="font-size:0.8rem">${prog.done}/${prog.total} completed · ${prog.totalQuestions} questions</span>
        </div>
        <h1>${esc(unit.title)}</h1>
        <p class="muted" style="margin:0 0 12px">${esc(unit.subtitle)}</p>
        <div class="progress-track" style="max-width:440px">
          <div class="progress-fill" style="width:${prog.pct}%"></div>
        </div>

        ${unit.strategyTip ? `
          <div class="strategy-callout">
            <div class="strategy-callout-title">
              ${icons.sparkles}
              <span>Unit ${unit.number} Expert Strategy · ${esc(unit.strategyTip.heading)}</span>
            </div>
            ${unit.strategyTip.summary ? `<p style="margin:0 0 8px;font-size:0.88rem">${esc(unit.strategyTip.summary)}</p>` : ''}
            <ul>
              ${(unit.strategyTip.bullets || []).map((b) => `<li>${esc(b)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </section>

      <div class="section-head">
        <div>
          <h2>${unit.isPracticeTestUnit ? 'Full Mock Exams (Tests 1–3 Free · Test 4 Pro)' : `Listening Activities (${filtered.length})`}</h2>
        </div>
        <div class="mode-switch" role="tablist">
          <button class="${activeFilter === 'all' ? 'active' : ''}" data-filter="all">All (${unit.activities.length})</button>
          ${!isPro ? `<button class="${activeFilter === 'free' ? 'active' : ''}" data-filter="free">Free (${Math.min(3, unit.activities.length)})</button>` : ''}
          <button class="${activeFilter === 'done' ? 'active' : ''}" data-filter="done">Completed</button>
          <button class="${activeFilter === 'review' ? 'active' : ''}" data-filter="review">Review &lt;80%</button>
        </div>
      </div>

      <div class="activity-playlist" style="--unit-color:${unit.accentColor}">
        ${filtered.length ? filtered.map(({ act, idx }) => {
          const att = attempts[act.id];
          const qCount = extractActivityQuestions(act).length;
          const unlocked = entitlements.canAccessActivity(unit.id, idx);
          return `
            <article
              class="activity-row-card ${unlocked ? '' : 'is-locked'}"
              data-open-act="${esc(act.id)}"
              data-act-idx="${idx}"
              data-act-num="${esc(act.num)}"
              tabindex="0"
              role="button"
            >
              <div class="activity-row-top">
                <span class="act-num-badge">${unit.isPracticeTestUnit ? esc(act.num) : `Activity ${esc(act.num)}`}</span>
                <div style="display:flex;align-items:center;gap:6px">
                  ${!unlocked
                    ? `<span class="act-lock-badge">${icons.lock} PRO</span>`
                    : !isPro
                      ? `<span class="act-free-badge">FREE</span>`
                      : ''
                  }
                  ${att
                    ? `<span class="act-status-chip act-status-done">${att.bestScore}/${att.bestTotal} · ${Math.round((att.bestScore / Math.max(1, att.bestTotal)) * 100)}%</span>`
                    : `<span class="act-status-chip act-status-new">${qCount} Qs</span>`
                  }
                </div>
              </div>
              <div class="activity-row-title">${esc(act.title)}</div>
              <div style="font-size:0.8rem;color:var(--ink-muted)">${esc(act.skillTag || '')}</div>
              <div class="activity-row-meta">
                ${act.audio
                  ? `<span class="audio-ready-dot">● MP3 ${esc(act.duration || '')}</span>`
                  : `<span class="audio-ext-dot">○ Upload / TTS</span>`
                }
                <span>${unlocked ? (att ? `Attempts: ${att.attemptCount}` : `~${act.recommendedMinutes || 4} min`) : 'Click to unlock Pro'}</span>
              </div>
            </article>
          `;
        }).join('') : `<div class="feature-card"><p class="muted">No activities match this filter yet.</p></div>`}
      </div>
    `;

    wrap.querySelector('[data-back-home]')?.addEventListener('click', () => onNavigate('home'));
    wrap.querySelector('#unit-unlock-btn')?.addEventListener('click', () => {
      onOpenAccount?.('upgrade', { unitTitle: `Unit ${unit.number} · ${unit.shortTitle || unit.title}`, actNum: '3+' });
    });
    wrap.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        draw();
      });
    });
    wrap.querySelectorAll('[data-open-act]').forEach((card) => {
      const open = () => {
        const idx = Number(card.dataset.actIdx);
        if (!entitlements.canAccessActivity(unit.id, idx)) {
          onOpenAccount?.('upgrade', {
            unitTitle: `Unit ${unit.number} · ${unit.shortTitle || unit.title}`,
            actNum: card.dataset.actNum,
          });
          return;
        }
        onNavigate(`activity/${unit.id}/${card.dataset.openAct}`);
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
  };

  draw();
  return wrap;
}
