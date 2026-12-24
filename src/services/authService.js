/**
 * Personal Accounts, Subscription State & Pro License Key Service
 *
 * Dual-Mode Architecture:
 * - CLOUD MODE (when SUPABASE_CONFIG.URL & ANON_KEY are set):
 *   Uses real Supabase Auth, server-verified RLS profiles, single-use Postgres pro_keys,
 *   live remote user analytics, and 1-click remote Pro grant/revoke from #admin!
 * - LOCAL FALLBACK MODE (when Supabase is not yet configured):
 *   Works locally via LocalStorage + Web Crypto SHA-256.
 */

import { getSupabase, isSupabaseConfigured } from './supabaseConfig.js?v=11';

const AUTH_PREFIX = 'ls_auth_v1_';
const KEY_SALT = 'LS-ACOUSTIC-LAB-2026-V1';
const DEFAULT_ADMIN_PIN = '195520111955';

export const PLANS = {
  FREE: 'free',
  PRO_MONTHLY: 'pro_monthly',
  PRO_QUARTERLY: 'pro_quarterly',
  PRO_LIFETIME: 'pro_lifetime',
};

export const DEFAULT_PRICING = {
  monthlyUzs: 29000,
  quarterlyUzs: 69000,
  lifetimeUzs: 149000,
  promoCode: '',
  promoPercent: 0,
  promoLabel: '',
  freeAccessAll: false,
  openBetaEnabled: true,
  openBetaUntil: '',
  openBetaBanner: '🎉 Ochilish aksiyasi (Open Beta): 1 oy davomida ro‘yxatdan o‘tgan barcha o‘quvchilar uchun hamma 125 ta Pro mashq BEPUL!',
};

export function formatUzs(amount) {
  const n = Math.max(0, Math.round(Number(amount) || 0));
  if (n === 0) return 'Bepul';
  return `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so‘m`;
}

export const PLAN_CATALOG = [
  {
    id: PLANS.PRO_MONTHLY,
    name: 'Pro Monthly',
    uzName: '1 Oylik Pro',
    durationDays: 30,
    priceUzs: '29 000 so‘m',
    priceUsd: '$2.5 / mo',
    badge: 'Start Fast',
    perks: [
      'Unlock all 125 exercises across Units 1–7',
      'All 125 HD MP3 tracks + 4 Full IELTS Mock Tests',
      'Unlimited Keyword Notebook + CSV & Print Export',
      'Cloud sync across phone & laptop + Focus Mode',
    ],
  },
  {
    id: PLANS.PRO_QUARTERLY,
    name: 'Pro 3 Months',
    uzName: '3 Oylik Pro (IELTS Prep)',
    durationDays: 90,
    priceUzs: '69 000 so‘m',
    priceUsd: '$5.5 / 3 mo',
    badge: 'Most Popular',
    popular: true,
    perks: [
      'Everything in Pro Monthly for 90 full days',
      'Ideal timeline to complete all 7 Units + 4 Mocks',
      'Priority support & automatic cloud progress sync',
      'Save 21% compared to monthly billing',
    ],
  },
  {
    id: PLANS.PRO_LIFETIME,
    name: 'Pro Lifetime',
    uzName: 'Umrbod Pro',
    durationDays: 36500,
    priceUzs: '149 000 so‘m',
    priceUsd: '$12 once',
    badge: 'Best Value',
    perks: [
      'Permanent access to all 7 Units & future updates',
      'No recurring renewals — pay once, study forever',
      'All Mock Tests, Transcripts & Notebook exports',
    ],
  },
];

function readStore(key, fallback) {
  try {
    const raw = window.localStorage.getItem(AUTH_PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, val) {
  try {
    window.localStorage.setItem(AUTH_PREFIX + key, JSON.stringify(val));
  } catch { /* ignore */ }
}

function toAuthEmail(identifier) {
  const clean = String(identifier || '').trim().toLowerCase();
  if (clean.includes('@') && !clean.startsWith('@')) return clean;
  const safe = clean.replace(/^@/, '').replace(/[^a-z0-9._+-]/g, '');
  return `${safe || 'student'}@ls-studio.uz`;
}

async function hashPassword(plain, salt) {
  const data = new TextEncoder().encode(`${salt}::${plain}::${KEY_SALT}`);
  if (window.crypto?.subtle) {
    const buf = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 2166136261;
  for (let i = 0; i < data.length; i++) {
    h ^= data[i];
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function computeKeySignature(tierCode, serial) {
  const input = `${tierCode}-${serial}-${KEY_SALT}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193);
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b);
  }
  const combined = ((h1 >>> 0).toString(36) + (h2 >>> 0).toString(36)).toUpperCase().replace(/[^A-Z0-9]/g, '');
  return combined.slice(0, 6).padEnd(6, 'X');
}

export function generateProKey(planId = PLANS.PRO_QUARTERLY) {
  const tierCode = planId === PLANS.PRO_MONTHLY ? 'M1' : planId === PLANS.PRO_LIFETIME ? 'LT' : 'M3';
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let serial = '';
  for (let i = 0; i < 6; i++) {
    serial += chars[Math.floor(Math.random() * chars.length)];
  }
  const sig = computeKeySignature(tierCode, serial);
  return `LS-${tierCode}-${serial}-${sig}`;
}

export function formatProKeyInput(raw) {
  const alnum = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
  const parts = [];
  if (alnum.length > 0) parts.push(alnum.slice(0, 2));
  if (alnum.length > 2) parts.push(alnum.slice(2, 4));
  if (alnum.length > 4) parts.push(alnum.slice(4, 10));
  if (alnum.length > 10) parts.push(alnum.slice(10, 16));
  return parts.join('-');
}

export function verifyProKeyFormat(rawKey) {
  const clean = formatProKeyInput(rawKey);
  const m = clean.match(/^LS-(M1|M3|LT)-([A-Z0-9]{6})-([A-Z0-9]{6})$/);
  if (!m) return { valid: false, error: 'Invalid key format. Expected: LS-M3-XXXXXX-XXXXXX' };
  const [, tierCode, serial, sig] = m;
  const expected = computeKeySignature(tierCode, serial);
  if (sig !== expected) return { valid: false, error: 'Activation key signature is invalid.' };
  const planId = tierCode === 'M1' ? PLANS.PRO_MONTHLY : tierCode === 'LT' ? PLANS.PRO_LIFETIME : PLANS.PRO_QUARTERLY;
  const plan = PLAN_CATALOG.find((p) => p.id === planId);
  return { valid: true, key: clean, planId, plan };
}

function normalizeCloudProfile(p) {
  if (!p || !p.id) return null;
  return {
    id: p.id,
    name: p.full_name || p.email || 'Student',
    identifier: p.email || '',
    role: p.role || 'student',
    plan: p.plan || PLANS.FREE,
    expiresAt: p.expires_at ? new Date(p.expires_at).getTime() : null,
    createdAt: p.created_at ? new Date(p.created_at).getTime() : Date.now(),
    lastSeenAt: p.last_seen_at ? new Date(p.last_seen_at).getTime() : null,
  };
}

class AuthService {
  constructor() {
    this._listeners = new Set();
    this._cloudUser = null;
    this._cloudSettings = null;
    this._initialized = false;
  }

  isCloudMode() {
    return isSupabaseConfigured();
  }

  subscribe(fn) {
    this._listeners.add(fn);
    return () => this._listeners.delete(fn);
  }

  _emit() {
    for (const fn of this._listeners) {
      try { fn(this.getCurrentUser()); } catch { /* noop */ }
    }
  }

  async init() {
    if (this._initialized) return;
    this._initialized = true;
    const sb = await getSupabase();
    if (!sb) return;

    // Fetch public payment & pricing settings from cloud
    await this.refreshPublicSettings();

    // Restore active session & sync live profile (catches remote Pro grant/revoke immediately!)
    try {
      const { data: { session } } = await sb.auth.getSession();
      if (session?.user) {
        await this.refreshCloudProfile();
      }
    } catch { /* ignore */ }
  }

  async refreshPublicSettings() {
    const sb = await getSupabase();
    if (!sb) return this.getPaymentSettings();
    try {
      const { data: setRow } = await sb.from('public_app_settings').select('*').maybeSingle();
      if (setRow) {
        this._cloudSettings = {
          telegramHandle: setRow.telegram_handle,
          instagramHandle: setRow.instagram_handle,
          cardNumber: setRow.card_number,
          cardHolder: setRow.card_holder,
          instructions: setRow.instructions,
          pricing: { ...DEFAULT_PRICING, ...(setRow.pricing || {}) },
        };
      }
    } catch { /* ignore */ }
    return this.getPaymentSettings();
  }

  async refreshCloudProfile() {
    const sb = await getSupabase();
    if (!sb) return null;
    const { data, error } = await sb.rpc('sync_my_profile');
    if (!error && data) {
      if (!data.id) {
        // Account was deleted remotely by Admin — clear stale session cleanly
        await sb.auth.signOut().catch(() => {});
        this._cloudUser = null;
        this._emit();
        return null;
      }
      this._cloudUser = normalizeCloudProfile(data);
      this._emit();
      return this._cloudUser;
    }
    // Fallback direct select if RPC hasn't run yet
    const { data: { user }, error: uErr } = await sb.auth.getUser();
    if (uErr || !user) {
      await sb.auth.signOut().catch(() => {});
      this._cloudUser = null;
      this._emit();
      return null;
    }
    const { data: prof } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
    if (!prof) {
      await sb.auth.signOut().catch(() => {});
      this._cloudUser = null;
      this._emit();
      return null;
    }
    this._cloudUser = normalizeCloudProfile(prof);
    this._emit();
    return this._cloudUser;
  }

  // ---- Local helpers ----
  getAllUsers() {
    return readStore('users', []);
  }

  _saveUsers(users) {
    writeStore('users', users);
  }

  getCurrentUserId() {
    if (this.isCloudMode()) return this._cloudUser?.id || null;
    return readStore('session_uid', null);
  }

  getCurrentUser() {
    if (this.isCloudMode()) {
      const u = this._cloudUser;
      if (!u) return null;
      if (u.plan !== PLANS.FREE && u.expiresAt && Date.now() > u.expiresAt) {
        return { ...u, plan: PLANS.FREE, expiresAt: null };
      }
      return u;
    }
    const uid = readStore('session_uid', null);
    if (!uid) return null;
    const user = this.getAllUsers().find((u) => u.id === uid) || null;
    if (!user) return null;
    if (user.plan !== PLANS.FREE && user.expiresAt && Date.now() > user.expiresAt) {
      user.plan = PLANS.FREE;
      user.expiresAt = null;
      this._updateUserRecord(user);
    }
    return user;
  }

  _updateUserRecord(updated) {
    const users = this.getAllUsers().map((u) => (u.id === updated.id ? updated : u));
    this._saveUsers(users);
  }

  isPro(user = this.getCurrentUser()) {
    if (!user) return false;
    if (user.role === 'admin') return true;
    if (user.plan === PLANS.FREE) return false;
    if (user.expiresAt && Date.now() > user.expiresAt) return false;
    return true;
  }

  async register({ name, identifier, password, plan = PLANS.FREE, role = 'student', autoLogin = true }) {
    const cleanName = String(name || '').trim();
    const cleanId = String(identifier || '').trim().toLowerCase();
    const cleanPass = String(password || '');
    if (cleanName.length < 2) throw new Error('Please enter your full name.');
    if (cleanId.length < 3) throw new Error('Please enter a valid email or username.');
    if (cleanPass.length < 6) throw new Error('Password must be at least 6 characters.');

    if (this.isCloudMode()) {
      const sb = await getSupabase();
      const email = toAuthEmail(cleanId);
      const { data, error } = await sb.auth.signUp({
        email,
        password: cleanPass,
        options: { data: { full_name: cleanName } },
      });
      if (error) throw new Error(error.message);
      if (!data.session) {
        throw new Error('Account created! Please check your email to confirm (or disable Email Confirmation in Supabase Auth settings).');
      }
      const prof = await this.refreshCloudProfile();
      return prof;
    }

    const users = this.getAllUsers();
    if (users.some((u) => u.identifier === cleanId)) {
      throw new Error('An account with this email/username already exists.');
    }

    const salt = Math.random().toString(36).slice(2, 10);
    const passHash = await hashPassword(cleanPass, salt);
    const planObj = PLAN_CATALOG.find((p) => p.id === plan);
    const expiresAt = plan !== PLANS.FREE && planObj
      ? Date.now() + planObj.durationDays * 86400000
      : null;

    const user = {
      id: 'u_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
      name: cleanName,
      identifier: cleanId,
      salt,
      passHash,
      role,
      plan,
      expiresAt,
      createdAt: Date.now(),
      activatedKeys: [],
    };
    users.push(user);
    this._saveUsers(users);
    if (autoLogin) {
      writeStore('session_uid', user.id);
      this._emit();
    }
    return user;
  }

  async login({ identifier, password }) {
    const cleanId = String(identifier || '').trim().toLowerCase();
    const cleanPass = String(password || '');

    if (this.isCloudMode()) {
      const sb = await getSupabase();
      const email = toAuthEmail(cleanId);
      const { error } = await sb.auth.signInWithPassword({ email, password: cleanPass });
      if (error) throw new Error(error.message);
      const prof = await this.refreshCloudProfile();
      return prof;
    }

    const user = this.getAllUsers().find((u) => u.identifier === cleanId);
    if (!user) throw new Error('Account not found. Please check your email/username or create an account.');
    const hash = await hashPassword(cleanPass, user.salt);
    if (hash !== user.passHash) throw new Error('Incorrect password. Please try again.');
    writeStore('session_uid', user.id);
    this._emit();
    return user;
  }

  async logout() {
    if (this.isCloudMode()) {
      const sb = await getSupabase();
      if (sb) await sb.auth.signOut();
      this._cloudUser = null;
      this._emit();
      return;
    }
    writeStore('session_uid', null);
    this._emit();
  }

  async redeemProKey(rawKey) {
    const user = this.getCurrentUser();
    if (!user) throw new Error('Please sign in or create your personal account first before activating a Pro key.');

    if (this.isCloudMode()) {
      const sb = await getSupabase();
      const formatted = formatProKeyInput(rawKey);
      const { data, error } = await sb.rpc('redeem_pro_key', { p_key: formatted });
      if (error) throw new Error(error.message);
      const updated = await this.refreshCloudProfile();
      const plan = PLAN_CATALOG.find((p) => p.id === (data?.plan || updated?.plan)) || PLAN_CATALOG[1];
      return { user: updated, plan };
    }

    const check = verifyProKeyFormat(rawKey);
    if (!check.valid) throw new Error(check.error);

    const usedKeys = readStore('redeemed_keys', {});
    if (usedKeys[check.key] && usedKeys[check.key] !== user.id) {
      throw new Error('This activation key has already been redeemed on another account.');
    }

    const baseTime = user.expiresAt && user.expiresAt > Date.now() ? user.expiresAt : Date.now();
    user.plan = check.planId;
    user.expiresAt = baseTime + check.plan.durationDays * 86400000;
    user.activatedKeys = [...new Set([...(user.activatedKeys || []), check.key])];
    this._updateUserRecord(user);

    usedKeys[check.key] = user.id;
    writeStore('redeemed_keys', usedKeys);
    this._emit();
    return { user, plan: check.plan };
  }

  // ---- Owner / Admin Management (Cloud + Local) ----
  getAdminPin() {
    return readStore('admin_pin', DEFAULT_ADMIN_PIN);
  }

  async verifyAdminPin(pin) {
    const clean = String(pin || '').replace(/\s+/g, '');
    if (this.isCloudMode()) {
      const sb = await getSupabase();
      const { data, error } = await sb.rpc('admin_verify_pin', { p_pin: clean });
      if (error) return false;
      return Boolean(data);
    }
    const stored = readStore('admin_pin', null);
    if (stored) return clean === String(stored).replace(/\s+/g, '');
    return clean === DEFAULT_ADMIN_PIN;
  }

  getPaymentSettings() {
    if (this._cloudSettings) {
      return {
        ...this._cloudSettings,
        pricing: { ...DEFAULT_PRICING, ...(this._cloudSettings.pricing || {}) },
      };
    }
    const local = readStore('payment_settings', {
      telegramHandle: '@azizjon_dev',
      instagramHandle: '@azizjon_dev',
      cardNumber: '9860 1901 0946 ****',
      cardHolder: 'Azizjon · Listening Strategies Studio',
      instructions: 'To‘lovni amalga oshirgach, chekni Telegram (@azizjon_dev) orqali yuboring — sizga shaxsiy Pro faollashtirish kaliti (yoki tayyor Pro akkaunt) taqdim etiladi.',
      pricing: { ...DEFAULT_PRICING },
    });
    return { ...local, pricing: { ...DEFAULT_PRICING, ...(local.pricing || {}) } };
  }

  getPricingConfig() {
    return this.getPaymentSettings().pricing || { ...DEFAULT_PRICING };
  }

  isOpenBetaActive() {
    const cfg = this.getPricingConfig();
    if (!cfg.openBetaEnabled && !cfg.freeAccessAll) return false;
    if (cfg.openBetaUntil) {
      const endTs = new Date(`${cfg.openBetaUntil}T23:59:59`).getTime();
      if (!Number.isNaN(endTs) && Date.now() > endTs) return false;
    }
    return true;
  }

  getLivePlans(appliedPromoCode = '') {
    const cfg = this.getPricingConfig();
    const expectedCode = String(cfg.promoCode || '').trim().toUpperCase();
    const enteredCode = String(appliedPromoCode || '').trim().toUpperCase();
    const pct = Math.min(95, Math.max(0, Math.round(Number(cfg.promoPercent) || 0)));
    const promoApplied = Boolean(expectedCode && enteredCode && expectedCode === enteredCode && pct > 0);

    const priceMap = {
      [PLANS.PRO_MONTHLY]: Math.max(0, Math.round(Number(cfg.monthlyUzs) || 0)),
      [PLANS.PRO_QUARTERLY]: Math.max(0, Math.round(Number(cfg.quarterlyUzs) || 0)),
      [PLANS.PRO_LIFETIME]: Math.max(0, Math.round(Number(cfg.lifetimeUzs) || 0)),
    };

    return PLAN_CATALOG.map((p) => {
      const baseAmount = priceMap[p.id] ?? 0;
      const finalAmount = promoApplied ? Math.round((baseAmount * (100 - pct)) / 100) : baseAmount;
      const usdApprox = finalAmount > 0 ? `~$${Math.max(1, Math.round(finalAmount / 12800))}` : 'Free';
      const periodSuffix = p.id === PLANS.PRO_MONTHLY ? ' / mo' : p.id === PLANS.PRO_QUARTERLY ? ' / 3 mo' : ' once';
      return {
        ...p,
        baseAmount,
        finalAmount,
        priceUzs: formatUzs(finalAmount),
        originalPriceUzs: promoApplied ? formatUzs(baseAmount) : '',
        discountPercent: promoApplied ? pct : 0,
        priceUsd: finalAmount > 0 ? `${usdApprox}${periodSuffix}` : 'Free',
      };
    });
  }

  async adminFetchDashboard(pin) {
    if (this.isCloudMode()) {
      const sb = await getSupabase();
      const [{ data: users, error: uErr }, { data: keys, error: kErr }] = await Promise.all([
        sb.rpc('admin_list_users', { p_pin: pin }),
        sb.rpc('admin_list_keys', { p_pin: pin }),
      ]);
      if (uErr) throw new Error(uErr.message);
      if (kErr) throw new Error(kErr.message);
      return {
        users: (users || []).map((u) => ({
          id: u.id,
          name: u.full_name,
          identifier: u.email,
          plan: u.plan,
          role: u.role,
          expiresAt: u.expires_at ? new Date(u.expires_at).getTime() : null,
          createdAt: u.created_at ? new Date(u.created_at).getTime() : null,
          lastSeenAt: u.last_seen_at ? new Date(u.last_seen_at).getTime() : null,
          completedCount: u.completed_count || 0,
          keywordCount: u.keyword_count || 0,
        })),
        keys: (keys || []).map((k) => ({
          key: k.key,
          planId: k.plan_id,
          note: k.note,
          redeemedBy: k.redeemed_by,
          redeemedEmail: k.redeemed_email,
          redeemedAt: k.redeemed_at,
          createdAt: k.created_at,
        })),
      };
    }

    return {
      users: this.getAllUsers(),
      keys: readStore('issued_keys', []),
    };
  }

  async adminSetUserPlan(pin, userId, planId) {
    if (this.isCloudMode()) {
      const sb = await getSupabase();
      const { error } = await sb.rpc('admin_set_user_plan', { p_pin: pin, p_user_id: userId, p_plan: planId });
      if (error) throw new Error(error.message);
      if (this._cloudUser?.id === userId) await this.refreshCloudProfile();
      return true;
    }
    const users = this.getAllUsers();
    const target = users.find((u) => u.id === userId);
    if (!target) throw new Error('User not found.');
    const planObj = PLAN_CATALOG.find((p) => p.id === planId);
    target.plan = planId;
    target.expiresAt = planId === PLANS.FREE || !planObj ? null : Date.now() + planObj.durationDays * 86400000;
    this._saveUsers(users);
    this._emit();
    return target;
  }

  async adminIssueKey(pin, planId, note = '') {
    const key = generateProKey(planId);
    if (this.isCloudMode()) {
      const sb = await getSupabase();
      const { error } = await sb.rpc('admin_issue_key', {
        p_pin: pin,
        p_key: key,
        p_plan_id: planId,
        p_note: note.trim(),
      });
      if (error) throw new Error(error.message);
      return key;
    }
    const log = readStore('issued_keys', []);
    log.unshift({ key, planId, note: note.trim(), createdAt: Date.now() });
    writeStore('issued_keys', log.slice(0, 100));
    return key;
  }

  async adminSaveSettings(pin, settings, newPin = '') {
    const merged = { ...this.getPaymentSettings(), ...settings };
    if (settings.pricing) {
      merged.pricing = { ...DEFAULT_PRICING, ...this.getPricingConfig(), ...settings.pricing };
    }
    if (this.isCloudMode()) {
      const sb = await getSupabase();
      const { error } = await sb.rpc('admin_update_settings', {
        p_pin: pin,
        p_telegram: merged.telegramHandle,
        p_card_number: merged.cardNumber,
        p_card_holder: merged.cardHolder,
        p_instructions: merged.instructions,
        p_new_pin: newPin || null,
        p_pricing: merged.pricing || null,
      });
      if (error) throw new Error(error.message);
      this._cloudSettings = merged;
      return true;
    }
    writeStore('payment_settings', merged);
    if (newPin && newPin.trim().length >= 4) {
      writeStore('admin_pin', newPin.replace(/\s+/g, ''));
    }
    return true;
  }

  async adminDeleteUser(pin, userId) {
    if (this.isCloudMode()) {
      const sb = await getSupabase();
      const { error } = await sb.rpc('admin_delete_user', {
        p_pin: pin,
        p_user_id: userId,
      });
      if (error) throw new Error(error.message);
      if (this._cloudUser?.id === userId) {
        await this.logout();
      }
      return true;
    }
    const users = this.getAllUsers().filter((u) => u.id !== userId);
    this._saveUsers(users);
    if (readStore('session_uid', null) === userId) {
      writeStore('session_uid', null);
    }
    this._emit();
    return true;
  }
}

export const authService = new AuthService();
