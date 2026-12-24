/**
 * Central Book Data Aggregator & Progress Helpers
 */

import { unit1 } from './units/unit1.js?v=3';
import { unit2 } from './units/unit2.js';
import { unit3 } from './units/unit3.js';
import { unit4 } from './units/unit4.js?v=9';
import { unit5 } from './units/unit5.js';
import { unit6 } from './units/unit6.js';
import { unit7 } from './units/unit7.js?v=9';
import { extractActivityQuestions } from '../engine/grading.js';

export const ALL_UNITS = [unit1, unit2, unit3, unit4, unit5, unit6, unit7];

export function findUnit(unitId) {
  return ALL_UNITS.find((u) => u.id === unitId) || null;
}

export function findActivity(unitId, activityId) {
  const unit = findUnit(unitId);
  if (!unit) return { unit: null, activity: null };
  const activity = unit.activities.find((a) => a.id === activityId) || null;
  return { unit, activity };
}

export function getBookStats(units = ALL_UNITS) {
  let totalActivities = 0;
  let totalAudios = 0;
  let totalQuestions = 0;
  for (const u of units) {
    totalActivities += u.activities.length;
    for (const a of u.activities) {
      if (a.audio) totalAudios++;
      totalQuestions += extractActivityQuestions(a).length;
    }
  }
  return { totalUnits: units.length, totalActivities, totalAudios, totalQuestions };
}

export function getUnitProgress(unit, attempts = {}) {
  let done = 0;
  let scoreSum = 0;
  let qSumDone = 0;
  let totalQuestions = 0;
  for (const act of unit.activities) {
    totalQuestions += extractActivityQuestions(act).length;
    const att = attempts[act.id];
    if (att) {
      done++;
      scoreSum += att.bestScore || 0;
      qSumDone += att.bestTotal || 0;
    }
  }
  const total = unit.activities.length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const avgPct = qSumDone > 0 ? Math.round((scoreSum / qSumDone) * 100) : null;
  return { done, total, pct, avgPct, totalQuestions };
}
