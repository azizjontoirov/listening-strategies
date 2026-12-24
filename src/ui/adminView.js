/**
 * Owner / Admin Console (#admin) — Cloud & Local Ready!
 * When Supabase is connected:
 * - Shows LIVE analytics across ALL registered students (Total, Active Pro, Free, Keys Redeemed)
 * - Lists EVERY registered student with search, completed exercises, keywords, and last active time
 * - 1-click REMOTE Pro Grant OR REMOTE Pro Revoke (instant on student's next load!)
 * - Server-enforced single-use Pro Activation Key Generator
 * - Global Payment Contact & Owner PIN Settings
 */

import { icons } from './icons.js?v=9';
import { esc } from './homeView.js?v=10';
import { authService, PLANS, PLAN_CATALOG } from '../services/authService.js?v=18';

export function renderAdminView({ onNavigate, onToast }) {
  let unlockedPin = '';
  let pinError = '';
  let lastGeneratedKey = '';
  let searchQuery = '';
  let loading = false;
  let dash = { users: [], keys: [] };

  const wrap = document.createElement('div');
  const isCloud = authService.isCloudMode();

  const loadDashboard = async () => {
    loading = true;
    draw();
    try {
      dash = await authService.adminFetchDashboard(unlockedPin);
    } catch (err) {
      onToast?.(err.message);
    } finally {
      loading = false;
      draw();
    }
  };

  const draw = () => {
    if (!unlockedPin) {
      wrap.innerHTML = `
        <div style="max-width:440px;margin:40px auto">
          <div class="unit-header-card" style="--unit-color:var(--surface-deck)">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="unit-badge" style="background:var(--surface-deck)">OWNER CONSOLE</span>
              <span class="mono" style="font-size:0.72rem;color:${isCloud ? 'var(--teal)' : 'var(--amber)'};font-weight:800">
                ${isCloud ? '● SUPABASE CLOUD' : '○ LOCAL MODE'}
              </span>
            </div>
            <h1 style="font-size:1.5rem">Admin &amp; License Manager</h1>
            <p class="muted" style="font-size:0.88rem;margin:0 0 16px">
              Enter your Owner PIN to monitor registered students, generate single-use Pro keys, grant or revoke Pro access, and update payment details.
            </p>
            ${pinError ? `<div class="modal-alert modal-alert-err">${esc(pinError)}</div>` : ''}
            <form id="admin-pin-form" style="display:flex;gap:8px">
              <input type="password" name="pin" class="ielts-input mono" style="flex:1" placeholder="Owner PIN" required autofocus />
              <button type="submit" class="btn btn-dark">Unlock</button>
            </form>
          </div>
        </div>
      `;
      wrap.querySelector('#admin-pin-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const pin = String(new FormData(e.target).get('pin') || '').replace(/\s+/g, '');
        const ok = await authService.verifyAdminPin(pin);
        if (ok) {
          unlockedPin = pin;
          pinError = '';
          await loadDashboard();
        } else {
          pinError = 'Incorrect Owner PIN.';
          draw();
        }
      });
      return;
    }

    const users = dash.users || [];
    const issuedKeys = dash.keys || [];
    const pay = authService.getPaymentSettings();
    const pricing = authService.getPricingConfig();
    const [card1 = '', card2 = ''] = String(pay.cardNumber || '').split('|').map((s) => s.trim());

    const proUsersCount = users.filter((u) => authService.isPro(u)).length;
    const freeUsersCount = users.length - proUsersCount;
    const redeemedKeysCount = issuedKeys.filter((k) => Boolean(k.redeemedBy)).length;

    const filteredUsers = users.filter((u) => {
      if (!searchQuery) return true;
      const hay = `${u.name} ${u.identifier} ${u.plan}`.toLowerCase();
      return hay.includes(searchQuery.toLowerCase());
    });

    wrap.innerHTML = `
      <div class="section-head">
        <div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <h2 style="margin:0">Owner Console · Accounts &amp; Pro Keys</h2>
            <span class="mono" style="font-size:0.74rem;padding:3px 10px;border-radius:999px;background:${isCloud ? 'var(--teal-soft)' : 'var(--amber-soft)'};color:${isCloud ? 'var(--teal)' : 'var(--amber)'};font-weight:800">
              ${isCloud ? '● SUPABASE CLOUD CONNECTED' : '○ LOCAL MODE (Connect Supabase in supabaseConfig.js)'}
            </span>
          </div>
          <p>${isCloud
            ? 'Live cloud dashboard — every signup, Pro key redemption, and remote Pro revoke syncs globally across all devices.'
            : 'Showing local browser accounts only. Add Supabase URL & Anon Key to monitor all remote students.'
          }</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-teal btn-sm" id="admin-self-pro-btn">★ Unlock My Own Lifetime Pro</button>
          <button type="button" class="btn btn-secondary btn-sm" id="admin-refresh-btn">${loading ? 'Syncing…' : '↻ Refresh'}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="admin-exit-btn">${icons.arrowLeft}<span>Studio</span></button>
        </div>
      </div>

      <!-- Live Analytics KPI Strip -->
      <section style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:20px">
        <div class="feature-card" style="padding:16px">
          <div class="mono muted" style="font-size:0.72rem">TOTAL USERS</div>
          <div style="font-family:var(--font-display);font-size:1.75rem;font-weight:800">${users.length}</div>
        </div>
        <div class="feature-card" style="padding:16px">
          <div class="mono" style="font-size:0.72rem;color:var(--teal);font-weight:800">ACTIVE PRO</div>
          <div style="font-family:var(--font-display);font-size:1.75rem;font-weight:800;color:var(--teal)">${proUsersCount}</div>
        </div>
        <div class="feature-card" style="padding:16px">
          <div class="mono muted" style="font-size:0.72rem">FREE USERS</div>
          <div style="font-family:var(--font-display);font-size:1.75rem;font-weight:800">${freeUsersCount}</div>
        </div>
        <div class="feature-card" style="padding:16px">
          <div class="mono" style="font-size:0.72rem;color:var(--accent);font-weight:800">KEYS REDEEMED</div>
          <div style="font-family:var(--font-display);font-size:1.75rem;font-weight:800;color:var(--accent)">${redeemedKeysCount}<span class="muted" style="font-size:0.95rem">/${issuedKeys.length}</span></div>
        </div>
      </section>

      <div class="admin-grid">
        <!-- 1. Generate Single-Use Pro Key -->
        <section class="visual-card">
          <div class="visual-caption"><span>Generate Pro Activation Key</span><span class="mono muted">${isCloud ? 'Single-Use · Server Verified' : 'HMAC Signed'}</span></div>
          <form id="admin-gen-key-form" class="auth-form">
            <label class="auth-field">
              <span>Subscription Plan</span>
              <select name="planId" class="ielts-input">
                ${PLAN_CATALOG.map((p) => `<option value="${esc(p.id)}">${esc(p.uzName)} — ${esc(p.priceUzs)}</option>`).join('')}
              </select>
            </label>
            <label class="auth-field">
              <span>Student Note (optional)</span>
              <input type="text" name="note" class="ielts-input" placeholder="Optional note" />
            </label>
            <button type="submit" class="btn btn-primary">Generate Activation Key</button>
          </form>

          ${lastGeneratedKey ? `
            <div class="generated-key-box">
              <div class="mono" style="font-size:1.05rem;font-weight:800;letter-spacing:0.05em">${esc(lastGeneratedKey)}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <button type="button" class="btn btn-teal btn-sm" id="btn-copy-key">Copy Key</button>
                <button type="button" class="btn btn-secondary btn-sm" id="btn-copy-magic-link" title="Student opens link and key is already filled in!">Copy 1-Click Link</button>
              </div>
            </div>
          ` : ''}
        </section>

        <!-- 2. Issued Keys History -->
        <section class="visual-card">
          <div class="visual-caption"><span>Issued Keys (${issuedKeys.length})</span><span class="mono muted">Redeemed Status</span></div>
          <div style="max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:6px">
            ${issuedKeys.length ? issuedKeys.slice(0, 30).map((k) => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;background:var(--surface);border:1px solid var(--border);font-size:0.78rem">
                <div style="min-width:0">
                  <div><strong class="mono">${esc(k.key)}</strong> ${k.note ? `<span class="muted">· ${esc(k.note)}</span>` : ''}</div>
                  <div class="mono" style="font-size:0.7rem;color:${k.redeemedBy ? 'var(--teal)' : 'var(--ink-muted)'}">
                    ${k.redeemedBy ? `✓ Used by ${esc(k.redeemedEmail || 'student')}` : '○ Unused · Ready to send'}
                  </div>
                </div>
                <button type="button" class="btn btn-ghost btn-sm" data-copy-str="${esc(k.key)}">Copy</button>
              </div>
            `).join('') : `<p class="muted" style="font-size:0.84rem">No keys issued yet.</p>`}
          </div>
        </section>
      </div>

      <!-- 3. All Registered Accounts Table (Live Remote Grant / Revoke!) -->
      <section class="visual-card" style="margin-top:18px">
        <div class="visual-caption" style="flex-wrap:wrap;gap:8px">
          <span>Registered Students (${filteredUsers.length})</span>
          <input type="text" id="admin-user-search" class="kw-input" style="max-width:260px" placeholder="Search name or email…" value="${esc(searchQuery)}" />
        </div>
        <div class="table-scroll-wrap">
          <table class="review-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Email / Login</th>
                <th>Plan</th>
                <th>Valid Until</th>
                ${isCloud ? '<th>Activity</th><th>Last Seen</th>' : ''}
                <th>Remote Control (Grant / Revoke)</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              ${filteredUsers.length ? filteredUsers.map((u) => {
                const pro = authService.isPro(u);
                return `
                  <tr>
                    <td><strong>${esc(u.name)}</strong></td>
                    <td class="mono" style="font-size:0.8rem">${esc(u.identifier)}</td>
                    <td><span class="plan-pill ${pro ? 'plan-pill-pro' : 'plan-pill-free'}">${esc(String(u.plan || 'free').toUpperCase())}</span></td>
                    <td class="mono" style="font-size:0.76rem">${u.expiresAt ? new Date(u.expiresAt).toLocaleDateString() : '—'}</td>
                    ${isCloud ? `
                      <td class="mono" style="font-size:0.76rem">${u.completedCount || 0} done · ${u.keywordCount || 0} kw</td>
                      <td class="mono muted" style="font-size:0.74rem">${u.lastSeenAt ? new Date(u.lastSeenAt).toLocaleDateString() : '—'}</td>
                    ` : ''}
                    <td>
                      <select class="tag-select" data-admin-plan="${esc(u.id)}">
                        <option value="${PLANS.FREE}" ${u.plan === PLANS.FREE ? 'selected' : ''}>Free (Revoke Pro)</option>
                        <option value="${PLANS.PRO_MONTHLY}" ${u.plan === PLANS.PRO_MONTHLY ? 'selected' : ''}>Pro 1 Month</option>
                        <option value="${PLANS.PRO_QUARTERLY}" ${u.plan === PLANS.PRO_QUARTERLY ? 'selected' : ''}>Pro 3 Months</option>
                        <option value="${PLANS.PRO_LIFETIME}" ${u.plan === PLANS.PRO_LIFETIME ? 'selected' : ''}>Pro Lifetime</option>
                      </select>
                    </td>
                    <td>
                      <button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger)" title="Permanently remove user" data-admin-del="${esc(u.id)}" data-del-name="${esc(u.name || u.identifier)}">${icons.trash}</button>
                    </td>
                  </tr>
                `;
              }).join('') : `<tr><td colspan="8" class="muted" style="text-align:center;padding:20px">No registered accounts yet.</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 4. Live Pricing, Open-Access Toggle & Promo Code Control -->
      <section class="visual-card" style="margin-top:18px">
        <div class="visual-caption">
          <span>Live Pricing, Access Mode &amp; Promo Code (Narxlar va Rejim)</span>
          <span class="mono muted">${isCloud ? 'Updates live for all students immediately' : 'Local browser only'}</span>
        </div>
        <div class="pay-detail-pill" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-color:${pricing.openBetaEnabled ? 'var(--teal)' : 'var(--border)'}">
          <div>
            <div style="font-weight:800;font-size:0.92rem;color:${pricing.openBetaEnabled ? 'var(--teal)' : 'var(--ink)'}">
              ${pricing.openBetaEnabled
                ? '🎉 OPEN BETA AKSIYASI YOQIQ: Ro‘yxatdan o‘tgan barcha o‘quvchilar uchun hamma 125 ta mashq BEPUL'
                : '🔒 PAID PRO MODE: Har bir Unit’da 3 tasi tekin, qolgani Pro kalit bilan ochiladi'}
            </div>
            <div class="muted" style="font-size:0.78rem;margin-top:2px">
              1 bosishda Open Beta aksiyasini yoqib/o‘chirishingiz mumkin (o‘chirishingiz bilan darhol pullik Pro rejimiga qaytadi).
            </div>
          </div>
          <button type="button" class="btn ${pricing.openBetaEnabled ? 'btn-secondary' : 'btn-teal'} btn-sm" id="btn-toggle-free-all">
            ${pricing.openBetaEnabled ? '🔒 Open Beta’ni tugatish (Pro rejimi)' : '🎉 Open Beta’ni yoqish (Hammasi BEPUL)'}
          </button>
        </div>
        <form id="admin-pricing-form" class="admin-grid">
          <label class="auth-field">
            <span>Open Beta tugash sanasi (ixtiyoriy)</span>
            <input type="date" name="openBetaUntil" class="ielts-input mono" value="${esc(pricing.openBetaUntil || '')}" />
          </label>
          <label class="auth-field" style="grid-column:span 2">
            <span>Open Beta yuqori banner matni (sayt tepasida chiqadi)</span>
            <input type="text" name="openBetaBanner" class="ielts-input" value="${esc(pricing.openBetaBanner || '')}" />
          </label>
          <label class="auth-field">
            <span>1 Oylik Pro (so‘m)</span>
            <input type="number" name="monthlyUzs" class="ielts-input mono" min="0" step="1000" value="${esc(pricing.monthlyUzs)}" required />
          </label>
          <label class="auth-field">
            <span>3 Oylik Pro (so‘m)</span>
            <input type="number" name="quarterlyUzs" class="ielts-input mono" min="0" step="1000" value="${esc(pricing.quarterlyUzs)}" required />
          </label>
          <label class="auth-field">
            <span>Umrbod Pro / Lifetime (so‘m)</span>
            <input type="number" name="lifetimeUzs" class="ielts-input mono" min="0" step="1000" value="${esc(pricing.lifetimeUzs)}" required />
          </label>
          <label class="auth-field">
            <span>Promo Code (optional — e.g. IELTS20)</span>
            <input type="text" name="promoCode" class="ielts-input mono" style="text-transform:uppercase" placeholder="Leave blank to disable promo" value="${esc(pricing.promoCode || '')}" />
          </label>
          <label class="auth-field">
            <span>Discount % (0–90)</span>
            <input type="number" name="promoPercent" class="ielts-input mono" min="0" max="90" step="1" value="${esc(pricing.promoPercent || 0)}" />
          </label>
          <label class="auth-field">
            <span>Promo Note (optional — shown when applied)</span>
            <input type="text" name="promoLabel" class="ielts-input" placeholder="e.g. Bayram chegirmasi!" value="${esc(pricing.promoLabel || '')}" />
          </label>
          <div style="grid-column:1/-1;display:flex;align-items:center;gap:12px;flex-wrap:wrap">
            <button type="submit" class="btn btn-primary">Save Prices &amp; Promo (Live)</button>
            <span class="muted" style="font-size:0.8rem">O‘zgartirishingiz bilan barcha foydalanuvchilarga yangi narxlar darhol ko‘rinadi.</span>
          </div>
        </form>
      </section>

      <!-- 5. Global Payment Contact & Owner PIN Settings -->
      <section class="visual-card" style="margin-top:18px">
        <div class="visual-caption"><span>Payment Contact &amp; Owner PIN Settings</span><span class="mono muted">${isCloud ? 'Updates globally for all users' : 'Local browser only'}</span></div>
        <form id="admin-pay-form" class="admin-grid">
          <label class="auth-field">
            <span>Admin Telegram Handle</span>
            <input type="text" name="telegramHandle" class="ielts-input" value="${esc(pay.telegramHandle)}" />
          </label>
          <label class="auth-field">
            <span>Card Holder Name</span>
            <input type="text" name="cardHolder" class="ielts-input" value="${esc(pay.cardHolder)}" />
          </label>
          <label class="auth-field">
            <span>Card 1 (Humo / Uzcard)</span>
            <input type="text" name="card1" class="ielts-input mono" value="${esc(card1)}" placeholder="9860 0000 0000 0000" />
          </label>
          <label class="auth-field">
            <span>Card 2 (Optional — Uzcard / Humo)</span>
            <input type="text" name="card2" class="ielts-input mono" value="${esc(card2)}" placeholder="8600 0000 0000 0000" />
          </label>
          <label class="auth-field">
            <span>New Owner PIN (optional — leave blank to keep current)</span>
            <input type="password" name="newPin" class="ielts-input mono" placeholder="Only fill if changing Admin PIN" />
          </label>
          <label class="auth-field" style="grid-column:1/-1">
            <span>Payment Instructions (shown in Upgrade Modal)</span>
            <textarea name="instructions" class="ielts-input" rows="2">${esc(pay.instructions)}</textarea>
          </label>
          <div>
            <button type="submit" class="btn btn-teal">Save Payment Settings</button>
          </div>
        </form>
      </section>
    `;

    wrap.querySelector('#admin-exit-btn')?.addEventListener('click', () => onNavigate('home'));
    wrap.querySelector('#admin-refresh-btn')?.addEventListener('click', () => loadDashboard());

    wrap.querySelector('#admin-user-search')?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      draw();
      const inp = wrap.querySelector('#admin-user-search');
      if (inp) { inp.focus(); inp.setSelectionRange(searchQuery.length, searchQuery.length); }
    });

    wrap.querySelector('#admin-self-pro-btn')?.addEventListener('click', async () => {
      const cur = authService.getCurrentUser();
      if (cur) {
        try {
          await authService.adminSetUserPlan(unlockedPin, cur.id, PLANS.PRO_LIFETIME);
          onToast?.(`★ Lifetime Pro unlocked for ${cur.name}! All 125 listenings are now open.`);
          await loadDashboard();
        } catch (err) {
          onToast?.(err.message);
        }
        return;
      }
      onToast?.('First click Sign In / Create Account with your own email, then click ★ Unlock My Own Lifetime Pro (or redeem LS-LT-AZIZ99-1BJ4PQ).');
    });

    wrap.querySelector('#admin-gen-key-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        lastGeneratedKey = await authService.adminIssueKey(unlockedPin, fd.get('planId'), fd.get('note') || '');
        onToast?.('Generated single-use Pro Activation Key!');
        await loadDashboard();
      } catch (err) {
        onToast?.(err.message);
      }
    });

    wrap.querySelector('#btn-copy-key')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(lastGeneratedKey);
      onToast?.('Copied Pro Key to clipboard!');
    });
    wrap.querySelector('#btn-copy-magic-link')?.addEventListener('click', () => {
      const base = window.location.origin + window.location.pathname;
      const link = `${base}#activate/${lastGeneratedKey}`;
      navigator.clipboard?.writeText(link);
      onToast?.('Copied 1-Click Activation Link! Send it to the student on Telegram.');
    });
    wrap.querySelectorAll('[data-copy-str]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(btn.dataset.copyStr);
        onToast?.('Copied key!');
      });
    });

    wrap.querySelectorAll('[data-admin-plan]').forEach((sel) => {
      sel.addEventListener('change', async (e) => {
        try {
          await authService.adminSetUserPlan(unlockedPin, sel.dataset.adminPlan, e.target.value);
          onToast?.(e.target.value === PLANS.FREE ? 'Pro revoked — user switched back to Free.' : 'Student upgraded to Pro!');
          await loadDashboard();
        } catch (err) {
          onToast?.(err.message);
        }
      });
    });

    wrap.querySelectorAll('[data-admin-del]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const label = btn.dataset.delName || 'this user';
        if (!window.confirm(`Permanently remove "${label}" from the platform? Their account and saved progress will be deleted.`)) return;
        try {
          await authService.adminDeleteUser(unlockedPin, btn.dataset.adminDel);
          onToast?.(`User "${label}" permanently removed.`);
          await loadDashboard();
        } catch (err) {
          onToast?.(err.message);
        }
      });
    });

    wrap.querySelector('#btn-toggle-free-all')?.addEventListener('click', async () => {
      const cur = authService.getPricingConfig();
      const nextVal = !cur.openBetaEnabled;
      try {
        await authService.adminSaveSettings(unlockedPin, {
          pricing: { ...cur, openBetaEnabled: nextVal, freeAccessAll: false },
        });
        onToast?.(nextVal
          ? '🎉 Open Beta yoqildi! Ro‘yxatdan o‘tgan hammaga 125 ta dars BEPUL ochildi.'
          : '🔒 Open Beta tugatildi — pullik Pro rejimi qayta yoqildi (har Unit’da 3 tasi tekin).');
        draw();
      } catch (err) {
        onToast?.(err.message);
      }
    });

    wrap.querySelector('#admin-pricing-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const curPricing = authService.getPricingConfig();
      const nextPricing = {
        ...curPricing,
        monthlyUzs: Math.max(0, Math.round(Number(fd.get('monthlyUzs')) || 0)),
        quarterlyUzs: Math.max(0, Math.round(Number(fd.get('quarterlyUzs')) || 0)),
        lifetimeUzs: Math.max(0, Math.round(Number(fd.get('lifetimeUzs')) || 0)),
        promoCode: String(fd.get('promoCode') || '').trim().toUpperCase(),
        promoPercent: Math.min(90, Math.max(0, Math.round(Number(fd.get('promoPercent')) || 0))),
        promoLabel: String(fd.get('promoLabel') || '').trim(),
        openBetaUntil: String(fd.get('openBetaUntil') || '').trim(),
        openBetaBanner: String(fd.get('openBetaBanner') || '').trim(),
      };
      try {
        await authService.adminSaveSettings(unlockedPin, { pricing: nextPricing });
        onToast?.('Open Beta, narxlar va promokod saqlandi! Barcha foydalanuvchilarga darhol ko‘rinadi.');
        draw();
      } catch (err) {
        onToast?.(err.message);
      }
    });

    wrap.querySelector('#admin-pay-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const np = String(fd.get('newPin') || '').replace(/\s+/g, '');
      const c1 = String(fd.get('card1') || '').trim();
      const c2 = String(fd.get('card2') || '').trim();
      const combinedCards = [c1, c2].filter(Boolean).join(' | ');
      try {
        await authService.adminSaveSettings(unlockedPin, {
          telegramHandle: fd.get('telegramHandle'),
          cardNumber: combinedCards,
          cardHolder: fd.get('cardHolder'),
          instructions: fd.get('instructions'),
        }, np);
        if (np) unlockedPin = np;
        onToast?.('Payment & Owner settings saved!');
        draw();
      } catch (err) {
        onToast?.(err.message);
      }
    });
  };

  draw();
  return wrap;
}
