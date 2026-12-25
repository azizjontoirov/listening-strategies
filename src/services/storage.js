/**
 * Storage Repository — Per-Account Isolated Persistence + Daily Wellness & Goal Tracking.
 * Uses LocalStorageDriver now; swap driver with Supabase/Firebase later without touching UI code.
 */

import { authService } from './authService.js?v=20';
import { getSupabase, isSupabaseConfigured } from './supabaseConfig.js?v=11';

const BASE_PREFIX = 'ls_acoustic_v1_';

class LocalStorageDriver {
  _scopePrefix() {
    const uid = authService.getCurrentUserId();
    return uid ? `${BASE_PREFIX}acct_${uid}_` : `${BASE_PREFIX}guest_`;
  }

  get(key, fallback, globalScope = false) {
    try {
      const prefix = globalScope ? BASE_PREFIX : this._scopePrefix();
      const raw = window.localStorage.getItem(prefix + key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  set(key, value, globalScope = false) {
    try {
      const prefix = globalScope ? BASE_PREFIX : this._scopePrefix();
      window.localStorage.setItem(prefix + key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  remove(key, globalScope = false) {
    try {
      const prefix = globalScope ? BASE_PREFIX : this._scopePrefix();
      window.localStorage.removeItem(prefix + key);
    } catch { /* ignore */ }
  }
}

const DEFAULT_PREFS = {
  mode: 'studio',           // 'studio' | 'exam'
  contrast: 'standard',     // 'standard' | 'black-yellow' | 'yellow-black'
  theme: 'light',           // 'light' | 'eyecare' (warm low-fatigue dark studio)
  fontSize: '100',          // '85' | '95' | '100' | '110' | '120' | '130' | '145'
  playbackRate: 1.0,
  volume: 0.9,
  activeHighlightColor: 'yellow',
  dailyGoal: 2,             // Bite-sized anti-fatigue daily target (2 sessions/day)
  earRestMinutes: 20,       // Gentle break reminder after 20 min of active listening
};

class StorageRepository {
  constructor(driver = new LocalStorageDriver()) {
    this.driver = driver;
    this._listeners = new Set();
    this._syncTimer = null;
  }

  subscribe(fn) {
    this._listeners.add(fn);
    return () => this._listeners.delete(fn);
  }

  _emit(topic) {
    for (const fn of this._listeners) {
      try { fn(topic); } catch { /* noop */ }
    }
    if (['attempts', 'keywords', 'highlights', 'scratchpad'].includes(topic)) {
      this._scheduleCloudPush();
    }
  }

  _scheduleCloudPush() {
    if (!isSupabaseConfigured()) return;
    const uid = authService.getCurrentUserId();
    if (!uid) return;
    clearTimeout(this._syncTimer);
    this._syncTimer = setTimeout(() => this.pushToCloud(), 900);
  }

  async pullFromCloud() {
    if (!isSupabaseConfigured()) return false;
    const uid = authService.getCurrentUserId();
    if (!uid) return false;
    const sb = await getSupabase();
    if (!sb) return false;
    const { data, error } = await sb.from('user_state').select('*').eq('user_id', uid).maybeSingle();
    if (error || !data) return false;
    if (data.attempts && typeof data.attempts === 'object') this.driver.set('attempts', data.attempts);
    if (Array.isArray(data.keywords)) this.driver.set('keywords', data.keywords);
    if (data.highlights && typeof data.highlights === 'object') this.driver.set('highlights', data.highlights);
    if (Array.isArray(data.study_days)) this.driver.set('study_days', data.study_days);
    if (data.daily_sessions && typeof data.daily_sessions === 'object') this.driver.set('daily_sessions', data.daily_sessions);
    if (data.scratchpads && typeof data.scratchpads === 'object') this.driver.set('scratchpads', data.scratchpads);
    return true;
  }

  async pushToCloud() {
    if (!isSupabaseConfigured()) return false;
    const uid = authService.getCurrentUserId();
    if (!uid) return false;
    const sb = await getSupabase();
    if (!sb) return false;
    await sb.from('user_state').upsert({
      user_id: uid,
      attempts: this.driver.get('attempts', {}),
      keywords: this.driver.get('keywords', []),
      highlights: this.driver.get('highlights', {}),
      study_days: this.driver.get('study_days', []),
      daily_sessions: this.driver.get('daily_sessions', {}),
      scratchpads: this.driver.get('scratchpads', {}),
      updated_at: new Date().toISOString(),
    });
    return true;
  }

  // ---- Preferences ----
  getPrefs() {
    return { ...DEFAULT_PREFS, ...this.driver.get('prefs', {}, true) };
  }

  updatePrefs(partial) {
    const next = { ...this.getPrefs(), ...partial };
    this.driver.set('prefs', next, true);
    this._emit('prefs');
    return next;
  }

  // ---- Drafts ----
  getDraft(activityId) {
    const all = this.driver.get('drafts', {});
    return all[activityId] || { answers: {}, flags: {}, updatedAt: null };
  }

  saveDraft(activityId, draft) {
    const all = this.driver.get('drafts', {});
    all[activityId] = { ...draft, updatedAt: Date.now() };
    this.driver.set('drafts', all);
  }

  clearDraft(activityId) {
    const all = this.driver.get('drafts', {});
    delete all[activityId];
    this.driver.set('drafts', all);
  }

  // ---- Dictation / Note-Taking Scratchpad (per activity) ----
  getScratchpad(activityId) {
    const all = this.driver.get('scratchpads', {});
    return all[activityId] || '';
  }

  saveScratchpad(activityId, text) {
    const all = this.driver.get('scratchpads', {});
    all[activityId] = String(text ?? '');
    this.driver.set('scratchpads', all);
    this._emit('scratchpad');
  }

  // ---- Completed Attempts & Progress ----
  getAllAttempts() {
    return this.driver.get('attempts', {});
  }

  getAttempt(activityId) {
    return this.getAllAttempts()[activityId] || null;
  }

  saveAttempt(activityId, attemptData) {
    const all = this.getAllAttempts();
    const prev = all[activityId];
    const prevBest = prev ? (prev.bestScore || 0) : -1;
    const improved = attemptData.score >= prevBest;
    const bestScore = prev ? Math.max(prevBest, attemptData.score) : attemptData.score;
    const bestTotal = attemptData.total;
    const bestPercent = bestTotal > 0 ? Math.round((bestScore / bestTotal) * 100) : 0;
    const bestBand = prev ? Math.max(prev.bestBand || prev.band || 0, attemptData.band || 0) : (attemptData.band || 0);
    const attemptCount = (prev?.attemptCount || 0) + 1;
    all[activityId] = {
      ...attemptData,
      score: attemptData.score,
      bestScore,
      bestTotal,
      bestPercent,
      bestBand,
      percent: improved ? attemptData.percent : (prev?.bestPercent ?? prev?.percent ?? attemptData.percent),
      band: improved ? attemptData.band : bestBand,
      attemptCount,
      completedAt: Date.now(),
    };
    this.driver.set('attempts', all);
    this._recordStudyDay();
    this._incrementTodaySessions(activityId);
    this._emit('attempts');
    return all[activityId];
  }

  updateMistakeTag(activityId, questionId, tag) {
    const all = this.getAllAttempts();
    if (!all[activityId]) return;
    all[activityId].mistakeTags = {
      ...(all[activityId].mistakeTags || {}),
      [questionId]: tag,
    };
    this.driver.set('attempts', all);
    this._emit('attempts');
  }

  // ---- Daily Goal & Anti-Fatigue Listening Tracker ----
  _todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  _incrementTodaySessions(activityId) {
    const today = this._todayKey();
    const log = this.driver.get('daily_sessions', {});
    const set = new Set(log[today] || []);
    set.add(activityId);
    log[today] = Array.from(set);
    this.driver.set('daily_sessions', log);
  }

  getTodayProgress() {
    const today = this._todayKey();
    const log = this.driver.get('daily_sessions', {});
    const doneToday = (log[today] || []).length;
    const goal = this.getPrefs().dailyGoal || 2;
    return { doneToday, goal, pct: Math.min(100, Math.round((doneToday / goal) * 100)) };
  }

  addListeningSeconds(seconds) {
    const today = this._todayKey();
    const log = this.driver.get('listen_seconds', {});
    log[today] = (log[today] || 0) + seconds;
    this.driver.set('listen_seconds', log);
    return log[today];
  }

  getTodayListeningMinutes() {
    const today = this._todayKey();
    const log = this.driver.get('listen_seconds', {});
    return Math.floor((log[today] || 0) / 60);
  }

  // ---- Study Streak ----
  _recordStudyDay() {
    const today = this._todayKey();
    const days = new Set(this.driver.get('study_days', []));
    days.add(today);
    this.driver.set('study_days', Array.from(days).sort());
  }

  getStudyStreak() {
    const days = this.driver.get('study_days', []);
    if (!days.length) return { current: 0, totalDays: 0 };
    const set = new Set(days);
    let current = 0;
    const d = new Date();
    if (!set.has(d.toISOString().slice(0, 10))) {
      d.setDate(d.getDate() - 1);
    }
    while (set.has(d.toISOString().slice(0, 10))) {
      current++;
      d.setDate(d.getDate() - 1);
    }
    return { current, totalDays: days.length };
  }

  // ---- Keyword & Paraphrase Table (Mashq Daftari) ----
  getAllKeywords() {
    return this.driver.get('keywords', []);
  }

  getActivityKeywords(activityId) {
    return this.getAllKeywords().filter((k) => k.activityId === activityId);
  }

  addKeyword(entry) {
    const all = this.getAllKeywords();
    const item = {
      id: 'kw_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      activityId: entry.activityId || 'general',
      unitId: entry.unitId || 'general',
      activityLabel: entry.activityLabel || '',
      questionWord: (entry.questionWord || '').trim(),
      heardWord: (entry.heardWord || '').trim(),
      audioPhrase: (entry.audioPhrase || '').trim(),
      meaning: (entry.meaning || '').trim(),
      category: entry.category || 'Synonym',
      createdAt: Date.now(),
    };
    all.unshift(item);
    this.driver.set('keywords', all);
    this._emit('keywords');
    return item;
  }

  updateKeyword(id, patch) {
    const all = this.getAllKeywords();
    const idx = all.findIndex((k) => k.id === id);
    if (idx === -1) return null;
    all[idx] = { ...all[idx], ...patch, updatedAt: Date.now() };
    this.driver.set('keywords', all);
    this._emit('keywords');
    return all[idx];
  }

  deleteKeyword(id) {
    const all = this.getAllKeywords().filter((k) => k.id !== id);
    this.driver.set('keywords', all);
    this._emit('keywords');
  }

  // ---- Highlights & Notes ----
  getHighlights(activityId) {
    const all = this.driver.get('highlights', {});
    return all[activityId] || [];
  }

  addHighlight(activityId, hl) {
    const all = this.driver.get('highlights', {});
    const list = all[activityId] || [];
    const item = {
      id: 'hl_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      scope: hl.scope || 'questions',
      text: hl.text,
      color: hl.color || 'yellow',
      note: hl.note || '',
      createdAt: Date.now(),
    };
    list.push(item);
    all[activityId] = list;
    this.driver.set('highlights', all);
    this._emit('highlights');
    return item;
  }

  updateHighlightNote(activityId, hlId, note) {
    const all = this.driver.get('highlights', {});
    const list = all[activityId] || [];
    const target = list.find((h) => h.id === hlId);
    if (target) {
      target.note = note;
      all[activityId] = list;
      this.driver.set('highlights', all);
      this._emit('highlights');
    }
  }

  removeHighlight(activityId, hlId) {
    const all = this.driver.get('highlights', {});
    all[activityId] = (all[activityId] || []).filter((h) => h.id !== hlId);
    this.driver.set('highlights', all);
    this._emit('highlights');
  }

  clearActivityHighlights(activityId) {
    const all = this.driver.get('highlights', {});
    all[activityId] = [];
    this.driver.set('highlights', all);
    this._emit('highlights');
  }

  // ---- Full Backup / Restore ----
  exportFullBackup() {
    return {
      schemaVersion: 2,
      exportedAt: new Date().toISOString(),
      account: authService.getCurrentUser()?.identifier || 'guest',
      prefs: this.getPrefs(),
      attempts: this.getAllAttempts(),
      keywords: this.getAllKeywords(),
      highlights: this.driver.get('highlights', {}),
      studyDays: this.driver.get('study_days', []),
      dailySessions: this.driver.get('daily_sessions', {}),
    };
  }

  importFullBackup(payload) {
    if (!payload || typeof payload !== 'object') throw new Error('Invalid backup file');
    if (payload.prefs) this.driver.set('prefs', payload.prefs, true);
    if (payload.attempts) this.driver.set('attempts', payload.attempts);
    if (Array.isArray(payload.keywords)) this.driver.set('keywords', payload.keywords);
    if (payload.highlights) this.driver.set('highlights', payload.highlights);
    if (Array.isArray(payload.studyDays)) this.driver.set('study_days', payload.studyDays);
    if (payload.dailySessions) this.driver.set('daily_sessions', payload.dailySessions);
    this._emit('backup_imported');
  }
}

export const storage = new StorageRepository();
