# Listening Strategies Acoustic Lab — Unit Data Schema

Every unit file lives at `d:/IELTS2/Listening/app/src/data/units/unit{N}.js` and exports a single ES module constant:
`export const unit{N} = { ... };`

## Unit Object
```js
export const unit1 = {
  id: 'unit-1',
  number: 1,
  title: 'Letters, Numbers & Numeral Relationships',
  shortTitle: 'Letters & Numbers',
  subtitle: 'Phone numbers, addresses, spelling, timetables, percentages & data tables',
  accentColor: '#E85D2A',
  badge: 'UNIT 01',
  isPracticeTestUnit: false, // true only for Unit 7
  strategyTip: {
    heading: 'Master Digits, Spelling & Rapid Corrections',
    summary: '...',
    bullets: ['...', '...', '...']
  },
  activities: [ /* Activity[] */ ]
};
```

## Activity Object
```js
{
  id: 'u1-a01',              // unit 1..6: 'u{U}-a{NN}' (zero-padded 2 digits, or 'u1-a12a', 'u1-a12b'); unit 7: 'u7-t1'..'u7-t4'
  unitId: 'unit-1',
  num: '1',                  // Display label: '1', '12A', 'Test 1'
  title: 'Telephone Numbers & Names',
  skillTag: 'Numbers & Spelling',
  audio: 'audio/unit-1/u1-a01.mp3', // exact relative path or null if no MP3 (u4-a09 and u7-t1..t4)
  duration: '01:45',         // from audioManifest.json or null
  recommendedMinutes: 4,     // 3-8 for activities, 30 for full practice tests
  instructions: 'Listen to the following short dialogues and fill in the missing information.',
  // For Units 1-6 use `blocks`. For Unit 7 Practice Tests use `sections: [{ id: 's1', title: 'Section 1', questionRange: '1-10', blocks: [...] }, ...]`.
  blocks: [ /* Block[] */ ],
  tapescript: [
    // Each paragraph/turn. Empty array only if completely missing from PDF scan (add a note line explaining).
    { section: 'Dialogue 1', speaker: 'A', text: '...' },
    { speaker: 'B', text: '...' }
  ],
  keyVocabulary: [
    // 2-5 notable keywords / traps / paraphrases from this activity (optional helper for Study Notebook)
    { questionWord: '...', audioPhrase: '...', note: '...', category: 'Distractor' } // category: 'Synonym' | 'Distractor' | 'Spelling' | 'Number' | 'Expression'
  ]
}
```

## Supported Block Types

### 1. `instructions` (Optional section/task header or example callout)
```js
{
  type: 'instructions',
  heading: 'Task 1',
  text: 'You are going to listen to...',
  example: { prompt: 'Example: The director is Mr. Cole.', answer: 'Mr. Smith' } // optional
}
```

### 2. `visual` (Image or interactive SVG)
```js
{
  type: 'visual',
  visualType: 'image', // or 'svg'
  src: 'assets/images/u3-a03-suspects.png', // for visualType === 'image'
  svgId: 'u1-a17-pies',                     // for visualType === 'svg'
  caption: 'British Trade by Geographical Distribution (1987)',
  alt: 'Two pie charts showing British exports and imports'
}
```
Supported `svgId` values:
- `u1-a17-pies` (Unit 1 Act 17 Exports & Imports pie charts)
- `u3-a08-maps` (Unit 3 Act 8 four maps A-D)
- `u3-a09-town` (Unit 3 Act 9 town map with lots 1-8)
- `u3-a10-street` (Unit 3 Act 10 street plan)
- `u3-a11-maple` (Unit 3 Act 11 Maple Town map A-I)
- `u3-a12-town` (Unit 3 Act 12 town plan A-L)
- `u3-a14-campus` (Unit 3 Act 14 campus map)
- `u3-a16-room` (Unit 3 Act 16 Kevin's bed-sitting room floor plan)
- `u3-a17-village` (Unit 3 Act 17 Sally's village map with numbered houses)
- `u3-a18-timetable` (Unit 3 Act 18 InterCity London -> Nottingham timetable)
- `u3-a19-graph` (Unit 3 Act 19 London Zoo / Kew Gardens / Regent's Park line graph)
- `u3-a20-graph` (Unit 3 Act 20 Exhibition Centre / Museum / Art Gallery line graph)
- `u7-t4-campus` (Unit 7 Test 4 Q15-17 Campus map A-G)

### 3. `questions` (List or grid of questions)
```js
{
  type: 'questions',
  heading: 'Questions 1-5',          // optional
  instruction: 'Write NO MORE THAN THREE WORDS.', // optional
  layout: 'list',                    // 'list' | 'grid-2'
  items: [
    // Text blank (inline with {{blank}} OR trailing if no {{blank}})
    {
      id: 'q1',
      num: '1',
      kind: 'text',
      prompt: 'Police are looking for the wanted man for {{blank}}.',
      answers: ['questioning'],
      displayAnswer: 'questioning'
    },
    // Tick (✓) or write correction
    {
      id: 'q2',
      num: '2',
      kind: 'tick-or-change',
      prompt: "It's cheaper to make a call before 6 pm.",
      answers: ['after 6 pm', 'after 6pm', 'after 6:00 pm'],
      displayAnswer: 'after 6 pm'
    },
    // Single-choice MCQ (buttons/radio)
    {
      id: 'q3',
      num: '3',
      kind: 'mcq',
      prompt: 'Where does the conversation take place?',
      options: [
        { value: 'A', label: 'A. Office' },
        { value: 'B', label: 'B. Bookshop' },
        { value: 'C', label: 'C. Bench' },
        { value: 'D', label: 'D. Ticket counter' }
      ],
      answers: ['A'],
      displayAnswer: 'A'
    },
    // Multi-select MCQ (checkboxes)
    {
      id: 'q4',
      num: '4',
      kind: 'mcq-multi',
      prompt: 'Circle TWO letters that apply.',
      options: [
        { value: 'A', label: 'A. ...' },
        { value: 'B', label: 'B. ...' },
        { value: 'C', label: 'C. ...' }
      ],
      answers: ['B', 'C'], // exact set of required option values
      displayAnswer: 'B, C'
    },
    // Compact pill selector (T/F, T/F/N, T/F/?, A/I/N, A/B/C/D, 1-8)
    {
      id: 'q5',
      num: '5',
      kind: 'choice-pill',
      prompt: 'He is married.',
      options: ['T', 'F', 'N'],
      answers: ['F'],
      displayAnswer: 'F'
    }
  ]
}
```

### 4. `cloze` (Dialogues, notes, summaries with inline numbered blanks)
```js
{
  type: 'cloze',
  heading: 'Summary',
  lines: [
    'A: Good morning. Could I speak to {{q1}}, please?',
    'B: Certainly. The phone number is {{q2}}.'
  ],
  blanks: {
    q1: { num: '1', answers: ['Miss Jones'], displayAnswer: 'Miss Jones', width: 'md' },
    q2: { num: '2', answers: ['4013745'], displayAnswer: '4013745', width: 'sm' }
  }
}
```

### 5. `form` (Boxed IELTS Forms)
```js
{
  type: 'form',
  formTitle: 'APPLICATION FORM',
  rows: [
    { label: 'Name', value: 'Caesar' }, // static row
    { label: 'Surname', field: { id: 'q5', num: '5', kind: 'text', answers: ['...'] } },
    { label: 'Date & Time', fields: [
      { id: 'q6', num: '6', kind: 'text', prefix: 'Date:', answers: ['2nd March', '2 March'] },
      { id: 'q7', num: '7', kind: 'text', prefix: 'Time:', answers: ['8:50', '8.50'] }
    ]}
  ]
}
```

### 6. `table` (Colorful IELTS Tables)
```js
{
  type: 'table',
  tableTitle: 'Undergraduate Students at the University',
  headers: ['Field', 'Men', 'Women'],
  rows: [
    ['Total', { id: 'q1', num: '1', kind: 'text', answers: ['3472', '3,472'] }, { id: 'q2', num: '2', kind: 'text', answers: ['2742', '2,742'] }],
    ['Science', '1137', { id: 'q3', num: '3', kind: 'text', answers: ['616'] }]
  ]
}
```
A table cell may ALSO be a string containing `{{qId}}` placeholders if `blanks: { qId: { num, answers, ... } }` is provided on the table block.

## Critical Rules for Validating Unit Files
1. Every question `id` MUST be unique within its activity (e.g., `q1`, `q2`, ..., or `t1-q1`, `t2-q1`).
2. Every question MUST have a non-empty `answers` array of strings. Include reasonable official equivalents (e.g., `['£50', '50 pounds', '50']`, `['2:45', '02:45']`, `['✓', 'correct']` for tick-or-change ticks).
3. Use valid ES module JavaScript syntax (`export const unitX = ...`). Never use raw unescaped newlines inside single/double quoted strings.
4. Preserve all original book questions, answers, and tapescripts faithfully. Where a book answer key page was skipped in the PDF scan (e.g., Unit 1 Act 18 Q19-25, Act 19, Act 20), derive exact answers directly from the verbatim Tapescript and mark cleanly.
