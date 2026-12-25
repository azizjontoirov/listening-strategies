/**
 * Highlighter & Selection Popover Engine (Zero window.prompt!)
 * - Pure inline <mark> wrapping (never shifts or resizes text)
 * - Floating selection toolbar: 3 colors + inline Note + 1-click "+ Keyword"
 * - Clicking any existing <mark> opens a sleek floating Mark Inspector popover
 *   with 1-click color swap, inline note save, "+ Keyword", and 1-click Remove!
 */

import { storage } from '../services/storage.js?v=20';

class HighlighterManager {
  constructor() {
    this.popover = null;
    this.markPopover = null;
    this.currentActivityId = null;
    this.onSendToKeyword = null;
    this.activeRange = null;
    this.activeScope = 'questions';
    this.activeText = '';
    this.activeMark = null;
    this._boundSelection = this._handleSelection.bind(this);
    this._boundDocClick = this._handleDocClick.bind(this);
    this._selTimer = null;
  }

  mount({ activityId, onSendToKeyword }) {
    this.unmount();
    this.currentActivityId = activityId;
    this.onSendToKeyword = onSendToKeyword;
    this._ensurePopovers();
    document.addEventListener('mouseup', this._boundSelection);
    document.addEventListener('touchend', this._boundSelection);
    document.addEventListener('mousedown', this._boundDocClick);
  }

  unmount() {
    document.removeEventListener('mouseup', this._boundSelection);
    document.removeEventListener('touchend', this._boundSelection);
    document.removeEventListener('mousedown', this._boundDocClick);
    this.hideAllPopovers();
  }

  _ensurePopovers() {
    if (!this.popover) {
      const el = document.createElement('div');
      el.className = 'hl-popover hidden';
      el.setAttribute('role', 'toolbar');
      el.innerHTML = `
        <div class="hl-row-main">
          <button type="button" class="hl-dot hl-dot-yellow" data-hl-color="yellow" title="Highlight Yellow (Keyword)"></button>
          <button type="button" class="hl-dot hl-dot-coral" data-hl-color="coral" title="Highlight Coral (Distractor / Trap)"></button>
          <button type="button" class="hl-dot hl-dot-mint" data-hl-color="mint" title="Highlight Mint (Answer Clue)"></button>
          <span class="hl-divider"></span>
          <button type="button" class="hl-action-btn" data-hl-action="toggle-note" title="Highlight with Note">Note</button>
          <button type="button" class="hl-action-btn hl-action-kw" data-hl-action="keyword" title="Save to Keyword Table">+ Keyword</button>
        </div>
        <div class="hl-note-row hidden" data-hl-note-row>
          <input type="text" class="hl-note-input" data-hl-note-input placeholder="Type short note & press Enter…" />
          <button type="button" class="hl-action-btn hl-action-kw" data-hl-action="save-note">Save</button>
        </div>
      `;
      el.addEventListener('mousedown', (e) => {
        if (!e.target.closest('input')) e.preventDefault();
      });
      el.addEventListener('click', (e) => {
        const colorBtn = e.target.closest('[data-hl-color]');
        if (colorBtn) {
          this._applyHighlight(colorBtn.dataset.hlColor, '');
          return;
        }
        const actionBtn = e.target.closest('[data-hl-action]');
        if (!actionBtn) return;
        const action = actionBtn.dataset.hlAction;
        if (action === 'toggle-note') {
          const row = el.querySelector('[data-hl-note-row]');
          const inp = el.querySelector('[data-hl-note-input]');
          row.classList.toggle('hidden');
          if (!row.classList.contains('hidden')) {
            inp.value = '';
            setTimeout(() => inp.focus(), 10);
          }
        } else if (action === 'save-note') {
          const note = el.querySelector('[data-hl-note-input]')?.value.trim() || '';
          this._applyHighlight(storage.getPrefs().activeHighlightColor || 'yellow', note);
        } else if (action === 'keyword') {
          const text = this.activeText;
          const scope = this.activeScope;
          this._applyHighlight('mint', '');
          if (this.onSendToKeyword) {
            this.onSendToKeyword({ text, scope });
          }
        }
      });
      el.querySelector('[data-hl-note-input]')?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const note = e.target.value.trim();
          this._applyHighlight(storage.getPrefs().activeHighlightColor || 'yellow', note);
        } else if (e.key === 'Escape') {
          this.hideAllPopovers();
        }
      });
      document.body.appendChild(el);
      this.popover = el;
    }

    if (!this.markPopover) {
      const mp = document.createElement('div');
      mp.className = 'hl-popover hl-mark-popover hidden';
      mp.setAttribute('role', 'dialog');
      mp.innerHTML = `
        <div class="hl-row-main">
          <button type="button" class="hl-dot hl-dot-yellow" data-mk-color="yellow" title="Switch to Yellow"></button>
          <button type="button" class="hl-dot hl-dot-coral" data-mk-color="coral" title="Switch to Coral"></button>
          <button type="button" class="hl-dot hl-dot-mint" data-mk-color="mint" title="Switch to Mint"></button>
          <span class="hl-divider"></span>
          <button type="button" class="hl-action-btn hl-action-kw" data-mk-action="keyword">+ Keyword</button>
          <button type="button" class="hl-action-btn hl-action-del" data-mk-action="remove" title="Remove highlight in 1 click">✕ Remove</button>
        </div>
        <div class="hl-note-row">
          <input type="text" class="hl-note-input" data-mk-note-input placeholder="Add or edit note…" />
          <button type="button" class="hl-action-btn" data-mk-action="save-note">Save</button>
        </div>
      `;
      mp.addEventListener('click', (e) => {
        const colorBtn = e.target.closest('[data-mk-color]');
        if (colorBtn && this.activeMark) {
          const col = colorBtn.dataset.mkColor;
          this.activeMark.classList.remove('ls-mark-yellow', 'ls-mark-coral', 'ls-mark-mint');
          this.activeMark.classList.add(`ls-mark-${col}`);
          this.hideAllPopovers();
          return;
        }
        const actBtn = e.target.closest('[data-mk-action]');
        if (!actBtn || !this.activeMark) return;
        const action = actBtn.dataset.mkAction;
        const hlId = this.activeMark.dataset.hlId;

        if (action === 'remove') {
          const mark = this.activeMark;
          const parent = mark.parentNode;
          if (parent) {
            while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
            parent.removeChild(mark);
            parent.normalize();
          }
          if (hlId && this.currentActivityId) {
            storage.removeHighlight(this.currentActivityId, hlId);
          }
          this.hideAllPopovers();
        } else if (action === 'save-note') {
          const note = mp.querySelector('[data-mk-note-input]')?.value.trim() || '';
          this.activeMark.dataset.hlNote = note;
          this.activeMark.classList.toggle('has-note', Boolean(note));
          this.activeMark.title = note ? `Note: ${note} (click to edit or remove)` : 'Click to edit or remove highlight';
          if (hlId && this.currentActivityId) {
            storage.updateHighlightNote(this.currentActivityId, hlId, note);
          }
          this.hideAllPopovers();
        } else if (action === 'keyword') {
          const text = this.activeMark.textContent.trim();
          const scope = this.activeMark.closest('[data-highlight-scope]')?.dataset.highlightScope || 'questions';
          this.hideAllPopovers();
          if (this.onSendToKeyword && text) {
            this.onSendToKeyword({ text, scope });
          }
        }
      });
      mp.querySelector('[data-mk-note-input]')?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && this.activeMark) {
          e.preventDefault();
          mp.querySelector('[data-mk-action="save-note"]')?.click();
        } else if (e.key === 'Escape') {
          this.hideAllPopovers();
        }
      });
      document.body.appendChild(mp);
      this.markPopover = mp;
    }
  }

  _handleDocClick(e) {
    if (this.popover?.contains(e.target) || this.markPopover?.contains(e.target)) return;
    const mark = e.target.closest('mark.ls-mark');
    if (mark && this.currentActivityId) {
      e.stopPropagation();
      this._openMarkPopover(mark);
      return;
    }
    this.hideAllPopovers();
  }

  _openMarkPopover(mark) {
    this.hidePopover();
    this.activeMark = mark;
    const mp = this.markPopover;
    if (!mp) return;
    const inp = mp.querySelector('[data-mk-note-input]');
    if (inp) inp.value = mark.dataset.hlNote || '';
    mp.classList.remove('hidden');
    const rect = mark.getBoundingClientRect();
    const popRect = mp.getBoundingClientRect();
    const top = Math.max(12, rect.top + window.scrollY - popRect.height - 10);
    const left = Math.max(
      12,
      Math.min(window.innerWidth - popRect.width - 12, rect.left + window.scrollX + rect.width / 2 - popRect.width / 2)
    );
    mp.style.top = `${top}px`;
    mp.style.left = `${left}px`;
  }

  _handleSelection() {
    clearTimeout(this._selTimer);
    this._selTimer = setTimeout(() => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) {
        this.hidePopover();
        return;
      }
      const text = sel.toString().trim();
      if (text.length < 2 || text.length > 260) {
        this.hidePopover();
        return;
      }
      const range = sel.getRangeAt(0);
      const container = range.commonAncestorContainer.nodeType === 1
        ? range.commonAncestorContainer
        : range.commonAncestorContainer.parentElement;
      if (!container) return;
      // Never highlight inside controls, toolbar hint bar, or already-marked spans
      if (container.closest('input, textarea, select, button, .hl-hint-bar, .hl-popover, mark.ls-mark')) {
        this.hidePopover();
        return;
      }
      const scopeEl = container.closest('[data-highlight-scope]');
      if (!scopeEl) {
        this.hidePopover();
        return;
      }
      this.activeRange = range.cloneRange();
      this.activeScope = scopeEl.dataset.highlightScope || 'questions';
      this.activeText = text;
      this.hideMarkPopover();
      this._positionPopover(range);
    }, 30);
  }

  _positionPopover(range) {
    if (!this.popover) return;
    this.popover.querySelector('[data-hl-note-row]')?.classList.add('hidden');
    const rect = range.getBoundingClientRect();
    if (!rect.width && !rect.height) return;
    this.popover.classList.remove('hidden');
    const popRect = this.popover.getBoundingClientRect();
    const top = Math.max(12, rect.top + window.scrollY - popRect.height - 10);
    const left = Math.max(
      12,
      Math.min(window.innerWidth - popRect.width - 12, rect.left + window.scrollX + rect.width / 2 - popRect.width / 2)
    );
    this.popover.style.top = `${top}px`;
    this.popover.style.left = `${left}px`;
  }

  _createMarkEl(saved, color, note) {
    const mark = document.createElement('mark');
    mark.className = `ls-mark ls-mark-${color}${note ? ' has-note' : ''}`;
    mark.dataset.hlId = saved.id;
    mark.dataset.hlNote = note;
    mark.title = note ? `Note: ${note} (click to edit or remove)` : 'Click to edit or remove highlight';
    return mark;
  }

  _applyHighlight(color, note) {
    if (!this.activeRange || !this.currentActivityId) return;
    const saved = storage.addHighlight(this.currentActivityId, {
      scope: this.activeScope,
      text: this.activeText,
      color,
      note,
    });
    const mark = this._createMarkEl(saved, color, note);
    try {
      // Only surround cleanly if start & end are inside the same element so we never split flex/block wrappers
      if (this.activeRange.startContainer === this.activeRange.endContainer) {
        this.activeRange.surroundContents(mark);
      } else {
        this._wrapRangeTextNodes(this.activeRange, saved, color, note);
      }
    } catch {
      this._wrapRangeTextNodes(this.activeRange, saved, color, note);
    }
    window.getSelection()?.removeAllRanges();
    this.hideAllPopovers();
  }

  _wrapRangeTextNodes(range, saved, color, note) {
    const root = range.commonAncestorContainer.nodeType === 1
      ? range.commonAncestorContainer
      : range.commonAncestorContainer.parentElement;
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (n.parentElement?.closest('input, textarea, select, button, mark, script, style')) return NodeFilter.FILTER_REJECT;
        return range.intersectsNode(n) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });
    const nodes = [];
    let cur;
    while ((cur = walker.nextNode())) nodes.push(cur);
    nodes.forEach((txtNode) => {
      const start = txtNode === range.startContainer ? range.startOffset : 0;
      const end = txtNode === range.endContainer ? range.endOffset : txtNode.nodeValue.length;
      if (end <= start) return;
      const sub = document.createRange();
      sub.setStart(txtNode, start);
      sub.setEnd(txtNode, end);
      try {
        sub.surroundContents(this._createMarkEl(saved, color, note));
      } catch { /* ignore */ }
    });
  }

  restoreHighlights(rootEl, activityId) {
    const saved = storage.getHighlights(activityId);
    if (!saved.length || !rootEl) return;
    for (const hl of saved) {
      const scopeEl = rootEl.querySelector(`[data-highlight-scope="${hl.scope}"]`) || rootEl;
      this._wrapFirstMatch(scopeEl, hl);
    }
  }

  _wrapFirstMatch(root, hl) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (node.parentElement?.closest('mark, input, textarea, select, button, script, style, .hl-hint-bar')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let node;
    while ((node = walker.nextNode())) {
      const idx = node.nodeValue.indexOf(hl.text);
      if (idx !== -1) {
        const range = document.createRange();
        range.setStart(node, idx);
        range.setEnd(node, idx + hl.text.length);
        try {
          range.surroundContents(this._createMarkEl(hl, hl.color, hl.note || ''));
        } catch { /* ignore */ }
        return;
      }
    }
  }

  hidePopover() {
    if (this.popover) this.popover.classList.add('hidden');
    this.activeRange = null;
  }

  hideMarkPopover() {
    if (this.markPopover) this.markPopover.classList.add('hidden');
    this.activeMark = null;
  }

  hideAllPopovers() {
    this.hidePopover();
    this.hideMarkPopover();
  }
}

export const highlighter = new HighlighterManager();
