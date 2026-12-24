/**
 * Personal Account Modal (Sign In / Create Account / Unlock Pro)
 */

import { icons } from './icons.js?v=12';
import { esc } from './homeView.js';
import { authService, PLAN_CATALOG, formatProKeyInput } from '../services/authService.js?v=17';

let activeOverlay = null;

export function closeAccountModal() {
  if (activeOverlay) {
    activeOverlay.remove();
    activeOverlay = null;
  }
}

export function openAccountModal({ defaultTab = 'login', lockedContext = null, prefillKey = '', onSuccess, onToast } = {}) {
  closeAccountModal();

  let tab = defaultTab; // 'login' | 'register' | 'upgrade'
  let errorMsg = '';
  let infoMsg = prefillKey ? 'Pro activation key pre-filled! Sign in (if needed) and click Activate Pro.' : '';
  const initialKey = prefillKey ? formatProKeyInput(prefillKey) : '';
  let promoInput = '';
  let appliedPromo = '';
  let promoMsg = '';
  let promoOk = false;

  const overlay = document.createElement('div');
  overlay.className = 'modal-backdrop';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  activeOverlay = overlay;

  const draw = () => {
    const user = authService.getCurrentUser();
    const isPro = authService.isPro(user);
    const pay = authService.getPaymentSettings();
    const pricingCfg = authService.getPricingConfig();
    const livePlans = authService.getLivePlans(appliedPromo);
    const hasActivePromo = Boolean(pricingCfg.promoCode && Number(pricingCfg.promoPercent) > 0);

    overlay.innerHTML = `
      <div class="modal-card ${tab === 'upgrade' ? 'modal-wide' : ''}">
        <div class="modal-head">
          <div>
            <div class="mono" style="font-size:0.72rem;color:var(--accent);font-weight:800;letter-spacing:0.08em">
              LISTENING STRATEGIES · PERSONAL ACCOUNT
            </div>
            <h2 style="margin:4px 0 0;font-family:var(--font-display);font-size:1.32rem">
              ${tab === 'upgrade'
                ? 'Unlock Full Pro Studio (All 125 Listenings)'
                : tab === 'register'
                  ? 'Create Your Personal Account'
                  : user ? `Account: ${esc(user.name)}` : 'Sign In to Your Account'
              }
            </h2>
          </div>
          <button type="button" class="btn btn-ghost btn-icon" id="modal-close-btn" aria-label="Close">${icons.x}</button>
        </div>

        <div class="modal-tabs">
          <button type="button" class="modal-tab ${tab === 'login' ? 'active' : ''}" data-mtab="login">
            ${user ? 'My Account' : 'Sign In'}
          </button>
          ${!user ? `<button type="button" class="modal-tab ${tab === 'register' ? 'active' : ''}" data-mtab="register">Create Account</button>` : ''}
          <button type="button" class="modal-tab ${tab === 'upgrade' ? 'active' : ''}" data-mtab="upgrade">
            ${icons.lock} <span>Unlock Pro</span>
          </button>
        </div>

        <div class="modal-body">
          ${errorMsg ? `<div class="modal-alert modal-alert-err">${esc(errorMsg)}</div>` : ''}
          ${infoMsg ? `<div class="modal-alert modal-alert-ok">${esc(infoMsg)}</div>` : ''}

          ${tab === 'login' ? (user ? `
            <div class="account-profile-box">
              <div class="account-avatar">${esc(user.name.slice(0, 2).toUpperCase())}</div>
              <div style="flex:1">
                <div style="font-weight:800;font-size:1.05rem">${esc(user.name)}</div>
                <div class="mono muted" style="font-size:0.8rem">${esc(user.identifier)}</div>
                <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
                  <span class="plan-pill ${isPro ? 'plan-pill-pro' : 'plan-pill-free'}">
                    ${isPro ? '★ PRO ACTIVE' : 'FREE PLAN (3 / Unit)'}
                  </span>
                  ${isPro && user.expiresAt ? `<span class="mono muted" style="font-size:0.75rem">Valid until ${new Date(user.expiresAt).toLocaleDateString()}</span>` : ''}
                </div>
              </div>
            </div>
            <p class="muted" style="font-size:0.86rem;margin:14px 0 18px">
              Your progress, mistake analytics, highlights, and Keyword Notebook (Mashq Daftari) are saved privately under this personal account.
            </p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between">
              ${!isPro ? `<button type="button" class="btn btn-primary" data-mtab="upgrade">${icons.lock}<span>Upgrade to Pro</span></button>` : '<span></span>'}
              <button type="button" class="btn btn-secondary" id="btn-modal-logout">Sign Out</button>
            </div>
          ` : `
            <form id="form-login" class="auth-form">
              <label class="auth-field">
                <span>Email, Phone, or Username</span>
                <input type="text" name="identifier" class="ielts-input" placeholder="Enter your email or username" required autocomplete="username" />
              </label>
              <label class="auth-field">
                <span>Password</span>
                <div class="password-field-wrap">
                  <input type="password" name="password" class="ielts-input" placeholder="Enter your password" required autocomplete="current-password" />
                  <button type="button" class="pwd-eye-btn" data-toggle-pwd aria-label="Show password">${icons.eye}</button>
                </div>
              </label>
              <button type="submit" class="btn btn-primary" style="width:100%">Sign In</button>
              <p class="muted" style="font-size:0.82rem;text-align:center;margin:6px 0 0">
                New here? <button type="button" class="link-btn" data-mtab="register">Create a free personal account</button>
              </p>
            </form>
          `) : ''}

          ${tab === 'register' ? `
            <form id="form-register" class="auth-form">
              <label class="auth-field">
                <span>Full Name</span>
                <input type="text" name="name" class="ielts-input" placeholder="Enter your full name" required />
              </label>
              <label class="auth-field">
                <span>Email, Phone, or Username</span>
                <input type="text" name="identifier" class="ielts-input" placeholder="Enter your email or username" required autocomplete="username" />
              </label>
              <label class="auth-field">
                <span>Create Password</span>
                <div class="password-field-wrap">
                  <input type="password" name="password" class="ielts-input" placeholder="At least 6 characters" minlength="6" required autocomplete="new-password" />
                  <button type="button" class="pwd-eye-btn" data-toggle-pwd aria-label="Show password">${icons.eye}</button>
                </div>
              </label>
              <button type="submit" class="btn btn-primary" style="width:100%">Create Personal Account</button>
              <p class="muted" style="font-size:0.8rem;text-align:center;margin:6px 0 0">
                Includes free access to the first 3 listenings in every Unit (21 free sessions) + private Keyword Notebook.
              </p>
            </form>
          ` : ''}

          ${tab === 'upgrade' ? `
            ${lockedContext ? `
              <div class="locked-context-banner">
                ${icons.lock}
                <div>
                  <strong>${esc(lockedContext.unitTitle)} · Activity ${esc(lockedContext.actNum)}</strong> is part of <strong>Pro Studio</strong>.
                  Activities 1–3 in every Unit are free — upgrade once to unlock all 125 exercises &amp; 4 Mock Exams!
                </div>
              </div>
            ` : ''}

            <div class="pricing-grid">
              ${livePlans.map((p) => `
                <div class="pricing-card ${p.popular ? 'is-popular' : ''}">
                  <div class="pricing-badge">${p.discountPercent > 0 ? `-${p.discountPercent}% OFF · ` : ''}${esc(p.badge)}</div>
                  <div class="pricing-name">${esc(p.uzName)}</div>
                  ${p.originalPriceUzs ? `<div class="mono muted" style="font-size:0.8rem;text-decoration:line-through;margin-bottom:2px">${esc(p.originalPriceUzs)}</div>` : ''}
                  <div class="pricing-price" ${p.discountPercent > 0 ? 'style="color:var(--teal)"' : ''}>${esc(p.priceUzs)}</div>
                  <div class="mono muted" style="font-size:0.75rem;margin-bottom:10px">${esc(p.priceUsd)}</div>
                  <ul class="pricing-perks">
                    ${p.perks.map((perk) => `<li>✓ ${esc(perk)}</li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>

            ${hasActivePromo ? `
              <div class="pay-detail-pill" style="margin-bottom:14px;display:flex;flex-direction:column;gap:8px">
                <form id="form-apply-promo" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                  <span style="font-size:0.82rem;font-weight:700">🏷️ Promokod bormi?</span>
                  <input type="text" name="promoCode" class="ielts-input mono" style="flex:1;min-width:140px;max-width:220px;text-transform:uppercase;padding:6px 10px" placeholder="Promokodni kiriting..." value="${esc(promoInput)}" autocomplete="off" />
                  <button type="submit" class="btn btn-secondary btn-sm">Qo‘llash</button>
                  ${promoOk ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-clear-promo">Bekor qilish</button>` : ''}
                </form>
                ${promoMsg ? `<div style="font-size:0.8rem;font-weight:700;color:${promoOk ? 'var(--teal)' : 'var(--danger)'}">${esc(promoMsg)}</div>` : ''}
              </div>
            ` : ''}

            <div class="pay-steps-box">
              <div class="pay-step-col">
                <h4>1. How to Pay (To‘lov qilish)</h4>
                <p style="font-size:0.84rem;color:var(--ink-secondary);margin:0 0 8px">${esc(pay.instructions)}</p>
                <a href="https://t.me/${esc(pay.telegramHandle.replace(/^@/, ''))}" target="_blank" rel="noopener noreferrer" class="pay-detail-pill creator-tg-row">
                  <span class="social-brand-ico">${icons.telegram}</span>
                  <span>Telegram:</span> <strong>${esc(pay.telegramHandle)}</strong>
                </a>
                ${String(pay.cardNumber || '').split('|').map((c) => c.trim()).filter(Boolean).map((card, cIdx) => `
                  <div class="pay-detail-pill" style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                    <div style="min-width:0">
                      <span class="muted" style="font-size:0.74rem">${cIdx === 0 ? 'Card 1' : 'Card 2'} (${esc(pay.cardHolder)}):</span>
                      <div class="mono" style="font-weight:800;font-size:0.86rem">${esc(card)}</div>
                    </div>
                    <button type="button" class="btn btn-secondary btn-sm" data-copy-card="${esc(card.replace(/\s+/g, ''))}">Copy</button>
                  </div>
                `).join('')}
              </div>

              <div class="pay-step-col">
                <h4>2. Activate Your Pro Key</h4>
                ${!user ? `
                  <p style="font-size:0.83rem;color:var(--amber);font-weight:700;margin:0 0 10px">
                    First, sign in or create your personal account so Pro attaches to your profile.
                  </p>
                  <div style="display:flex;gap:8px;margin-bottom:10px">
                    <button type="button" class="btn btn-secondary btn-sm" data-mtab="register">Create Account</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-mtab="login">Sign In</button>
                  </div>
                ` : `
                  <p style="font-size:0.82rem;color:var(--ink-secondary);margin:0 0 8px">
                    Signed in as <strong>${esc(user.name)}</strong>. Enter your activation key below:
                  </p>
                `}
                <form id="form-redeem-key" style="display:flex;gap:8px;flex-wrap:wrap">
                  <input
                    type="text"
                    name="proKey"
                    id="pro-key-input"
                    class="ielts-input mono"
                    style="flex:1;min-width:190px;text-transform:uppercase"
                    placeholder="LS-M3-XXXXXX-XXXXXX (hyphens auto-added)"
                    value="${esc(initialKey)}"
                    maxlength="19"
                    autocomplete="off"
                    required
                  />
                  <button type="submit" class="btn btn-teal btn-sm" ${!user ? 'disabled' : ''}>Activate Pro</button>
                </form>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    overlay.querySelector('#modal-close-btn')?.addEventListener('click', closeAccountModal);
    overlay.querySelectorAll('[data-toggle-pwd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const inp = btn.parentElement?.querySelector('input');
        if (!inp) return;
        const showing = inp.type === 'text';
        inp.type = showing ? 'password' : 'text';
        btn.innerHTML = showing ? icons.eye : icons.eyeOff;
        btn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
      });
    });
    overlay.querySelectorAll('[data-mtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tab = btn.dataset.mtab;
        errorMsg = '';
        infoMsg = '';
        draw();
      });
    });

    overlay.querySelector('#form-login')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      errorMsg = '';
      const fd = new FormData(e.target);
      try {
        const u = await authService.login({ identifier: fd.get('identifier'), password: fd.get('password') });
        onToast?.(`Welcome back, ${u.name}!`);
        closeAccountModal();
        onSuccess?.();
      } catch (err) {
        errorMsg = err.message;
        draw();
      }
    });

    overlay.querySelector('#form-register')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      errorMsg = '';
      const fd = new FormData(e.target);
      try {
        const u = await authService.register({
          name: fd.get('name'),
          identifier: fd.get('identifier'),
          password: fd.get('password'),
        });
        onToast?.(`Personal account created for ${u.name}!`);
        if (lockedContext) {
          tab = 'upgrade';
          infoMsg = 'Account created! Now enter your Pro Activation Key to unlock all 125 exercises.';
          draw();
        } else {
          closeAccountModal();
          onSuccess?.();
        }
      } catch (err) {
        errorMsg = err.message;
        draw();
      }
    });

    overlay.querySelector('#btn-modal-logout')?.addEventListener('click', async () => {
      await authService.logout();
      onToast?.('Signed out safely.');
      closeAccountModal();
      onSuccess?.();
    });

    overlay.querySelectorAll('[data-copy-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const digits = btn.dataset.copyCard;
        navigator.clipboard?.writeText(digits);
        btn.textContent = 'Copied ✓';
        onToast?.('Karta raqami nusxalandi!');
        setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
      });
    });

    overlay.querySelector('#pro-key-input')?.addEventListener('input', (e) => {
      e.target.value = formatProKeyInput(e.target.value);
    });

    overlay.querySelector('#form-apply-promo')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const entered = String(fd.get('promoCode') || '').trim().toUpperCase();
      promoInput = entered;
      const cfg = authService.getPricingConfig();
      const expected = String(cfg.promoCode || '').trim().toUpperCase();
      if (entered && expected && entered === expected && Number(cfg.promoPercent) > 0) {
        appliedPromo = entered;
        promoOk = true;
        promoMsg = `🎉 "${entered}" qo‘llandi — ${cfg.promoPercent}% chegirma!${cfg.promoLabel ? ` (${cfg.promoLabel})` : ''}`;
        onToast?.(`Promokod qo‘llandi: -${cfg.promoPercent}%!`);
      } else {
        appliedPromo = '';
        promoOk = false;
        promoMsg = 'Promokod noto‘g‘ri yoki muddati tugagan.';
      }
      draw();
    });

    overlay.querySelector('#btn-clear-promo')?.addEventListener('click', () => {
      promoInput = '';
      appliedPromo = '';
      promoOk = false;
      promoMsg = '';
      draw();
    });

    overlay.querySelector('#form-redeem-key')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      errorMsg = '';
      const fd = new FormData(e.target);
      try {
        const res = await authService.redeemProKey(fd.get('proKey'));
        onToast?.(`🎉 Pro Unlocked (${res.plan.name})! All 125 exercises are now open.`);
        closeAccountModal();
        onSuccess?.();
      } catch (err) {
        errorMsg = err.message;
        draw();
      }
    });
  };

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeAccountModal();
  });

  draw();
  document.body.appendChild(overlay);

  // Live-refresh latest pricing & card settings from Supabase without blocking modal open
  if (authService.isCloudMode()) {
    authService.refreshPublicSettings().then(() => {
      if (document.body.contains(overlay) && tab === 'upgrade') draw();
    }).catch(() => {});
  }
}
