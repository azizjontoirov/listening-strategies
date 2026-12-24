export const unit5 = {
  id: 'unit-5',
  number: 5,
  title: 'Note Completion and True/False',
  shortTitle: 'Notes & True/False',
  subtitle: 'Listening for details across note/summary completion and True / False / Insufficient Information tasks',
  accentColor: '#D97706',
  badge: 'UNIT 05',
  isPracticeTestUnit: false,
  strategyTip: {
    heading: 'Predict Missing Words & Separate False from Not Given (?)',
    summary:
      'Unit 5 trains intensive listening for details through everyday British life and study scenarios, pairing gap-fill summary notes with True (T), False (F), and Insufficient Information (?) checks.',
    bullets: [
      'Before pressing play, skim the entire note passage to predict the part of speech and type of detail (number, noun, verb, adjective, percentage) required for each numbered blank.',
      'Watch for exact quantifiers and qualifiers on True/False/? statements: words like "all", "only", "never", and "after" often flip a statement to False when the audio says "most", "some", or "before".',
      'Choose "?" (Insufficient Information) strictly when the recording neither confirms nor contradicts a claim—avoid guessing based on outside world knowledge.'
    ]
  },
  activities: [
    // =========================================================================
    // ACTIVITY 1
    // =========================================================================
    {
      id: 'u5-a01',
      unitId: 'unit-5',
      num: '1',
      title: 'Student Coach Cards',
      skillTag: 'Note Completion',
      audio: 'audio/unit-5/u5-a01.mp3',
      duration: '00:01:13',
      recommendedMinutes: 4,
      instructions:
        'You are going to listen to a talk about Student Coach Cards. As you listen, fill the missing words in the blanks.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Student Coach Cards',
          instruction: 'Fill in the missing words in blanks 1–10.',
          lines: [
            'If you are a student in {{q1}} education or aged {{q2}}, you can get a Student Coach Card for only {{q3}}. It will save you {{q4}} off standard fares throughout Britain on National Express and Scottish Citylink services. You even get this {{q5}} on Midweek Returns. It also entitles you to {{q6}} off some continental services and to discounts on some Oxford Citylink and Invictaway services. A Student Coach Card lasts for a full {{q7}} months with no restrictions. Student Coach Cards can {{q8}} at Student Travel {{q9}}, many National Express and Scottish Citylink agents or by {{q10}} simply by completing the attached coupon.'
          ],
          blanks: {
            q1: { num: '1', answers: ['full-time', 'full time'], displayAnswer: 'full-time', width: 'md' },
            q2: { num: '2', answers: ['16 or over', 'sixteen or over'], displayAnswer: '16 or over', width: 'md' },
            q3: { num: '3', answers: ['£3.90', '3.90', '3.90 pounds', '£ 3.90'], displayAnswer: '£3.90', width: 'sm' },
            q4: { num: '4', answers: ['33%', '33 percent', '33 per cent', 'thirty-three percent', 'thirty-three per cent'], displayAnswer: '33%', width: 'sm' },
            q5: { num: '5', answers: ['discount'], displayAnswer: 'discount', width: 'md' },
            q6: { num: '6', answers: ['10%', '10 percent', '10 per cent', 'ten percent', 'ten per cent'], displayAnswer: '10%', width: 'sm' },
            q7: { num: '7', answers: ['12', 'twelve'], displayAnswer: '12', width: 'sm' },
            q8: { num: '8', answers: ['be bought', 'be obtained', 'be purchased'], displayAnswer: 'be bought', width: 'md' },
            q9: { num: '9', answers: ['Offices', 'offices'], displayAnswer: 'Offices', width: 'md' },
            q10: { num: '10', answers: ['post'], displayAnswer: 'post', width: 'sm' }
          }
        }
      ],
      tapescriptPages: [202],
      tapescript: [
        { speaker: 'Key Cue', text: 'Eligibility & Price (Q1–Q3): Full-time students or sixth formers aged sixteen or over qualify for a Student Coach Card costing £3.90.' },
        { speaker: 'Key Cue', text: 'Fare Reductions (Q4–Q6): Saves 33% off standard National Express and Scottish Citylink fares (including Midweek Returns) plus 10% off selected continental routes.' },
        { speaker: 'Key Cue', text: 'Validity & Purchase (Q7–Q10): Valid for 12 months with no restrictions; obtainable at Student Travel Offices, coach agents, or by post via the coupon.' }
      ],
      keyVocabulary: [
        { questionWord: 'be bought (Q8)', audioPhrase: 'You can get your Student Coach Card', note: 'Active "can get" in audio shifts to passive "can be bought" in the notes.', category: 'Synonym' },
        { questionWord: 'aged 16 or over (Q2)', audioPhrase: 'a sixth former aged sixteen or over', note: 'Audio includes the British school term "sixth former" before the age threshold.', category: 'Number' },
        { questionWord: '£3.90 / 33% / 10% (Q3, Q4, Q6)', audioPhrase: 'three pounds ninety / thirty-three per cent / ten per cent', note: 'Keep currency (£) and percentage (%) symbols distinct across closely spaced figures.', category: 'Number' },
        { questionWord: 'by post (Q10)', audioPhrase: 'by post simply by completing the attached coupon', note: 'British English "by post" corresponds to "by mail".', category: 'Expression' }
      ]
    },

    // =========================================================================
    // ACTIVITY 2
    // =========================================================================
    {
      id: 'u5-a02',
      unitId: 'unit-5',
      num: '2',
      title: 'Telephone Services',
      skillTag: 'Note Completion',
      audio: 'audio/unit-5/u5-a02.mp3',
      duration: '00:01:23',
      recommendedMinutes: 4,
      instructions:
        'You are going to listen to a talk about telephone services. Listen carefully and fill the missing words in the blanks.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Telephone Services Guide',
          instruction: 'Fill in the missing words in blanks 1–15.',
          lines: [
            'Alarm calls, to wake you up in the {{q1}}, should be booked before {{q2}} the previous evening. Transferred charge calls are {{q3}} where the people you want to speak to {{q4}} to pay for your call to them. Transferred charge calls can also be {{q5}} to many countries {{q6}}. Personal calls are those where you tell the operator {{q7}} of the person you wish to {{q8}}. You are not connected if that person {{q9}} found, though a message can be {{q10}} for him or her to ring the operator later. This service is normally {{q11}} for international calls as well.',
            'For emergency calls, if you want the police, fire or ambulance services in an emergency, dial {{q12}}. Tell the operator the {{q13}} you want. Give your exchange and number or all figure number as appropriate. Wait until the emergency {{q14}} answers. Then give them the full address where help is needed and other necessary information. 999 calls are {{q15}}.'
          ],
          blanks: {
            q1: { num: '1', answers: ['morning'], displayAnswer: 'morning', width: 'sm' },
            q2: { num: '2', answers: ['10:30 pm', '10.30 pm', '10:30pm', '10:30 p.m.', '10:30'], displayAnswer: '10:30 pm', width: 'md' },
            q3: { num: '3', answers: ['those'], displayAnswer: 'those', width: 'sm' },
            q4: { num: '4', answers: ['agree'], displayAnswer: 'agree', width: 'sm' },
            q5: { num: '5', answers: ['made'], displayAnswer: 'made', width: 'sm' },
            q6: { num: '6', answers: ['abroad'], displayAnswer: 'abroad', width: 'sm' },
            q7: { num: '7', answers: ['the name', 'name'], displayAnswer: 'the name', width: 'md' },
            q8: { num: '8', answers: ['speak to'], displayAnswer: 'speak to', width: 'md' },
            q9: { num: '9', answers: ['cannot be', 'can not be', "can't be"], displayAnswer: 'cannot be', width: 'md' },
            q10: { num: '10', answers: ['left'], displayAnswer: 'left', width: 'sm' },
            q11: { num: '11', answers: ['available'], displayAnswer: 'available', width: 'md' },
            q12: { num: '12', answers: ['999', 'nine nine nine'], displayAnswer: '999', width: 'sm' },
            q13: { num: '13', answers: ['service'], displayAnswer: 'service', width: 'sm' },
            q14: { num: '14', answers: ['authority'], displayAnswer: 'authority', width: 'md' },
            q15: { num: '15', answers: ['free'], displayAnswer: 'free', width: 'sm' }
          }
        }
      ],
      tapescriptPages: [202],
      tapescript: [
        { speaker: 'Key Cue', text: 'Alarm & Transferred Charge Calls (Q1–Q6): Morning alarm calls must be booked before 10:30 pm the previous evening; transferred charge calls let recipients agree to pay and can be made to many countries abroad.' },
        { speaker: 'Key Cue', text: 'Personal Calls (Q7–Q11): Give the operator the name of the person you wish to speak to; if that person cannot be found, no connection is made, though a message can be left, and the service is normally available internationally.' },
        { speaker: 'Key Cue', text: 'Emergency 999 Calls (Q12–Q15): Dial 999 for police, fire, or ambulance, state the service needed, wait for the emergency authority to answer, provide the address, and note that 999 calls are free.' }
      ],
      keyVocabulary: [
        { questionWord: 'transferred charge calls (Q3–Q6)', audioPhrase: 'people you want to speak to agree to pay', note: 'British term for collect/reverse-charge telephone calls.', category: 'Expression' },
        { questionWord: '10:30 pm (Q2)', audioPhrase: 'before 10:30 pm the previous evening', note: 'Include pm to match the evening booking cut-off time.', category: 'Number' },
        { questionWord: 'emergency authority (Q14)', audioPhrase: 'wait until the emergency authority answers', note: 'Watch spelling of "authority" and distinguish it from "service" in Q13.', category: 'Spelling' },
        { questionWord: '999 (Q12)', audioPhrase: 'dial 999', note: 'Standard UK emergency telephone number; calls are free (Q15).', category: 'Number' }
      ]
    },

    // =========================================================================
    // ACTIVITY 3
    // =========================================================================
    {
      id: 'u5-a03',
      unitId: 'unit-5',
      num: '3',
      title: 'Bats & Bat Houses',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a03.mp3',
      duration: '00:01:47',
      recommendedMinutes: 4,
      instructions:
        'You are going to hear a talk about bats. Listen carefully and fill the missing words in the blanks, then indicate whether statements 6–10 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–5 · Notes',
          instruction: 'Fill the missing words in blanks 1–5.',
          lines: [
            'James Austin is a(n) {{q1}} researcher. His talk is about bats. Bats are black creatures which hang {{q2}} and fly in the dark. Now they become more {{q3}} because they can eat mosquitoes up to {{q4}} in an hour. So many people want them {{q5}}.'
          ],
          blanks: {
            q1: { num: '1', answers: ['animal'], displayAnswer: 'animal', width: 'sm' },
            q2: { num: '2', answers: ['upside down', 'upside-down'], displayAnswer: 'upside down', width: 'md' },
            q3: { num: '3', answers: ['popular'], displayAnswer: 'popular', width: 'sm' },
            q4: { num: '4', answers: ['600', 'six hundred'], displayAnswer: '600', width: 'sm' },
            q5: { num: '5', answers: ['to come back', 'back', 'come back'], displayAnswer: '(to come) back', width: 'md' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 6–10 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q6', num: '6', kind: 'choice-pill', prompt: 'People build bat houses on their roof in summer.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q7', num: '7', kind: 'choice-pill', prompt: "People don't really know what bats look like.", options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: 'Bat houses should be dark and hot.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: 'Bat houses should be 12 to 15 feet off the ground.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: 'People prefer to use chemicals to get rid of mosquitoes.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' }
          ]
        }
      ],
      tapescriptPages: [202, 203],
      tapescript: [
        { speaker: 'Key Cue', text: 'Introduction & Mosquito Control (Q1–Q5): Animal researcher James Austin explains that bats—black creatures hanging upside down—have grown more popular after warm summers because they eat up to 600 mosquitoes an hour, making people want them to come back.' },
        { speaker: 'Key Cue', text: 'Building Location & Common Mistake (Q6–Q7): People build bat houses in basements or garages (not on their roof), yet about 40% stay empty because people do not know what bats really *like* (not what they *look* like).' },
        { speaker: 'Key Cue', text: 'Bat House Conditions (Q8–Q10): Houses should be dark-colored to hold heat, mounted 12–15 feet off the ground (not in cool shaded trees), appealing to people who want mosquito control without harmful chemicals.' }
      ],
      keyVocabulary: [
        { questionWord: 'what bats look like (Q7)', audioPhrase: 'what bats really like', note: 'Classic near-homophone distractor: "look like" vs "really like".', category: 'Distractor' },
        { questionWord: 'on their roof (Q6)', audioPhrase: 'in their basements or garages', note: 'Contradictory location makes Q6 False.', category: 'Distractor' },
        { questionWord: 'dark and hot (Q8)', audioPhrase: 'like hot places ... dark color to hold the heat inside', note: 'Paraphrase confirming Q8 as True.', category: 'Synonym' },
        { questionWord: 'prefer to use chemicals (Q10)', audioPhrase: 'without using harmful chemicals', note: 'Direct opposite of the speaker’s point—Q10 is False.', category: 'Distractor' }
      ]
    },

    // =========================================================================
    // ACTIVITY 4
    // =========================================================================
    {
      id: 'u5-a04',
      unitId: 'unit-5',
      num: '4',
      title: 'Faulty Videocassette Recorder',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a04.mp3',
      duration: '00:02:13',
      recommendedMinutes: 5,
      instructions:
        'You are going to hear a conversation between a salesman and a customer. Listen carefully and write down the missing information in the notes below, then indicate whether statements 5–10 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–4 · Notes',
          instruction: 'Write down the missing information in blanks 1–4.',
          lines: [
            'Patricia bought a videocassette recorder {{q1}} ago. She phoned the shop and told them that she has some problems with {{q2}}. One of the problems is that the VCR won\'t {{q3}} when she sets the timer. The other one is that she can\'t find {{q4}}.'
          ],
          blanks: {
            q1: { num: '1', answers: ['two weeks', '2 weeks'], displayAnswer: 'two weeks', width: 'md' },
            q2: { num: '2', answers: ['it', 'the VCR', 'her VCR', 'the videocassette recorder'], displayAnswer: 'it / the VCR', width: 'md' },
            q3: { num: '3', answers: ['record'], displayAnswer: 'record', width: 'sm' },
            q4: { num: '4', answers: ['the guarantee certificate', 'guarantee certificate'], displayAnswer: 'the guarantee certificate', width: 'lg' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 5–10 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q5', num: '5', kind: 'choice-pill', prompt: 'The VCR has got a one-year guarantee.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q6', num: '6', kind: 'choice-pill', prompt: "Patricia has got the salesman's name.", options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q7', num: '7', kind: 'choice-pill', prompt: 'The salesman knows the customer.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: 'Patricia should bring in the receipt when she goes back to the shop.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: 'The salesman has to report to his manager about it.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: 'The salesman will be there when Patricia goes back.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' }
          ]
        }
      ],
      tapescriptPages: [203, 204],
      tapescript: [
        { speaker: 'Key Cue', text: 'The VCR Fault (Q1–Q4): Patricia calls about a Sony VCR bought two weeks ago; the programmable timer fails to record TV shows, and she cannot find the guarantee certificate.' },
        { speaker: 'Key Cue', text: 'Guarantee & Identity Checks (Q5–Q7): Both confirm the one-year guarantee (Q5 T); the salesman asks for her name (Patricia Hedge) and address, showing they do not know each other and he never gives his own name (Q6 F, Q7 F).' },
        { speaker: 'Key Cue', text: 'Next Steps & Uncertainty (Q8–Q10): She must bring the VCR back with her sales receipt (Q8 T), he will talk to his manager (Q9 T), and he logs it in a book "so that if I\'m not here, somebody will know"—leaving his presence uncertain (Q10 ?).' }
      ],
      keyVocabulary: [
        { questionWord: 'guarantee certificate (Q4)', audioPhrase: 'one-year guarantee ... guarantee certificate', note: 'Double-check spelling of "guarantee" and "certificate".', category: 'Spelling' },
        { questionWord: 'will be there (Q10)', audioPhrase: "if I'm not here, somebody will know about it", note: 'Conditional "if" expresses uncertainty rather than confirming he will or won’t be there (?).', category: 'Distractor' },
        { questionWord: 'report to his manager (Q9)', audioPhrase: "I'll now talk to my manager about it", note: '"Talk to my manager" paraphrases "report to his manager".', category: 'Synonym' }
      ]
    },

    // =========================================================================
    // ACTIVITY 5
    // =========================================================================
    {
      id: 'u5-a05',
      unitId: 'unit-5',
      num: '5',
      title: 'Opening a Bank Account',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a05.mp3',
      duration: '00:02:17',
      recommendedMinutes: 5,
      instructions:
        'You will hear a dialogue. As you listen, fill the missing words in the gaps in the notes below, then indicate whether statements 7–10 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–6 · Notes',
          instruction: 'Fill the missing words in blanks 1–6.',
          lines: [
            'Mr. Smith comes to London for a {{q1}}. He will stay there for {{q2}} of months with {{q3}} pounds. He wants to open an account. He is suggested to open a Higher Rate Deposit Account which requires {{q4}} to open the account. Its interest is {{q5}} on net and {{q6}} on gross.'
          ],
          blanks: {
            q1: { num: '1', answers: ['visit'], displayAnswer: 'visit', width: 'sm' },
            q2: { num: '2', answers: ['a couple', 'couple'], displayAnswer: 'a couple', width: 'md' },
            q3: { num: '3', answers: ['2000', '2,000', 'two thousand'], displayAnswer: '2000', width: 'sm' },
            q4: { num: '4', answers: ['500 pounds', '£500', 'five hundred pounds', '500'], displayAnswer: '500 pounds', width: 'md' },
            q5: { num: '5', answers: ['9%', '9 percent', '9 per cent', 'nine percent', 'nine per cent'], displayAnswer: '9%', width: 'sm' },
            q6: { num: '6', answers: ['11.5%', '11.5', '11.5 percent', '11.5 per cent', 'eleven point five percent'], displayAnswer: '11.5%', width: 'sm' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 7–10 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q7', num: '7', kind: 'choice-pill', prompt: 'A Higher Rate Deposit Account is calculated and paid monthly.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: 'He can get a special card to cash his money.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' },
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: 'The rate of interest will go down to 5.52% if its savings go below five hundred pounds.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: 'The Higher Rate Deposit Account allows people to be five hundred pounds overdrawn.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' }
          ]
        }
      ],
      tapescriptPages: [204, 205],
      tapescript: [
        { speaker: 'Key Cue', text: 'Customer Profile & Minimum Deposit (Q1–Q4): Mr. Smith is in London for a visit of a couple of months with about £2,000; the Barclays clerk recommends a Higher Rate Deposit Account requiring £500 to open.' },
        { speaker: 'Key Cue', text: 'Interest Rates & Schedule (Q5–Q7): Pays 9% net and 11.5% gross (available to non-residents); interest is calculated daily and paid quarterly—not monthly (Q7 F).' },
        { speaker: 'Key Cue', text: 'Withdrawals, Balance Drop & Overdrafts (Q8–Q10): Access requires visiting the branch (no cheque book; cash cards are never mentioned, Q8 ?). Below £500, interest drops to 5.52% (Q9 T), and overdrawing is not allowed (Q10 F).' }
      ],
      keyVocabulary: [
        { questionWord: 'calculated and paid monthly (Q7)', audioPhrase: 'calculated daily and paid quarterly', note: 'Two time-period mismatches make Q7 clearly False.', category: 'Distractor' },
        { questionWord: 'special card (Q8)', audioPhrase: 'only access to it is to come to your branch', note: 'The clerk rules out a cheque book and never mentions a cash card (?).', category: 'Distractor' },
        { questionWord: 'overdrawn (Q10)', audioPhrase: "you can't overdraw on this account", note: 'Verb "overdraw" maps to adjective "overdrawn"; watch the negative "can’t".', category: 'Expression' },
        { questionWord: '9% / 11.5% / 5.52%', audioPhrase: 'nine per cent on net ... eleven point five on gross ... five point five-two per cent', note: 'Listen carefully for decimals in banking percentages.', category: 'Number' }
      ]
    },

    // =========================================================================
    // ACTIVITY 6
    // =========================================================================
    {
      id: 'u5-a06',
      unitId: 'unit-5',
      num: '6',
      title: 'PGCE Teacher Training at Sussex',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a06.mp3',
      duration: '00:02:46',
      recommendedMinutes: 5,
      instructions:
        'You are going to hear a talk from a course director. As you listen, fill in the gaps below, then indicate whether statements 6–9 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–5 · Notes',
          instruction: 'Fill in the gaps in blanks 1–5.',
          lines: [
            'There is a variety of opinions about {{q1}} that should exist within initial teacher education between {{q2}} in school and the study of the disciplines of education. It is our conviction that beginning teachers need to {{q3}} on ideas about the aims and methods of education, but we believe more strongly that {{q4}} of teaching is best learnt in school, working with {{q5}} teachers.'
          ],
          blanks: {
            q1: { num: '1', answers: ['the proper balance', 'proper balance'], displayAnswer: 'the proper balance', width: 'lg' },
            q2: { num: '2', answers: ['working'], displayAnswer: 'working', width: 'sm' },
            q3: { num: '3', answers: ['confront and reflect'], displayAnswer: 'confront and reflect', width: 'lg' },
            q4: { num: '4', answers: ['the craft', 'craft'], displayAnswer: 'the craft', width: 'md' },
            q5: { num: '5', answers: ['practising', 'practicing'], displayAnswer: 'practising', width: 'md' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 6–9 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q6', num: '6', kind: 'choice-pill', prompt: 'The director provides a general introduction to the course at Sussex.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q7', num: '7', kind: 'choice-pill', prompt: 'All of the teaching takes place in small group seminars and workshops.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: 'The course director is one of the interviewers.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' },
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: 'All applicants will be interviewed before places are offered.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' }
          ]
        }
      ],
      tapescriptPages: [205],
      tapescript: [
        { speaker: 'Key Cue', text: 'Welcome & Purpose (Q6): The speaker welcomes visitors to the PGCE training course at Sussex to provide a brief introduction before handing over to Mrs. Jean Brodie for detailed course content (Q6 T).' },
        { speaker: 'Key Cue', text: 'Teacher Training Philosophy (Q1–Q5): Emphasizes the proper balance between working in schools and studying education disciplines—beginning teachers must confront and reflect on aims/methods, while the craft of teaching is best learnt alongside practising teachers.' },
        { speaker: 'Key Cue', text: 'Teaching Format & Interviews (Q7–Q9): "Most" (not all) university teaching uses small-group seminars and workshops (Q7 F), and "most" (not all) applicants are interviewed (Q9 F); who specifically conducts interviews is never stated (Q8 ?).' }
      ],
      keyVocabulary: [
        { questionWord: 'All of the teaching / All applicants (Q7, Q9)', audioPhrase: 'most of the teaching ... Most applicants', note: 'Extreme quantifier trap: "all" contradicts "most" in both statements.', category: 'Distractor' },
        { questionWord: 'practising (Q5)', audioPhrase: 'working with practising teachers', note: 'British spelling uses "-s-" for the adjective/verb ("practising"), while US uses "practicing".', category: 'Spelling' },
        { questionWord: 'the craft (Q4)', audioPhrase: 'the craft of teaching', note: '"Craft" refers to practical skill learned through hands-on experience.', category: 'Expression' }
      ]
    },

    // =========================================================================
    // ACTIVITY 7
    // =========================================================================
    {
      id: 'u5-a07',
      unitId: 'unit-5',
      num: '7',
      title: 'Coach Tour Arrival in Cambridge',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a07.mp3',
      duration: '00:01:36',
      recommendedMinutes: 4,
      instructions:
        'You are going to hear an announcement. As you listen, fill in the gaps numbered 1–5 in the notes below, then indicate whether statements 6–8 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–5 · Announcement Notes',
          instruction: 'Fill in the gaps numbered 1–5.',
          lines: [
            'Ladies and gentlemen,',
            'We are arriving at Cambridge now, and there are a few things you need to remember. First, remove all {{q1}} from the coach because we can\'t guarantee their safety. Second, note {{q2}} on the front of the coach, so it can be recognized in the coach park. Third, stay with your own {{q3}}. Don\'t wander off as the town is large and people can {{q4}} get lost. Photographs can only be {{q5}} at certain points, so obey your guide\'s instructions.'
          ],
          blanks: {
            q1: { num: '1', answers: ['valuables'], displayAnswer: 'valuables', width: 'md' },
            q2: { num: '2', answers: ['the number', 'number'], displayAnswer: 'the number', width: 'md' },
            q3: { num: '3', answers: ['group'], displayAnswer: 'group', width: 'sm' },
            q4: { num: '4', answers: ['easily'], displayAnswer: 'easily', width: 'sm' },
            q5: { num: '5', answers: ['taken'], displayAnswer: 'taken', width: 'sm' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 6–8 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q6', num: '6', kind: 'choice-pill', prompt: 'The speaker is an airline flight attendant.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q7', num: '7', kind: 'choice-pill', prompt: 'The speaker will be guiding a group of tourists through the town.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' },
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: 'The coach will leave for the park at 6:15.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' }
          ]
        }
      ],
      tapescriptPages: [205, 206],
      tapescript: [
        { speaker: 'Key Cue', text: 'Safety & Coach Identification (Q1–Q2): Arriving at Cambridge by coach (not plane, Q6 F), passengers must remove all valuables (cameras, bags) and note the number on the front of the coach.' },
        { speaker: 'Key Cue', text: 'Tour Rules (Q3–Q5, Q7): Stay with your own group so you do not get lost easily, and only take photographs where permitted by your guide; whether the announcer personally leads a group is unstated (Q7 ?).' },
        { speaker: 'Key Cue', text: 'Departure Time Trap (Q8): The coach will leave *the coach park* at 18:15 (6:15), not leave *for* the park (Q8 F).' }
      ],
      keyVocabulary: [
        { questionWord: 'leave for the park (Q8)', audioPhrase: 'leave the coach park at 18:15 — that\'s 6:15', note: 'Preposition trap: "leave X" (depart from X) vs "leave for X" (head toward X).', category: 'Distractor' },
        { questionWord: 'valuables (Q1)', audioPhrase: 'all valuables ... cameras, bags of value', note: 'Plural noun referring to expensive personal belongings.', category: 'Spelling' },
        { questionWord: 'flight attendant (Q6)', audioPhrase: 'remove all valuables from the coach', note: 'Context confirms a coach driver or tour announcer, not airline cabin crew.', category: 'Distractor' }
      ]
    },

    // =========================================================================
    // ACTIVITY 8
    // =========================================================================
    {
      id: 'u5-a08',
      unitId: 'unit-5',
      num: '8',
      title: 'Newspaper Report on British Gales',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a08.mp3',
      duration: '00:01:54',
      recommendedMinutes: 4,
      instructions:
        'Debby buys a newspaper and then goes to the cafe. She sits next to a man and they discuss the gales. As you listen to their conversation, fill in the gaps in the notes below, then indicate whether statements 7–10 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–6 · Weather Notes',
          instruction: 'Fill in the gaps in blanks 1–6.',
          lines: [
            'Here is the news about the gales. It says gales reaching 90 mph swept {{q1}} last night as two more days of wind and rain were forecast. In the {{q2}}, gusts had been recorded of 94 mph in Aberporth, southwest {{q3}}, 82 mph in the Cairngorms in {{q4}} and 78 mph in Camborne, Cornwall. The Clarence Esplanade at Southsea, Hampshire, was {{q5}} due to fears that walkers could be swept over {{q6}}.'
          ],
          blanks: {
            q1: { num: '1', answers: ['Britain'], displayAnswer: 'Britain', width: 'sm' },
            q2: { num: '2', answers: ['early evening'], displayAnswer: 'early evening', width: 'md' },
            q3: { num: '3', answers: ['Wales'], displayAnswer: 'Wales', width: 'sm' },
            q4: { num: '4', answers: ['Scotland'], displayAnswer: 'Scotland', width: 'sm' },
            q5: { num: '5', answers: ['closed'], displayAnswer: 'closed', width: 'sm' },
            q6: { num: '6', answers: ['seawalls', 'sea walls', 'the seawalls'], displayAnswer: 'seawalls', width: 'md' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 7–10 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q7', num: '7', kind: 'choice-pill', prompt: 'Police in London had warned people not to travel unless their journey was essential.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: '3 000 houses were blown down.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' },
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: 'A 33 000 volt cable was damaged because of the gales.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: 'Engineers battled to restore electricity supplies to 3 000 customers in Scotland.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' }
          ]
        }
      ],
      tapescriptPages: [206],
      tapescript: [
        { speaker: 'Key Cue', text: 'Storm Measurements (Q1–Q4): 90 mph gales swept Britain overnight with early evening gusts hitting 94 mph in Aberporth (southwest Wales), 82 mph in the Cairngorms (Scotland), and 78 mph in Camborne (Cornwall).' },
        { speaker: 'Key Cue', text: 'Closures & Police Warning (Q5–Q7): Clarence Esplanade in Southsea was closed over fears walkers could be swept over seawalls, while London police warned against non-essential travel (Q7 T).' },
        { speaker: 'Key Cue', text: 'Damage in Wales (Q8–Q10): Roofs came off houses and trees blew down (exact count of blown-down houses is not given, Q8 ?); a 33,000-volt cable broke (Q9 T), leaving 3,000 customers in Anglesey, Wales—not Scotland—without power (Q10 F).' }
      ],
      keyVocabulary: [
        { questionWord: '3 000 customers in Scotland (Q10)', audioPhrase: '3000 customers in Anglesey (report for Wales)', note: 'Geographic mismatch: Anglesey is in Wales, not Scotland.', category: 'Distractor' },
        { questionWord: '3 000 houses blown down (Q8)', audioPhrase: 'roofs were blown off houses ... trees were blown down ... 3000 customers', note: 'Number 3,000 applies to electricity customers, not houses blown down (?).', category: 'Number' },
        { questionWord: 'seawalls (Q6)', audioPhrase: 'swept over seawalls', note: 'Compound coastal barrier noun; capitalize UK nations Britain, Wales, Scotland (Q1, Q3, Q4).', category: 'Spelling' }
      ]
    },

    // =========================================================================
    // ACTIVITY 9
    // =========================================================================
    {
      id: 'u5-a09',
      unitId: 'unit-5',
      num: '9',
      title: 'Officer Springirth in Chase Village',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a09.mp3',
      duration: '00:02:56',
      recommendedMinutes: 5,
      instructions:
        'You will hear a dialogue between two friends. As you listen, fill the missing words in the notes below, then indicate whether statements 7–11 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–6 · Notes',
          instruction: 'Fill the missing words in blanks 1–6.',
          lines: [
            'There was a lot of traffic in Chase Village {{q1}} years ago. People drove too fast. Richard had a very serious {{q2}} on Newland Street. He was afraid to drive there so he always tries to {{q3}} that road when he visits his sister. But now things are {{q4}}. People put on their brakes and {{q5}} on Newland Street because they can see a {{q6}} there.'
          ],
          blanks: {
            q1: { num: '1', answers: ['three', '3'], displayAnswer: 'three', width: 'sm' },
            q2: { num: '2', answers: ['accident'], displayAnswer: 'accident', width: 'md' },
            q3: { num: '3', answers: ['avoid'], displayAnswer: 'avoid', width: 'sm' },
            q4: { num: '4', answers: ['changing'], displayAnswer: 'changing', width: 'md' },
            q5: { num: '5', answers: ['slow down'], displayAnswer: 'slow down', width: 'md' },
            q6: { num: '6', answers: ['police car'], displayAnswer: 'police car', width: 'md' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 7–11 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q7', num: '7', kind: 'choice-pill', prompt: 'Now some people still take a risk when the police officer is away on Newland Street.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: "The police officer there doesn't get any pay for the work.", options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: 'Officer Springirth is a real man and he is a volunteer there.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: 'Officer Springirth helps the police to reduce the crime rate in Chase Village.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q11', num: '11', kind: 'choice-pill', prompt: 'The police department will put more mannequins on other roads.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' }
          ]
        }
      ],
      tapescriptPages: [206, 207],
      tapescript: [
        { speaker: 'Key Cue', text: 'Past Danger vs Now (Q1–Q6): Three years ago Richard had a serious accident on Newland Street and began avoiding it, but Linda explains things are changing as drivers slow down on seeing a police car.' },
        { speaker: 'Key Cue', text: '24/7 Unpaid Mannequin (Q7–Q9): The officer works 24 hours a day, 7 days a week without breaks—so he is never away (Q7 F)—receives no pay (Q8 T), and is actually a mannequin named Officer Springirth rather than a real volunteer (Q9 F).' },
        { speaker: 'Key Cue', text: 'Crime Reduction & Future Plans (Q10–Q11): Break-ins stopped completely, cutting the crime rate (Q10 T). Richard merely suggests putting mannequins on other roads, so any official police plan is unconfirmed (Q11 ?).' }
      ],
      keyVocabulary: [
        { questionWord: 'real man and a volunteer (Q9)', audioPhrase: "he isn't a real man. He is a mannequin", note: 'Richard guesses "volunteer", but Linda immediately corrects him.', category: 'Distractor' },
        { questionWord: 'will put more mannequins (Q11)', audioPhrase: 'I think the police department should put more mannequins', note: 'Personal opinion ("think ... should") does not prove future fact (?).', category: 'Distractor' },
        { questionWord: 'when the police officer is away (Q7)', audioPhrase: 'working ... 24 hours a day seven days a week ... No break at all', note: 'Because the mannequin never leaves, nobody waits for him to be away.', category: 'Synonym' }
      ]
    },

    // =========================================================================
    // ACTIVITY 10
    // =========================================================================
    {
      id: 'u5-a10',
      unitId: 'unit-5',
      num: '10',
      title: 'Advice from a British Programme Adviser',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a10.mp3',
      duration: '00:03:16',
      recommendedMinutes: 6,
      instructions:
        'You will hear some advice from a British programme adviser. As you listen, fill in the gaps with the relevant words in the notes below, then indicate whether statements 7–12 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–6 · Arrival Notes',
          instruction: 'Fill in the gaps in blanks 1–6.',
          lines: [
            'When you first arrive in Britain you will be given the name and telephone extension number of the {{q1}} who will be administering your programme. It will be {{q2}} if you make a note in your diary of this {{q3}} and also if you make an appointment {{q4}} by telephone whenever you want to see your programme officer.',
            'If your base is to be outside London, you will be given {{q5}} about reaching your destination. Please follow these carefully and, again, keep a note of them in your {{q6}}.'
          ],
          blanks: {
            q1: { num: '1', answers: ['officer', 'programme officer', 'program officer'], displayAnswer: 'officer', width: 'md' },
            q2: { num: '2', answers: ['helpful'], displayAnswer: 'helpful', width: 'sm' },
            q3: { num: '3', answers: ['information'], displayAnswer: 'information', width: 'md' },
            q4: { num: '4', answers: ['in advance'], displayAnswer: 'in advance', width: 'md' },
            q5: { num: '5', answers: ['instructions', 'instruction'], displayAnswer: 'instruction / instructions', width: 'md' },
            q6: { num: '6', answers: ['diary'], displayAnswer: 'diary', width: 'sm' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 7–12 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q7', num: '7', kind: 'choice-pill', prompt: "If you bring money to Britain you'd better carry large sums of cash on your person.", options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: "Your money will be more secure if you convert it into traveller's cheques.", options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: "It's not safe to deposit your money with hotels or hostels.", options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: "It's wise to put your purchases in your shopping bag.", options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q11', num: '11', kind: 'choice-pill', prompt: 'You should never put anything into your own pockets or bag until it has been paid for.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q12', num: '12', kind: 'choice-pill', prompt: 'All shops provide a receipt for you.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' }
          ]
        }
      ],
      tapescriptPages: [207, 208],
      tapescript: [
        { speaker: 'Key Cue', text: 'Programme Officer & Travel (Q1–Q6): Record your programme officer\'s details in your diary, book appointments in advance by phone, and note travel instructions if based outside London.' },
        { speaker: 'Key Cue', text: 'Cash & Valuables Safety (Q7–Q9): Never carry large sums of cash (Q7 F); deposit it in a bank or convert it to traveller\'s cheques (Q8 T). Hotels disclaim room losses and advise leaving items with management for a receipt (Book Key Q9: ?).' },
        { speaker: 'Key Cue', text: 'British Shopping Etiquette (Q10–Q12): Use shop baskets/trolleys—never your own shopping bag before paying (Q10 F, Q11 T)—and always ask for a receipt since some shops do not give one automatically (Q12 F).' }
      ],
      keyVocabulary: [
        { questionWord: 'shopping bag (Q10–Q11)', audioPhrase: 'put your purchases in baskets or trolleys, never in your own pockets or shopping bag', note: 'Putting unpaid items in a personal bag can be mistaken for shoplifting.', category: 'Distractor' },
        { questionWord: 'All shops provide a receipt (Q12)', audioPhrase: 'Some shops do not provide these as a matter of course', note: 'Absolute word "All" is contradicted by "Some shops do not".', category: 'Distractor' },
        { questionWord: 'in advance (Q4)', audioPhrase: 'make an appointment in advance by telephone', note: 'Common collocation meaning "ahead of time".', category: 'Expression' },
        { questionWord: 'diary (Q6)', audioPhrase: 'keep a note of them in your diary', note: 'Watch spelling: "diary" (calendar/notebook) vs "dairy" (milk).', category: 'Spelling' }
      ]
    },

    // =========================================================================
    // ACTIVITY 11
    // =========================================================================
    {
      id: 'u5-a11',
      unitId: 'unit-5',
      num: '11',
      title: 'British Council Advice for Overseas Students',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a11.mp3',
      duration: '00:04:34',
      recommendedMinutes: 7,
      instructions:
        'You will hear an interview between a reporter and an officer from the British Council. As you listen, fill in the gaps below, then indicate whether statements 7–12 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–6 · Police Registration Notes',
          instruction: 'Fill in the gaps in blanks 1–6.',
          lines: [
            "The Student Union Welfare Office will put overseas students in touch with overseas students' societies and organizations, which are often run by overseas students. The {{q1}} which will have been put in the student's passport by the {{q2}} officer indicates whether or not they are required to {{q3}} with the police. If you are from a {{q4}} Community or Commonwealth country, you should {{q5}} register with the police. If you are required to register with the police you must do so {{q6}} of arrival in Britain."
          ],
          blanks: {
            q1: { num: '1', answers: ['stamp'], displayAnswer: 'stamp', width: 'sm' },
            q2: { num: '2', answers: ['immigration'], displayAnswer: 'immigration', width: 'md' },
            q3: { num: '3', answers: ['register'], displayAnswer: 'register', width: 'sm' },
            q4: { num: '4', answers: ['European'], displayAnswer: 'European', width: 'md' },
            q5: { num: '5', answers: ['not have to'], displayAnswer: 'not have to', width: 'md' },
            q6: { num: '6', answers: ['within 7 days', 'within seven days'], displayAnswer: 'within 7 days', width: 'md' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 7–12 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q7', num: '7', kind: 'choice-pill', prompt: 'All overseas students are required to register with the police as soon as they arrive in Britain.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: 'Working in Britain without acquiring the relevant permission is illegal.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: 'If overseas students are to get a job in the UK, they need to get forms OW1 and OW5 at the job centres.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: 'Overseas students have to get forms OW21 and OW22 from job centres if they are looking for work experience.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q11', num: '11', kind: 'choice-pill', prompt: 'Overseas students can only take part-time work.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' },
            { id: 'q12', num: '12', kind: 'choice-pill', prompt: 'It is free of charge to register with the police when you arrive in the UK.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' }
          ]
        }
      ],
      tapescriptPages: [208, 209],
      tapescript: [
        { speaker: 'Key Cue', text: 'Passport Stamp & Exemptions (Q1–Q7): An immigration officer puts a stamp in the passport showing if police registration is needed; European Community/Commonwealth citizens or stays under six months should not have to register (Q7 F), while those who must register have 7 days.' },
        { speaker: 'Key Cue', text: 'Registration Requirements & Fee (Q12): Bring your passport, two passport-sized photos, and £25—registration is not free of charge (Q12 F).' },
        { speaker: 'Key Cue', text: 'Work Permits & Forms (Q8–Q11): Working without permission is a criminal offence risking a £500 fine (Q8 T). Employment permits use forms OW1 & OW5 from a job centre (Q9 T), whereas work experience uses forms OW21 & OW22 from the Department of Employment (Q10 F); part-time-only limits are never mentioned (Q11 ?).' }
      ],
      keyVocabulary: [
        { questionWord: 'illegal (Q8)', audioPhrase: 'a criminal offence ... prosecuted and fined', note: '"Criminal offence" is paraphrased as "illegal".', category: 'Synonym' },
        { questionWord: 'forms OW21 and OW22 from job centres (Q10)', audioPhrase: 'Work Experience section of the Department of Employment', note: 'Office swap trap: OW1/OW5 come from job centres, but OW21/OW22 come from the Department of Employment.', category: 'Distractor' },
        { questionWord: 'free of charge (Q12)', audioPhrase: 'a charge of twenty five pounds for registration', note: 'Direct fee contradicts "free of charge".', category: 'Number' },
        { questionWord: 'immigration (Q2)', audioPhrase: 'put in the student\'s passport by the immigration officer', note: 'Watch double "m" in "immigration".', category: 'Spelling' }
      ]
    },

    // =========================================================================
    // ACTIVITY 12
    // =========================================================================
    {
      id: 'u5-a12',
      unitId: 'unit-5',
      num: '12',
      title: 'The Student Union',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a12.mp3',
      duration: '00:01:47',
      recommendedMinutes: 4,
      instructions:
        'You are going to listen to a talk about the Student Union. As you listen, fill in the gaps in the notes below, then indicate whether statements 9–11 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–8 · Student Union Notes',
          instruction: 'Fill in the gaps in blanks 1–8.',
          lines: [
            'All {{q1}} students automatically belong to the Student Union and have full {{q2}} and membership rights. Part-time students also have {{q3}} to what the Union has to offer. Further details of this are available from the Student Union offices. The Union is {{q4}} to the NUS, which represents students on a {{q5}} level. Students can take advantage of {{q6}} travel facilities and a wide range of reductions on {{q7}} goods, through the Student {{q8}} Card.'
          ],
          blanks: {
            q1: { num: '1', answers: ['full-time', 'full time'], displayAnswer: 'full-time', width: 'md' },
            q2: { num: '2', answers: ['voting'], displayAnswer: 'voting', width: 'sm' },
            q3: { num: '3', answers: ['access'], displayAnswer: 'access', width: 'sm' },
            q4: { num: '4', answers: ['affiliated'], displayAnswer: 'affiliated', width: 'md' },
            q5: { num: '5', answers: ['nationwide', 'national'], displayAnswer: 'nationwide', width: 'md' },
            q6: { num: '6', answers: ['reduced price', 'reduced-price'], displayAnswer: 'reduced price', width: 'md' },
            q7: { num: '7', answers: ['consumer'], displayAnswer: 'consumer', width: 'md' },
            q8: { num: '8', answers: ['Discount', 'discount'], displayAnswer: 'Discount', width: 'md' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 9–11 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: 'The talk gives an introduction to the Student Union.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: 'The Social Committee is responsible for entertainment on campus.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q11', num: '11', kind: 'choice-pill', prompt: 'The Student Union finances all the clubs and societies at college.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' }
          ]
        }
      ],
      tapescriptPages: [209, 210],
      tapescript: [
        { speaker: 'Key Cue', text: 'Membership & Rights (Q1–Q3, Q9): An introduction to the college Student Union (Q9 T): full-time students automatically hold voting and membership rights, while part-time students still have access to Union offerings.' },
        { speaker: 'Key Cue', text: 'NUS Affiliation & Benefits (Q4–Q8): Affiliated to the National Union of Students (NUS) nationwide, giving students reduced price travel, Endsleigh insurance, and consumer goods reductions via the Student Discount Card.' },
        { speaker: 'Key Cue', text: 'Social Committee & Clubs (Q10–Q11): The Social Committee organizes dances and campus entertainments (Q10 T). The Union finances "over twenty" clubs and societies—whether that includes *all* college clubs is unstated (Q11 ?).' }
      ],
      keyVocabulary: [
        { questionWord: 'affiliated (Q4)', audioPhrase: 'affiliated to the National Union of Students (NUS)', note: 'Watch double "f" and single "l" in "affiliated".', category: 'Spelling' },
        { questionWord: 'all the clubs and societies (Q11)', audioPhrase: 'finances over twenty clubs and societies', note: '"Over twenty" does not confirm whether every single club is Union-financed (?).', category: 'Distractor' },
        { questionWord: 'reduced price (Q6)', audioPhrase: 'take advantage of reduced price travel facilities', note: 'Collocation meaning discounted fares/services.', category: 'Expression' }
      ]
    },

    // =========================================================================
    // ACTIVITY 13
    // =========================================================================
    {
      id: 'u5-a13',
      unitId: 'unit-5',
      num: '13',
      title: 'Accommodation Agency Advice',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a13.mp3',
      duration: '00:02:36',
      recommendedMinutes: 5,
      instructions:
        'You are going to hear a conversation that took place at an accommodation agency. As you listen, fill in the gaps in the notes below, then indicate whether statements 6–8 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–5 · Accommodation Types',
          instruction: 'Fill in the gaps in blanks 1–5.',
          lines: [
            "I'll start with self-contained flats. The flats are {{q1}} but you will find you have your {{q2}} to do what you want. With bedsitters, you would have your {{q3}} although you will have to {{q4}} the kitchen and bathroom. Lodgings are more expensive than {{q5}} as you receive a meal."
          ],
          blanks: {
            q1: { num: '1', answers: ['expensive', 'the most expensive'], displayAnswer: 'expensive', width: 'md' },
            q2: { num: '2', answers: ['freedom'], displayAnswer: 'freedom', width: 'md' },
            q3: { num: '3', answers: ['own bedroom', 'own room'], displayAnswer: 'own bedroom', width: 'md' },
            q4: { num: '4', answers: ['share'], displayAnswer: 'share', width: 'sm' },
            q5: { num: '5', answers: ['bedsitters'], displayAnswer: 'bedsitters', width: 'md' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 6–8 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q6', num: '6', kind: 'choice-pill', prompt: 'Hostels are more expensive than lodgings.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q7', num: '7', kind: 'choice-pill', prompt: 'The agent suggests that the best option is to look through the local papers for accommodation.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: 'The accommodation office in the university will offer students a list of cheap accommodation in the area.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' }
          ]
        }
      ],
      tapescriptPages: [210],
      tapescript: [
        { speaker: 'Key Cue', text: 'Flats & Bedsitters (Q1–Q4): Self-contained flats are the most expensive option but give full freedom; bedsitters give your own bedroom while sharing the kitchen and bathroom.' },
        { speaker: 'Key Cue', text: 'Lodgings vs Hostels (Q5–Q6): Lodgings include breakfast or half board, making them pricier than bedsitters; hostels are "very similar in price to lodgings", not more expensive (Q6 F).' },
        { speaker: 'Key Cue', text: 'Best Recommendation (Q7–Q8): Local papers are only one idea—the agent explicitly calls the university accommodation office (halls or a list of cheap local accommodation) Janet\'s "best option" (Q7 F, Q8 T).' }
      ],
      keyVocabulary: [
        { questionWord: 'bedsitters (Q5)', audioPhrase: 'more expensive than bedsitters', note: 'British housing term for a single room used as both bedroom and sitting room with shared facilities.', category: 'Expression' },
        { questionWord: 'more expensive than lodgings (Q6)', audioPhrase: 'hostels, which are very similar in price to lodgings', note: 'Comparative "more expensive" contradicts "very similar in price".', category: 'Distractor' },
        { questionWord: 'best option (Q7–Q8)', audioPhrase: 'accommodation office in your university ... That is your best option', note: 'Local papers were mentioned earlier as a distractor before naming the true best option.', category: 'Distractor' }
      ]
    },

    // =========================================================================
    // ACTIVITY 14
    // =========================================================================
    {
      id: 'u5-a14',
      unitId: 'unit-5',
      num: '14',
      title: 'The University Town of Cambridge',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a14.mp3',
      duration: '00:02:07',
      recommendedMinutes: 5,
      instructions:
        'You are going to listen to a talk about Cambridge. As you listen, fill in the gaps in the notes below, then indicate whether statements 8–11 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–7 · Cambridge Notes',
          instruction: 'Fill in the gaps in blanks 1–7.',
          lines: [
            'The university town of Cambridge, just one hour {{q1}} of London, has been one of the world\'s most important centres of learning for {{q2}} years. Its academic vitality and beauty create the perfect {{q3}} in which to study. Like other students here, you will enjoy {{q4}} unique to the Cambridge way of {{q5}}. During your free time you might like to {{q6}} along the "Backs", or try your {{q7}} at "punting" on the river.'
          ],
          blanks: {
            q1: { num: '1', answers: ['north'], displayAnswer: 'north', width: 'sm' },
            q2: { num: '2', answers: ['700', 'seven hundred'], displayAnswer: '700', width: 'sm' },
            q3: { num: '3', answers: ['atmosphere'], displayAnswer: 'atmosphere', width: 'md' },
            q4: { num: '4', answers: ['privileges'], displayAnswer: 'privileges', width: 'md' },
            q5: { num: '5', answers: ['life'], displayAnswer: 'life', width: 'sm' },
            q6: { num: '6', answers: ['wander'], displayAnswer: 'wander', width: 'sm' },
            q7: { num: '7', answers: ['hand'], displayAnswer: 'hand', width: 'sm' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 8–11 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: 'Cambridge is home to some famous museums.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: 'The city has extensive sporting facilities.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: 'Many fine performing actors and musicians are originally from Cambridge.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' },
            { id: 'q11', num: '11', kind: 'choice-pill', prompt: 'The university has many excellent restaurants.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' }
          ]
        }
      ],
      tapescriptPages: [211],
      tapescript: [
        { speaker: 'Key Cue', text: 'Location & Heritage (Q1–Q5): Located one hour north of London, Cambridge has 700 years as a centre of learning, offering the perfect study atmosphere and privileges unique to the Cambridge way of life.' },
        { speaker: 'Key Cue', text: 'Leisure, Museums & Sports (Q6–Q9): Free-time options include wandering along the "Backs", trying your hand at punting, visiting world-renowned museums (Q8 T), and using facilities for every kind of sport (Q9 T).' },
        { speaker: 'Key Cue', text: 'Culture & Dining Traps (Q10–Q11): Visitors can watch Britain\'s finest actors and musicians perform—nothing says they originate from Cambridge (Q10 ?). Excellent restaurants belong to the city of Cambridge rather than the university itself (Q11 F).' }
      ],
      keyVocabulary: [
        { questionWord: 'privileges (Q4)', audioPhrase: 'enjoy privileges which are unique', note: 'Common spelling trap: p-r-i-v-i-l-e-g-e-s (not "priveleges").', category: 'Spelling' },
        { questionWord: 'famous museums (Q8)', audioPhrase: "city's world-renowned museums", note: '"World-renowned" paraphrases "famous".', category: 'Synonym' },
        { questionWord: 'extensive sporting facilities (Q9)', audioPhrase: 'facilities for every kind of sport', note: '"Every kind of sport" confirms "extensive sporting facilities".', category: 'Synonym' },
        { questionWord: 'wander (Q6)', audioPhrase: 'wander along the "Backs"', note: 'Distinguish "wander" (stroll) from "wonder" (think/marvel).', category: 'Spelling' }
      ]
    },

    // =========================================================================
    // ACTIVITY 15
    // =========================================================================
    {
      id: 'u5-a15',
      unitId: 'unit-5',
      num: '15',
      title: 'Skunks',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a15.mp3',
      duration: '00:02:18',
      recommendedMinutes: 5,
      instructions:
        'You will hear a talk about skunks. As you listen, fill in the gaps in the notes below, then indicate whether statements 6–12 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–5 · Notes on Skunks',
          instruction: 'Fill in the gaps in blanks 1–5.',
          lines: [
            'Some animals which people hate and fear are gaining new {{q1}}. People have begun to {{q2}} their ideas about skunks. Cherry Briggs, an animal researcher, said that skunks are very {{q3}} animals because they catch {{q4}} and beetles. They are great for {{q5}} control.'
          ],
          blanks: {
            q1: { num: '1', answers: ['respect'], displayAnswer: 'respect', width: 'sm' },
            q2: { num: '2', answers: ['rethink'], displayAnswer: 'rethink', width: 'sm' },
            q3: { num: '3', answers: ['useful'], displayAnswer: 'useful', width: 'sm' },
            q4: { num: '4', answers: ['rats and mice'], displayAnswer: 'rats and mice', width: 'md' },
            q5: { num: '5', answers: ['pest'], displayAnswer: 'pest', width: 'sm' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 6–12 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q6', num: '6', kind: 'choice-pill', prompt: 'People fear the skunks because of their awful smell.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q7', num: '7', kind: 'choice-pill', prompt: 'Skunks always warn you after they spray.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: 'Skunks are easily recognized by their color.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: "One of the skunk's warning signs is to raise its feet.", options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: 'Skunks will move away when they hear loud rap music.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q11', num: '11', kind: 'choice-pill', prompt: 'Skunks love all kinds of milk products.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' },
            { id: 'q12', num: '12', kind: 'choice-pill', prompt: 'Skunks are wanted to be back because they are great for pest control.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' }
          ]
        }
      ],
      tapescriptPages: [211],
      tapescript: [
        { speaker: 'Key Cue', text: 'Changing Reputation (Q1–Q6): Feared for their awful smell (Q6 T), skunks are gaining new respect as people rethink them—researcher Cherry Briggs notes they are useful for pest control by catching rats and mice plus beetles.' },
        { speaker: 'Key Cue', text: 'Warning Signs & Appearance (Q7–Q9): Skunks warn *before* (not after) spraying (Q7 F) by raising their *tails* and *stamping* their front feet (not raising feet, Q9 F), and are recognized specifically by their white stripe rather than general color (Q8 F).' },
        { speaker: 'Key Cue', text: 'Deterring Skunks (Q10–Q12): Loud rap music drives them away (Q10 T). They love cheese (especially cheddar), but "all milk products" is unstated (Q11 ?). Only *some* people who removed them want them back (Book Key Q12: F).' }
      ],
      keyVocabulary: [
        { questionWord: 'after they spray (Q7)', audioPhrase: 'always warn you before they spray', note: 'Time-order reversal ("after" vs "before").', category: 'Distractor' },
        { questionWord: 'raise its feet (Q9)', audioPhrase: 'raise their tails and stamp their front feet', note: 'Action-noun mix-up across two adjacent clauses.', category: 'Distractor' },
        { questionWord: 'all kinds of milk products (Q11)', audioPhrase: 'they love cheese, especially cheddar', note: 'One example (cheese) does not prove "all kinds of milk products" (?).', category: 'Distractor' },
        { questionWord: 'pest control (Q5)', audioPhrase: 'great for pest control', note: 'Standard compound phrase for managing unwanted animals/insects.', category: 'Expression' }
      ]
    },

    // =========================================================================
    // ACTIVITY 16
    // =========================================================================
    {
      id: 'u5-a16',
      unitId: 'unit-5',
      num: '16',
      title: 'M.A. Teaching Programme',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a16.mp3',
      duration: '00:03:02',
      recommendedMinutes: 6,
      instructions:
        'You will hear a conversation between Gladys and Jack. As you listen, fill in the gaps in the notes below, then indicate whether statements 6–8 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–5 · Conversation Notes',
          instruction: 'Fill in the gaps in blanks 1–5.',
          lines: [
            "The lecture was interesting. The new student really {{q1}} it. The student enrolled in the M.A. teaching programme {{q2}}. He'd like to know something about {{q3}}. He asked the lady about the assessment and the exams for this particular programme. He is nervous about {{q4}} because he hasn't had an exam for a {{q5}}."
          ],
          blanks: {
            q1: { num: '1', answers: ['enjoyed'], displayAnswer: 'enjoyed', width: 'sm' },
            q2: { num: '2', answers: ['last week'], displayAnswer: 'last week', width: 'md' },
            q3: { num: '3', answers: ['the programme', 'the program', 'programme', 'program'], displayAnswer: 'the programme', width: 'md' },
            q4: { num: '4', answers: ['the course', 'course'], displayAnswer: 'the course', width: 'md' },
            q5: { num: '5', answers: ['long time', 'quite a long time'], displayAnswer: 'long time', width: 'md' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 6–8 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q6', num: '6', kind: 'choice-pill', prompt: 'Five essays are required before the finals.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q7', num: '7', kind: 'choice-pill', prompt: 'The lecturer and the student are good friends.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: 'The lady lived on the campus while she was studying in the university.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' }
          ]
        }
      ],
      tapescriptPages: [212],
      tapescript: [
        { speaker: 'Key Cue', text: 'New Student Intro (Q1–Q5): Jack really enjoyed the lecture; having enrolled in the M.A. teaching programme last week, he asks graduate Gladys about the programme and admits he is nervous about the course after not taking exams for quite a long time.' },
        { speaker: 'Key Cue', text: 'Assessment Details (Q6): Gladys reassures him that assessment stresses coursework—five essays plus around six short papers before the finals (Q6 T).' },
        { speaker: 'Key Cue', text: 'Relationships & Campus Life (Q7–Q8): Gladys (now London University staff) says today\'s lecturer is one of *her* good friends—not Jack\'s (Q7 F)—and says she enjoyed student life on campus without saying whether she actually *lived* on campus (Q8 ?).' }
      ],
      keyVocabulary: [
        { questionWord: 'the programme (Q3)', audioPhrase: 'tell me something about this programme', note: 'British spelling "programme" (both UK/US accepted in grading).', category: 'Spelling' },
        { questionWord: 'lecturer and the student are good friends (Q7)', audioPhrase: 'The lecturer today is one of my good friends here', note: 'Speaker attribution trap: Gladys (not new student Jack) is friends with the lecturer.', category: 'Distractor' },
        { questionWord: 'lived on the campus (Q8)', audioPhrase: 'thoroughly enjoyed the student life on campus', note: 'Enjoying campus life does not prove on-campus housing (?).', category: 'Distractor' }
      ]
    },

    // =========================================================================
    // ACTIVITY 17
    // =========================================================================
    {
      id: 'u5-a17',
      unitId: 'unit-5',
      num: '17',
      title: 'Cholesterol, Fats & Heart Health',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a17.mp3',
      duration: '00:02:43',
      recommendedMinutes: 5,
      instructions:
        "You are going to listen to a doctor's talk. As you listen, complete the notes below, then indicate whether statements 6–12 are T, F, or ?.",
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–5 · Medical Notes',
          instruction: 'Complete the notes in blanks 1–5.',
          lines: [
            'In Western countries, many people have {{q1}} deposits on the inside wall of their arteries. These deposits build up over {{q2}} of years, narrowing the arteries. Sometimes the deposits can {{q3}} the formation of blood clots. If a clot breaks free, it can enter the {{q4}} and sooner or later it will become trapped and block off a blood vessel, possibly causing a {{q5}} attack or a stroke.'
          ],
          blanks: {
            q1: { num: '1', answers: ['fatty'], displayAnswer: 'fatty', width: 'sm' },
            q2: { num: '2', answers: ['a number', 'number'], displayAnswer: 'a number', width: 'md' },
            q3: { num: '3', answers: ['stimulate'], displayAnswer: 'stimulate', width: 'md' },
            q4: { num: '4', answers: ['circulation'], displayAnswer: 'circulation', width: 'md' },
            q5: { num: '5', answers: ['heart'], displayAnswer: 'heart', width: 'sm' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 6–12 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q6', num: '6', kind: 'choice-pill', prompt: 'Too much saturated oil in your diet can result in developing cancer.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' },
            { id: 'q7', num: '7', kind: 'choice-pill', prompt: 'What people eat may determine the cholesterol level in their blood.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: 'Saturated fat will help to lower blood cholesterol level.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: 'People are suggested to eat more saturated fat.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: "Fatty acids are essential for people's health.", options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q11', num: '11', kind: 'choice-pill', prompt: 'The human body can make a lot of fatty acids.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q12', num: '12', kind: 'choice-pill', prompt: 'Some nuts, seeds and fish contain a high proportion of polyunsaturated fats.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' }
          ]
        }
      ],
      tapescriptPages: [212, 213],
      tapescript: [
        { speaker: 'Key Cue', text: 'Arteries & Blood Clots (Q1–Q5): Fatty deposits build up over a number of years, can stimulate blood clots, enter the circulation, and block a blood vessel causing a heart attack or stroke (cancer is never mentioned, Q6 ?).' },
        { speaker: 'Key Cue', text: 'Saturated vs Polyunsaturated Fats (Q7–Q9): Diet fat amount and type determine blood cholesterol (Q7 T); saturated fats *raise* cholesterol so we should *reduce* them (Q8 F, Q9 F), while polyunsaturated fats help lower it.' },
        { speaker: 'Key Cue', text: 'Essential Fatty Acids & Sources (Q10–Q12): Essential fatty acids are vital for health (Q10 T) and cannot be made by the body (Q11 F); polyunsaturated fats occur naturally in some nuts, seeds (sunflower), and oily fish like mackerel (Q12 T).' }
      ],
      keyVocabulary: [
        { questionWord: 'developing cancer (Q6)', audioPhrase: 'causing a heart attack or a stroke', note: 'Topic shift trap: cancer is completely absent from the talk (?).', category: 'Distractor' },
        { questionWord: 'essential for health (Q10)', audioPhrase: 'essential fatty acids are vital for health', note: '"Vital" is a direct synonym for "essential".', category: 'Synonym' },
        { questionWord: 'circulation (Q4)', audioPhrase: 'enter the circulation', note: 'Medical term for blood flow through the body; watch spelling.', category: 'Spelling' },
        { questionWord: 'lower blood cholesterol (Q8)', audioPhrase: 'Saturated fats ... raising blood cholesterol ... polyunsaturated, will help to lower it', note: 'Opposing fat types: saturated raises, polyunsaturated lowers.', category: 'Distractor' }
      ]
    },

    // =========================================================================
    // ACTIVITY 18
    // =========================================================================
    {
      id: 'u5-a18',
      unitId: 'unit-5',
      num: '18',
      title: 'The Ancient City of Pompeii',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a18.mp3',
      duration: '00:02:52',
      recommendedMinutes: 5,
      instructions:
        'You are going to listen to a talk about the city of Pompeii. As you listen, fill in the gaps in the notes below, then indicate whether statements 8–12 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–7 · Pompeii Notes',
          instruction: 'Fill in the gaps in blanks 1–7.',
          lines: [
            'Over 2,000 years ago, many rich Romans spent {{q1}} in the city of Pompeii which was located on the Bay of Naples. Pliny saw the eruption of {{q2}}, Vesuvius. It was a {{q3}} sight. Rock and ash flew through the air. The city of Pompeii was {{q4}} of Mt. Vesuvius. When the volcano first erupted, many people were able {{q5}} the city. Unfortunately, there was {{q6}} time for everyone to escape. More than {{q7}} people died. They were buried alive under the volcanic ash. The eruption lasted for about 3 days.'
          ],
          blanks: {
            q1: { num: '1', answers: ['their summer', 'their summers'], displayAnswer: 'their summer', width: 'md' },
            q2: { num: '2', answers: ['the volcano', 'volcano'], displayAnswer: 'the volcano', width: 'md' },
            q3: { num: '3', answers: ['frightening'], displayAnswer: 'frightening', width: 'md' },
            q4: { num: '4', answers: ['at the foot'], displayAnswer: 'at the foot', width: 'md' },
            q5: { num: '5', answers: ['to flee'], displayAnswer: 'to flee', width: 'sm' },
            q6: { num: '6', answers: ['not enough'], displayAnswer: 'not enough', width: 'md' },
            q7: { num: '7', answers: ['2,000', '2000', 'two thousand'], displayAnswer: '2,000', width: 'sm' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 8–12 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: 'Pompeii was buried under 20 feet of volcanic rock and ash.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: 'The city of Pompeii could never be forgotten.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: 'An Italian farmer found a part of a wall of the ancient city of Pompeii on his farm.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q11', num: '11', kind: 'choice-pill', prompt: 'Today the whole of the ancient city of Pompeii was uncovered.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' },
            { id: 'q12', num: '12', kind: 'choice-pill', prompt: 'Now, tourists come to see the ruins of the famous city of Pompeii.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' }
          ]
        }
      ],
      tapescriptPages: [213, 214],
      tapescript: [
        { speaker: 'Key Cue', text: '79 A.D. Eruption (Q1–Q7): Rich Romans spent their summers in Pompeii at the foot of Mt. Vesuvius; Pliny the Younger witnessed the frightening eruption of the volcano. While 18,000 managed to flee, there was not enough time for all and over 2,000 died.' },
        { speaker: 'Key Cue', text: 'Burial & Rediscovery (Q8–Q10): Pompeii lay buried under 20 feet of volcanic rock and ash (Q8 T) and was forgotten for 1,700 years (Q9 F) until an Italian farmer uncovered part of a wall in 1748 (Q10 T).' },
        { speaker: 'Key Cue', text: 'Excavation & Tourism (Q11–Q12): Archaeologists uncovered "much of" the ancient city—whether the *whole* city is uncovered today is not confirmed (Q11 ?)—and tourists now visit its famous ruins (Q12 T).' }
      ],
      keyVocabulary: [
        { questionWord: '2,000 people died (Q7)', audioPhrase: '18,000 people escaped ... More than 2,000 people died', note: 'Number distractor: 18,000 escaped, while 2,000+ died.', category: 'Number' },
        { questionWord: 'frightening (Q3)', audioPhrase: 'saw a frightening sight', note: 'Watch the silent "gh" and "-ening" spelling.', category: 'Spelling' },
        { questionWord: 'whole of the ancient city (Q11)', audioPhrase: 'much of the ancient city of Pompeii was uncovered', note: '"Much of" does not confirm whether 100% is now excavated (?).', category: 'Distractor' },
        { questionWord: 'to flee (Q5)', audioPhrase: 'able to flee the city and to escape death', note: '"Flee" means run away quickly from danger.', category: 'Synonym' }
      ]
    },

    // =========================================================================
    // ACTIVITY 19
    // =========================================================================
    {
      id: 'u5-a19',
      unitId: 'unit-5',
      num: '19',
      title: 'Rent, Notice & Deposits in the UK',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a19.mp3',
      duration: '00:03:57',
      recommendedMinutes: 6,
      instructions:
        'You will hear a dialogue about accommodation in the UK. As you listen, fill in the gaps in the notes below, then indicate whether statements 9–14 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–8 · Rent & Notice Rules',
          instruction: 'Fill in the gaps in blanks 1–8.',
          lines: [
            "If you pay your rent weekly, you have to pay it in {{q1}} on a fixed day of the week. If you want to leave, you have to give {{q2}} notice. If you pay {{q3}}, it's one month's notice. But if you have {{q4}} accommodation or no meals are provided, then {{q5}} you have to give a month's notice, even if you're {{q6}} weekly. It's therefore important to have a definite {{q7}} with your landlady at the beginning of your {{q8}}."
          ],
          blanks: {
            q1: { num: '1', answers: ['advance'], displayAnswer: 'advance', width: 'sm' },
            q2: { num: '2', answers: ["one week's", "1 week's", 'one week', "a week's"], displayAnswer: "one week's", width: 'md' },
            q3: { num: '3', answers: ['monthly'], displayAnswer: 'monthly', width: 'sm' },
            q4: { num: '4', answers: ['furnished'], displayAnswer: 'furnished', width: 'md' },
            q5: { num: '5', answers: ['legally'], displayAnswer: 'legally', width: 'sm' },
            q6: { num: '6', answers: ['paying'], displayAnswer: 'paying', width: 'sm' },
            q7: { num: '7', answers: ['arrangement'], displayAnswer: 'arrangement', width: 'md' },
            q8: { num: '8', answers: ['tenancy'], displayAnswer: 'tenancy', width: 'sm' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 9–14 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: "The landlady doesn't have to give you any notice if she wants you to leave.", options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: "If you don't return the key at the end of your tenancy, you may lose your deposit.", options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q11', num: '11', kind: 'choice-pill', prompt: 'The rent book provides a record of payment.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q12', num: '12', kind: 'choice-pill', prompt: 'The house regulations in the rent book are legally binding.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' },
            { id: 'q13', num: '13', kind: 'choice-pill', prompt: 'The landlady may evict you if you try to share a single room.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q14', num: '14', kind: 'choice-pill', prompt: "You're more likely to have to sign an agreement if you live in lodgings.", options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' }
          ]
        }
      ],
      tapescriptPages: [214, 215],
      tapescript: [
        { speaker: 'Key Cue', text: 'Rent & Notice Periods (Q1–Q9): Weekly rent is paid in advance with one week\'s notice; monthly rent needs one month\'s notice—and furnished or meal-free accommodation legally requires a month\'s notice even when paying weekly, so make a clear arrangement at the start of your tenancy. The landlady must also give a week or a month\'s notice (Q9 F).' },
        { speaker: 'Key Cue', text: 'Deposits & Rent Book (Q10–Q12): A key deposit is returnable only when you return the key (Q10 T); a signed rent book provides proof of payment (Q11 T). House regulations "may well be" part of your tenancy contract, without definitively stating they are always legally binding (Q12 ?).' },
        { speaker: 'Key Cue', text: 'Sharing Rooms & Contracts (Q13–Q14): Single rooms are for one person only without the landlady\'s permission (Q13 T). Written legally binding agreements are especially common in self-contained accommodation rather than lodgings (Q14 F).' }
      ],
      keyVocabulary: [
        { questionWord: 'tenancy (Q8)', audioPhrase: 'at the beginning of your tenancy', note: 'Legal period during which a tenant rents property; watch "-ancy" spelling.', category: 'Spelling' },
        { questionWord: 'record of payment (Q11)', audioPhrase: 'rent book to have proof ... signs it when you pay', note: '"Proof" of paying paraphrases "record of payment".', category: 'Synonym' },
        { questionWord: 'in lodgings (Q14)', audioPhrase: "especially if you're living in self-contained accommodation", note: 'Accommodation type swap makes Q14 False.', category: 'Distractor' },
        { questionWord: "one week's (Q2)", audioPhrase: "that's one week's notice", note: 'Remember the possessive apostrophe before "notice".', category: 'Expression' }
      ]
    },

    // =========================================================================
    // ACTIVITY 20
    // =========================================================================
    {
      id: 'u5-a20',
      unitId: 'unit-5',
      num: '20',
      title: 'Living in Lodgings in Britain',
      skillTag: 'Note Completion + T/F/?',
      audio: 'audio/unit-5/u5-a20.mp3',
      duration: '00:03:06',
      recommendedMinutes: 6,
      instructions:
        'You are going to listen to a conversation between two students. As you listen, complete the following notes, then indicate whether statements 8–12 are T, F, or ?.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Questions 1–7 · Household Etiquette Notes',
          instruction: 'Complete the following notes in blanks 1–7.',
          lines: [
            "If you are living in {{q1}} you should find out when meals are served and be {{q2}} for them. You should also find out about when it's most {{q3}} for guests to visit you or to have a {{q4}}. If you know that you will be {{q5}} you should let her know, so she can {{q6}} your dinner or give you a {{q7}}."
          ],
          blanks: {
            q1: { num: '1', answers: ['lodgings'], displayAnswer: 'lodgings', width: 'md' },
            q2: { num: '2', answers: ['punctual'], displayAnswer: 'punctual', width: 'md' },
            q3: { num: '3', answers: ['convenient'], displayAnswer: 'convenient', width: 'md' },
            q4: { num: '4', answers: ['bath'], displayAnswer: 'bath', width: 'sm' },
            q5: { num: '5', answers: ['late'], displayAnswer: 'late', width: 'sm' },
            q6: { num: '6', answers: ['save'], displayAnswer: 'save', width: 'sm' },
            q7: { num: '7', answers: ['key'], displayAnswer: 'key', width: 'sm' }
          }
        },
        {
          type: 'questions',
          heading: 'Questions 8–12 · True / False / ?',
          instruction: 'Indicate whether the following statements are true or not by choosing T (true), F (false), or ? (insufficient information).',
          layout: 'list',
          items: [
            { id: 'q8', num: '8', kind: 'choice-pill', prompt: 'The landlady would appreciate your help in keeping the house clean.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' },
            { id: 'q9', num: '9', kind: 'choice-pill', prompt: 'In lodgings, gas and electricity are usually included in the rent.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q10', num: '10', kind: 'choice-pill', prompt: 'All private houses have central heating.', options: ['T', 'F', '?'], answers: ['F'], displayAnswer: 'F' },
            { id: 'q11', num: '11', kind: 'choice-pill', prompt: 'The landlady will provide enough blankets to keep you warm for the winter.', options: ['T', 'F', '?'], answers: ['?'], displayAnswer: '?' },
            { id: 'q12', num: '12', kind: 'choice-pill', prompt: 'Before using your own electrical apparatus, make sure they work on the voltage of the house.', options: ['T', 'F', '?'], answers: ['T'], displayAnswer: 'T' }
          ]
        }
      ],
      tapescriptPages: [215, 216],
      tapescript: [
        { speaker: 'Key Cue', text: 'Meal Times & Household Routine (Q1–Q7): When living in lodgings, learn meal times and be punctual, ask when it is most convenient for guests or a bath, and warn the landlady if you will be late so she can save your dinner or give you a key.' },
        { speaker: 'Key Cue', text: 'Housework & Utility Bills (Q8–Q9): Housework is not compulsory, yet the landlady would be really glad if you kept your area clean and tidy (Q8 T). Gas and electricity are usually an *extra charge* via a coin meter rather than included in rent (Q9 F).' },
        { speaker: 'Key Cue', text: 'Winter Heating & UK Voltage (Q10–Q12): Not all places have central heating (Q10 F); extra blankets may be needed, though who provides enough of them is unstated (Q11 ?). UK voltage is 240 volts, so check electrical appliances first to avoid fusing the lights (Q12 T).' }
      ],
      keyVocabulary: [
        { questionWord: 'punctual / convenient (Q2, Q3)', audioPhrase: 'be punctual for them ... most convenient times', note: 'High-frequency IELTS spelling words—check "punctual" and "convenient".', category: 'Spelling' },
        { questionWord: 'usually included in the rent (Q9)', audioPhrase: "Sometimes, but usually it's an extra charge in lodgings", note: 'Contrast between "Sometimes" and "usually an extra charge" makes Q9 False.', category: 'Distractor' },
        { questionWord: 'electrical apparatus (Q12)', audioPhrase: 'electrical appliances ... 240 volts ... right voltage', note: '"Appliances" in the dialogue paraphrases "apparatus" in the statement.', category: 'Synonym' },
        { questionWord: 'appreciate your help (Q8)', audioPhrase: 'really glad if you kept your part of the house clean and tidy', note: '"Really glad if you..." paraphrases "would appreciate your help".', category: 'Synonym' }
      ]
    }
  ]
};
