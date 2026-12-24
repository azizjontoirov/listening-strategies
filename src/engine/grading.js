/**
 * IELTS Smart Auto-Grading, Normalization, Band Score & Mistake Classification Engine.
 */

const UK_US_MAP = {
  colour: 'color', colours: 'colors',
  centre: 'center', centres: 'centers',
  programme: 'program', programmes: 'programs',
  travelling: 'traveling', travelled: 'traveled', traveller: 'traveler',
  cheque: 'check', cheques: 'checks',
  catalogue: 'catalog', catalogues: 'catalogs',
  licence: 'license',
  favour: 'favor', favourite: 'favorite',
  organisation: 'organization', organisations: 'organizations',
  practising: 'practicing',
  jewellery: 'jewelry',
  kilometre: 'kilometer', kilometres: 'kilometers',
  metre: 'meter', metres: 'meters',
  neighbour: 'neighbor', neighbours: 'neighbors',
  theatre: 'theater', theatres: 'theaters',
  recognise: 'recognize', organise: 'organize',
  grey: 'gray',
  realise: 'realize',
  enrolment: 'enrollment',
  defence: 'defense',
  offence: 'offense',
  counsellor: 'counselor', counselling: 'counseling',
  cancelling: 'canceling', cancelled: 'canceled',
  modelling: 'modeling',
  storey: 'story',
  tyre: 'tire',
  flat: 'flat',
};

const WORD_NUMS = {
  zero: '0', oh: '0', one: '1', two: '2', three: '3', four: '4', five: '5',
  six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
  eleven: '11', twelve: '12', thirteen: '13', fourteen: '14', fifteen: '15',
  sixteen: '16', seventeen: '17', eighteen: '18', nineteen: '19', twenty: '20',
  thirty: '30', forty: '40', fifty: '50', sixty: '60', seventy: '70', eighty: '80', ninety: '90',
};

const MONTHS = {
  jan: 'january', feb: 'february', mar: 'march', apr: 'april', may: 'may',
  jun: 'june', jul: 'july', aug: 'august', sep: 'september', sept: 'september',
  oct: 'october', nov: 'november', dec: 'december',
};

const TICK_TOKENS = new Set(['✓', '✔', 'v', 'tick', 'correct', 'right', 'ok', 'yes', 'true']);
const CROSS_TOKENS = new Set(['×', 'x', '✗', '✘', 'cross', 'no', 'wrong']);

function normalizeBase(raw) {
  if (raw === null || raw === undefined) return '';
  let s = String(raw).trim().toLowerCase();

  // Preserve special tick/cross symbols early
  if (s === '✓✓' || s === 'vv' || s === 'double tick') return '✓✓';
  if (s === '✓' || s === '✔') return '✓';
  if (s === '×' || s === '✗' || s === '✘') return '×';
  if (s === '?') return '?';

  // Replace smart apostrophes, dashes, spaces
  s = s.replace(/[’‘`]/g, "'").replace(/[–—]/g, '-').replace(/\s+/g, ' ');
  // Normalize times like 9.30 or 09:30 -> 9:30
  s = s.replace(/\b0?(\d{1,2})[.;:](\d{2})\b/g, '$1:$2');
  // Normalize am / pm spacing: 9:30 a.m. -> 9:30 am
  s = s.replace(/\ba\.?\s*m\.?\b/g, 'am').replace(/\bp\.?\s*m\.?\b/g, 'pm');
  // Remove commas inside numbers: 3,472 -> 3472
  s = s.replace(/(\d),(\d{3})\b/g, '$1$2');
  // Normalize currency: £ 50 -> £50, 50 pounds -> £50
  s = s.replace(/£\s*(\d+(?:\.\d+)?)/g, '£$1');
  s = s.replace(/\$\s*(\d+(?:\.\d+)?)/g, '$$$1');
  s = s.replace(/\b(\d+(?:\.\d+)?)\s*pounds?\b/g, '£$1');
  s = s.replace(/\b(\d+(?:\.\d+)?)\s*dollars?\b/g, '$$$1');
  s = s.replace(/\b(\d+(?:\.\d+)?)\s*percent\b/g, '$1%');
  s = s.replace(/\b(\d+(?:\.\d+)?)\s*per\s*cent\b/g, '$1%');
  // Strip outer punctuation (keep £, $, %, ?, /, :, -, ')
  s = s.replace(/^[\s.,;()"']+/, '').replace(/[\s.,;()"']+$/, '');
  // Standardize UK/US spellings and month abbreviations token-by-token
  s = s.split(' ').map((tok) => {
    const clean = tok.replace(/[.,]$/, '');
    if (UK_US_MAP[clean]) return UK_US_MAP[clean];
    if (MONTHS[clean]) return MONTHS[clean];
    return clean;
  }).join(' ');
  return s.replace(/\s+/g, ' ').trim();
}

function stripOptionalDecorations(norm) {
  let s = norm;
  // Remove leading articles
  s = s.replace(/^(a|an|the)\s+/i, '');
  // Remove trailing/leading currency or % for lenient numeric match
  s = s.replace(/^[£$]/, '').replace(/%$/, '');
  // Remove ordinal suffixes on dates: 2nd -> 2, 14th -> 14
  s = s.replace(/\b(\d+)(st|nd|rd|th)\b/g, '$1');
  // Remove spaces inside phone numbers / postcodes if pure digits or alphanumeric code
  return s.trim();
}

function compactCode(s) {
  return s.replace(/[\s\-./:]/g, '');
}

function swapDateOrder(s) {
  // "2 march" <-> "march 2"
  const m1 = s.match(/^(\d{1,2})\s+([a-z]+)$/);
  if (m1) return `${m1[2]} ${m1[1]}`;
  const m2 = s.match(/^([a-z]+)\s+(\d{1,2})$/);
  if (m2) return `${m2[2]} ${m2[1]}`;
  return null;
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function matchSingleText(userRaw, targetRaw) {
  const u = normalizeBase(userRaw);
  const t = normalizeBase(targetRaw);
  if (!u) return false;
  if (u === t) return true;

  // Tick / Cross handling
  if (t === '✓' && TICK_TOKENS.has(u)) return true;
  if (t === '×' && CROSS_TOKENS.has(u)) return true;

  // Strip optional articles / % / £ / ordinals
  const us = stripOptionalDecorations(u);
  const ts = stripOptionalDecorations(t);
  if (us && us === ts) return true;

  // Date order swap ("14 april" == "april 14")
  const swapped = swapDateOrder(us);
  if (swapped && swapped === ts) return true;

  // Number word equivalence ("one" == "1", "an hour" == "1 hour")
  const uNum = us.split(' ').map((w) => WORD_NUMS[w] || w).join(' ');
  const tNum = ts.split(' ').map((w) => WORD_NUMS[w] || w).join(' ');
  if (uNum === tNum) return true;

  // Pure digit/phone/postcode spacing equivalence (e.g., "602 5795942" == "6025795942", "BN3 1AL" == "BN31AL")
  if (/\d/.test(ts) && compactCode(us) === compactCode(ts)) return true;

  // Optional am/pm when target includes or omits it (e.g., "9:30" vs "9:30 am")
  const uNoAmPm = us.replace(/\s*(am|pm)$/, '').trim();
  const tNoAmPm = ts.replace(/\s*(am|pm)$/, '').trim();
  if (/\d:\d{2}/.test(tNoAmPm) && uNoAmPm === tNoAmPm) return true;

  // Slash-separated accepted variants inside a single answer string ("film / movie")
  if (targetRaw.includes('/')) {
    const parts = targetRaw.split('/').map((p) => p.trim()).filter(Boolean);
    if (parts.length > 1 && parts.some((p) => matchSingleText(userRaw, p))) return true;
  }

  // Semicolon-separated multi-item answers ("9:30; 11:30") — allow comma or "and"
  if (targetRaw.includes(';')) {
    const tParts = targetRaw.split(';').map((p) => normalizeBase(p)).sort();
    const uParts = userRaw.split(/[;,]|(?:\band\b)/i).map((p) => normalizeBase(p)).filter(Boolean).sort();
    if (tParts.length === uParts.length && tParts.every((tp, i) => matchSingleText(uParts[i], tp))) {
      return true;
    }
  }

  return false;
}

export function gradeQuestion(question, userValue) {
  const accepted = Array.isArray(question.answers) ? question.answers : [String(question.answers || '')];
  const displayAnswer = question.displayAnswer || accepted.join(' / ');

  if (question.kind === 'mcq-multi') {
    const expectedSet = new Set(accepted.map((a) => String(a).trim().toUpperCase()));
    const userArr = Array.isArray(userValue)
      ? userValue.map((v) => String(v).trim().toUpperCase())
      : String(userValue || '').split(/[,\s]+/).map((v) => v.trim().toUpperCase()).filter(Boolean);
    const userSet = new Set(userArr);
    const isEmpty = userSet.size === 0;
    const isCorrect = !isEmpty && expectedSet.size === userSet.size && [...expectedSet].every((x) => userSet.has(x));
    return {
      questionId: question.id,
      num: question.num,
      userAnswer: [...userSet].sort().join(', '),
      displayAnswer,
      isCorrect,
      isEmpty,
      suggestedCategory: isCorrect ? null : (isEmpty ? 'UN' : 'TR'),
    };
  }

  const userStr = typeof userValue === 'string' ? userValue.trim() : String(userValue ?? '').trim();
  const isEmpty = !userStr;
  const isCorrect = !isEmpty && accepted.some((ans) => matchSingleText(userStr, ans));

  let suggestedCategory = null;
  if (!isCorrect) {
    if (isEmpty) {
      suggestedCategory = 'UN'; // Unanswered
    } else {
      const uNorm = stripOptionalDecorations(normalizeBase(userStr));
      const tNorms = accepted.map((a) => stripOptionalDecorations(normalizeBase(a)));
      const hasDigit = tNorms.some((t) => /\d/.test(t));
      const minDist = Math.min(...tNorms.map((t) => levenshtein(uNorm, t)));
      if (hasDigit && /\d/.test(uNorm)) {
        suggestedCategory = 'NM'; // Number / Date / Time slip
      } else if (uNorm.length >= 3 && minDist <= 2) {
        suggestedCategory = 'SP'; // Spelling / Plural slip
      } else if (question.kind === 'mcq' || question.kind === 'choice-pill' || question.kind === 'tick-or-change') {
        suggestedCategory = 'TR'; // Distractor / Misread trap
      } else {
        suggestedCategory = 'PR'; // Paraphrase / Missed keyword
      }
    }
  }

  return {
    questionId: question.id,
    num: question.num,
    userAnswer: userStr,
    displayAnswer,
    isCorrect,
    isEmpty,
    suggestedCategory,
  };
}

/**
 * Extract all gradable Question objects from an Activity (supports blocks and Unit 7 sections).
 */
export function extractActivityQuestions(activity) {
  const list = [];
  const visitBlock = (block) => {
    if (!block) return;
    if (block.type === 'questions' && Array.isArray(block.items)) {
      list.push(...block.items);
    } else if (block.type === 'cloze' && block.blanks) {
      for (const [id, spec] of Object.entries(block.blanks)) {
        list.push({ id, kind: 'text', ...spec });
      }
    } else if (block.type === 'form' && Array.isArray(block.rows)) {
      for (const row of block.rows) {
        if (row.field) list.push(row.field);
        if (Array.isArray(row.fields)) list.push(...row.fields);
      }
    } else if (block.type === 'table') {
      if (Array.isArray(block.rows)) {
        for (const row of block.rows) {
          for (const cell of row) {
            if (cell && typeof cell === 'object' && cell.id) {
              list.push(cell);
            }
          }
        }
      }
      if (block.blanks) {
        for (const [id, spec] of Object.entries(block.blanks)) {
          if (!list.some((q) => q.id === id)) {
            list.push({ id, kind: 'text', ...spec });
          }
        }
      }
    }
  };

  if (Array.isArray(activity.sections)) {
    for (const sec of activity.sections) {
      (sec.blocks || []).forEach(visitBlock);
    }
  }
  if (Array.isArray(activity.blocks)) {
    activity.blocks.forEach(visitBlock);
  }
  return list;
}

export function gradeActivity(activity, userAnswers = {}) {
  const questions = extractActivityQuestions(activity);
  const items = questions.map((q) => gradeQuestion(q, userAnswers[q.id]));
  const score = items.filter((i) => i.isCorrect).length;
  const total = items.length;
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  const band = calculateIeltsBand(score, total);

  const mistakeBreakdown = { TR: 0, PR: 0, SP: 0, NM: 0, LC: 0, UN: 0 };
  items.forEach((i) => {
    if (!i.isCorrect && i.suggestedCategory) {
      mistakeBreakdown[i.suggestedCategory] = (mistakeBreakdown[i.suggestedCategory] || 0) + 1;
    }
  });

  return { score, total, percent, band, items, mistakeBreakdown };
}

export function calculateIeltsBand(score, total) {
  if (!total) return 0;
  const scaled40 = Math.round((score / total) * 40);
  if (scaled40 >= 39) return 9.0;
  if (scaled40 >= 37) return 8.5;
  if (scaled40 >= 35) return 8.0;
  if (scaled40 >= 32) return 7.5;
  if (scaled40 >= 30) return 7.0;
  if (scaled40 >= 26) return 6.5;
  if (scaled40 >= 23) return 6.0;
  if (scaled40 >= 18) return 5.5;
  if (scaled40 >= 16) return 5.0;
  if (scaled40 >= 13) return 4.5;
  if (scaled40 >= 10) return 4.0;
  if (scaled40 >= 8) return 3.5;
  if (scaled40 >= 6) return 3.0;
  return 2.5;
}

export const MISTAKE_META = {
  TR: { code: 'TR', label: 'Distractor Trap', uz: "Chalg'ituvchi tuzoq", color: '#E11D48', desc: 'Speaker corrected themselves or offered a decoy option.' },
  PR: { code: 'PR', label: 'Paraphrase Missed', uz: 'Sinonim / Parafraza', color: '#7C3AED', desc: 'Audio used a synonym instead of the exact question word.' },
  SP: { code: 'SP', label: 'Spelling / Plural', uz: "Imlo / Ko'plik (-s)", color: '#D97706', desc: 'Heard correctly, but misspelled or missed plural -s.' },
  NM: { code: 'NM', label: 'Number / Date Slip', uz: 'Raqam / Sana xatosi', color: '#0284C7', desc: 'Mixed up digits, times, dates, or currency.' },
  LC: { code: 'LC', label: 'Lost Focus', uz: "Diqqat bo'linishi", color: '#475569', desc: 'Lost track of audio flow or lagged behind.' },
  UN: { code: 'UN', label: 'Unanswered', uz: 'Javob yozilmagan', color: '#94A3B8', desc: 'Blank left empty during playback.' },
};
