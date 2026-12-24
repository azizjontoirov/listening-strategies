export const unit7 = {
  id: 'unit-7',
  number: 7,
  title: 'Practice Tests',
  shortTitle: 'Practice Tests',
  subtitle: 'Four full-length IELTS Listening mock exams spanning Sections 1–4 and all exam task types',
  accentColor: '#BE123C',
  badge: 'MOCK EXAMS',
  isPracticeTestUnit: true,
  strategyTip: {
    heading: 'Build Full-Test Stamina Across All Four IELTS Sections',
    summary:
      'Unit 7 presents four complete IELTS Listening Practice Tests (158 questions total) progressing from everyday social conversations in Section 1 to extended talks and academic monologues in Section 4.',
    bullets: [
      'Run full mock exams in CD-IELTS Exam Mode (~30 minutes per test) to train single-play concentration and use the section tabs during transition pauses to preview upcoming items.',
      'Check every instruction carefully — note strict word limits ("NO MORE THAN THREE WORDS"), special symbols (✓✓ / ✓ / ×), tick-or-change corrections, map matching, and rating scales.',
      'After grading, open the original book tapescript reference pages in the side panel and log missed distractors or paraphrases into your Mashq Daftari.'
    ]
  },
  activities: [
    // =========================================================================
    // TEST 1 (38 Questions)
    // =========================================================================
    {
      id: 'u7-t1',
      unitId: 'unit-7',
      num: 'Test 1',
      title: 'Practice Test 1 — Student Union, Welfare & College Finance',
      skillTag: 'Full Mock Exam · 38 Questions',
      audio: 'audio/unit-7/u7-t1.mp3',
      duration: 'Full Test',
      recommendedMinutes: 30,
      instructions:
        'Complete all four sections of Practice Test 1. You will hear conversations and speeches about Student Union services, welfare and emergency loans, Ealing College orientation, and Student Union finances.',
      sections: [
        {
          id: 's1',
          title: 'Section 1',
          questionRange: '1-10',
          blocks: [
            {
              type: 'instructions',
              heading: 'Questions 1–4',
              text: 'Decide which of the pictures or labels best fits what you hear on the tape, and choose the correct letter.'
            },
            {
              type: 'visual',
              visualType: 'image',
              src: 'assets/images/u7-t1-q1-places.png',
              caption: 'Question 1 — Location Pictures (A–D)',
              alt: 'Four illustrations: A office desk, B bookshop stall, C bench, D ticket counter'
            },
            {
              type: 'questions',
              layout: 'list',
              items: [
                {
                  id: 'q1',
                  num: '1',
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
                {
                  id: 'q2',
                  num: '2',
                  kind: 'mcq',
                  prompt: 'Which office helps overseas students with their particular problems?',
                  options: [
                    { value: 'A', label: 'A. SPORTS CLUB' },
                    { value: 'B', label: 'B. UNION SOCIETIES' },
                    { value: 'C', label: 'C. ACCOMMODATION OFFICE' },
                    { value: 'D', label: 'D. WELFARE OFFICE' }
                  ],
                  answers: ['D'],
                  displayAnswer: 'D'
                }
              ]
            },
            {
              type: 'visual',
              visualType: 'image',
              src: 'assets/images/u7-t1-q3-sports.png',
              caption: 'Question 3 — Sport Pictures (A–D)',
              alt: 'Four silhouettes: A basketball, B badminton, C wrestling, D motorcycling'
            },
            {
              type: 'questions',
              layout: 'list',
              items: [
                {
                  id: 'q3',
                  num: '3',
                  kind: 'mcq',
                  prompt: "What kind of sport doesn't the student mention?",
                  options: [
                    { value: 'A', label: 'A. Basketball' },
                    { value: 'B', label: 'B. Badminton' },
                    { value: 'C', label: 'C. Wrestling' },
                    { value: 'D', label: 'D. Motorcycling' }
                  ],
                  answers: ['D'],
                  displayAnswer: 'D'
                },
                {
                  id: 'q4',
                  num: '4',
                  kind: 'mcq',
                  prompt: 'Where can the Filipino student find his compatriots at the school?',
                  options: [
                    { value: 'A', label: 'A. TRAINING SESSIONS' },
                    { value: 'B', label: 'B. FILIPINO SOCIETY' },
                    { value: 'C', label: 'C. BADMINTON COURT' },
                    { value: 'D', label: 'D. BASKETBALL TEAM' }
                  ],
                  answers: ['B'],
                  displayAnswer: 'B'
                }
              ]
            },
            {
              type: 'form',
              instruction: 'Questions 5–10: Fill in the gaps numbered 5–10.',
              formTitle: 'STUDENT UNION SURVEY FORM',
              rows: [
                { label: 'Name', value: 'Caesar' },
                {
                  label: 'Surname',
                  field: {
                    id: 'q5',
                    num: '5',
                    kind: 'text',
                    answers: ['Bautisto', 'Bautista'],
                    displayAnswer: 'Bautisto'
                  }
                },
                {
                  label: 'City',
                  field: {
                    id: 'q6',
                    num: '6',
                    kind: 'text',
                    answers: ['Manila'],
                    displayAnswer: 'Manila'
                  }
                },
                {
                  label: 'Subject',
                  field: {
                    id: 'q7',
                    num: '7',
                    kind: 'text',
                    answers: ['Development Economics'],
                    displayAnswer: 'Development Economics'
                  }
                },
                {
                  label: 'Length of the course',
                  field: {
                    id: 'q8',
                    num: '8',
                    kind: 'text',
                    answers: ['one year', '1 year'],
                    displayAnswer: 'one year'
                  }
                },
                {
                  label: 'Job in the future',
                  field: {
                    id: 'q9',
                    num: '9',
                    kind: 'text',
                    answers: [
                      'UN project adviser',
                      'UN project advisor',
                      'United Nations project adviser',
                      'United Nations project advisor'
                    ],
                    displayAnswer: 'UN project adviser'
                  }
                },
                {
                  label: 'Reason for choosing this university',
                  field: {
                    id: 'q10',
                    num: '10',
                    kind: 'text',
                    answers: [
                      'a good reputation in economics',
                      'good reputation in economics',
                      'a good reputation in the field of economics',
                      'good reputation in the field of economics'
                    ],
                    displayAnswer: 'a good reputation in economics'
                  }
                }
              ]
            }
          ]
        },
        {
          id: 's2',
          title: 'Section 2',
          questionRange: '11-20',
          blocks: [
            {
              type: 'questions',
              heading: 'Questions 11–16',
              instruction: 'Answer questions 11–12 by writing a word or a phrase, and choose the correct letter(s) for questions 13–16.',
              layout: 'list',
              items: [
                {
                  id: 'q11',
                  num: '11',
                  kind: 'text',
                  prompt: 'When does the student have to move out of his present accommodation?',
                  answers: ['In 2 weeks', 'in two weeks', '2 weeks', 'two weeks'],
                  displayAnswer: 'In 2 weeks'
                },
                {
                  id: 'q12',
                  num: '12',
                  kind: 'text',
                  prompt: 'For how long did the college offer him a temporary room?',
                  answers: ['One month', '1 month', 'for one month', 'a month', 'for a month'],
                  displayAnswer: 'One month'
                },
                {
                  id: 'q13',
                  num: '13',
                  kind: 'mcq-multi',
                  prompt: 'Circle the problems that the student has now. (Choose TWO letters)',
                  options: [
                    { value: 'A', label: 'A. No friends.' },
                    { value: 'B', label: 'B. No money.' },
                    { value: 'C', label: 'C. No place to live in.' },
                    { value: 'D', label: 'D. Homesick.' }
                  ],
                  answers: ['B', 'C'],
                  displayAnswer: 'B, C'
                },
                {
                  id: 'q14',
                  num: '14',
                  kind: 'mcq',
                  prompt: 'Circle the help that the Welfare Office can give.',
                  options: [
                    { value: 'A', label: 'A. To provide long-term accommodation for him.' },
                    { value: 'B', label: 'B. To contact the accommodation service.' },
                    { value: 'C', label: 'C. To subsidize his rent payments.' },
                    { value: 'D', label: 'D. To offer him a grant.' }
                  ],
                  answers: ['B'],
                  displayAnswer: 'B'
                },
                {
                  id: 'q15',
                  num: '15',
                  kind: 'mcq',
                  prompt: 'Where could the student get money?',
                  options: [
                    { value: 'A', label: 'A. From a bank.' },
                    { value: 'B', label: 'B. From a landlord.' },
                    { value: 'C', label: 'C. From the British Council.' },
                    { value: 'D', label: 'D. From the Student Union.' }
                  ],
                  answers: ['D'],
                  displayAnswer: 'D'
                },
                {
                  id: 'q16',
                  num: '16',
                  kind: 'mcq',
                  prompt: 'How much could the student get as an emergency loan?',
                  options: [
                    { value: 'A', label: 'A. Up to £200.' },
                    { value: 'B', label: 'B. About £250.' },
                    { value: 'C', label: 'C. £220.' },
                    { value: 'D', label: 'D. £2000.' }
                  ],
                  answers: ['A'],
                  displayAnswer: 'A'
                }
              ]
            },
            {
              type: 'questions',
              heading: 'Questions 17–20',
              instruction: 'Write a word or a number in the spaces provided.',
              layout: 'list',
              items: [
                {
                  id: 'q17',
                  num: '17',
                  kind: 'text',
                  prompt: 'Would the Union be able to provide a long-term emergency accommodation?',
                  answers: ['No'],
                  displayAnswer: 'No'
                },
                {
                  id: 'q18',
                  num: '18',
                  kind: 'text',
                  prompt: 'How much money does the student have left?',
                  answers: ['£90', '90 pounds', '90'],
                  displayAnswer: '£90'
                },
                {
                  id: 'q19',
                  num: '19',
                  kind: 'text',
                  prompt: 'Will the student apply for an emergency loan?',
                  answers: ['Yes'],
                  displayAnswer: 'Yes'
                },
                {
                  id: 'q20',
                  num: '20',
                  kind: 'text',
                  prompt: 'How does the student feel after talking with the welfare officer?',
                  answers: ['Optimistic', 'more optimistic'],
                  displayAnswer: 'Optimistic'
                }
              ]
            }
          ]
        },
        {
          id: 's3',
          title: 'Section 3',
          questionRange: '21-30',
          blocks: [
            {
              type: 'questions',
              heading: 'Questions 21–25',
              instruction: 'Complete statements 21–23 using up to three words, and choose the correct letter for questions 24–25.',
              layout: 'list',
              items: [
                {
                  id: 'q21',
                  num: '21',
                  kind: 'text',
                  prompt: 'The Student Union is run by four {{blank}}.',
                  answers: ['sabbatical officers'],
                  displayAnswer: 'sabbatical officers'
                },
                {
                  id: 'q22',
                  num: '22',
                  kind: 'text',
                  prompt: 'The president is responsible for the day-to-day running of the Union according to established policies {{blank}}.',
                  answers: ['within the Constitution'],
                  displayAnswer: 'within the Constitution'
                },
                {
                  id: 'q23',
                  num: '23',
                  kind: 'text',
                  prompt: 'A new vice-presidential post has been created to focus on {{blank}}.',
                  answers: ['communications'],
                  displayAnswer: 'communications'
                },
                {
                  id: 'q24',
                  num: '24',
                  kind: 'mcq',
                  prompt: 'One way to improve communications within the college will be',
                  options: [
                    { value: 'A', label: 'A. with regular meetings of the Student Union.' },
                    { value: 'B', label: 'B. with the regular publication of the Student Union magazine.' },
                    { value: 'C', label: 'C. with regular elections.' },
                    { value: 'D', label: 'D. with regular visits by journalists.' }
                  ],
                  answers: ['B'],
                  displayAnswer: 'B'
                },
                {
                  id: 'q25',
                  num: '25',
                  kind: 'mcq',
                  prompt: 'One possible way to see the president is',
                  options: [
                    { value: 'A', label: 'A. to fix a time with the office assistant, Pat.' },
                    { value: 'B', label: 'B. to call the president directly.' },
                    { value: 'C', label: 'C. to leave a notice for the president.' },
                    { value: 'D', label: "D. to drop in the president's office." }
                  ],
                  answers: ['A'],
                  displayAnswer: 'A'
                }
              ]
            },
            {
              type: 'questions',
              heading: 'Questions 26–30',
              instruction: 'Indicate whether the following statements are accurate or not: A = accurate statement; I = inaccurate statement; N = information not given.',
              layout: 'list',
              items: [
                {
                  id: 'q26',
                  num: '26',
                  kind: 'choice-pill',
                  prompt: 'The president advises students not to waste time on relaxation and enjoyment.',
                  options: ['A', 'I', 'N'],
                  answers: ['I'],
                  displayAnswer: 'I'
                },
                {
                  id: 'q27',
                  num: '27',
                  kind: 'choice-pill',
                  prompt: 'The Student Union is a very helpful organization.',
                  options: ['A', 'I', 'N'],
                  answers: ['A'],
                  displayAnswer: 'A'
                },
                {
                  id: 'q28',
                  num: '28',
                  kind: 'choice-pill',
                  prompt: 'Central London is only 20 minutes away by tube from Ealing.',
                  options: ['A', 'I', 'N'],
                  answers: ['A'],
                  displayAnswer: 'A'
                },
                {
                  id: 'q29',
                  num: '29',
                  kind: 'choice-pill',
                  prompt: 'The Student Union is an organization run by the college.',
                  options: ['A', 'I', 'N'],
                  answers: ['I'],
                  displayAnswer: 'I'
                },
                {
                  id: 'q30',
                  num: '30',
                  kind: 'choice-pill',
                  prompt: 'The president is a third-year student at Ealing College.',
                  options: ['A', 'I', 'N'],
                  answers: ['N'],
                  displayAnswer: 'N'
                }
              ]
            }
          ]
        },
        {
          id: 's4',
          title: 'Section 4',
          questionRange: '31-38',
          blocks: [
            {
              type: 'cloze',
              heading: 'Questions 31–35',
              instruction: 'Fill in the gaps numbered 31–35 in the notes below.',
              lines: [
                "A Vice-president Finance {{q31}} the spending of the Union's grant to ensure that all areas of Student Union activity run smoothly without any {{q32}}. There are {{q33}} members on the finance team. We are all here to help you {{q34}} as we can. Although I administer the Union's finances, in the end, it is you who have the {{q35}} in expenditure policy, either directly or through the Executive Finance Committee."
              ],
              blanks: {
                q31: {
                  num: '31',
                  answers: ['is to oversee', 'oversees'],
                  displayAnswer: 'is to oversee / oversees',
                  width: 'md'
                },
                q32: {
                  num: '32',
                  answers: ['financial headaches'],
                  displayAnswer: 'financial headaches',
                  width: 'lg'
                },
                q33: {
                  num: '33',
                  answers: ['four', '4'],
                  displayAnswer: 'four',
                  width: 'sm'
                },
                q34: {
                  num: '34',
                  answers: ['as best'],
                  displayAnswer: 'as best',
                  width: 'sm'
                },
                q35: {
                  num: '35',
                  answers: ['final say'],
                  displayAnswer: 'final say',
                  width: 'md'
                }
              }
            },
            {
              type: 'questions',
              heading: 'Questions 36–38',
              instruction: 'Indicate whether the following statements are true or not: T = true; F = false; ? = insufficient information.',
              layout: 'list',
              items: [
                {
                  id: 'q36',
                  num: '36',
                  kind: 'choice-pill',
                  prompt: "The speech is a vice-president's introduction.",
                  options: ['T', 'F', '?'],
                  answers: ['T'],
                  displayAnswer: 'T'
                },
                {
                  id: 'q37',
                  num: '37',
                  kind: 'choice-pill',
                  prompt: 'The speech is an election speech.',
                  options: ['T', 'F', '?'],
                  answers: ['F'],
                  displayAnswer: 'F'
                },
                {
                  id: 'q38',
                  num: '38',
                  kind: 'choice-pill',
                  prompt: 'The vice-president is increasing the number of hours that the Finance Office is open.',
                  options: ['T', 'F', '?'],
                  answers: ['?'],
                  displayAnswer: '?'
                }
              ]
            }
          ]
        }
      ],
      tapescriptPages: [237, 238, 239, 240, 241, 242],
      tapescript: [
        {
          section: 'Section 1 (Q1–10)',
          speaker: 'Key Cue',
          text: 'A new Filipino student visits the Student Union office, learns about welfare officers and the Filipino Society, mentions basketball, badminton, and wrestling (never motorcycling), then gives survey details in a non-linear order (Manila appears near the end after his future UN job).'
        },
        {
          section: 'Section 2 (Q11–20)',
          speaker: 'Key Cue',
          text: 'At the Welfare Office, Caesar explains he has two weeks left in his one-month temporary room and only £90 remaining while waiting for his grant cheque. Wendy offers to contact the accommodation service and arrange an emergency Student Union loan of up to £200, while clarifying Union emergency housing is only very short-term.'
        },
        {
          section: 'Section 3 (Q21–30)',
          speaker: 'Key Cue',
          text: 'The Ealing College Student Union president outlines how four sabbatical officers operate under the Constitution, highlights the new communications post and magazine, tells students to book appointments through Pat, and stresses the Union is run by students for students — never stating the president’s year of study.'
        },
        {
          section: 'Section 4 (Q31–38)',
          speaker: 'Key Cue',
          text: 'The VP Finance introduces the role of overseeing grant spending with a team of four (the speaker plus Ursula, Ella, and Henryk), gives students the final say in expenditure policy, and announces specific Finance Office hours without comparing them to previous hours.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'compatriots',
          audioPhrase: 'other Filipino students / Filipino society',
          note: 'Paraphrase tested in Q4 — "compatriots" means people from the same home country.',
          category: 'Synonym'
        },
        {
          questionWord: 'Bautisto (Q5)',
          audioPhrase: 'spelled B-A-U-T-I-S-T-O',
          note: 'Listen to the exact letter-by-letter spelling rather than assuming standard spelling.',
          category: 'Spelling'
        },
        {
          questionWord: 'long-term accommodation (Q14, Q17)',
          audioPhrase: 'very short-term emergency accommodation',
          note: 'Classic qualifier trap: short-term vs long-term eliminates option A in Q14 and makes Q17 "No".',
          category: 'Distractor'
        },
        {
          questionWord: 'four members on the finance team (Q33)',
          audioPhrase: 'finance team — Ursula, Ella and Henryk (plus the VP speaker)',
          note: 'Counting trap: three named colleagues plus the VP Finance equals four team members.',
          category: 'Number'
        },
        {
          questionWord: 'increasing the number of hours (Q38)',
          audioPhrase: 'Finance Office will only be open from 11:00–1:00 and 2:00–3:00',
          note: 'New hours are listed without stating prior hours, so there is insufficient information (?).',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // TEST 2 (40 Questions)
    // =========================================================================
    {
      id: 'u7-t2',
      unitId: 'unit-7',
      num: 'Test 2',
      title: 'Practice Test 2 — Homestay, Napoleon, Ocean Spills & Chocolate',
      skillTag: 'Full Mock Exam · 40 Questions',
      audio: 'audio/unit-7/u7-t2.mp3',
      duration: 'Full Test',
      recommendedMinutes: 30,
      instructions:
        'Complete all four sections of Practice Test 2 covering a Canadian homestay survey, a student presentation on Napoleon, a lecture on unusual ocean spills, and a talk about chocolate.',
      sections: [
        {
          id: 's1',
          title: 'Section 1',
          questionRange: '1-8',
          blocks: [
            {
              type: 'table',
              instruction:
                "Listen to the interview and fill the missing information in the form. If a student's experience in the first homestay is positive or very good, select two ticks (✓✓). If it's OK, select one tick (✓). If it's not good and negative, select a cross (×).",
              tableTitle: 'First Homestay Experience Survey',
              headers: [
                'Name',
                'Country',
                'Impression of first homestay',
                'Experience of first homestay',
                'Time in Canada'
              ],
              rows: [
                [
                  'Fumi',
                  'Japan',
                  'They give me freedom. Example: I feel safe.',
                  'Example: ✓✓',
                  'Example: 3 months'
                ],
                [
                  'Linda',
                  {
                    id: 'q1',
                    num: '1',
                    kind: 'text',
                    answers: ['China'],
                    displayAnswer: 'China'
                  },
                  {
                    id: 'q2',
                    num: '2',
                    kind: 'text',
                    prefix: 'They are very nice but the food is',
                    suffix: '.',
                    answers: ['awful'],
                    displayAnswer: 'awful'
                  },
                  {
                    id: 'q3',
                    num: '3',
                    kind: 'choice-pill',
                    options: ['✓✓', '✓', '×'],
                    answers: ['✓'],
                    displayAnswer: '✓'
                  },
                  {
                    id: 'q4',
                    num: '4',
                    kind: 'text',
                    answers: ['2 years', 'two years', 'about 2 years', 'about two years'],
                    displayAnswer: '2 years'
                  }
                ],
                [
                  'Ali',
                  {
                    id: 'q5',
                    num: '5',
                    kind: 'text',
                    answers: ['Korea', 'South Korea'],
                    displayAnswer: 'Korea'
                  },
                  {
                    id: 'q6',
                    num: '6',
                    kind: 'text',
                    prefix: 'The room is terrible and the meal is',
                    suffix: '.',
                    answers: ['late'],
                    displayAnswer: 'late'
                  },
                  {
                    id: 'q7',
                    num: '7',
                    kind: 'choice-pill',
                    options: ['✓✓', '✓', '×'],
                    answers: ['×'],
                    displayAnswer: '×'
                  },
                  {
                    id: 'q8',
                    num: '8',
                    kind: 'text',
                    answers: ['8 months', 'eight months', 'about 8 months', 'about eight months'],
                    displayAnswer: '8 months'
                  }
                ]
              ]
            }
          ]
        },
        {
          id: 's2',
          title: 'Section 2',
          questionRange: '9-20',
          blocks: [
            {
              type: 'cloze',
              heading: 'Questions 9–15',
              instruction: 'You are going to listen to a conversation. As you listen, complete the notes below, using NO MORE THAN THREE WORDS in each space.',
              lines: [
                'Napoleon was born in {{q9}} on the island of Corsica. When he was ten, his father sent him to a {{q10}} school. Napoleon was not a brilliant student but he excelled in {{q11}} and military science. When he was 16 years old he joined the French army. His military {{q12}} brought him fame, power and riches. He became a {{q13}} when he was only 24 and a few years later he became {{q14}} of France. His coronation ceremony was at Notre Dame on {{q15}}. Napoleon won many military victories because his soldiers were ready to die for him. He was a great military leader.'
              ],
              blanks: {
                q9: { num: '9', answers: ['1769'], displayAnswer: '1769', width: 'sm' },
                q10: { num: '10', answers: ['military'], displayAnswer: 'military', width: 'md' },
                q11: { num: '11', answers: ['mathematics', 'maths', 'math'], displayAnswer: 'mathematics', width: 'md' },
                q12: { num: '12', answers: ['career'], displayAnswer: 'career', width: 'sm' },
                q13: { num: '13', answers: ['general'], displayAnswer: 'general', width: 'sm' },
                q14: { num: '14', answers: ['emperor'], displayAnswer: 'emperor', width: 'sm' },
                q15: {
                  num: '15',
                  answers: ['December 2', '2 December', '2nd December', 'December 2nd', '2nd of December'],
                  displayAnswer: 'December 2',
                  width: 'md'
                }
              }
            },
            {
              type: 'questions',
              heading: 'Questions 16–20',
              instruction: 'Indicate whether the following statements are true or not: T = true; F = false; N = information not given.',
              layout: 'list',
              items: [
                {
                  id: 'q16',
                  num: '16',
                  kind: 'choice-pill',
                  prompt: 'Napoleon controlled all of Europe at one time.',
                  options: ['T', 'F', 'N'],
                  answers: ['F'],
                  displayAnswer: 'F'
                },
                {
                  id: 'q17',
                  num: '17',
                  kind: 'choice-pill',
                  prompt: 'Austria and Russia fought fiercely against Napoleon, but England did not.',
                  options: ['T', 'F', 'N'],
                  answers: ['F'],
                  displayAnswer: 'F'
                },
                {
                  id: 'q18',
                  num: '18',
                  kind: 'choice-pill',
                  prompt: 'Napoleon lost most of his soldiers when he attacked England.',
                  options: ['T', 'F', 'N'],
                  answers: ['F'],
                  displayAnswer: 'F'
                },
                {
                  id: 'q19',
                  num: '19',
                  kind: 'choice-pill',
                  prompt: 'Napoleon died before he reached the age of fifty-two.',
                  options: ['T', 'F', 'N'],
                  answers: ['T'],
                  displayAnswer: 'T'
                },
                {
                  id: 'q20',
                  num: '20',
                  kind: 'choice-pill',
                  prompt: 'He was married when he was very young.',
                  options: ['T', 'F', 'N'],
                  answers: ['N'],
                  displayAnswer: 'N'
                }
              ]
            }
          ]
        },
        {
          id: 's3',
          title: 'Section 3',
          questionRange: '21-30',
          blocks: [
            {
              type: 'questions',
              heading: 'Questions 21–23',
              instruction: 'You will hear a talk on ocean spills. As you listen to the talk, circle the appropriate letter for questions 21–23.',
              layout: 'list',
              items: [
                {
                  id: 'q21',
                  num: '21',
                  kind: 'mcq',
                  prompt: 'The plastic toys were washed off the ship',
                  options: [
                    { value: 'A', label: 'A. in Alaska.' },
                    { value: 'B', label: 'B. in the Pacific Ocean.' },
                    { value: 'C', label: 'C. in the Arctic Ocean.' },
                    { value: 'D', label: 'D. in the Bering Sea.' }
                  ],
                  answers: ['B'],
                  displayAnswer: 'B'
                },
                {
                  id: 'q22',
                  num: '22',
                  kind: 'mcq',
                  prompt: 'How long did it take the first ducks to arrive at the beach?',
                  options: [
                    { value: 'A', label: 'A. About two weeks.' },
                    { value: 'B', label: 'B. About two months.' },
                    { value: 'C', label: 'C. About ten months.' },
                    { value: 'D', label: 'D. About twelve months.' }
                  ],
                  answers: ['C'],
                  displayAnswer: 'C'
                },
                {
                  id: 'q23',
                  num: '23',
                  kind: 'mcq',
                  prompt: 'Who were most excited by the plastic toys?',
                  options: [
                    { value: 'A', label: 'A. The reporters.' },
                    { value: 'B', label: 'B. The tourists.' },
                    { value: 'C', label: 'C. The children.' },
                    { value: 'D', label: 'D. The oceanographers.' }
                  ],
                  answers: ['D'],
                  displayAnswer: 'D'
                }
              ]
            },
            {
              type: 'questions',
              heading: 'Questions 24–30',
              instruction: 'Complete the notes below by writing NO MORE THAN THREE WORDS in the spaces provided.',
              layout: 'list',
              items: [
                {
                  id: 'q24',
                  num: '24',
                  kind: 'text',
                  prompt: 'The floating toys made it possible to study ocean {{blank}} and winds.',
                  answers: ['currents'],
                  displayAnswer: 'currents'
                },
                {
                  id: 'q25',
                  num: '25',
                  kind: 'text',
                  prompt: 'Some toys floated {{blank}} the North Pacific, while others headed for the North Atlantic.',
                  answers: ['back into'],
                  displayAnswer: 'back into'
                },
                {
                  id: 'q26',
                  num: '26',
                  kind: 'text',
                  prompt: 'Many of the toys were {{blank}} northeast by the wind and were expected to cross the North Pole.',
                  answers: ['swept'],
                  displayAnswer: 'swept'
                },
                {
                  id: 'q27',
                  num: '27',
                  kind: 'text',
                  prompt: 'In 1990, a ship from Korea to the west coast of {{blank}} was caught in a storm.',
                  answers: ['the USA', 'USA', 'the United States', 'United States', 'the US', 'US'],
                  displayAnswer: 'the USA'
                },
                {
                  id: 'q28',
                  num: '28',
                  kind: 'text',
                  prompt: 'There were {{blank}} pairs of Nike shoes spilt into the water.',
                  answers: ['40,000', '40000', 'forty thousand'],
                  displayAnswer: '40,000'
                },
                {
                  id: 'q29',
                  num: '29',
                  kind: 'text',
                  prompt: 'People set up {{blank}} to find matches for their shoes since they arrived one at a time.',
                  answers: ['exchanges'],
                  displayAnswer: 'exchanges'
                },
                {
                  id: 'q30',
                  num: '30',
                  kind: 'text',
                  prompt: 'Many pairs of running shoes are still on their {{blank}} around the world.',
                  answers: ['trip', 'journey', 'ocean journey'],
                  displayAnswer: 'trip / journey / ocean journey'
                }
              ]
            }
          ]
        },
        {
          id: 's4',
          title: 'Section 4',
          questionRange: '31-40',
          blocks: [
            {
              type: 'cloze',
              heading: 'Questions 31–38',
              instruction: 'Complete the notes below by writing NO MORE THAN THREE WORDS in the spaces provided.',
              lines: [
                "Julia feels guilty. She knows that most chocolate has {{q31}} but she can't stop eating it because she is {{q32}} it. Chocolate is a {{q33}} food for the people all over the world. They spend over $ {{q34}} on it for Valentine's Day. The idea of {{q35}} chocolate started in the 19th century. Before that, the Aztecs drank bowls of chocolate to {{q36}}. When chocolate was brought to Spain people thought it was {{q37}} because it tasted bitter. Soon people discovered that {{q38}} chocolate with sugar made a wonderful drink."
              ],
              blanks: {
                q31: {
                  num: '31',
                  answers: ['fat and sugar', 'a lot of fat and sugar', 'sugar and fat'],
                  displayAnswer: 'fat and sugar',
                  width: 'md'
                },
                q32: { num: '32', answers: ['addicted to'], displayAnswer: 'addicted to', width: 'md' },
                q33: { num: '33', answers: ['favorite', 'favourite'], displayAnswer: 'favorite', width: 'sm' },
                q34: {
                  num: '34',
                  answers: ['400 million', '400,000,000', '400000000'],
                  displayAnswer: '400 million / 400,000,000',
                  width: 'md'
                },
                q35: { num: '35', answers: ['eating'], displayAnswer: 'eating', width: 'sm' },
                q36: { num: '36', answers: ['stay alert'], displayAnswer: 'stay alert', width: 'md' },
                q37: { num: '37', answers: ['medicine'], displayAnswer: 'medicine', width: 'md' },
                q38: { num: '38', answers: ['mixing'], displayAnswer: 'mixing', width: 'sm' }
              }
            },
            {
              type: 'questions',
              heading: 'Questions 39–40',
              instruction: 'Circle the appropriate letter.',
              layout: 'list',
              items: [
                {
                  id: 'q39',
                  num: '39',
                  kind: 'mcq',
                  prompt: 'No one in Spain could talk about chocolate',
                  options: [
                    { value: 'A', label: 'A. because it tasted bitter.' },
                    { value: 'B', label: 'B. because the king loved it.' },
                    { value: 'C', label: 'C. because the king put out an order.' },
                    { value: 'D', label: 'D. because the druggists made it into drinks.' }
                  ],
                  answers: ['C'],
                  displayAnswer: 'C'
                },
                {
                  id: 'q40',
                  num: '40',
                  kind: 'mcq',
                  prompt: 'People who eat chocolate are healthier',
                  options: [
                    { value: 'A', label: 'A. because it became a popular drink in Europe.' },
                    { value: 'B', label: 'B. because it tasted good with milk.' },
                    { value: 'C', label: "C. because it doesn't have much fat or sugar." },
                    { value: 'D', label: 'D. because feeling pleasure can protect against illness.' }
                  ],
                  answers: ['D'],
                  displayAnswer: 'D'
                }
              ]
            }
          ]
        }
      ],
      tapescriptPages: [243, 244, 245, 246, 247, 248],
      tapescript: [
        {
          section: 'Section 1 (Q1–8)',
          speaker: 'Key Cue',
          text: 'Coordinator John interviews three students: Linda corrects his guess of "a year and a half" to two years since leaving Beijing (China) and rates her nice-but-bad-food family as OK (✓); Ali corrects John’s guess of Japan to Korea, reports late meals and dogs in his room (×), and has stayed about 8 months.'
        },
        {
          section: 'Section 2 (Q9–20)',
          speaker: 'Key Cue',
          text: 'Marti rehearses her presentation on Napoleon: born 1769, sent to military school at 10, excelled in mathematics, general at 24, crowned emperor at Notre Dame on December 2 (distinguish from May 18 when he became emperor). Watch absolute/country traps in Q16–18 and age 51 = under 52 in Q19.'
        },
        {
          section: 'Section 3 (Q21–30)',
          speaker: 'Key Cue',
          text: 'The ocean-spills talk contrasts 29,000 plastic bath toys washed overboard in the middle of the Pacific Ocean (arriving 10 months later and delighting oceanographers) with the 1990 Korea–US Nike shoe spill of 80,000 individual shoes = 40,000 pairs.'
        },
        {
          section: 'Section 4 (Q31–40)',
          speaker: 'Key Cue',
          text: 'The lecture opens with Julia’s chocolate habit, cites Valentine’s Day spending (400 million), traces drinking chocolate from Aztecs to Spain’s royal secrecy order, and concludes that pleasure linked to eating chocolate helps protect against illness.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: '2 years (Q4)',
          audioPhrase: 'about a year and a half? -> Actually it’s about two years since I left Beijing',
          note: 'Classic interviewer-assumption distractor corrected immediately by the speaker.',
          category: 'Distractor'
        },
        {
          questionWord: 'coronation ceremony date (Q15)',
          audioPhrase: 'May 18, 1804 became emperor ... coronation on the 2nd of December',
          note: 'Two dates given in one sentence — match the exact event requested (coronation).',
          category: 'Number'
        },
        {
          questionWord: 'all of Europe (Q16)',
          audioPhrase: 'controlled most of Europe',
          note: 'Extreme quantifier trap: "all" contradicts "most", making the statement False.',
          category: 'Distractor'
        },
        {
          questionWord: '40,000 pairs of Nike shoes (Q28)',
          audioPhrase: 'about 80,000 running, jogging, and hiking shoes, 40,000 pairs',
          note: 'Watch unit conversion: individual shoes (80,000) vs pairs of shoes (40,000).',
          category: 'Number'
        },
        {
          questionWord: 'before he reached fifty-two (Q19)',
          audioPhrase: 'died in 1821 when he was only fifty-one years old',
          note: 'Numerical paraphrase: dying at 51 confirms "before reaching 52" (True).',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // TEST 3 (40 Questions)
    // =========================================================================
    {
      id: 'u7-t3',
      unitId: 'unit-7',
      num: 'Test 3',
      title: 'Practice Test 3 — College Housing, Homestay, Social Programme & Travel',
      skillTag: 'Full Mock Exam · 40 Questions',
      audio: 'audio/unit-7/u7-t3.mp3',
      duration: 'Full Test',
      recommendedMinutes: 30,
      instructions:
        'Complete all four sections of Practice Test 3 covering college housing options, a homestay application form, a college social schedule & Stratford trip, and a conference travel conversation.',
      sections: [
        {
          id: 's1',
          title: 'Section 1',
          questionRange: '1-9',
          blocks: [
            {
              type: 'table',
              instruction:
                'Questions 1–4: Listen to a conversation between a foreign student and the accommodation secretary of a college, and complete the accommodation table.',
              tableTitle: 'College Accommodation',
              headers: ['Types of room', 'Names of shared rooms', 'What is not provided'],
              rows: [
                ['Example: a single bedroom', 'Example: a bathroom', '(Bed linen is provided)'],
                [
                  {
                    id: 'q1',
                    num: '1',
                    kind: 'text',
                    answers: [
                      'a twin study bedroom',
                      'twin study bedroom',
                      'a twin study room',
                      'twin study room'
                    ],
                    displayAnswer: 'a twin study bedroom'
                  },
                  {
                    id: 'q2',
                    num: '2',
                    kind: 'text',
                    answers: ['a toilet', 'toilet'],
                    displayAnswer: 'a toilet'
                  },
                  ''
                ],
                [
                  '',
                  {
                    id: 'q3',
                    num: '3',
                    kind: 'text',
                    answers: ['shower facilities', 'showers', 'a shower', 'shower'],
                    displayAnswer: 'shower facilities'
                  },
                  {
                    id: 'q4',
                    num: '4',
                    kind: 'text',
                    answers: ['towels', 'towel'],
                    displayAnswer: 'towels'
                  }
                ]
              ]
            },
            {
              type: 'questions',
              heading: 'Questions 5–9',
              instruction: 'Write NO MORE THAN THREE WORDS for each answer.',
              layout: 'list',
              items: [
                {
                  id: 'q5',
                  num: '5',
                  kind: 'text',
                  prompt: 'What kind of washing machines are there in the launderettes?',
                  answers: ['Coin-operated', 'coin operated', 'coin-operated washing machines'],
                  displayAnswer: 'Coin-operated'
                },
                {
                  id: 'q6',
                  num: '6',
                  kind: 'text',
                  prompt: 'How often are the rooms cleaned in the college accommodation?',
                  answers: ['Once a week', 'every week', 'weekly'],
                  displayAnswer: 'Once a week'
                },
                {
                  id: 'q7',
                  num: '7',
                  kind: 'text',
                  prompt: 'Where can the students watch TV?',
                  answers: ['A common room', 'common room', 'in a common room', 'in the common room'],
                  displayAnswer: 'A common room'
                },
                {
                  id: 'q8',
                  num: '8',
                  kind: 'text',
                  prompt: 'What kind of accommodation provides breakfast and dinner?',
                  answers: ['Half board', 'half-board'],
                  displayAnswer: 'Half board'
                },
                {
                  id: 'q9',
                  num: '9',
                  kind: 'text',
                  prompt: 'What kind of accommodation does the student sign up for?',
                  answers: [
                    'With a family',
                    'Homestay',
                    'with a local family',
                    'homestay programme',
                    'homestay program',
                    'local family'
                  ],
                  displayAnswer: 'With a family / Homestay'
                }
              ]
            }
          ]
        },
        {
          id: 's2',
          title: 'Section 2',
          questionRange: '10-20',
          blocks: [
            {
              type: 'form',
              instruction: 'Questions 10–14: Fill in the gaps numbered 10–14.',
              formTitle: 'HOMESTAY APPLICATION FORM',
              rows: [
                {
                  label: 'Full name',
                  field: {
                    id: 'q10',
                    num: '10',
                    kind: 'text',
                    answers: ['Wolfgang Schmidt'],
                    displayAnswer: 'Wolfgang Schmidt'
                  }
                },
                {
                  label: 'Nationality',
                  field: {
                    id: 'q11',
                    num: '11',
                    kind: 'text',
                    answers: ['German'],
                    displayAnswer: 'German'
                  }
                },
                {
                  label: 'Home address',
                  field: {
                    id: 'q12',
                    num: '12',
                    kind: 'text',
                    suffix: ', Bonne',
                    answers: [
                      '5 Franz Dieter Strausse',
                      'Franz Dieter Strausse 5',
                      'No. 5 Franz Dieter Strausse',
                      '5 Franz Dieter Strasse'
                    ],
                    displayAnswer: '5 Franz Dieter Strausse'
                  }
                },
                {
                  label: 'Age',
                  field: {
                    id: 'q13',
                    num: '13',
                    kind: 'text',
                    answers: ['21', 'twenty-one', 'twenty one'],
                    displayAnswer: '21'
                  }
                },
                {
                  label: 'Programme',
                  field: {
                    id: 'q14',
                    num: '14',
                    kind: 'text',
                    answers: [
                      'four-month programme',
                      'four-month program',
                      '4-month programme',
                      '4-month program',
                      'four month programme',
                      'four month program',
                      '4 months',
                      'four months'
                    ],
                    displayAnswer: 'four-month programme'
                  }
                }
              ]
            },
            {
              type: 'questions',
              heading: 'Questions 15–17',
              instruction: 'Circle the correct answer.',
              layout: 'list',
              items: [
                {
                  id: 'q15',
                  num: '15',
                  kind: 'mcq',
                  prompt: 'What dietary requirements does the student have?',
                  options: [
                    { value: 'A', label: 'A. German food.' },
                    { value: 'B', label: 'B. British food.' },
                    { value: 'C', label: 'C. Vegetarian.' },
                    { value: 'D', label: 'D. No requirement.' }
                  ],
                  answers: ['D'],
                  displayAnswer: 'D'
                },
                {
                  id: 'q16',
                  num: '16',
                  kind: 'mcq',
                  prompt: 'What kind of sports does the student like very much?',
                  options: [
                    { value: 'A', label: 'A. Football.' },
                    { value: 'B', label: 'B. Basketball.' },
                    { value: 'C', label: 'C. Skiing.' },
                    { value: 'D', label: 'D. Swimming.' }
                  ],
                  answers: ['A'],
                  displayAnswer: 'A'
                },
                {
                  id: 'q17',
                  num: '17',
                  kind: 'mcq',
                  prompt: 'What kind of family does the student want to live with?',
                  options: [
                    { value: 'A', label: 'A. A large family.' },
                    { value: 'B', label: 'B. A family with children around his age.' },
                    { value: 'C', label: 'C. A family with young children.' },
                    { value: 'D', label: 'D. A family with two boys.' }
                  ],
                  answers: ['B'],
                  displayAnswer: 'B'
                }
              ]
            },
            {
              type: 'instructions',
              heading: 'Questions 18–20',
              text: 'Tick (✓) if the information is correct or write in the changes.',
              example: {
                prompt: 'Name of the family is Roberts. (✓)  |  Mr. Roberts is a clerk.',
                answer: 'a bank manager'
              }
            },
            {
              type: 'questions',
              layout: 'list',
              items: [
                {
                  id: 'q18',
                  num: '18',
                  kind: 'tick-or-change',
                  prompt: 'Mrs. Roberts is a full-time teacher.',
                  answers: [
                    'part-time',
                    'part time',
                    'a part-time teacher',
                    'part-time teacher',
                    'a part-time nursery school teacher'
                  ],
                  displayAnswer: 'part-time'
                },
                {
                  id: 'q19',
                  num: '19',
                  kind: 'tick-or-change',
                  prompt: 'They have two children.',
                  answers: ['✓', 'correct'],
                  displayAnswer: '✓'
                },
                {
                  id: 'q20',
                  num: '20',
                  kind: 'tick-or-change',
                  prompt: "The student will stay in the boy's room.",
                  answers: [
                    "girl's",
                    "the girl's",
                    "girl's room",
                    "the girl's room",
                    "daughter's",
                    "daughter's room"
                  ],
                  displayAnswer: "girl's"
                }
              ]
            }
          ]
        },
        {
          id: 's3',
          title: 'Section 3',
          questionRange: '21-32',
          blocks: [
            {
              type: 'table',
              instruction:
                'Questions 21–27: Complete the table showing the time, name of the programme and place in a social activity programme.',
              tableTitle: 'A Social Activity Programme',
              headers: ['Day', 'Time', 'Name of Programme', 'Place'],
              rows: [
                ['Example: Monday', '20:00', 'Singing with Guitar', 'Gibson Hall'],
                [
                  'Monday',
                  '21:00',
                  {
                    id: 'q21',
                    num: '21',
                    kind: 'text',
                    answers: ['Film', 'a film', 'movie', 'Rocky'],
                    displayAnswer: 'Film'
                  },
                  {
                    id: 'q22',
                    num: '22',
                    kind: 'text',
                    answers: ['Cambridge'],
                    displayAnswer: 'Cambridge'
                  }
                ],
                [
                  'Tuesday',
                  {
                    id: 'q23',
                    num: '23',
                    kind: 'text',
                    answers: ['16:00', '4:00', '4:00 pm', '4 pm', "four o'clock"],
                    displayAnswer: '16:00'
                  },
                  'Tennis',
                  {
                    id: 'q24',
                    num: '24',
                    kind: 'text',
                    answers: ['Wembley in London', 'Wembley', 'Wembley, London'],
                    displayAnswer: 'Wembley in London'
                  }
                ],
                [
                  {
                    id: 'q25',
                    num: '25',
                    kind: 'text',
                    answers: ['Wednesday', 'Wed'],
                    displayAnswer: 'Wednesday'
                  },
                  {
                    id: 'q26',
                    num: '26',
                    kind: 'text',
                    answers: ['15:00', '15:15', '15:30', '3:00', '3:00 pm', '3:15', '3:30'],
                    displayAnswer: '15:00'
                  },
                  {
                    id: 'q27',
                    num: '27',
                    kind: 'text',
                    answers: ['Football', 'football match', 'football game'],
                    displayAnswer: 'Football'
                  },
                  '—'
                ]
              ]
            },
            {
              type: 'table',
              instruction: 'Questions 28–32: Listen to the second part of the conversation and complete the table.',
              tableTitle: 'Trip to Stratford-on-Avon',
              headers: ['Detail', 'Trip to Stratford-on-Avon'],
              rows: [
                [
                  'Day',
                  {
                    id: 'q28',
                    num: '28',
                    kind: 'text',
                    answers: ['Saturday morning', 'Saturday'],
                    displayAnswer: 'Saturday morning'
                  }
                ],
                [
                  'Price',
                  {
                    id: 'q29',
                    num: '29',
                    kind: 'text',
                    answers: ['about £25', '£25', '25 pounds', 'about 25 pounds', '25'],
                    displayAnswer: 'about £25'
                  }
                ],
                [
                  'Where to sign up',
                  {
                    id: 'q30',
                    num: '30',
                    kind: 'text',
                    answers: ['Student Services Office', 'the Student Services Office', 'Student Services'],
                    displayAnswer: 'Student Services Office'
                  }
                ],
                [
                  'When to sign up',
                  {
                    id: 'q31',
                    num: '31',
                    kind: 'text',
                    answers: ['today', 'right now', 'today/right now', 'now'],
                    displayAnswer: 'today / right now'
                  }
                ],
                [
                  'Bus departure time',
                  {
                    id: 'q32',
                    num: '32',
                    kind: 'text',
                    answers: ['8:30', '8:30 am', '08:30', 'half past eight'],
                    displayAnswer: '8:30'
                  }
                ]
              ]
            }
          ]
        },
        {
          id: 's4',
          title: 'Section 4',
          questionRange: '33-40',
          blocks: [
            {
              type: 'questions',
              heading: 'Questions 33–34',
              instruction:
                'Charles and Belinda are meeting at a hotel for an anniversary conference. Select the transport each person used.',
              layout: 'list',
              items: [
                {
                  id: 'q33',
                  num: '33',
                  kind: 'choice-pill',
                  prompt: 'How did Belinda come to the conference?',
                  options: ['By plane', 'By coach', 'By bus', 'By train', 'By taxi'],
                  answers: ['By plane'],
                  displayAnswer: 'By plane'
                },
                {
                  id: 'q34',
                  num: '34',
                  kind: 'choice-pill',
                  prompt: 'How did Charles come to the conference?',
                  options: ['By plane', 'By coach', 'By bus', 'By train', 'By taxi'],
                  answers: ['By train'],
                  displayAnswer: 'By train'
                }
              ]
            },
            {
              type: 'questions',
              heading: 'Question 35',
              instruction: 'Tick (select) ALL the relevant advantages of the train mentioned by Charles.',
              layout: 'list',
              items: [
                {
                  id: 'q35',
                  num: '35',
                  kind: 'mcq-multi',
                  prompt: 'Advantages of the train mentioned by Charles:',
                  options: [
                    { value: 'A', label: 'Very quick' },
                    { value: 'B', label: 'Comfortable' },
                    { value: 'C', label: 'Regular service' },
                    { value: 'D', label: 'Cheap' },
                    { value: 'E', label: 'Nice view' },
                    { value: 'F', label: 'Nice lunch' }
                  ],
                  answers: ['A', 'B', 'C', 'E', 'F'],
                  displayAnswer: 'Very quick, Comfortable, Regular service, Nice view, Nice lunch'
                }
              ]
            },
            {
              type: 'questions',
              heading: 'Questions 36–40',
              instruction: 'Write NO MORE THAN THREE WORDS for each answer.',
              layout: 'list',
              items: [
                {
                  id: 'q36',
                  num: '36',
                  kind: 'text',
                  prompt: 'Why did Charles come by coach last time?',
                  answers: [
                    'To save money',
                    'save money',
                    'It was cheap',
                    'It was cheaper',
                    'cheap',
                    'cheaper',
                    'really cheap'
                  ],
                  displayAnswer: 'To save money / It was cheap'
                },
                {
                  id: 'q37',
                  num: '37',
                  kind: 'text',
                  prompt: 'When did he leave home?',
                  answers: ['8:20 am', '8:20', 'about 8:20', 'twenty past eight', 'about twenty past eight'],
                  displayAnswer: '8:20 am'
                },
                {
                  id: 'q38',
                  num: '38',
                  kind: 'text',
                  prompt: 'How long did the journey take?',
                  answers: [
                    'Five and a half hours',
                    'Five and half hours',
                    '5.5 hours',
                    '5 and a half hours',
                    'about five and a half hours'
                  ],
                  displayAnswer: 'Five and a half hours'
                },
                {
                  id: 'q39',
                  num: '39',
                  kind: 'text',
                  prompt: 'How many coaches are there during the day?',
                  answers: ['Five a day', '5 a day', 'five', '5', 'about five', 'about 5'],
                  displayAnswer: 'Five a day'
                },
                {
                  id: 'q40',
                  num: '40',
                  kind: 'text',
                  prompt: 'What will Belinda try next time?',
                  answers: ['By coach', 'coach', 'the coach', 'a coach'],
                  displayAnswer: 'By coach'
                }
              ]
            }
          ]
        }
      ],
      tapescriptPages: [249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259],
      tapescript: [
        {
          section: 'Section 1 (Q1–9)',
          speaker: 'Key Cue',
          text: 'Wolfgang asks about college rooms (single or twin study bedroom; shared bathroom, toilet, and showers; bed linen included but no towels; coin-operated launderettes; weekly cleaning; TV in a common room) and decides to sign up for homestay after learning about half board vs bed and breakfast.'
        },
        {
          section: 'Section 2 (Q10–20)',
          speaker: 'Key Cue',
          text: 'Wolfgang spells his name and Bonne street address (note British "zed" for Z), self-corrects his age from 20 to 21, requests a family with young people around his age who like football, and learns the Roberts family’s daughter left for college (so he takes the girl’s room) and Mrs. Roberts teaches part-time.'
        },
        {
          section: 'Section 3 (Q21–32)',
          speaker: 'Key Cue',
          text: 'Mary and Wolfgang review the weekly schedule (Monday 21:00 film in Cambridge, Tuesday 16:00 tennis at Wembley, Wednesday football match) and clarify that the Stratford-on-Avon trip is Saturday morning (not Friday, which is the disco), costs about £25, leaves at 8:30, and Wolfgang will sign up right away at the Student Services Office.'
        },
        {
          section: 'Section 4 (Q33–40)',
          speaker: 'Key Cue',
          text: 'Belinda flew while Charles took the train — he praises speed, comfort, hourly service, lunch, and scenery, but explicitly rejects Belinda’s guess that it was cheap. He then describes taking the coach last time to save money (leaving at 8:20 for a 5.5-hour ride; five daytime coaches), convincing Belinda to try the coach next time.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'Age: 21 (Q13)',
          audioPhrase: "I'm 20... I'm sorry... no... I just turned 21 yesterday",
          note: 'Classic self-correction trap — never lock in the first number without waiting for a pause.',
          category: 'Distractor'
        },
        {
          questionWord: '5 Franz Dieter Strausse (Q12)',
          audioPhrase: 'F-R-A-N-Z (British "zed"), D-I-E-T-E-R, S-T-R-A-U-S-S-E, number five',
          note: 'UK pronunciation "zed" = letter Z; notice the street number is spoken after the street name.',
          category: 'Spelling'
        },
        {
          questionWord: 'Day: Saturday morning (Q28)',
          audioPhrase: 'Friday? -> Wait, Saturday morning ... Friday is the disco',
          note: 'Two campus events on consecutive days — verify which day belongs to Stratford-on-Avon.',
          category: 'Distractor'
        },
        {
          questionWord: 'Train advantages (Q35)',
          audioPhrase: 'Actually, I thought it was quite expensive',
          note: 'Belinda guesses the train is "a lot cheaper", but Charles rejects "Cheap", leaving 5 of 6 boxes.',
          category: 'Distractor'
        },
        {
          questionWord: '8:20 am (Q37)',
          audioPhrase: 'set off at about twenty past eight',
          note: '"Set off" = leave home; convert "twenty past eight" cleanly into 8:20 am.',
          category: 'Number'
        }
      ]
    },

    // =========================================================================
    // TEST 4 (40 Questions)
    // =========================================================================
    {
      id: 'u7-t4',
      unitId: 'unit-7',
      num: 'Test 4',
      title: "Practice Test 4 — London Markets, Women's Conference, Campus Tour & Environment",
      skillTag: 'Full Mock Exam · 40 Questions',
      audio: 'audio/unit-7/u7-t4.mp3',
      duration: 'Full Test',
      recommendedMinutes: 30,
      instructions:
        "Complete all four sections of Practice Test 4 covering London street markets, the UN Fourth World Conference on Women and a campus map tour, university life & facility scores, and a talk on environmental protection.",
      sections: [
        {
          id: 's1',
          title: 'Section 1',
          questionRange: '1-9',
          blocks: [
            {
              type: 'table',
              instruction:
                'Questions 1–6: Listen to a conversation between two students talking about markets in London and complete the market list.',
              tableTitle: 'Market List',
              headers: ['Address', 'Open hours', 'Days', 'Tube Station'],
              rows: [
                ['East Street SE17', '8 am–5 pm', 'Sat. Tue.', 'Castle'],
                [
                  'Leather Lane WC1',
                  'lunch times',
                  {
                    id: 'q1',
                    num: '1',
                    kind: 'text',
                    answers: ['Mon.-Fri.', 'Mon-Fri', 'Monday to Friday', 'Monday-Friday', 'Mon to Fri'],
                    displayAnswer: 'Mon.–Fri.'
                  },
                  'Chancery Lane'
                ],
                [
                  {
                    id: 'q2',
                    num: '2',
                    kind: 'text',
                    suffix: 'Lane E1',
                    answers: ['Petticoat', 'Petticoat Lane E1'],
                    displayAnswer: 'Petticoat'
                  },
                  '9 am–12 noon',
                  'Sunday mornings',
                  {
                    id: 'q3',
                    num: '3',
                    kind: 'text',
                    answers: ['Aldgate', 'Aldgate Station'],
                    displayAnswer: 'Aldgate'
                  }
                ],
                [
                  'Walthamstow E17',
                  {
                    id: 'q4',
                    num: '4',
                    kind: 'text',
                    answers: ['9 am-4 pm', '9 am to 4 pm', '9am-4pm', '9-4', '9:00 am-4:00 pm'],
                    displayAnswer: '9 am–4 pm'
                  },
                  'Mon.–Sat. except Wed. Sun.',
                  'Central Line'
                ],
                [
                  'Brixton SW9',
                  '9 am–6 pm',
                  'Mon.–Sun. half day on Wed.',
                  {
                    id: 'q5',
                    num: '5',
                    kind: 'text',
                    answers: ['Brixton', 'Brixton Station'],
                    displayAnswer: 'Brixton'
                  }
                ],
                [
                  'Camden High St. NW1',
                  '8 am–5 pm',
                  {
                    id: 'q6',
                    num: '6',
                    kind: 'text',
                    answers: ['Sundays', 'Sunday', 'Sun.', 'Sundays only'],
                    displayAnswer: 'Sundays'
                  },
                  'Chalk Farm, Camden Town'
                ]
              ]
            },
            {
              type: 'questions',
              heading: 'Questions 7–9',
              instruction: 'Write NO MORE THAN THREE WORDS for each answer.',
              layout: 'list',
              items: [
                {
                  id: 'q7',
                  num: '7',
                  kind: 'text',
                  prompt: 'Who is Barbara going to shop with?',
                  answers: ['Tom and Mary', 'Mary and Tom'],
                  displayAnswer: 'Tom and Mary'
                },
                {
                  id: 'q8',
                  num: '8',
                  kind: 'text',
                  prompt: 'How is Barbara travelling to the shops tomorrow?',
                  answers: ['By tube', 'by underground', 'underground', 'tube', 'the underground', 'the tube'],
                  displayAnswer: 'By tube'
                },
                {
                  id: 'q9',
                  num: '9',
                  kind: 'text',
                  prompt: 'What time are they going to meet?',
                  answers: ['9:30', '9:30 am', 'nine thirty', 'half past nine'],
                  displayAnswer: '9:30'
                }
              ]
            }
          ]
        },
        {
          id: 's2',
          title: 'Section 2',
          questionRange: '10-20',
          blocks: [
            {
              type: 'questions',
              heading: 'Questions 10–14',
              instruction: "Listen to a talk about the Women's Conference and circle the correct answer.",
              layout: 'list',
              items: [
                {
                  id: 'q10',
                  num: '10',
                  kind: 'mcq',
                  prompt: 'How many meetings are going to be held from August to September in Beijing?',
                  options: [
                    { value: 'A', label: 'A. 2' },
                    { value: 'B', label: 'B. 3' },
                    { value: 'C', label: 'C. 4' },
                    { value: 'D', label: 'D. 5' }
                  ],
                  answers: ['A'],
                  displayAnswer: 'A'
                },
                {
                  id: 'q11',
                  num: '11',
                  kind: 'mcq',
                  prompt: 'When will the Non-government Organization Forum on Women be held?',
                  options: [
                    { value: 'A', label: 'A. From August 13 to September 8, 1995.' },
                    { value: 'B', label: 'B. From August 30 to September 8, 1995.' },
                    { value: 'C', label: 'C. From September 4 to September 15, 1995.' },
                    { value: 'D', label: 'D. From September 4 to September 16, 1995.' }
                  ],
                  answers: ['B'],
                  displayAnswer: 'B'
                },
                {
                  id: 'q12',
                  num: '12',
                  kind: 'mcq',
                  prompt: 'Where was the Third World Conference on Women held?',
                  options: [
                    { value: 'A', label: 'A. In Beijing.' },
                    { value: 'B', label: 'B. In Mexico City.' },
                    { value: 'C', label: 'C. In Copenhagen.' },
                    { value: 'D', label: 'D. In Nairobi.' }
                  ],
                  answers: ['D'],
                  displayAnswer: 'D'
                },
                {
                  id: 'q13',
                  num: '13',
                  kind: 'mcq',
                  prompt: 'How many people are expected to attend the Fourth World Conference on Women?',
                  options: [
                    { value: 'A', label: 'A. 30000.' },
                    { value: 'B', label: 'B. 184.' },
                    { value: 'C', label: 'C. About 6000.' },
                    { value: 'D', label: 'D. About 60000.' }
                  ],
                  answers: ['C'],
                  displayAnswer: 'C'
                },
                {
                  id: 'q14',
                  num: '14',
                  kind: 'mcq',
                  prompt: 'How many years has it taken to prepare for the Fourth World Conference in Beijing?',
                  options: [
                    { value: 'A', label: 'A. 13 years.' },
                    { value: 'B', label: 'B. 10 years.' },
                    { value: 'C', label: 'C. 5 years.' },
                    { value: 'D', label: 'D. 3 years.' }
                  ],
                  answers: ['D'],
                  displayAnswer: 'D'
                }
              ]
            },
            {
              type: 'instructions',
              heading: 'Questions 15–17',
              text: 'Listen to the directions and match the places in questions 15–17 to the appropriate letters A–G on the campus map.',
              example: { prompt: 'The campus branch bank', answer: 'C' }
            },
            {
              type: 'visual',
              visualType: 'svg',
              svgId: 'u7-t4-campus',
              caption: 'University Campus Map (A-G)',
              alt: "Campus map showing Main Building, School Lane, Mary's Road, Candle Lane, High Street, and lettered buildings A–G"
            },
            {
              type: 'questions',
              layout: 'list',
              items: [
                {
                  id: 'q15',
                  num: '15',
                  kind: 'choice-pill',
                  prompt: "Students' Library",
                  options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
                  answers: ['A'],
                  displayAnswer: 'A'
                },
                {
                  id: 'q16',
                  num: '16',
                  kind: 'choice-pill',
                  prompt: 'Student Union',
                  options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
                  answers: ['B'],
                  displayAnswer: 'B'
                },
                {
                  id: 'q17',
                  num: '17',
                  kind: 'choice-pill',
                  prompt: 'Bookstore',
                  options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
                  answers: ['F'],
                  displayAnswer: 'F'
                }
              ]
            },
            {
              type: 'instructions',
              heading: 'Questions 18–20',
              text: 'Look at this note. Tick (✓) if the information is correct or write in the necessary changes.',
              example: {
                prompt: 'The director is Mr. Cole. (→ Mr. Smith)  |  There will be a reception after the tour.',
                answer: '✓'
              }
            },
            {
              type: 'questions',
              layout: 'list',
              items: [
                {
                  id: 'q18',
                  num: '18',
                  kind: 'tick-or-change',
                  prompt: 'The reception starts at 5:00.',
                  answers: ['5:30', '5:30 pm', 'five thirty', 'half past five'],
                  displayAnswer: '5:30'
                },
                {
                  id: 'q19',
                  num: '19',
                  kind: 'tick-or-change',
                  prompt: 'The reception is on the 1st floor.',
                  answers: ['✓', 'correct'],
                  displayAnswer: '✓'
                },
                {
                  id: 'q20',
                  num: '20',
                  kind: 'tick-or-change',
                  prompt: 'The reception is in Room 304.',
                  answers: ['204', 'Room 204'],
                  displayAnswer: '204'
                }
              ]
            }
          ]
        },
        {
          id: 's3',
          title: 'Section 3',
          questionRange: '21-32',
          blocks: [
            {
              type: 'table',
              instruction:
                'Questions 21–24: Listen to the conversation between Maria and Jack and complete their opinions about the weather, rooms, roommates, and food.',
              tableTitle: 'University Life Opinions (Jack & Maria)',
              headers: ['Aspect', 'Jack', 'Maria'],
              rows: [
                ['Weather', 'Example: fine and sunny', 'Example: raining'],
                [
                  'Room',
                  {
                    id: 'q21',
                    num: '21',
                    kind: 'text',
                    answers: [
                      'an ordinary one, a twin study room',
                      'ordinary, a twin study room',
                      'ordinary, twin study room',
                      'an ordinary one',
                      'a twin study room',
                      'twin study room',
                      'ordinary'
                    ],
                    displayAnswer: 'an ordinary one, a twin study room'
                  },
                  {
                    id: 'q22',
                    num: '22',
                    kind: 'text',
                    answers: ['small and elegant', 'elegant and small'],
                    displayAnswer: 'small and elegant'
                  }
                ],
                [
                  'Roommate',
                  'intelligent, friendly',
                  {
                    id: 'q23',
                    num: '23',
                    kind: 'text',
                    answers: [
                      'nice but quiet, likes reading',
                      'nice, quiet, likes reading',
                      'very nice but a little bit quiet',
                      'nice but a little bit quiet',
                      'nice but quiet',
                      'quiet, likes reading'
                    ],
                    displayAnswer: 'nice but quiet, likes reading'
                  }
                ],
                [
                  'Food',
                  {
                    id: 'q24',
                    num: '24',
                    kind: 'text',
                    answers: ['very delicious', 'delicious'],
                    displayAnswer: 'very delicious'
                  },
                  'disgusting, has no taste'
                ]
              ]
            },
            {
              type: 'table',
              instruction:
                'Questions 25–32: Complete the table showing the number of points (1 = excellent, 2 = satisfactory, 3 = rather poor, 4 = really bad) awarded to the university facilities by Robert and Mary.',
              tableTitle: 'University Facilities Rating Survey (1–4)',
              headers: ['Facility', 'Robert', 'Mary'],
              rows: [
                ['Lecture Rooms', 'Example: 3', '2'],
                [
                  'Car Parks',
                  {
                    id: 'q25',
                    num: '25',
                    kind: 'choice-pill',
                    options: ['1', '2', '3', '4'],
                    answers: ['4'],
                    displayAnswer: '4'
                  },
                  {
                    id: 'q26',
                    num: '26',
                    kind: 'choice-pill',
                    options: ['1', '2', '3', '4'],
                    answers: ['4'],
                    displayAnswer: '4'
                  }
                ],
                [
                  'Computer Centre',
                  {
                    id: 'q27',
                    num: '27',
                    kind: 'choice-pill',
                    options: ['1', '2', '3', '4'],
                    answers: ['1'],
                    displayAnswer: '1'
                  },
                  {
                    id: 'q28',
                    num: '28',
                    kind: 'choice-pill',
                    options: ['1', '2', '3', '4'],
                    answers: ['1'],
                    displayAnswer: '1'
                  }
                ],
                [
                  'Periodical Room',
                  {
                    id: 'q29',
                    num: '29',
                    kind: 'choice-pill',
                    options: ['1', '2', '3', '4'],
                    answers: ['3'],
                    displayAnswer: '3'
                  },
                  {
                    id: 'q30',
                    num: '30',
                    kind: 'choice-pill',
                    options: ['1', '2', '3', '4'],
                    answers: ['1'],
                    displayAnswer: '1'
                  }
                ],
                [
                  'Photocopying Room',
                  {
                    id: 'q31',
                    num: '31',
                    kind: 'choice-pill',
                    options: ['1', '2', '3', '4'],
                    answers: ['2'],
                    displayAnswer: '2'
                  },
                  {
                    id: 'q32',
                    num: '32',
                    kind: 'choice-pill',
                    options: ['1', '2', '3', '4'],
                    answers: ['3'],
                    displayAnswer: '3'
                  }
                ]
              ]
            }
          ]
        },
        {
          id: 's4',
          title: 'Section 4',
          questionRange: '33-40',
          blocks: [
            {
              type: 'questions',
              heading: 'Questions 33–40',
              instruction: 'Listen to a talk and complete the statements below.',
              layout: 'list',
              items: [
                {
                  id: 'q33',
                  num: '33',
                  kind: 'text',
                  prompt: 'One of the crucial problems we face now is the {{blank}} problem.',
                  answers: ['environmental'],
                  displayAnswer: 'environmental'
                },
                {
                  id: 'q34',
                  num: '34',
                  kind: 'text',
                  prompt: 'People say we live in a {{blank}} society.',
                  answers: ['throwaway', 'throw-away', 'throw away'],
                  displayAnswer: 'throwaway'
                },
                {
                  id: 'q35',
                  num: '35',
                  kind: 'text',
                  prompt: 'Recycling and reuse can stop the {{blank}} of waste and can also help save energy.',
                  answers: ['build-up', 'buildup', 'build up'],
                  displayAnswer: 'build-up'
                },
                {
                  id: 'q36',
                  num: '36',
                  kind: 'text',
                  prompt: 'To stop using {{blank}} can help to save wildlife and habitats.',
                  answers: ['artificial chemicals'],
                  displayAnswer: 'artificial chemicals'
                },
                {
                  id: 'q37',
                  num: '37',
                  kind: 'text',
                  prompt: "It's suggested to buy {{blank}} goods for the kitchen and bathroom.",
                  answers: ['recycled paper', '100% recycled paper'],
                  displayAnswer: 'recycled paper'
                },
                {
                  id: 'q38',
                  num: '38',
                  kind: 'text',
                  prompt: "Don't use {{blank}} that contain chemicals that do harm to the environment.",
                  answers: ['products'],
                  displayAnswer: 'products'
                },
                {
                  id: 'q39',
                  num: '39',
                  kind: 'text',
                  prompt: '{{blank}} is a good way to save energy.',
                  answers: ['Walking or cycling', 'Walk or cycle', 'cycling or walking'],
                  displayAnswer: 'Walking or cycling'
                },
                {
                  id: 'q40',
                  num: '40',
                  kind: 'text',
                  prompt: 'Using public transportation can avoid {{blank}} problems.',
                  answers: ['parking'],
                  displayAnswer: 'parking'
                }
              ]
            }
          ]
        }
      ],
      tapescriptPages: [260, 261, 262, 263, 264, 265, 266, 267],
      tapescript: [
        {
          section: 'Section 1 (Q1–9)',
          speaker: 'Key Cue',
          text: 'Tom walks Barbara through six London street markets (Leather Lane Mon–Fri, Petticoat Lane at Aldgate, Walthamstow 9–4, Brixton Station, Camden on Sundays). In a follow-up phone call, Barbara plans to shop with Tom and Mary, take the underground/tube (while Tom takes the bus), and shifts their meeting time from 10:30 to 9:30.'
        },
        {
          section: 'Section 2 (Q10–20)',
          speaker: 'Key Cue',
          text: 'Part A separates the NGO Forum (Aug 30–Sep 8, 30,000 participants) from the Fourth World Conference on Women (Sep 4–15, 6,000 attendees, 3+ years of preparation; previous conferences in Mexico City, Copenhagen, and Nairobi). Part B guides visitors from Main Building up Mary’s Road to A (Library) and B (Student Union), then down Candle Lane past E to F (Bookstore), ending with reception updates (5:30, 1st floor ✓, Room 204).'
        },
        {
          section: 'Section 3 (Q21–32)',
          speaker: 'Key Cue',
          text: 'First, Jack and Maria compare rooms, roommates, and food at Edinburgh and Nottingham. Next, Student Union officer Ellan collects 1–4 satisfaction scores from Robert and Mary on Car Parks (4, 4), Computer Centre (1, 1), Periodical Room (3, 1), and Photocopying Room (2, 3).'
        },
        {
          section: 'Section 4 (Q33–40)',
          speaker: 'Key Cue',
          text: 'A Safeway environmental talk explains everyday green habits — tackling the environmental problem of a throwaway society, stopping waste build-up via recycling, avoiding artificial chemicals and harmful household products, buying 100% recycled paper goods, walking or cycling, and taking public transport to avoid parking problems.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'meeting time: 9:30 (Q9)',
          audioPhrase: 'How about ten thirty? -> Too late... How about one hour earlier, say nine thirty?',
          note: 'Negotiated-time distractor: always track the final agreed time after a suggestion is rejected.',
          category: 'Distractor'
        },
        {
          questionWord: 'Fourth World Conference attendees: 6,000 (Q13)',
          audioPhrase: 'NGO Forum about 30,000 ... 184 member states ... 6,000 expected to attend this Conference',
          note: 'Three big figures appear close together — link each figure to its exact event.',
          category: 'Number'
        },
        {
          questionWord: 'Bookstore location: F (Q17)',
          audioPhrase: 'not the one next to the shopping centre [E], but the one after that, on the High Street [F]',
          note: 'Negation landmark cue on map tasks: listen for "not the one next to..." to skip decoy lot E.',
          category: 'Distractor'
        },
        {
          questionWord: 'throwaway society (Q34)',
          audioPhrase: 'live in a throwaway society, in other words, waste is building up',
          note: 'Compound adjective referring to a culture of single-use disposable consumption.',
          category: 'Expression'
        },
        {
          questionWord: 'parking problems (Q40)',
          audioPhrase: 'avoid the problem of where to park',
          note: 'Audio uses an infinitive clause ("where to park") which condenses to the noun modifier "parking".',
          category: 'Synonym'
        }
      ]
    }
  ]
};
