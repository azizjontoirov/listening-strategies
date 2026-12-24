/**
 * Expert IELTS Listening Mastery Hub View
 */

import { icons } from './icons.js';
import { esc } from './homeView.js';
import { MASTERY_PLAYBOOK } from '../data/masteryGuide.js';
import { storage } from '../services/storage.js?v=16';

export function renderMasteryView({ onToast }) {
  const wrap = document.createElement('div');

  wrap.innerHTML = `
    <div class="unit-header-card" style="--unit-color:var(--accent)">
      <span class="unit-badge">EXPERT PLAYBOOK · ZERO FLUFF</span>
      <h1>${esc(MASTERY_PLAYBOOK.intro.title)}</h1>
      <p class="muted" style="margin:0;max-width:780px">${esc(MASTERY_PLAYBOOK.intro.subtitle)}</p>
    </div>

    <div class="mastery-grid">
      ${MASTERY_PLAYBOOK.pillars.map((p) => `
        <article class="pillar-card" style="--pillar-color:${p.color}">
          <div class="pillar-badge">${esc(p.badge)}</div>
          <h2>${esc(p.title)}</h2>
          <p class="pillar-uz">${esc(p.uzTitle)}</p>
          <p style="margin:0;font-size:0.93rem">${esc(p.summary)}</p>
          <div class="rule-list">
            ${p.rules.map((r) => `
              <div class="rule-item">
                <h4>${esc(r.label)}</h4>
                <p>${esc(r.detail)}</p>
                ${r.example ? `<div class="rule-example">${esc(r.example)}</div>` : ''}
                ${r.chips ? `<div class="chip-cloud">${r.chips.map((c) => `<span class="signal-chip">${esc(c)}</span>`).join('')}</div>` : ''}
              </div>
            `).join('')}
          </div>
        </article>
      `).join('')}

      <!-- High-Frequency Paraphrase Bank -->
      <article class="pillar-card" style="--pillar-color:var(--teal)">
        <div class="pillar-badge">BONUS · HIGH-FREQUENCY PARAPHRASE BANK</div>
        <h2>Written Question Word vs. Spoken IELTS Audio Paraphrase</h2>
        <p class="pillar-uz">Savolda yozilgan so'z audioda qanday sinonim bilan almashtiriladi? — 1 bosishda Mashq daftaringizga saqlang.</p>
        <div class="table-scroll-wrap" style="margin-top:12px">
          <table class="review-table">
            <thead>
              <tr>
                <th>Question Prompt (Written)</th>
                <th>Likely Audio Paraphrase (Spoken)</th>
                <th>Exam Freq.</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${MASTERY_PLAYBOOK.paraphraseBank.map((row, idx) => `
                <tr>
                  <td><strong>${esc(row.written)}</strong></td>
                  <td>${esc(row.spoken)}</td>
                  <td><span class="kw-cat-badge">${esc(row.freq)}</span></td>
                  <td>
                    <button class="btn btn-secondary btn-sm" data-save-para="${idx}">${icons.plus}<span>Save</span></button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </article>
    </div>
  `;

  wrap.querySelectorAll('[data-save-para]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = MASTERY_PLAYBOOK.paraphraseBank[Number(btn.dataset.savePara)];
      if (!row) return;
      storage.addKeyword({
        unitId: 'general',
        activityId: 'mastery',
        activityLabel: 'Mastery Playbook',
        questionWord: row.written,
        heardWord: '',
        audioPhrase: row.spoken,
        meaning: `High-frequency IELTS paraphrase (${row.freq})`,
        category: 'Synonym',
      });
      onToast?.(`Saved "${row.written}" to your Keyword Notebook!`);
      btn.disabled = true;
      btn.textContent = 'Saved ✓';
    });
  });

  return wrap;
}
