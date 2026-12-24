/**
 * Owner / Admin Console (#admin)
 * Allows the platform owner to:
 * 1. Provision personal Student Accounts (Free or Pro) directly after payment
 * 2. Generate signed Pro Activation Keys (LS-M1 / LS-M3 / LS-LT) with 1-click Copy
 * 3. Upgrade / revoke / remove existing accounts
 * 4. Customize payment contact (Telegram handle, Card number, Uzbek/English instructions) & Admin PIN
 */

import { icons } from './icons.js';
import { esc } from './homeView.js';
import { authService, PLANS, PLAN_CATALOG } from '../services/authService.js?v=6';

export function renderAdminView({ onNavigate, onToast }) {
  let unlocked = false;
  let pinError = '';
  let lastGeneratedKey = '';

  const wrap = document.createElement('div');

  const draw = () => {
    if (!unlocked) {
      wrap.innerHTML = `
        <div style="max-width:440px;margin:40px auto">
          <div class="unit-header-card" style="--unit-color:var(--surface-deck)">
            <span class="unit-badge" style="background:var(--surface-deck)">OWNER CONSOLE</span>
            <h1 style="font-size:1.5rem">Admin &amp; License Manager</h1>
            <p class="muted" style="font-size:0.88rem;margin:0 0 16px">
              Enter your Owner PIN to create personal student accounts, generate Pro activation keys, or update payment instructions.
            </p>
            ${pinError ? `<div class="modal-alert modal-alert-err">${esc(pinError)}</div>` : ''}
            <form id="admin-pin-form" style="display:flex;gap:8px">
              <input type="password" name="pin" class="ielts-input mono" style="flex:1" placeholder="Owner PIN" required autofocus />
              <button type="submit" class="btn btn-dark">Unlock</button>
            </form>
          </div>
        </div>
      `;
      wrap.querySelector('#admin-pin-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const pin = new FormData(e.target).get('pin');
        if (authService.verifyAdminPin(pin)) {
          unlocked = true;
          pinError = '';
          draw();
        } else {
          pinError = 'Incorrect Owner PIN.';
          draw();
        }
      });
      return;
    }

    const users = authService.getAllUsers();
    const issuedKeys = authService.getIssuedKeysLog();
    const pay = authService.getPaymentSettings();

    wrap.innerHTML = `
      <div class="section-head">
        <div>
          <h2>Owner Console · Accounts &amp; Pro Keys</h2>
          <p>Provision personal student accounts, issue signed Pro activation keys, and manage payment instructions.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-teal btn-sm" id="admin-self-pro-btn">★ Unlock My Own Lifetime Pro</button>
          <button type="button" class="btn btn-secondary btn-sm" id="admin-exit-btn">${icons.arrowLeft}<span>Back to Studio</span></button>
        </div>
      </div>

      <div class="admin-grid">
        <!-- 1. Generate Signed Pro Key -->
        <section class="visual-card">
          <div class="visual-caption"><span>Generate Pro Activation Key</span><span class="mono muted">HMAC Signed</span></div>
          <form id="admin-gen-key-form" class="auth-form">
            <label class="auth-field">
              <span>Subscription Plan</span>
              <select name="planId" class="ielts-input">
                ${PLAN_CATALOG.map((p) => `<option value="${esc(p.id)}">${esc(p.uzName)} — ${esc(p.priceUzs)}</option>`).join('')}
              </select>
            </label>
            <label class="auth-field">
              <span>Student Note (optional)</span>
              <input type="text" name="note" class="ielts-input" placeholder="e.g. Sardor — paid via Click" />
            </label>
            <button type="submit" class="btn btn-primary">Generate Activation Key</button>
          </form>

          ${lastGeneratedKey ? `
            <div class="generated-key-box">
              <div class="mono" style="font-size:1.05rem;font-weight:800;letter-spacing:0.05em">${esc(lastGeneratedKey)}</div>
              <button type="button" class="btn btn-teal btn-sm" id="btn-copy-key">Copy Key</button>
            </div>
          ` : ''}

          ${issuedKeys.length ? `
            <div style="margin-top:14px">
              <div class="mono muted" style="font-size:0.74rem;margin-bottom:6px">RECENTLY ISSUED KEYS (${issuedKeys.length})</div>
              <div style="max-height:170px;overflow-y:auto;display:flex;flex-direction:column;gap:6px">
                ${issuedKeys.slice(0, 12).map((k) => `
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border-radius:8px;background:var(--surface);border:1px solid var(--border);font-size:0.78rem">
                    <div>
                      <strong class="mono">${esc(k.key)}</strong>
                      ${k.note ? `<span class="muted"> · ${esc(k.note)}</span>` : ''}
                    </div>
                    <button type="button" class="btn btn-ghost btn-sm" data-copy-str="${esc(k.key)}">Copy</button>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </section>

        <!-- 2. Provision Personal Student Account Directly -->
        <section class="visual-card">
          <div class="visual-caption"><span>Create Student Account Directly</span><span class="mono muted">Instant Provision</span></div>
          <form id="admin-create-user-form" class="auth-form">
            <label class="auth-field">
              <span>Student Name</span>
              <input type="text" name="name" class="ielts-input" placeholder="e.g. Dilnoza Rustamova" required />
            </label>
            <label class="auth-field">
              <span>Login (Email / Phone / Username)</span>
              <input type="text" name="identifier" class="ielts-input" placeholder="e.g. dilnoza@ielts.uz" required />
            </label>
            <label class="auth-field">
              <span>Initial Password</span>
              <input type="text" name="password" class="ielts-input mono" placeholder="e.g. ielts2026" required minlength="4" />
            </label>
            <label class="auth-field">
              <span>Assigned Plan</span>
              <select name="plan" class="ielts-input">
                <option value="${PLANS.PRO_QUARTERLY}">Pro 3 Months (Unlocked)</option>
                <option value="${PLANS.PRO_MONTHLY}">Pro 1 Month (Unlocked)</option>
                <option value="${PLANS.PRO_LIFETIME}">Pro Lifetime (Unlocked)</option>
                <option value="${PLANS.FREE}">Free (2 / Unit)</option>
              </select>
            </label>
            <button type="submit" class="btn btn-dark">Create Personal Account</button>
          </form>
        </section>
      </div>

      <!-- 3. Registered Accounts Table -->
      <section class="visual-card" style="margin-top:18px">
        <div class="visual-caption"><span>Personal Accounts (${users.length})</span><span class="mono muted">Click plan to upgrade/revoke</span></div>
        <div class="table-scroll-wrap">
          <table class="review-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Login ID</th>
                <th>Current Plan</th>
                <th>Valid Until</th>
                <th>Change Plan</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${users.length ? users.map((u) => {
                const pro = authService.isPro(u);
                return `
                  <tr>
                    <td><strong>${esc(u.name)}</strong></td>
                    <td class="mono">${esc(u.identifier)}</td>
                    <td><span class="plan-pill ${pro ? 'plan-pill-pro' : 'plan-pill-free'}">${esc(u.plan.toUpperCase())}</span></td>
                    <td class="mono" style="font-size:0.78rem">${u.expiresAt ? new Date(u.expiresAt).toLocaleDateString() : '—'}</td>
                    <td>
                      <select class="tag-select" data-admin-plan="${esc(u.id)}">
                        <option value="${PLANS.FREE}" ${u.plan === PLANS.FREE ? 'selected' : ''}>Free (2/Unit)</option>
                        <option value="${PLANS.PRO_MONTHLY}" ${u.plan === PLANS.PRO_MONTHLY ? 'selected' : ''}>Pro 1 Month</option>
                        <option value="${PLANS.PRO_QUARTERLY}" ${u.plan === PLANS.PRO_QUARTERLY ? 'selected' : ''}>Pro 3 Months</option>
                        <option value="${PLANS.PRO_LIFETIME}" ${u.plan === PLANS.PRO_LIFETIME ? 'selected' : ''}>Pro Lifetime</option>
                      </select>
                    </td>
                    <td>
                      <button type="button" class="btn btn-ghost btn-sm" data-admin-del="${esc(u.id)}" title="Delete Account">${icons.trash}</button>
                    </td>
                  </tr>
                `;
              }).join('') : `<tr><td colspan="6" class="muted" style="text-align:center;padding:20px">No personal accounts yet. Create one above or let students sign up.</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 4. Payment Info & Security Settings -->
      <section class="visual-card" style="margin-top:18px">
        <div class="visual-caption"><span>Payment Contact &amp; Owner PIN Settings</span><span class="mono muted">Shown in Upgrade Modal</span></div>
        <form id="admin-pay-form" class="admin-grid">
          <label class="auth-field">
            <span>Admin Telegram Handle</span>
            <input type="text" name="telegramHandle" class="ielts-input" value="${esc(pay.telegramHandle)}" />
          </label>
          <label class="auth-field">
            <span>Card Number (Uzcard / Humo)</span>
            <input type="text" name="cardNumber" class="ielts-input mono" value="${esc(pay.cardNumber)}" />
          </label>
          <label class="auth-field">
            <span>Card Holder Name</span>
            <input type="text" name="cardHolder" class="ielts-input" value="${esc(pay.cardHolder)}" />
          </label>
          <label class="auth-field">
            <span>New Owner PIN (optional)</span>
            <input type="password" name="newPin" class="ielts-input mono" placeholder="Leave blank to keep current PIN" />
          </label>
          <label class="auth-field" style="grid-column:1/-1">
            <span>Payment Instructions (shown to students)</span>
            <textarea name="instructions" class="ielts-input" rows="2">${esc(pay.instructions)}</textarea>
          </label>
          <div>
            <button type="submit" class="btn btn-teal">Save Payment Settings</button>
          </div>
        </form>
      </section>
    `;

    wrap.querySelector('#admin-exit-btn')?.addEventListener('click', () => onNavigate('home'));

    wrap.querySelector('#admin-self-pro-btn')?.addEventListener('click', async () => {
      const cur = authService.getCurrentUser();
      if (cur) {
        authService.adminSetUserPlan(cur.id, PLANS.PRO_LIFETIME);
        onToast?.(`★ Lifetime Pro unlocked for ${cur.name}! All 125 listenings are now open.`);
        draw();
        return;
      }
      try {
        const existingOwner = authService.getAllUsers().find((u) => u.identifier === '@azizjon_dev');
        if (existingOwner) {
          authService.adminSetUserPlan(existingOwner.id, PLANS.PRO_LIFETIME);
          await authService.login({ identifier: '@azizjon_dev', password: authService.getAdminPin() });
        } else {
          await authService.register({
            name: 'Azizjon (Owner)',
            identifier: '@azizjon_dev',
            password: authService.getAdminPin(),
            plan: PLANS.PRO_LIFETIME,
            role: 'admin',
            autoLogin: true,
          });
        }
        onToast?.('★ Owner Lifetime Pro account activated! All 125 listenings unlocked.');
        onNavigate('home');
      } catch (err) {
        onToast?.(err.message);
      }
    });

    wrap.querySelector('#admin-gen-key-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      lastGeneratedKey = authService.adminIssueKey(fd.get('planId'), fd.get('note') || '');
      onToast?.('Generated new signed Pro Activation Key!');
      draw();
    });

    wrap.querySelector('#btn-copy-key')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(lastGeneratedKey);
      onToast?.('Copied Pro Key to clipboard!');
    });
    wrap.querySelectorAll('[data-copy-str]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(btn.dataset.copyStr);
        onToast?.('Copied key!');
      });
    });

    wrap.querySelector('#admin-create-user-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        const u = await authService.register({
          name: fd.get('name'),
          identifier: fd.get('identifier'),
          password: fd.get('password'),
          plan: fd.get('plan'),
          autoLogin: false,
        });
        onToast?.(`Created account for ${u.name} (${u.identifier})`);
        draw();
      } catch (err) {
        onToast?.(err.message);
      }
    });

    wrap.querySelectorAll('[data-admin-plan]').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        authService.adminSetUserPlan(sel.dataset.adminPlan, e.target.value);
        onToast?.('Updated student subscription plan!');
        draw();
      });
    });

    wrap.querySelectorAll('[data-admin-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.confirm('Delete this personal account?')) {
          authService.adminDeleteUser(btn.dataset.adminDel);
          onToast?.('Account removed.');
          draw();
        }
      });
    });

    wrap.querySelector('#admin-pay-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      authService.savePaymentSettings({
        telegramHandle: fd.get('telegramHandle'),
        cardNumber: fd.get('cardNumber'),
        cardHolder: fd.get('cardHolder'),
        instructions: fd.get('instructions'),
      });
      const np = String(fd.get('newPin') || '').trim();
      if (np) {
        try {
          authService.setAdminPin(np);
        } catch (err) {
          onToast?.(err.message);
          return;
        }
      }
      onToast?.('Payment & Owner settings saved!');
      draw();
    });
  };

  draw();
  return wrap;
}
