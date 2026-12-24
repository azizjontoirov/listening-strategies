/**
 * Global Keyword Notebook (Mashq Daftari) & Mistake Analytics Hub
 */

import { icons } from './icons.js';
import { esc } from './homeView.js';
import { storage } from '../services/storage.js?v=18';
import { MISTAKE_META } from '../engine/grading.js';
import { exportKeywordsToCsv, exportBackupJson, printKeywordSheet } from '../services/exportService.js';

const CATEGORIES = ['Synonym', 'Distractor', 'Spelling', 'Number', 'Expression'];

export function renderNotebookView(units, { onToast }) {
  let searchQuery = '';
  let unitFilter = 'all';
  let catFilter = 'all';
  let quizMask = false;

  const wrap = document.createElement('div');

  const computeMistakeTotals = () => {
    const attempts = storage.getAllAttempts();
    const totals = { TR: 0, PR: 0, SP: 0, NM: 0, LC: 0, UN: 0 };
    Object.values(attempts).forEach((att) => {
      if (!att.items) return;
      att.items.forEach((it) => {
        if (it.isCorrect) return;
        const tag = att.mistakeTags?.[it.questionId] || it.suggestedCategory || 'PR';
        totals[tag] = (totals[tag] || 0) + 1;
      });
    });
    return totals;
  };

  const draw = () => {
    const allKw = storage.getAllKeywords();
    const mistakeTotals = computeMistakeTotals();
    const totalMistakes = Object.values(mistakeTotals).reduce((a, b) => a + b, 0);

    const filtered = allKw.filter((k) => {
      if (unitFilter !== 'all' && k.unitId !== unitFilter) return false;
      if (catFilter !== 'all' && k.category !== catFilter) return false;
      if (searchQuery) {
        const hay = `${k.questionWord} ${k.heardWord} ${k.audioPhrase} ${k.meaning} ${k.activityLabel}`.toLowerCase();
        if (!hay.includes(searchQuery.toLowerCase())) return false;
      }
      return true;
    });

    wrap.innerHTML = `
      <div class="section-head">
        <div>
          <h2>Keyword &amp; Paraphrase Notebook (Mashq Daftari)</h2>
          <p>Your personal acoustic dictionary + mistake pattern diagnostics across all 7 Units.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-secondary btn-sm" id="nb-quiz-btn">
            ${icons.eye}
            <span>${quizMask ? 'Show Answers' : 'Self-Test Mode'}</span>
          </button>
          <button class="btn btn-secondary btn-sm" id="nb-csv-btn">
            ${icons.download}<span>Export CSV</span>
          </button>
          <button class="btn btn-secondary btn-sm" id="nb-print-btn">
            ${icons.print}<span>Print Sheet</span>
          </button>
          <button class="btn btn-dark btn-sm" id="nb-backup-btn">
            ${icons.download}<span>Backup All</span>
          </button>
          <label class="btn btn-ghost btn-sm" style="border:1px solid var(--border-strong)">
            ${icons.upload}<span>Restore</span>
            <input type="file" accept="application/json" id="nb-restore-input" hidden />
          </label>
        </div>
      </div>

      <!-- Mistake Pattern Diagnostics -->
      <section class="visual-card" style="margin-bottom:22px">
        <div class="visual-caption">
          <span>Personal Error Leak Analytics (${totalMistakes} logged mistakes)</span>
          <span class="mono muted" style="font-size:0.74rem">Auto-tracked from every checked activity</span>
        </div>
        ${totalMistakes > 0 ? `
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px">
            ${Object.values(MISTAKE_META).map((m) => {
              const count = mistakeTotals[m.code] || 0;
              const pct = Math.round((count / totalMistakes) * 100);
              return `
                <div style="padding:12px;border-radius:12px;background:var(--surface);border:1px solid var(--border)">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                    <span class="mono" style="font-size:0.74rem;font-weight:800;color:${m.color}">${m.code} · ${esc(m.label)}</span>
                    <strong class="mono">${count}</strong>
                  </div>
                  <div style="font-size:0.74rem;color:var(--ink-muted);margin-bottom:6px">${esc(m.uz)}</div>
                  <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${m.color}"></div></div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `<p class="muted" style="margin:0;font-size:0.88rem">Complete any activity and click <strong>Check &amp; Analyze</strong> to see your exact IELTS listening mistake breakdown here.</p>`}
      </section>

      <!-- Add New Keyword Entry -->
      <section class="visual-card">
        <div class="visual-caption">
          <span>Add Entry to Keyword Table</span>
          <span class="muted" style="font-size:0.76rem">Compare Question Keyword → What You Heard → Actual Audio Paraphrase</span>
        </div>
        <form id="nb-add-form" class="kw-form-grid">
          <input class="kw-input" name="questionWord" placeholder="Question keyword (savoldagi so'z)" required />
          <input class="kw-input" name="heardWord" placeholder="What I heard (men eshitganim)" />
          <input class="kw-input" name="audioPhrase" placeholder="Actual audio / paraphrase" required />
          <input class="kw-input" name="meaning" placeholder="Meaning / Translation / Note" />
          <select class="kw-input" name="category">
            ${CATEGORIES.map((c) => `<option value="${c}">${c}</option>`).join('')}
          </select>
          <button class="btn btn-teal btn-sm" type="submit">${icons.plus}<span>Add</span></button>
        </form>

        <!-- Search & Filters -->
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
          <input class="kw-input" id="nb-search" style="flex:1;min-width:200px" placeholder="Search keywords, paraphrases, notes…" value="${esc(searchQuery)}" />
          <select class="kw-input" id="nb-unit-filter">
            <option value="all">All Units</option>
            ${units.map((u) => `<option value="${esc(u.id)}" ${unitFilter === u.id ? 'selected' : ''}>Unit ${u.number}: ${esc(u.shortTitle || u.title)}</option>`).join('')}
            <option value="general" ${unitFilter === 'general' ? 'selected' : ''}>General / Playbook</option>
          </select>
          <select class="kw-input" id="nb-cat-filter">
            <option value="all">All Categories</option>
            ${CATEGORIES.map((c) => `<option value="${c}" ${catFilter === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>

        <div class="table-scroll-wrap">
          <table class="review-table">
            <thead>
              <tr>
                <th>Source</th>
                <th>Question Keyword</th>
                <th>What I Heard</th>
                <th>Audio / Paraphrase ${quizMask ? '(hover/tap)' : ''}</th>
                <th>Meaning / Note ${quizMask ? '(hover/tap)' : ''}</th>
                <th>Tag</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length ? filtered.map((k) => `
                <tr>
                  <td class="mono" style="font-size:0.74rem;white-space:nowrap">${esc(k.activityLabel || k.unitId)}</td>
                  <td><strong>${esc(k.questionWord)}</strong></td>
                  <td class="muted">${esc(k.heardWord || '—')}</td>
                  <td><span class="${quizMask ? 'kw-masked' : ''}" data-reveal><strong>${esc(k.audioPhrase)}</strong></span></td>
                  <td><span class="${quizMask ? 'kw-masked' : ''}" data-reveal>${esc(k.meaning || '—')}</span></td>
                  <td><span class="kw-cat-badge">${esc(k.category)}</span></td>
                  <td>
                    <button class="btn btn-ghost btn-sm" data-del-kw="${esc(k.id)}" title="Delete">${icons.trash}</button>
                  </td>
                </tr>
              `).join('') : `
                <tr><td colspan="7" class="muted" style="text-align:center;padding:28px">
                  No keyword entries yet. Highlight text in any activity/tapescript and click <strong>+ Keyword</strong>, or add your first entry above!
                </td></tr>
              `}
            </tbody>
          </table>
        </div>
      </section>
    `;

    wrap.querySelector('#nb-add-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      storage.addKeyword({
        unitId: unitFilter === 'all' ? 'general' : unitFilter,
        activityId: 'general',
        activityLabel: unitFilter === 'all' ? 'Manual Entry' : unitFilter.toUpperCase(),
        questionWord: fd.get('questionWord'),
        heardWord: fd.get('heardWord'),
        audioPhrase: fd.get('audioPhrase'),
        meaning: fd.get('meaning'),
        category: fd.get('category'),
      });
      onToast?.('Saved to Keyword Notebook!');
      draw();
    });

    wrap.querySelector('#nb-search')?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      draw();
      const el = wrap.querySelector('#nb-search');
      if (el) { el.focus(); el.setSelectionRange(searchQuery.length, searchQuery.length); }
    });
    wrap.querySelector('#nb-unit-filter')?.addEventListener('change', (e) => { unitFilter = e.target.value; draw(); });
    wrap.querySelector('#nb-cat-filter')?.addEventListener('change', (e) => { catFilter = e.target.value; draw(); });
    wrap.querySelector('#nb-quiz-btn')?.addEventListener('click', () => { quizMask = !quizMask; draw(); });
    wrap.querySelector('#nb-csv-btn')?.addEventListener('click', () => {
      exportKeywordsToCsv(filtered);
      onToast?.(`Exported ${filtered.length} keywords to CSV`);
    });
    wrap.querySelector('#nb-print-btn')?.addEventListener('click', () => printKeywordSheet(filtered));
    wrap.querySelector('#nb-backup-btn')?.addEventListener('click', () => {
      exportBackupJson(storage.exportFullBackup());
      onToast?.('Full studio backup downloaded!');
    });
    wrap.querySelector('#nb-restore-input')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          storage.importFullBackup(JSON.parse(reader.result));
          onToast?.('Backup restored successfully!');
          draw();
        } catch {
          onToast?.('Invalid backup JSON file.');
        }
      };
      reader.readAsText(file);
    });
    wrap.querySelectorAll('[data-del-kw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        storage.deleteKeyword(btn.dataset.delKw);
        draw();
      });
    });
    wrap.querySelectorAll('[data-reveal]').forEach((el) => {
      el.addEventListener('click', () => el.classList.toggle('revealed'));
    });
  };

  draw();
  return wrap;
}
