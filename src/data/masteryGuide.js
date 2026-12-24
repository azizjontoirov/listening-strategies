/**
 * Curated IELTS Listening Mastery Playbook
 * Synthesized from Cambridge Assessment / Pauline Cullen / British Council / Micro-Listening frameworks.
 * Zero fluff — strictly high-impact, actionable techniques paired directly with the 7 Units of Listening Strategies.
 */

export const MASTERY_PLAYBOOK = {
  intro: {
    title: 'IELTS Listening Mastery Playbook',
    subtitle: 'Distilled from Cambridge exam authors (Pauline Cullen, British Council, IDP) — zero filler, only the exact acoustic patterns that separate Band 6.5 from Band 8.5.',
  },
  pillars: [
    {
      id: 'distractors',
      badge: 'PILLAR 01 · HIGHEST IMPACT',
      color: '#E11D48',
      title: 'Distractor Anatomy & Self-Correction Signals',
      uzTitle: "Chalg'ituvchi tuzoqlar (Distractors) va o'zini tuzatish signallari",
      summary: 'IELTS never just checks if you heard a word — it tests whether you wait for confirmation. Speakers routinely state a decoy time, price, or option and cancel it 2 seconds later.',
      rules: [
        {
          label: 'The 2-Second Pause Rule',
          detail: 'Never lock in the first number, date, or choice you hear. Keep listening until the speaker moves to the next topic.',
          example: '"We usually meet on Tuesday at 9:30 — oh, hang on, the hall is booked, so let’s make it Thursday at 10:30 instead." → Answer: Thursday 10:30.',
        },
        {
          label: 'Pivot / Cancellation Words (Red Alerts)',
          detail: 'When you hear these words, the PREVIOUS fact is almost always cancelled and the REAL answer immediately follows:',
          chips: ['actually', 'however', 'oh sorry / pardon me', 'on second thought', 'instead', 'used to / previously', 'unfortunately', 'except', 'rather than'],
        },
        {
          label: 'Shared-Agreement Trap (Parts 1 & 3)',
          detail: 'In dialogues, Speaker A proposes Option A, Speaker B hesitates ("I’m not sure about that..."), and they compromise on Option C. Track who AGREES, not who speaks first.',
        },
      ],
    },
    {
      id: 'connected-speech',
      badge: 'PILLAR 02 · ACOUSTIC DECODING',
      color: '#0D9488',
      title: 'Connected Speech & Weak Forms Decoder',
      uzTitle: "Ulanib aytiladigan nutq (Connected Speech) — nega native speaker 'yutib' yuborgandek eshitiladi?",
      summary: 'Native speakers do not mumble — English phonology systematically blends, drops, and links sounds across word boundaries. Training your ear on these 4 mechanisms unlocks Part 3 & Part 4 clarity.',
      rules: [
        {
          label: '1. C-V Linking (Consonant → Vowel)',
          detail: 'A final consonant jumps onto the next word starting with a vowel.',
          example: '"an apple" → sounds like "a napple" · "turn it off" → "tur-ni-toff" · "check out" → "che-kout".',
        },
        {
          label: '2. Elision (Vanishing /t/ and /d/)',
          detail: 'Between two consonants, /t/ and /d/ frequently disappear in natural British & Australian speech.',
          example: '"next door" → "nex door" · "most common" → "mos common" · "old man" → "ol man".',
        },
        {
          label: '3. Assimilation (Sound Blending)',
          detail: 'Touching sounds morph to save mouth movement.',
          example: '"ten pounds" → "tem pounds" · "green bag" → "greem bag" · "did you" → "didja".',
        },
        {
          label: '4. Grammar as Your Safety Net',
          detail: 'Weak plural "-s" and past "-ed" endings vanish easily in fast speech. Check the grammar around the blank! If the sentence says "several ____" or "two ____", you MUST write the plural even if the /s/ sounded soft.',
        },
      ],
    },
    {
      id: 'signposting',
      badge: 'PILLAR 03 · NAVIGATION',
      color: '#2D4A9E',
      title: 'Signposting Roadmap Markers (Never Lose Your Place)',
      uzTitle: "Yo'naltiruvchi so'zlar (Signposting) — matnda adashib qolmaslik siri",
      summary: 'In Unit 5, Unit 6, and Part 4 lectures, losing your place costs 3–4 questions in a row. Treat discourse markers as GPS anchors tied to question headings.',
      rules: [
        {
          label: 'Topic Shift Anchors',
          detail: 'Signals the audio has moved to the next bullet or table row:',
          chips: ['First of all', 'Turning now to...', 'Moving on to...', 'Let’s look at the next...', 'Another key factor is...', 'Finally'],
        },
        {
          label: 'Cause, Effect & Emphasis',
          detail: 'Answers in summaries (Unit 6) frequently sit right after emphasis markers:',
          chips: ['As a result', 'Consequently', 'What is crucial is...', 'In other words', 'Notably', 'Primarily'],
        },
        {
          label: 'Emergency Recovery Protocol',
          detail: 'Always scan TWO questions ahead (current + next). If you hear the anchor word for Q15 while still waiting for Q14, abandon Q14 immediately and catch Q15 — never sacrifice 5 marks chasing 1 missed word.',
        },
      ],
    },
    {
      id: 'micro-listening',
      badge: 'PILLAR 04 · DAILY TRAINING LOOP',
      color: '#E85D2A',
      title: 'The 5-Step Micro-Listening & Keyword Table Method',
      uzTitle: "5 bosqichli Micro-Listening va Keyword Table (Mashq daftari) metodi",
      summary: 'Taking test after test without deep post-listening analysis keeps learners stuck at Band 6.0–6.5. Use this exact studio loop on every activity in this platform:',
      rules: [
        {
          label: 'Step 1 — Exam-Condition First Listen',
          detail: 'Play the MP3 once at 1.0x without pausing. Use the Highlighter to mark anchor nouns and word limits BEFORE pressing Play.',
        },
        {
          label: 'Step 2 — Re-Listen to Mistakes BEFORE Opening Transcript',
          detail: 'After clicking Check & Analyze, keep the Transcript closed for 60 seconds! Replay only the missed lines with our −5s button or A-B Loop to see if your ear catches it the second time.',
        },
        {
          label: 'Step 3 — Transcript Forensic Check',
          detail: 'Open the Transcript and compare the exact question word vs. the exact spoken paraphrase. Highlight the spoken phrase and click "+ Keyword" to drop it straight into your Keyword Table.',
        },
        {
          label: 'Step 4 — Tag Your Root Cause (TR / PR / SP / NM / LC)',
          detail: 'Every missed answer gets a Mistake Tag. After 10 exercises, your Notebook Analytics reveals your #1 score leak (e.g., 45% Spelling or 60% Distractors).',
        },
        {
          label: 'Step 5 — 10-Second Shadowing with A-B Loop',
          detail: 'Set an A-B Loop around the hardest 8–10 seconds in the audio player and shadow the speaker out loud 3 times. What your mouth can produce, your ear will decode effortlessly on exam day.',
        },
      ],
    },
    {
      id: 'traps',
      badge: 'PILLAR 05 · HIGH-FREQUENCY TRAPS',
      color: '#D97706',
      title: 'Numbers, Spelling & Map Anchoring Cheat Sheet',
      uzTitle: "Raqamlar, Imlo (Spelling) va Xarita (Map) bo'yicha eng ko'p uchraydigan tuzoqlar",
      summary: 'Units 1, 2, and 3 train the exact micro-skills where students lose the easiest 5–8 marks in IELTS Parts 1 & 2.',
      rules: [
        {
          label: '-teen vs. -ty Stress Rule',
          detail: '13–19 stress the SECOND syllable (thir-TEEN, fif-TEEN); 30–90 stress the FIRST syllable (THIR-ty, FIF-ty). Listen to rhythm, not just consonants.',
        },
        {
          label: 'British Phone & Postcode Conventions',
          detail: '"0" is spoken as "oh" (never letter O in digits). "Double 7" = 77; "Triple 4" = 444. UK postcodes follow letter-digit patterns like BN3 1AL, W5 5RF, SE23.',
        },
        {
          label: 'Top 15 IELTS Spelling Killers',
          detail: 'Double-check these high-frequency exam words every time:',
          chips: ['accommodation', 'environment', 'government', 'February', 'Wednesday', 'library', 'committee', 'necessary', 'separate', 'questionnaire', 'restaurant', 'catalogue', 'maintenance', 'chauffeur', 'colleague'],
        },
        {
          label: 'Map Compass & Reference Anchoring (Unit 3)',
          detail: 'Before audio starts: (1) Find the "Start / Entrance / You are here" point, (2) Note street names & landmarks already labeled, (3) Mentally orient your left/right as you "walk" down the road in the direction the speaker faces.',
        },
      ],
    },
  ],
  paraphraseBank: [
    { written: 'Inexpensive / Economical', spoken: 'budget-friendly · reasonably priced · cheap · won’t cost much', freq: 'Very High' },
    { written: 'Decrease / Decline', spoken: 'drop · fall · go down · dip · shrink · cut back', freq: 'Very High' },
    { written: 'Primary / Main', spoken: 'principal · chief · key · most important · above all', freq: 'High' },
    { written: 'Currently / At present', spoken: 'at the moment · nowadays · for the time being · these days', freq: 'High' },
    { written: 'Prohibit / Ban', spoken: 'not allowed · forbidden · strictly off-limits · out of the question', freq: 'High' },
    { written: 'Renovate / Refurbish', spoken: 'do up · modernize · completely rebuilt · given a facelift', freq: 'High' },
    { written: 'Mandatory / Compulsory', spoken: 'have to · must · required · essential · no choice', freq: 'Very High' },
    { written: 'Drawback / Disadvantage', spoken: 'downside · shortcoming · snag · problem with it is...', freq: 'High' },
    { written: 'Temporary', spoken: 'for a short while · just for a month · until we find...', freq: 'Medium' },
    { written: 'Adjacent to / Opposite', spoken: 'right next door · directly across from · facing · just beyond', freq: 'Very High' },
  ],
};
