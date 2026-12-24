/**
 * Personal Accounts, Subscription State & Pro License Key Service
 *
 * Architecture:
 * - Works 100% locally / on static hosts (GitHub Pages, Netlify, Vercel) using Web Crypto SHA-256
 *   for password hashing and deterministic checksum-signed Pro Activation Keys.
 * - Cleanly structured so connecting Supabase Auth + Payme/Click/Stripe webhooks later only swaps
 *   the persistence methods inside this single module.
 */

const AUTH_PREFIX = 'ls_auth_v1_';
const KEY_SALT = 'LS-ACOUSTIC-LAB-2026-V1';

// Default Owner Admin PIN (can be changed anytime inside Owner Console)
const DEFAULT_ADMIN_PIN = '195520111955';

export const PLANS = {
  FREE: 'free',
  PRO_MONTHLY: 'pro_monthly',
  PRO_QUARTERLY: 'pro_quarterly',
  PRO_LIFETIME: 'pro_lifetime',
};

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
      'All 120 HD MP3 tracks + 4 Full IELTS Mock Tests',
      'Unlimited Keyword Notebook + CSV & Print Export',
      'Personal Mistake Analytics & Focus Mode',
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
      'Priority support & full JSON progress backup',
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
      'All Mock Tests, Tapescripts & Notebook exports',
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

async function hashPassword(plain, salt) {
  const data = new TextEncoder().encode(`${salt}::${plain}::${KEY_SALT}`);
  if (window.crypto?.subtle) {
    const buf = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Deterministic fallback if SubtleCrypto unavailable on insecure origin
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

/**
 * Generates a signed Pro Activation Key: LS-{M1|M3|LT}-{SERIAL6}-{SIG6}
 */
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

export function verifyProKeyFormat(rawKey) {
  const clean = String(rawKey || '').trim().toUpperCase().replace(/\s+/g, '');
  const m = clean.match(/^LS-(M1|M3|LT)-([A-Z0-9]{6})-([A-Z0-9]{6})$/);
  if (!m) return { valid: false, error: 'Invalid key format. Expected: LS-M3-XXXXXX-XXXXXX' };
  const [, tierCode, serial, sig] = m;
  const expected = computeKeySignature(tierCode, serial);
  if (sig !== expected) return { valid: false, error: 'Activation key signature is invalid.' };
  const planId = tierCode === 'M1' ? PLANS.PRO_MONTHLY : tierCode === 'LT' ? PLANS.PRO_LIFETIME : PLANS.PRO_QUARTERLY;
  const plan = PLAN_CATALOG.find((p) => p.id === planId);
  return { valid: true, key: clean, planId, plan };
}

class AuthService {
  constructor() {
    this._listeners = new Set();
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

  getAllUsers() {
    return readStore('users', []);
  }

  _saveUsers(users) {
    writeStore('users', users);
  }

  getCurrentUserId() {
    return readStore('session_uid', null);
  }

  getCurrentUser() {
    const uid = this.getCurrentUserId();
    if (!uid) return null;
    const user = this.getAllUsers().find((u) => u.id === uid) || null;
    if (!user) return null;
    // Auto-expire if past expiresAt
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
    if (cleanId.length < 3) throw new Error('Please enter a valid email or phone/username.');
    if (cleanPass.length < 4) throw new Error('Password must be at least 4 characters.');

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
    const user = this.getAllUsers().find((u) => u.identifier === cleanId);
    if (!user) throw new Error('Account not found. Please check your email/username or create an account.');
    const hash = await hashPassword(cleanPass, user.salt);
    if (hash !== user.passHash) throw new Error('Incorrect password. Please try again.');
    writeStore('session_uid', user.id);
    this._emit();
    return user;
  }

  logout() {
    writeStore('session_uid', null);
    this._emit();
  }

  redeemProKey(rawKey) {
    const user = this.getCurrentUser();
    if (!user) throw new Error('Please sign in or create your personal account first before activating a Pro key.');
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

  // ---- Owner / Admin Account & License Management ----
  getAdminPin() {
    return readStore('admin_pin', DEFAULT_ADMIN_PIN);
  }

  verifyAdminPin(pin) {
    const clean = String(pin || '').replace(/\s+/g, '');
    const stored = readStore('admin_pin', null);
    if (stored) return clean === String(stored).replace(/\s+/g, '');
    return clean === DEFAULT_ADMIN_PIN;
  }

  setAdminPin(newPin) {
    const p = String(newPin || '').trim();
    if (p.length < 4) throw new Error('PIN must be at least 4 characters.');
    writeStore('admin_pin', p);
  }

  getPaymentSettings() {
    return readStore('payment_settings', {
      telegramHandle: '@azizjon_dev',
      cardNumber: '9860 1901 0946 ****',
      cardHolder: 'Azizjon · Listening Strategies Studio',
      instructions: 'To‘lovni amalga oshirgach, chekni Telegram (@azizjon_dev) orqali yuboring — sizga shaxsiy Pro faollashtirish kaliti (yoki tayyor Pro akkaunt) taqdim etiladi.',
    });
  }

  savePaymentSettings(settings) {
    writeStore('payment_settings', { ...this.getPaymentSettings(), ...settings });
  }

  adminSetUserPlan(userId, planId) {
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

  adminDeleteUser(userId) {
    const users = this.getAllUsers().filter((u) => u.id !== userId);
    this._saveUsers(users);
    if (this.getCurrentUserId() === userId) {
      writeStore('session_uid', null);
    }
    this._emit();
  }

  getIssuedKeysLog() {
    return readStore('issued_keys', []);
  }

  adminIssueKey(planId, note = '') {
    const key = generateProKey(planId);
    const log = this.getIssuedKeysLog();
    log.unshift({ key, planId, note: note.trim(), createdAt: Date.now() });
    writeStore('issued_keys', log.slice(0, 100));
    return key;
  }
}

export const authService = new AuthService();
