/**
 * Entitlement & Freemium Paywall Policy
 * - Every Unit (Units 1–7) unlocks its FIRST 2 listening activities for FREE (activityIndex 0 and 1).
 * - Activities from #3 onward (activityIndex >= 2) require an active Pro personal account.
 */

import { authService, PLANS } from './authService.js?v=18';

export const ENTITLEMENT_CONFIG = {
  OPEN_ACCESS: false,
  FREE_ACTIVITIES_PER_UNIT: 3,
};

export const entitlements = {
  isOpenBeta() {
    return ENTITLEMENT_CONFIG.OPEN_ACCESS || authService.isOpenBetaActive();
  },

  isPro() {
    if (this.isOpenBeta() && Boolean(authService.getCurrentUser())) return true;
    return authService.isPro();
  },

  canAccessActivity(unitId, activityIndex = 0) {
    if (activityIndex < ENTITLEMENT_CONFIG.FREE_ACTIVITIES_PER_UNIT) return true;
    if (this.isOpenBeta() && Boolean(authService.getCurrentUser())) return true;
    return authService.isPro();
  },

  getFreeCountPerUnit() {
    return ENTITLEMENT_CONFIG.FREE_ACTIVITIES_PER_UNIT;
  },

  canExportNotebook() {
    return true; // Keep personal study notebook accessible to encourage daily retention
  },

  getPlanBadge() {
    const user = authService.getCurrentUser();
    if (this.isOpenBeta()) {
      if (user) {
        return { label: authService.isPro(user) ? 'PRO · Active' : 'OPEN BETA · All 125 Free', isPro: true };
      }
      return { label: 'Open Beta · Sign In Free', isPro: false };
    }
    if (!user) return { label: 'Guest · 3 Free / Unit', isPro: false };
    if (authService.isPro(user)) {
      const label = user.plan === PLANS.PRO_LIFETIME
        ? 'PRO · Lifetime'
        : user.plan === PLANS.PRO_QUARTERLY
          ? 'PRO · 3 Months'
          : 'PRO · Active';
      return { label, isPro: true };
    }
    return { label: 'Free Account · 3/Unit', isPro: false };
  },
};
