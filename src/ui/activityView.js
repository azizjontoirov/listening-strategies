/**
 * Activity Workspace View
 * - Studio Practice Mode & Authentic CD-IELTS Exam Mode
 * - Hardware-inspired Audio Deck with live Canvas frequency visualizer, A-B loop, Local MP3 upload & UK TTS fallback
 * - All 6 block renderers (instructions, visual [image/SVG], questions, cloze, form, table)
 * - Live Highlighter + 1-click "+ Keyword" capture
 * - Bottom CD-IELTS Numbered Palette
 * - Post-Listening Analysis Studio (Score Ring, Band, Mistake Tagger, Review Table & Inline Keyword Table)
 */

import { icons } from './icons.js?v=2';
import { esc } from './homeView.js?v=2';
import { storage } from '../services/storage.js?v=20';
import { audioEngine, formatTime } from '../engine/audioEngine.js';
import { highlighter } from '../engine/highlighter.js?v=2';
import { extractActivityQuestions, gradeActivity, MISTAKE_META } from '../engine/grading.js';
import { renderSvgVisual } from '../visuals/svgRenderer.js';

const KW_CATEGORIES = ['Synonym', 'Distractor', 'Spelling', 'Number', 'Expression'];
const FONT_STEPS = ['85', '95', '100', '110', '120', '130', '145'];

function normalizeFontStep(val) {
  if (FONT_STEPS.includes(String(val))) return String(val);
  if (val === 'sm') return '95';
  if (val === 'lg') return '120';
  return '100';
}

export function renderActivityView(unit, activity, { onNavigate, onToast }) {
  const prefs = storage.getPrefs();
  const questions = extractActivityQuestions(activity);
  const existingAttempt = storage.getAttempt(activity.id);
  const rawDraft = storage.getDraft(activity.id);
  // If this activity was already submitted, ignore any stale pre-submission draft so re-practice starts completely clean
  const isStaleDraft = Boolean(
    existingAttempt?.completedAt &&
    (!rawDraft.updatedAt || rawDraft.updatedAt <= existingAttempt.completedAt)
  );
  if (isStaleDraft && (Object.keys(rawDraft.answers || {}).length > 0 || Object.keys(rawDraft.flags || {}).length > 0)) {
    storage.clearDraft(activity.id);
  }
  const draft = isStaleDraft ? { answers: {}, flags: {} } : rawDraft;

  let mode = prefs.mode || 'studio'; // 'studio' | 'exam'
  let answers = { ...(draft.answers || {}) };
  let flags = { ...(draft.flags || {}) };
  let gradedResult = null;
  let activeSectionIdx = 0;
  let sideOpen = false;
  let sideTab = 'tapescript'; // 'tapescript' | 'keywords'
  let tapescriptRevealed = false;
  let customAudioName = null;
  let elapsedSec = 0;
  let activeListenSec = 0;
  let earRestVisible = false;
  let earRestDismissed = false;
  let earBreakLeft = 0;
  let zenFocus = false;
  let timerRunning = true;
  let pendingKwDraft = { questionWord: '', heardWord: '', audioPhrase: '', meaning: '', category: 'Synonym' };

  const actIdx = unit.activities.findIndex((a) => a.id === activity.id);
  const prevAct = actIdx > 0 ? unit.activities[actIdx - 1] : null;
  const nextAct = actIdx >= 0 && actIdx < unit.activities.length - 1 ? unit.activities[actIdx + 1] : null;
  const actLabel = unit.isPracticeTestUnit ? `Unit ${unit.number} · ${activity.num}` : `Unit ${unit.number} · Activity ${activity.num}`;

  const wrap = document.createElement('div');
  wrap.className = 'activity-workspace';

  // Load audio source
  audioEngine.loadSource(activity.audio || null, {
    rate: mode === 'exam' ? 1.0 : (prefs.playbackRate || 1.0),
    volume: prefs.volume ?? 0.9,
    examLocked: mode === 'exam',
  });

  // Timer + Anti-Fatigue Ear-Rest Wellness Pacer
  const earRestThresholdSec = (prefs.earRestMinutes || 20) * 60;
  const timerId = setInterval(() => {
    const st = audioEngine.getState();
    if (st.playing || (st.ttsActive && !st.ttsPaused)) {
      activeListenSec++;
      if (activeListenSec % 10 === 0) storage.addListeningSeconds(10);
      if (!earRestDismissed && !earRestVisible && activeListenSec >= earRestThresholdSec) {
        earRestVisible = true;
        render();
      }
    }
    if (earBreakLeft > 0) {
      earBreakLeft--;
      const brkEl = wrap.querySelector('#ear-break-countdown');
      if (brkEl) brkEl.textContent = earBreakLeft > 0 ? `Relax & breathe… ${earBreakLeft}s` : 'Break complete! Ready to focus.';
    }
    if (!timerRunning || gradedResult) return;
    elapsedSec++;
    const timerEl = wrap.querySelector('#live-timer-val');
    if (timerEl) {
      if (mode === 'exam') {
        const totalExamSec = (activity.recommendedMinutes || 5) * 60;
        const left = Math.max(0, totalExamSec - elapsedSec);
        timerEl.textContent = formatTime(left);
      } else {
        timerEl.textContent = formatTime(elapsedSec);
      }
    }
  }, 1000);

  // Canvas visualizer animation loop
  let rafId = null;
  const drawVisualizer = () => {
    const canvas = wrap.querySelector('#deck-eq-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      const cw = canvas.clientWidth || 240;
      const ch = canvas.clientHeight || 40;
      if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      const bars = audioEngine.getVisualizerBars(30);
      const gap = 3;
      const barW = Math.max(3, (cw - gap * (bars.length - 1)) / bars.length);
      const grad = ctx.createLinearGradient(0, 0, cw, 0);
      grad.addColorStop(0, '#E85D2A');
      grad.addColorStop(0.5, '#0D9488');
      grad.addColorStop(1, '#3B82F6');
      ctx.fillStyle = grad;

      bars.forEach((v, i) => {
        const bh = Math.max(4, v * (ch - 4));
        const x = i * (barW + gap);
        const y = (ch - bh) / 2;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(x, y, barW, bh, 3) : ctx.rect(x, y, barW, bh);
        ctx.fill();
      });
    }
    rafId = requestAnimationFrame(drawVisualizer);
  };
  rafId = requestAnimationFrame(drawVisualizer);

  // Live audio UI sync without full re-render
  const unsubAudio = audioEngine.subscribe(() => syncAudioDeckUi());

  function syncAudioDeckUi() {
    const st = audioEngine.getState();
    const orb = wrap.querySelector('#deck-hp-orb');
    const playBtn = wrap.querySelector('#deck-play-btn');
    const curEl = wrap.querySelector('#deck-cur-time');
    const durEl = wrap.querySelector('#deck-dur-time');
    const rangeEl = wrap.querySelector('#deck-scrubber');
    const loopBtn = wrap.querySelector('#deck-loop-btn');
    const ttsBtn = wrap.querySelector('#deck-tts-btn');

    if (orb) orb.classList.toggle('playing', st.playing || (st.ttsActive && !st.ttsPaused));
    if (playBtn) {
      playBtn.innerHTML = st.playing ? icons.pause : icons.play;
      playBtn.disabled = !st.hasSrc || (st.examLocked && (st.playing || st.hasPlayedOnceInExam));
    }
    if (curEl) curEl.textContent = formatTime(st.currentTime);
    if (durEl) durEl.textContent = st.duration ? formatTime(st.duration) : (activity.duration || '00:00');
    if (rangeEl) {
      rangeEl.max = st.duration || 100;
      rangeEl.value = st.currentTime || 0;
      rangeEl.disabled = !st.hasSrc || st.examLocked;
    }
    if (loopBtn) {
      const hasA = st.loopA !== null;
      const hasB = st.loopB !== null;
      loopBtn.classList.toggle('active', hasA);
      loopBtn.innerHTML = `${icons.loop}<span>${hasB ? 'A–B On' : hasA ? 'Set B' : 'A–B'}</span>`;
      loopBtn.disabled = !st.hasSrc || st.examLocked;
    }
    if (ttsBtn) {
      ttsBtn.innerHTML = `${icons.speech}<span>${st.ttsActive ? (st.ttsPaused ? 'Resume UK Voice' : 'Pause UK Voice') : 'Listen via UK Voice (TTS)'}</span>`;
    }
  }

  function isAnswered(qId) {
    const v = answers[qId];
    if (Array.isArray(v)) return v.length > 0;
    return typeof v === 'string' && v.trim().length > 0;
  }

  function syncPaletteUi() {
    questions.forEach((q) => {
      const btn = wrap.querySelector(`[data-pal-q="${q.id}"]`);
      if (!btn) return;
      btn.classList.toggle('answered', !gradedResult && isAnswered(q.id));
      btn.classList.toggle('flagged', Boolean(flags[q.id]));
      if (gradedResult) {
        const res = gradedResult.items.find((i) => i.questionId === q.id);
        btn.classList.toggle('correct', Boolean(res?.isCorrect));
        btn.classList.toggle('wrong', Boolean(res && !res.isCorrect));
      } else {
        btn.classList.remove('correct', 'wrong');
      }
    });
    const countEl = wrap.querySelector('#answered-counter');
    if (countEl) {
      const done = questions.filter((q) => isAnswered(q.id)).length;
      countEl.textContent = `${done}/${questions.length} answered`;
    }
  }

  function setAnswer(qId, val) {
    answers[qId] = val;
    storage.saveDraft(activity.id, { answers, flags });
    syncPaletteUi();
  }

  function getGradeItem(qId) {
    return gradedResult ? gradedResult.items.find((i) => i.questionId === qId) : null;
  }

  function renderInlineInput(qId, spec = {}) {
    const val = typeof answers[qId] === 'string' ? answers[qId] : '';
    const g = getGradeItem(qId);
    const wClass = spec.width === 'sm' ? 'w-sm' : spec.width === 'lg' ? 'w-lg' : '';
    const stateClass = g ? (g.isCorrect ? 'input-correct' : 'input-wrong') : '';
    return `
      <span class="inline-blank-wrap" data-q-anchor="${esc(qId)}">
        ${spec.num ? `<span class="inline-q-tag">${esc(spec.num)}</span>` : ''}
        <input
          type="text"
          class="ielts-input inline-blank ${wClass} ${stateClass}"
          data-input-q="${esc(qId)}"
          value="${esc(val)}"
          placeholder="${esc(spec.placeholder || '...')}"
          autocomplete="off"
          spellcheck="false"
        />
        ${g && !g.isCorrect ? `<span class="inline-correction">✓ ${esc(g.displayAnswer)}</span>` : ''}
      </span>
    `;
  }

  function renderQuestionControl(q) {
    const val = answers[q.id];
    const g = getGradeItem(q.id);
    const stateClass = g ? (g.isCorrect ? 'input-correct' : 'input-wrong') : '';

    if (q.kind === 'tick-or-change') {
      const isTick = val === '✓';
      const txtVal = isTick ? '' : (typeof val === 'string' ? val : '');
      return `
        <div class="tick-change-wrap">
          <button type="button" class="tick-btn ${isTick ? 'active' : ''}" data-tick-q="${esc(q.id)}">✓ Correct</button>
          <input
            type="text"
            class="ielts-input ${stateClass}"
            style="flex:1;min-width:160px"
            data-tick-input-q="${esc(q.id)}"
            value="${esc(txtVal)}"
            placeholder="Or type the correction…"
            autocomplete="off"
          />
          ${g && !g.isCorrect ? `<span class="inline-correction">✓ ${esc(g.displayAnswer)}</span>` : ''}
        </div>
      `;
    }

    if (q.kind === 'mcq') {
      return `
        <div class="mcq-options">
          ${(q.options || []).map((opt, oIdx) => {
            const optVal = typeof opt === 'string' ? opt : opt.value;
            const optLbl = typeof opt === 'string' ? opt : opt.label;
            const badgeText = String(optVal).length <= 2 ? optVal : String.fromCharCode(65 + oIdx);
            const selected = String(val || '').toUpperCase() === String(optVal).toUpperCase();
            return `
              <button type="button" class="mcq-opt ${selected ? 'selected' : ''}" data-mcq-q="${esc(q.id)}" data-mcq-val="${esc(optVal)}">
                <span class="mcq-opt-key">${esc(badgeText)}</span>
                <span>${esc(optLbl)}</span>
              </button>
            `;
          }).join('')}
          ${g && !g.isCorrect ? `<div><span class="inline-correction">Official Answer: ${esc(g.displayAnswer)}</span></div>` : ''}
        </div>
      `;
    }

    if (q.kind === 'mcq-multi') {
      const selectedArr = Array.isArray(val) ? val : [];
      return `
        <div class="mcq-options">
          ${(q.options || []).map((opt) => {
            const optVal = typeof opt === 'string' ? opt : opt.value;
            const optLbl = typeof opt === 'string' ? opt : opt.label;
            const selected = selectedArr.includes(optVal);
            const idleBadge = String(optVal).length <= 2 ? optVal : '☐';
            return `
              <button type="button" class="mcq-opt ${selected ? 'selected' : ''}" data-mcqm-q="${esc(q.id)}" data-mcqm-val="${esc(optVal)}" data-idle-badge="${esc(idleBadge)}">
                <span class="mcq-opt-key">${selected ? '✓' : esc(idleBadge)}</span>
                <span>${esc(optLbl)}</span>
              </button>
            `;
          }).join('')}
          ${g && !g.isCorrect ? `<div><span class="inline-correction">Official Answer: ${esc(g.displayAnswer)}</span></div>` : ''}
        </div>
      `;
    }

    if (q.kind === 'choice-pill') {
      return `
        <div class="pill-group">
          ${(q.options || []).map((opt) => {
            const optVal = typeof opt === 'string' ? opt : opt.value;
            const optLbl = typeof opt === 'string' ? opt : opt.label;
            const selected = String(val || '') === String(optVal);
            return `
              <button type="button" class="choice-pill ${selected ? 'selected' : ''}" data-pill-q="${esc(q.id)}" data-pill-val="${esc(optVal)}">
                ${esc(optLbl)}
              </button>
            `;
          }).join('')}
          ${g && !g.isCorrect ? `<span class="inline-correction">✓ ${esc(g.displayAnswer)}</span>` : ''}
        </div>
      `;
    }

    // Default text input
    const txt = typeof val === 'string' ? val : '';
    return `
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:6px">
        ${q.prefix ? `<span class="muted" style="font-size:0.86rem;font-weight:700">${esc(q.prefix)}</span>` : ''}
        <input
          type="text"
          class="ielts-input ${stateClass}"
          style="flex:1;min-width:160px"
          data-input-q="${esc(q.id)}"
          value="${esc(txt)}"
          placeholder="${esc(q.placeholder || 'Type your answer…')}"
          autocomplete="off"
          spellcheck="false"
        />
        ${q.suffix ? `<span class="muted" style="font-size:0.86rem">${esc(q.suffix)}</span>` : ''}
        ${g && !g.isCorrect ? `<span class="inline-correction">✓ ${esc(g.displayAnswer)}</span>` : ''}
      </div>
    `;
  }

  function renderBlock(block) {
    if (!block) return '';

    if (block.type === 'instructions') {
      return `
        <div class="q-block">
          ${block.heading ? `<h3 class="q-block-head">${esc(block.heading)}</h3>` : ''}
          ${block.text ? `<p class="q-block-instr">${esc(block.text)}</p>` : ''}
          ${block.example ? `
            <div class="example-box">
              <strong>Example:</strong> ${esc(block.example.prompt)} → <strong>${esc(block.example.answer)}</strong>
            </div>
          ` : ''}
        </div>
      `;
    }

    if (block.type === 'visual') {
      return `
        <div class="q-block visual-card">
          ${block.caption ? `<div class="visual-caption"><span>${esc(block.caption)}</span><span class="mono muted" style="font-size:0.72rem">CRISP VISUAL</span></div>` : ''}
          ${block.visualType === 'svg'
            ? renderSvgVisual(block.svgId)
            : `<img class="visual-img" src="${esc(block.src)}" alt="${esc(block.alt || block.caption || 'Activity illustration')}" loading="lazy" />`
          }
        </div>
      `;
    }

    if (block.type === 'questions') {
      const gridClass = block.layout === 'grid-2' ? 'grid-2' : '';
      const allTick = (block.items || []).length > 0 && (block.items || []).every((q) => q.kind === 'tick-or-change');
      return `
        <div class="q-block">
          ${block.heading ? `<h3 class="q-block-head">${esc(block.heading)}</h3>` : ''}
          ${block.instruction ? `<p class="q-block-instr">${esc(block.instruction)}</p>` : ''}
          <div class="q-list ${gridClass} ${allTick ? 'q-list-compact' : ''}">
            ${(block.items || []).map((q) => {
              const g = getGradeItem(q.id);
              const gClass = g ? (g.isCorrect ? 'grade-correct' : 'grade-wrong') : '';
              const flagClass = flags[q.id] ? 'is-flagged' : '';
              const tickClass = q.kind === 'tick-or-change' ? 'q-item-tick' : '';
              const hasInlineBlank = q.kind === 'text' && typeof q.prompt === 'string' && q.prompt.includes('{{blank}}');
              const promptHtml = hasInlineBlank
                ? esc(q.prompt).replace('{{blank}}', renderInlineInput(q.id, { placeholder: q.placeholder || '...' }))
                : esc(q.prompt || '');
              return `
                <div class="q-item ${tickClass} ${gClass} ${flagClass}" data-q-anchor="${esc(q.id)}">
                  <div class="q-item-row">
                    <span class="q-num-chip">${esc(q.num)}</span>
                    <div class="q-prompt-wrap">
                      <div class="q-prompt-text">${promptHtml}</div>
                      ${hasInlineBlank ? '' : renderQuestionControl(q)}
                    </div>
                    <button type="button" class="q-flag-btn ${flags[q.id] ? 'flagged' : ''}" data-flag-q="${esc(q.id)}" title="Flag for review">
                      ${icons.flag}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (block.type === 'cloze') {
      const blanks = block.blanks || {};
      const linesHtml = (block.lines || []).map((line) => {
        const trimmed = String(line || '').trim();
        if (/^(Dialogue|Conversation|Part|Section)\s+\d+/i.test(trimmed) && !trimmed.includes('{{')) {
          return `<div class="cloze-dialogue-head">${esc(trimmed)}</div>`;
        }
        let rendered = esc(line).replace(/\{\{([a-zA-Z0-9_-]+)\}\}/g, (_, qId) => {
          const spec = blanks[qId];
          if (!spec) return `{{${qId}}}`;
          return renderInlineInput(qId, spec);
        });
        // Format leading speaker label (e.g., "Caller:", "Secretary:", "A:", "B:")
        rendered = rendered.replace(/^([A-Za-z][A-Za-z0-9 .'-]{0,20}:)\s*/, '<span class="cloze-speaker">$1</span> ');
        return `<p class="cloze-line">${rendered}</p>`;
      }).join('');
      return `
        <div class="q-block">
          ${block.heading ? `<h3 class="q-block-head">${esc(block.heading)}</h3>` : ''}
          ${block.instruction ? `<p class="q-block-instr">${esc(block.instruction)}</p>` : ''}
          <div class="cloze-box">${linesHtml}</div>
        </div>
      `;
    }

    if (block.type === 'form') {
      return `
        <div class="q-block">
          ${block.instruction ? `<p class="q-block-instr">${esc(block.instruction)}</p>` : ''}
          <div class="ielts-form-card">
            <div class="ielts-form-title">${esc(block.formTitle || 'FORM')}</div>
            <div class="ielts-form-rows">
              ${(block.rows || []).map((row) => {
                const fields = row.fields || (row.field ? [row.field] : []);
                return `
                  <div class="ielts-form-row">
                    <div class="ielts-form-label">${esc(row.label)}</div>
                    <div class="ielts-form-fields">
                      ${row.value ? `<span>${esc(row.value)}</span>` : ''}
                      ${fields.map((f) => `
                        <div style="flex:1;min-width:170px" data-q-anchor="${esc(f.id)}">
                          <div style="display:flex;align-items:center;gap:6px">
                            <span class="q-num-chip" style="min-width:24px;height:22px;font-size:0.7rem">${esc(f.num)}</span>
                            <div style="flex:1">${renderQuestionControl(f)}</div>
                          </div>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (block.type === 'table') {
      const blanks = block.blanks || {};
      const renderCell = (cell) => {
        if (cell && typeof cell === 'object' && cell.id) {
          return `
            <div data-q-anchor="${esc(cell.id)}">
              <div style="display:flex;align-items:center;gap:5px">
                <span class="inline-q-tag">${esc(cell.num)}</span>
                <div style="flex:1">${renderQuestionControl(cell)}</div>
              </div>
            </div>
          `;
        }
        const str = String(cell ?? '');
        if (str.includes('{{')) {
          return esc(str).replace(/\{\{([a-zA-Z0-9_-]+)\}\}/g, (_, qId) => {
            const spec = blanks[qId];
            return spec ? renderInlineInput(qId, spec) : `{{${qId}}}`;
          });
        }
        return esc(str);
      };

      return `
        <div class="q-block">
          ${block.instruction ? `<p class="q-block-instr">${esc(block.instruction)}</p>` : ''}
          <div class="table-scroll-wrap">
            <table class="ielts-table">
              ${block.tableTitle ? `<caption>${esc(block.tableTitle)}</caption>` : ''}
              ${block.headers?.length ? `<thead><tr>${block.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}
              <tbody>
                ${(block.rows || []).map((row) => `<tr>${row.map((c) => `<td>${renderCell(c)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    return '';
  }

  function renderKeywordTableSection(containerIdPrefix) {
    const actKeywords = storage.getActivityKeywords(activity.id);
    const seedVocab = activity.keyVocabulary || [];
    return `
      <div class="kw-studio-box" id="${containerIdPrefix}-kw-box">
        <div class="section-head" style="margin-bottom:10px">
          <div>
            <h3 style="margin:0;font-family:var(--font-display);font-size:1.1rem">Keyword &amp; Paraphrase Table (Mashq Daftari)</h3>
            <p style="margin:2px 0 0;font-size:0.82rem;color:var(--ink-muted)">Log what you heard vs. what the speaker actually said — automatically saved to your global Notebook.</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-open-notebook>${icons.notebook}<span>Full Notebook</span></button>
        </div>

        ${seedVocab.length ? `
          <div style="margin-bottom:10px">
            <div style="font-size:0.75rem;font-weight:700;color:var(--ink-muted);margin-bottom:6px">Quick-add key traps &amp; paraphrases from this activity:</div>
            <div class="kw-seed-chips">
              ${seedVocab.map((v, i) => `
                <button type="button" class="kw-seed-btn" data-seed-kw="${i}">
                  + ${esc(v.questionWord)} → ${esc(v.audioPhrase)}
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <form class="kw-form-grid" data-kw-form>
          <input class="kw-input" name="questionWord" placeholder="Question keyword" value="${esc(pendingKwDraft.questionWord)}" required />
          <input class="kw-input" name="heardWord" placeholder="What I heard" value="${esc(pendingKwDraft.heardWord)}" />
          <input class="kw-input" name="audioPhrase" placeholder="Actual audio / paraphrase" value="${esc(pendingKwDraft.audioPhrase)}" required />
          <input class="kw-input" name="meaning" placeholder="Meaning / Translation / Note" value="${esc(pendingKwDraft.meaning)}" />
          <select class="kw-input" name="category">
            ${KW_CATEGORIES.map((c) => `<option value="${c}" ${pendingKwDraft.category === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
          <button type="submit" class="btn btn-teal btn-sm">${icons.plus}<span>Save</span></button>
        </form>

        <div class="table-scroll-wrap">
          <table class="review-table">
            <thead>
              <tr>
                <th>Question Keyword</th>
                <th>What I Heard</th>
                <th>Actual Audio / Paraphrase</th>
                <th>Meaning / Note</th>
                <th>Tag</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${actKeywords.length ? actKeywords.map((k) => `
                <tr>
                  <td><strong>${esc(k.questionWord)}</strong></td>
                  <td class="muted">${esc(k.heardWord || '—')}</td>
                  <td><strong>${esc(k.audioPhrase)}</strong></td>
                  <td>${esc(k.meaning || '—')}</td>
                  <td><span class="kw-cat-badge">${esc(k.category)}</span></td>
                  <td><button type="button" class="btn btn-ghost btn-sm" data-del-act-kw="${esc(k.id)}">${icons.trash}</button></td>
                </tr>
              `).join('') : `
                <tr><td colspan="6" class="muted" style="text-align:center;padding:18px">
                  Tip: Highlight any word in the Questions or Tapescript and click <strong>+ Keyword</strong>, or type directly above!
                </td></tr>
              `}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderAnalysisStudio() {
    if (!gradedResult) return '';
    const attempt = storage.getAttempt(activity.id);
    const savedTags = attempt?.mistakeTags || {};
    const wrongCount = gradedResult.total - gradedResult.score;

    return `
      <section class="analysis-studio" id="analysis-studio-panel">
        <div class="analysis-hero">
          <div class="score-ring-wrap">
            <div class="score-circle" style="--pct:${gradedResult.percent}">
              <div class="score-circle-inner">
                <span>${gradedResult.percent}%</span>
              </div>
            </div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
                <h2 style="margin:0;font-family:var(--font-display);font-size:1.35rem">${gradedResult.score} / ${gradedResult.total} Correct</h2>
                <span class="band-chip">${icons.trophy} Est. Band ${gradedResult.band.toFixed(1)}</span>
              </div>
              <div class="mono" style="font-size:0.78rem;color:var(--ink-on-deck-muted)">
                Time: ${formatTime(elapsedSec)} · ${wrongCount === 0 ? 'Flawless listening! Ready for the next exercise.' : `${wrongCount} mistake(s) ready for forensic review below.`}
              </div>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-open-ts-review">${icons.script}<span>Review Transcript</span></button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-retry-act">Try Again</button>
          </div>
        </div>

        <div class="analysis-body">
          ${wrongCount > 0 ? `
            <div class="mistake-pills-grid">
              ${Object.values(MISTAKE_META).map((m) => {
                const cnt = gradedResult.items.filter((it) => !it.isCorrect && (savedTags[it.questionId] || it.suggestedCategory) === m.code).length;
                if (!cnt) return '';
                return `<span class="mistake-stat-chip"><i style="background:${m.color}"></i>${m.code}: ${esc(m.label)} (${cnt})</span>`;
              }).join('')}
            </div>
          ` : ''}

          <div class="table-scroll-wrap">
            <table class="review-table">
              <thead>
                <tr>
                  <th>Q#</th>
                  <th>Your Answer</th>
                  <th>Official Answer</th>
                  <th>Result</th>
                  <th>Mistake Diagnosis</th>
                  <th>Notebook</th>
                </tr>
              </thead>
              <tbody>
                ${gradedResult.items.map((it) => {
                  const tag = savedTags[it.questionId] || it.suggestedCategory || 'PR';
                  return `
                    <tr>
                      <td class="mono"><strong>${esc(it.num)}</strong></td>
                      <td>${it.userAnswer ? esc(it.userAnswer) : '<span class="muted">(blank)</span>'}</td>
                      <td><strong>${esc(it.displayAnswer)}</strong></td>
                      <td>
                        ${it.isCorrect
                          ? `<span style="color:var(--teal);font-weight:800">✓ Correct</span>`
                          : `<span style="color:var(--rose);font-weight:800">✕ Missed</span>`
                        }
                      </td>
                      <td>
                        ${it.isCorrect ? '<span class="muted">—</span>' : `
                          <select class="tag-select" data-mistake-tag="${esc(it.questionId)}">
                            ${Object.values(MISTAKE_META).map((m) => `<option value="${m.code}" ${tag === m.code ? 'selected' : ''}>${m.code} · ${esc(m.label)}</option>`).join('')}
                          </select>
                        `}
                      </td>
                      <td>
                        ${!it.isCorrect ? `
                          <button type="button" class="btn btn-ghost btn-sm" data-log-wrong-q="${esc(it.questionId)}" data-user-ans="${esc(it.userAnswer)}" data-real-ans="${esc(it.displayAnswer)}">
                            + Keyword
                          </button>
                        ` : '<span class="muted">—</span>'}
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          ${renderKeywordTableSection('analysis')}
        </div>
      </section>
    `;
  }

  function renderTapescriptContent() {
    const ts = activity.tapescript || [];
    const tsPages = activity.tapescriptPages || [];
    if (!ts.length && !tsPages.length) {
      return `<p class="muted">No transcript available for this activity in the source scan.</p>`;
    }
    if (!tapescriptRevealed && !gradedResult) {
      return `
        <div style="text-align:center;padding:28px 12px">
          <div style="font-size:1.5rem;margin-bottom:8px">🎧</div>
          <h4 style="margin:0 0 6px">Transcript Protected (No Spoilers)</h4>
          <p class="muted" style="font-size:0.86rem;margin:0 0 16px">
            Best IELTS practice: complete your first listen and click <strong>Check &amp; Analyze</strong> before reading the transcript.
          </p>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-reveal-ts">Reveal Transcript Anyway</button>
        </div>
      `;
    }
    return `
      <div style="font-size:0.78rem;color:var(--teal);font-weight:700;margin-bottom:10px">
        ✦ Tip: Select any phrase below to highlight or click <strong>+ Keyword</strong> to log it straight into your Mashq Daftari.
      </div>
      ${ts.length ? `
        <div data-highlight-scope="tapescript">
          ${ts.map((turn) => `
            ${turn.section ? `<div class="ts-section-divider">${esc(turn.section)}</div>` : ''}
            <div class="ts-turn">
              ${turn.speaker ? `<span class="ts-speaker">${esc(turn.speaker)}:</span>` : ''}
              <span>${esc(turn.text)}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}
      ${tsPages.length ? `
        <div class="ts-pages-stack" style="margin-top:12px;display:flex;flex-direction:column;gap:10px">
          <div class="ts-section-divider">Original Book Transcript Reference</div>
          ${tsPages.map((p) => `<img class="visual-img" src="assets/tapescripts/p${p}.png" alt="Book transcript page ${p}" loading="lazy" />`).join('')}
        </div>
      ` : ''}
    `;
  }

  function renderScratchpadContent() {
    const savedText = storage.getScratchpad(activity.id);
    return `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
          <strong style="font-size:0.88rem">Dictation &amp; Note-Taking Pad</strong>
          <span class="mono muted" style="font-size:0.72rem">Auto-saved</span>
        </div>
        <p class="muted" style="font-size:0.8rem;margin:0 0 10px">
          Pause audio as you listen, write down key phrases, numbers, or distractors here, then switch to <strong>Transcript</strong> to verify.
        </p>
        <textarea
          id="activity-scratchpad"
          class="ielts-input"
          rows="12"
          style="width:100%;resize:vertical;line-height:1.65;font-size:0.9rem"
          placeholder="Type what you hear while listening (numbers, keywords, speaker corrections)..."
        >${esc(savedText)}</textarea>
      </div>
    `;
  }

  function render() {
    const curPrefs = storage.getPrefs();
    const sections = Array.isArray(activity.sections) ? activity.sections : null;
    const activeBlocks = sections ? (sections[activeSectionIdx]?.blocks || []) : (activity.blocks || []);
    const visualBlocks = activeBlocks.filter((b) => b && b.type === 'visual');
    const nonVisualBlocks = activeBlocks.filter((b) => !b || b.type !== 'visual');
    const useVisualSplit = visualBlocks.length > 0 && nonVisualBlocks.length > 0;
    const st = audioEngine.getState();

    wrap.innerHTML = `
      <!-- Top Controls Bar -->
      <div class="activity-topbar">
        <div class="topbar-left">
          <button type="button" class="btn btn-ghost btn-sm" id="btn-back-unit">
            ${icons.arrowLeft}<span>Unit ${unit.number}</span>
          </button>
          <span class="unit-badge" style="background:${unit.accentColor}">${esc(actLabel)}</span>
          ${(() => {
            const prevAtt = storage.getAttempt(activity.id);
            if (!prevAtt || !prevAtt.bestTotal) return '';
            return `<span class="mono" style="font-size:0.74rem;font-weight:800;padding:4px 10px;border-radius:999px;background:var(--teal-soft);color:var(--teal)" title="Eng yuqori saqlangan natijangiz (yaxshilaganingizda avtomatik yangilanadi)">🏆 Best ${prevAtt.bestScore}/${prevAtt.bestTotal}</span>`;
          })()}
        </div>

        <div class="topbar-controls">
          <div class="mode-switch" role="group" aria-label="Study Mode">
            <button type="button" class="${mode === 'studio' ? 'active' : ''}" data-set-mode="studio">Studio Practice</button>
            <button type="button" class="${mode === 'exam' ? 'active' : ''}" data-set-mode="exam">CD-IELTS Exam</button>
          </div>

          <div class="timer-pill" title="Session Timer">
            ${icons.clock}
            <span id="live-timer-val">${mode === 'exam' ? formatTime(Math.max(0, (activity.recommendedMinutes || 5) * 60 - elapsedSec)) : formatTime(elapsedSec)}</span>
          </div>

          <div class="accessibility-bar" title="Font Size Zoom (85% – 145%)">
            <button type="button" class="acc-btn" id="btn-font-dec" ${normalizeFontStep(curPrefs.fontSize) === FONT_STEPS[0] ? 'disabled' : ''}>A-</button>
            <button type="button" class="acc-btn active" id="btn-font-reset" title="Click to reset to 100%">${normalizeFontStep(curPrefs.fontSize)}%</button>
            <button type="button" class="acc-btn" id="btn-font-inc" ${normalizeFontStep(curPrefs.fontSize) === FONT_STEPS[FONT_STEPS.length - 1] ? 'disabled' : ''}>A+</button>
          </div>

          <div class="accessibility-bar" title="CD-IELTS Contrast Theme">
            <button type="button" class="acc-btn ${curPrefs.contrast === 'standard' ? 'active' : ''}" data-contrast-mode="standard">Std</button>
            <button type="button" class="acc-btn ${curPrefs.contrast === 'black-yellow' ? 'active' : ''}" data-contrast-mode="black-yellow">B/Y</button>
            <button type="button" class="acc-btn ${curPrefs.contrast === 'yellow-black' ? 'active' : ''}" data-contrast-mode="yellow-black">Y/B</button>
          </div>

          <button type="button" class="btn btn-secondary btn-sm" id="btn-zen-focus" title="Hide navigation to reduce visual fatigue">
            <span>${zenFocus ? 'Exit Focus' : 'Focus View'}</span>
          </button>

          <button type="button" class="btn btn-secondary btn-sm" id="btn-toggle-side">
            ${icons.script}<span>${sideOpen ? 'Hide Transcript / Notes' : 'Transcript &amp; Notes'}</span>
          </button>
        </div>
      </div>

      ${earRestVisible ? `
        <div class="ear-rest-banner">
          <div>
            <strong>🎧 Ear-Rest Wellness Check</strong> — You’ve been listening actively for ${Math.floor(activeListenSec / 60)} min.
            <span id="ear-break-countdown">${earBreakLeft > 0 ? `Relax & breathe… ${earBreakLeft}s` : 'Take a 60-second silent break to keep your auditory focus sharp.'}</span>
          </div>
          <div style="display:flex;gap:8px">
            <button type="button" class="btn btn-teal btn-sm" id="btn-start-ear-break">Start 60s Break</button>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-dismiss-ear-break">Dismiss</button>
          </div>
        </div>
      ` : ''}

      ${mode === 'exam' ? `
        <div class="cd-exam-banner">
          <div><strong>CD-IELTS EXAM MODE ACTIVE</strong> · Audio plays ONCE with scrubbing disabled. Stay focused and flag tricky items for quick review.</div>
          <span class="mono" style="font-size:0.76rem">Official Single-Play Simulation</span>
        </div>
      ` : ''}

      <!-- Hardware-Inspired Acoustic Studio Audio Deck -->
      <section class="audio-deck">
        <div class="audio-deck-top">
          <div class="deck-track-info">
            <div class="deck-hp-orb ${st.playing ? 'playing' : ''}" id="deck-hp-orb">${icons.headphones}</div>
            <div style="min-width:0">
              <div class="deck-title">${esc(activity.title)}</div>
              <div class="deck-sub">
                ${customAudioName
                  ? `Custom MP3: ${esc(customAudioName)}`
                  : activity.audio
                    ? `${esc(actLabel)} · Original MP3 (${esc(activity.duration || 'HD')})`
                    : `${esc(actLabel)} · External Audio / Drop MP3 / UK TTS Ready`
                }
              </div>
            </div>
          </div>

          <div class="deck-canvas-wrap">
            <canvas id="deck-eq-canvas" class="deck-canvas" height="40"></canvas>
          </div>

          <div class="deck-controls">
            <button type="button" class="deck-mini-btn" id="deck-back5" title="Rewind 5 seconds" ${!st.hasSrc || st.examLocked ? 'disabled' : ''}>${icons.back5}</button>
            <button type="button" class="deck-play-btn" id="deck-play-btn" title="Play / Pause" ${!st.hasSrc ? 'disabled' : ''}>${st.playing ? icons.pause : icons.play}</button>
            <button type="button" class="deck-mini-btn" id="deck-fwd5" title="Forward 5 seconds" ${!st.hasSrc || st.examLocked ? 'disabled' : ''}>${icons.fwd5}</button>
            <button type="button" class="deck-mini-btn" id="deck-loop-btn" title="Micro-Listening A-B Loop (click at start A, click at end B)" ${!st.hasSrc || st.examLocked ? 'disabled' : ''}>${icons.loop}<span>A–B</span></button>
            <select class="deck-mini-btn" id="deck-rate-sel" title="Playback Speed" ${!st.hasSrc || st.examLocked ? 'disabled' : ''}>
              ${[0.75, 0.85, 1.0, 1.15, 1.25].map((r) => `<option value="${r}" ${Math.abs(st.rate - r) < 0.01 ? 'selected' : ''}>${r}×</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="deck-scrubber-row">
          <span class="deck-time" id="deck-cur-time">${formatTime(st.currentTime)}</span>
          <input type="range" class="deck-range" id="deck-scrubber" min="0" max="${st.duration || 100}" step="0.1" value="${st.currentTime || 0}" ${!st.hasSrc || st.examLocked ? 'disabled' : ''} />
          <span class="deck-time" id="deck-dur-time">${st.duration ? formatTime(st.duration) : (activity.duration || '00:00')}</span>
          <div class="deck-volume-wrap">
            ${icons.volume}
            <input type="range" class="deck-vol-range" id="deck-volume" min="0" max="1" step="0.05" value="${st.volume}" />
          </div>
        </div>

        ${!activity.audio ? `
          <div class="deck-fallback-bar">
            <span>No bundled MP3 for this track yet — play from Telegram, load your local MP3, or use built-in UK voice:</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <label class="deck-mini-btn" style="cursor:pointer">
                ${icons.upload}<span>Load Local MP3</span>
                <input type="file" accept="audio/*" id="deck-local-mp3" hidden />
              </label>
              <button type="button" class="deck-mini-btn" id="deck-tts-btn">${icons.speech}<span>Listen via UK Voice (TTS)</span></button>
            </div>
          </div>
        ` : ''}
      </section>

      <!-- Section Tabs for Full Practice Tests (Unit 7) -->
      ${sections ? `
        <div class="section-tabs-bar" role="tablist">
          ${sections.map((sec, idx) => `
            <button type="button" class="section-tab-btn ${idx === activeSectionIdx ? 'active' : ''}" data-sec-idx="${idx}">
              <div class="section-tab-title">${esc(sec.title)}</div>
              <div class="section-tab-range">Questions ${esc(sec.questionRange)}</div>
            </button>
          `).join('')}
        </div>
      ` : ''}

      <!-- Main Split Workspace -->
      <div class="workspace-grid ${sideOpen ? 'has-side-panel' : ''}">
        <div class="question-sheet" data-highlight-scope="questions">
          <div class="sheet-header">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="mono muted" style="font-size:0.78rem">${esc(activity.skillTag || unit.title)}</span>
              <span class="mono muted" id="answered-counter" style="font-size:0.78rem">${questions.filter((q) => isAnswered(q.id)).length}/${questions.length} answered</span>
            </div>
            <h1>${esc(activity.title)}</h1>
            ${activity.instructions ? `<p class="sheet-instruction">${esc(activity.instructions)}</p>` : ''}
            <div class="hl-hint-bar">
              <span>${icons.highlighter} Select any word to <strong>Highlight</strong> (Yellow / Coral / Mint), add a <strong>Note</strong>, or send to <strong>+ Keyword Table</strong>.</span>
              <button type="button" class="btn btn-ghost btn-sm" id="btn-clear-hl" style="min-height:28px;padding:3px 8px">Clear Highlights</button>
            </div>
          </div>

          ${useVisualSplit ? `
            <div class="visual-split-layout">
              <div class="visual-sticky-col">
                ${visualBlocks.map(renderBlock).join('')}
              </div>
              <div class="visual-questions-col">
                ${nonVisualBlocks.map(renderBlock).join('')}
              </div>
            </div>
          ` : activeBlocks.map(renderBlock).join('')}
        </div>

        ${sideOpen ? `
          <aside class="side-studio-panel">
            <div class="side-tabs">
              <button type="button" class="side-tab ${sideTab === 'tapescript' ? 'active' : ''}" data-side-tab="tapescript">Transcript</button>
              <button type="button" class="side-tab ${sideTab === 'scratchpad' ? 'active' : ''}" data-side-tab="scratchpad">Scratchpad</button>
              <button type="button" class="side-tab ${sideTab === 'keywords' ? 'active' : ''}" data-side-tab="keywords">Keywords (${storage.getActivityKeywords(activity.id).length})</button>
            </div>
            <div class="side-body">
              ${sideTab === 'tapescript'
                ? renderTapescriptContent()
                : sideTab === 'scratchpad'
                  ? renderScratchpadContent()
                  : renderKeywordTableSection('side')
              }
            </div>
          </aside>
        ` : ''}
      </div>

      <!-- Bottom CD-IELTS Question Navigator Palette -->
      <nav class="bottom-palette" aria-label="Question Palette">
        <div class="palette-nums">
          ${questions.map((q) => {
            const g = getGradeItem(q.id);
            const cls = g
              ? (g.isCorrect ? 'correct' : 'wrong')
              : (isAnswered(q.id) ? 'answered' : '');
            return `<button type="button" class="pal-btn ${cls} ${flags[q.id] ? 'flagged' : ''}" data-pal-q="${esc(q.id)}">${esc(q.num)}</button>`;
          }).join('')}
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          ${prevAct ? `<button type="button" class="deck-mini-btn" id="btn-prev-act">← ${esc(prevAct.num)}</button>` : ''}
          ${!gradedResult
            ? `<button type="button" class="btn btn-primary btn-sm" id="btn-submit-check">${icons.check}<span>Check &amp; Analyze</span></button>`
            : `<button type="button" class="btn btn-teal btn-sm" id="btn-scroll-analysis">View Analysis ↓</button>`
          }
          ${nextAct ? `<button type="button" class="deck-mini-btn" id="btn-next-act">${esc(nextAct.num)} →</button>` : ''}
        </div>
      </nav>

      ${renderAnalysisStudio()}
    `;

    bindEvents();
    syncAudioDeckUi();
    highlighter.restoreHighlights(wrap, activity.id);
  }

  function bindEvents() {
    wrap.querySelector('#btn-back-unit')?.addEventListener('click', () => onNavigate(`unit/${unit.id}`));

    wrap.querySelectorAll('[data-set-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.setMode;
        storage.updatePrefs({ mode });
        audioEngine.setExamLock(mode === 'exam');
        if (mode === 'exam') audioEngine.setRate(1.0);
        render();
        onToast?.(mode === 'exam' ? 'Switched to Authentic CD-IELTS Exam Mode' : 'Switched to Studio Practice Mode');
      });
    });

    const stepFont = (delta) => {
      const cur = normalizeFontStep(storage.getPrefs().fontSize);
      const idx = FONT_STEPS.indexOf(cur);
      const next = FONT_STEPS[Math.max(0, Math.min(FONT_STEPS.length - 1, idx + delta))];
      storage.updatePrefs({ fontSize: next });
      document.documentElement.dataset.font = next;
      document.body.dataset.font = next;
      render();
    };
    wrap.querySelector('#btn-font-dec')?.addEventListener('click', () => stepFont(-1));
    wrap.querySelector('#btn-font-inc')?.addEventListener('click', () => stepFont(1));
    wrap.querySelector('#btn-font-reset')?.addEventListener('click', () => {
      storage.updatePrefs({ fontSize: '100' });
      document.documentElement.dataset.font = '100';
      document.body.dataset.font = '100';
      render();
    });

    wrap.querySelector('#activity-scratchpad')?.addEventListener('input', (e) => {
      storage.saveScratchpad(activity.id, e.target.value);
    });

    wrap.querySelectorAll('[data-contrast-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const contrast = btn.dataset.contrastMode;
        storage.updatePrefs({ contrast });
        document.body.dataset.contrast = contrast;
        render();
      });
    });

    wrap.querySelector('#btn-zen-focus')?.addEventListener('click', () => {
      zenFocus = !zenFocus;
      document.body.classList.toggle('zen-focus', zenFocus);
      render();
    });
    wrap.querySelector('#btn-start-ear-break')?.addEventListener('click', () => {
      audioEngine.stopAll();
      earBreakLeft = 60;
      render();
    });
    wrap.querySelector('#btn-dismiss-ear-break')?.addEventListener('click', () => {
      earRestVisible = false;
      earRestDismissed = true;
      earBreakLeft = 0;
      render();
    });
    wrap.querySelector('#btn-toggle-side')?.addEventListener('click', () => {
      sideOpen = !sideOpen;
      render();
    });
    wrap.querySelectorAll('[data-side-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sideTab = btn.dataset.sideTab;
        render();
      });
    });
    wrap.querySelector('#btn-reveal-ts')?.addEventListener('click', () => {
      tapescriptRevealed = true;
      render();
    });
    wrap.querySelector('#btn-clear-hl')?.addEventListener('click', () => {
      storage.clearActivityHighlights(activity.id);
      render();
      onToast?.('Cleared highlights for this activity');
    });

    // Audio deck bindings
    wrap.querySelector('#deck-play-btn')?.addEventListener('click', () => audioEngine.togglePlay());
    wrap.querySelector('#deck-back5')?.addEventListener('click', () => audioEngine.skip(-5));
    wrap.querySelector('#deck-fwd5')?.addEventListener('click', () => audioEngine.skip(5));
    wrap.querySelector('#deck-loop-btn')?.addEventListener('click', () => audioEngine.toggleLoopPoint());
    wrap.querySelector('#deck-rate-sel')?.addEventListener('change', (e) => {
      const rate = parseFloat(e.target.value);
      audioEngine.setRate(rate);
      storage.updatePrefs({ playbackRate: rate });
    });
    wrap.querySelector('#deck-scrubber')?.addEventListener('input', (e) => audioEngine.seek(parseFloat(e.target.value)));
    wrap.querySelector('#deck-volume')?.addEventListener('input', (e) => {
      const vol = parseFloat(e.target.value);
      audioEngine.setVolume(vol);
      storage.updatePrefs({ volume: vol });
    });
    wrap.querySelector('#deck-local-mp3')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      customAudioName = file.name;
      audioEngine.loadLocalFile(file);
      render();
      onToast?.(`Loaded local audio: ${file.name}`);
    });
    wrap.querySelector('#deck-tts-btn')?.addEventListener('click', () => {
      const st = audioEngine.getState();
      if (st.ttsActive) {
        audioEngine.toggleTtsPause();
      } else {
        const ok = audioEngine.speakTapescript(activity.tapescript || []);
        if (!ok) onToast?.('Speech synthesis is unavailable in this browser.');
      }
    });

    // Section tabs (Unit 7)
    wrap.querySelectorAll('[data-sec-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSectionIdx = Number(btn.dataset.secIdx);
        render();
      });
    });

    // Text inputs (update without re-render!)
    const allTextInputs = Array.from(wrap.querySelectorAll('[data-input-q]'));
    allTextInputs.forEach((inp, idx) => {
      inp.addEventListener('input', (e) => setAnswer(inp.dataset.inputQ, e.target.value));
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && allTextInputs[idx + 1]) {
          e.preventDefault();
          allTextInputs[idx + 1].focus();
        }
      });
    });

    // Tick-or-change
    wrap.querySelectorAll('[data-tick-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.tickQ;
        const next = answers[qId] === '✓' ? '' : '✓';
        setAnswer(qId, next);
        btn.classList.toggle('active', next === '✓');
        const txtInp = wrap.querySelector(`[data-tick-input-q="${qId}"]`);
        if (txtInp && next === '✓') txtInp.value = '';
      });
    });
    wrap.querySelectorAll('[data-tick-input-q]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const qId = inp.dataset.tickInputQ;
        setAnswer(qId, e.target.value);
        const tickBtn = wrap.querySelector(`[data-tick-q="${qId}"]`);
        if (tickBtn && e.target.value.trim()) tickBtn.classList.remove('active');
      });
    });

    // Single MCQ
    wrap.querySelectorAll('[data-mcq-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.mcqQ;
        const val = btn.dataset.mcqVal;
        setAnswer(qId, val);
        wrap.querySelectorAll(`[data-mcq-q="${qId}"]`).forEach((b) => {
          b.classList.toggle('selected', b.dataset.mcqVal === val);
        });
      });
    });

    // Multi MCQ
    wrap.querySelectorAll('[data-mcqm-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.mcqmQ;
        const val = btn.dataset.mcqmVal;
        const cur = Array.isArray(answers[qId]) ? [...answers[qId]] : [];
        const i = cur.indexOf(val);
        if (i === -1) cur.push(val); else cur.splice(i, 1);
        setAnswer(qId, cur);
        btn.classList.toggle('selected', cur.includes(val));
        const keyEl = btn.querySelector('.mcq-opt-key');
        if (keyEl) keyEl.textContent = cur.includes(val) ? '✓' : (btn.dataset.idleBadge || '☐');
      });
    });

    // Choice pills
    wrap.querySelectorAll('[data-pill-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.pillQ;
        const val = btn.dataset.pillVal;
        setAnswer(qId, val);
        wrap.querySelectorAll(`[data-pill-q="${qId}"]`).forEach((b) => {
          b.classList.toggle('selected', b.dataset.pillVal === val);
        });
      });
    });

    // Flag buttons
    wrap.querySelectorAll('[data-flag-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.flagQ;
        flags[qId] = !flags[qId];
        storage.saveDraft(activity.id, { answers, flags });
        btn.classList.toggle('flagged', flags[qId]);
        btn.closest('.q-item')?.classList.toggle('is-flagged', flags[qId]);
        syncPaletteUi();
      });
    });

    // Bottom palette jump
    wrap.querySelectorAll('[data-pal-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.palQ;
        let anchor = wrap.querySelector(`[data-q-anchor="${qId}"]`);
        // If Unit 7 section hides this question, switch section first
        if (!anchor && Array.isArray(activity.sections)) {
          const foundSec = activity.sections.findIndex((sec) =>
            extractActivityQuestions({ blocks: sec.blocks }).some((q) => q.id === qId)
          );
          if (foundSec !== -1 && foundSec !== activeSectionIdx) {
            activeSectionIdx = foundSec;
            render();
            anchor = wrap.querySelector(`[data-q-anchor="${qId}"]`);
          }
        }
        if (anchor) {
          anchor.scrollIntoView({ behavior: 'smooth', block: 'center' });
          const inp = anchor.querySelector('input');
          if (inp) inp.focus({ preventScroll: true });
        }
      });
    });

    // Submit & Check
    wrap.querySelector('#btn-submit-check')?.addEventListener('click', () => {
      gradedResult = gradeActivity(activity, answers);
      tapescriptRevealed = true;
      timerRunning = false;
      audioEngine.setExamLock(false); // unlock audio after grading so user can replay mistakes!
      const savedAtt = storage.saveAttempt(activity.id, {
        ...gradedResult,
        answers,
        elapsedSeconds: elapsedSec,
        mistakeTags: Object.fromEntries(
          gradedResult.items.filter((i) => !i.isCorrect).map((i) => [i.questionId, i.suggestedCategory || 'PR'])
        ),
      });
      // Clear draft on submit so re-opening this activity later gives clean empty fields for honest re-practice
      storage.clearDraft(activity.id);
      render();
      const beatBest = savedAtt.attemptCount > 1 && gradedResult.score >= savedAtt.bestScore;
      onToast?.(beatBest
        ? `🎉 New Best: ${gradedResult.score}/${gradedResult.total} (${gradedResult.percent}%) · Est. Band ${gradedResult.band.toFixed(1)}`
        : `Scored ${gradedResult.score}/${gradedResult.total} (${gradedResult.percent}%) · Best saved: ${savedAtt.bestScore}/${savedAtt.bestTotal}`);
      setTimeout(() => {
        wrap.querySelector('#analysis-studio-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    });

    wrap.querySelector('#btn-scroll-analysis')?.addEventListener('click', () => {
      wrap.querySelector('#analysis-studio-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    wrap.querySelector('#btn-open-ts-review')?.addEventListener('click', () => {
      sideOpen = true;
      sideTab = 'tapescript';
      tapescriptRevealed = true;
      render();
    });

    wrap.querySelector('#btn-retry-act')?.addEventListener('click', () => {
      answers = {};
      flags = {};
      gradedResult = null;
      elapsedSec = 0;
      timerRunning = true;
      storage.clearDraft(activity.id);
      audioEngine.setExamLock(mode === 'exam');
      audioEngine.seek(0);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    wrap.querySelector('#btn-prev-act')?.addEventListener('click', () => {
      if (prevAct) onNavigate(`activity/${unit.id}/${prevAct.id}`);
    });
    wrap.querySelector('#btn-next-act')?.addEventListener('click', () => {
      if (nextAct) onNavigate(`activity/${unit.id}/${nextAct.id}`);
    });

    // Mistake tag dropdown updates
    wrap.querySelectorAll('[data-mistake-tag]').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        storage.updateMistakeTag(activity.id, sel.dataset.mistakeTag, e.target.value);
        onToast?.('Updated mistake diagnosis tag');
      });
    });

    // Log wrong answer -> prefill Keyword Table
    wrap.querySelectorAll('[data-log-wrong-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pendingKwDraft = {
          questionWord: `Q${gradedResult?.items.find((i) => i.questionId === btn.dataset.logWrongQ)?.num || ''}`,
          heardWord: btn.dataset.userAns || '',
          audioPhrase: btn.dataset.realAns || '',
          meaning: '',
          category: 'Distractor',
        };
        render();
        wrap.querySelector('#analysis-kw-box')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    // Keyword Table forms (both side panel and analysis studio)
    wrap.querySelectorAll('[data-kw-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        storage.addKeyword({
          activityId: activity.id,
          unitId: unit.id,
          activityLabel: actLabel,
          questionWord: fd.get('questionWord'),
          heardWord: fd.get('heardWord'),
          audioPhrase: fd.get('audioPhrase'),
          meaning: fd.get('meaning'),
          category: fd.get('category'),
        });
        pendingKwDraft = { questionWord: '', heardWord: '', audioPhrase: '', meaning: '', category: 'Synonym' };
        onToast?.('Saved to Keyword Table (Mashq Daftari)!');
        render();
      });
    });

    wrap.querySelectorAll('[data-seed-kw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const v = (activity.keyVocabulary || [])[Number(btn.dataset.seedKw)];
        if (!v) return;
        storage.addKeyword({
          activityId: activity.id,
          unitId: unit.id,
          activityLabel: actLabel,
          questionWord: v.questionWord,
          heardWord: '',
          audioPhrase: v.audioPhrase,
          meaning: v.note || '',
          category: v.category || 'Synonym',
        });
        onToast?.(`Added "${v.questionWord}" to Keyword Table!`);
        render();
      });
    });

    wrap.querySelectorAll('[data-del-act-kw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        storage.deleteKeyword(btn.dataset.delActKw);
        render();
      });
    });

    wrap.querySelectorAll('[data-open-notebook]').forEach((btn) => {
      btn.addEventListener('click', () => onNavigate('notebook'));
    });
  }

  // Mount Highlighter with 1-click "+ Keyword" bridge
  highlighter.mount({
    activityId: activity.id,
    onSendToKeyword: ({ text, scope }) => {
      if (scope === 'tapescript') {
        pendingKwDraft.audioPhrase = text;
      } else {
        pendingKwDraft.questionWord = text;
      }
      sideOpen = true;
      sideTab = 'keywords';
      render();
      onToast?.(`Captured "${text.slice(0, 32)}" → ready in Keyword Table!`);
    },
  });

  render();

  return {
    el: wrap,
    destroy() {
      clearInterval(timerId);
      cancelAnimationFrame(rafId);
      unsubAudio();
      audioEngine.stopAll();
      highlighter.unmount();
      document.body.classList.remove('zen-focus');
    },
  };
}
