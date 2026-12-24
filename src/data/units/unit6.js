export const unit6 = {
  id: 'unit-6',
  number: 6,
  title: 'Summary — Practising Taking Notes',
  shortTitle: 'Summary & Notes',
  subtitle: 'Extended lectures, cultural talks, note-taking & summary completion across UK, Irish, Canadian & US life',
  accentColor: '#0284C7',
  badge: 'UNIT 06',
  isPracticeTestUnit: false,
  strategyTip: {
    heading: 'Predict Blank Grammar & Follow Long-Talk Signposts',
    summary:
      'Unit 6 trains you on longer IELTS Section 3 & 4 style monologues and dialogues using Summary and Notes Completion across Western culture, campus study, travel, institutions, and history.',
    bullets: [
      'Read the entire summary paragraph before the audio begins and predict the exact word class (noun, number, adjective, verb form) required in every gap.',
      'Strictly observe the word limit ("no more than three words") and match singular/plural grammar to the surrounding sentence.',
      'Listen for structural signposts (chronological dates, "first / next / finally", contrasts, and definitions) to stay anchored even when a talk covers several minutes.'
    ]
  },
  activities: [
    // =========================================================================
    // ACTIVITY 1
    // =========================================================================
    {
      id: 'u6-a01',
      unitId: 'unit-6',
      num: '1',
      title: 'Security Advice in the UK',
      skillTag: 'Summary Completion',
      audio: 'audio/unit-6/u6-a01.mp3',
      duration: '00:02:44',
      recommendedMinutes: 5,
      instructions:
        'You are going to hear a talk about security in the UK. Listen to the talk and complete the statements below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Statements 1–8',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            "1. Don't carry {{q1}} cash than you need for daily expenses.",
            '2. When you stay at a hotel, ask the manager to keep your valuables in {{q2}}.',
            "3. Don't keep a note of {{q3}} together with your traveler's cheques.",
            '4. You should carry wallets and purses in an inside {{q4}}.',
            '5. Your passport, travel tickets and other important documents should be taken {{q5}}.',
            '6. You can leave your heavy luggage in a {{q6}} at most large stations and pick it up later.',
            "7. It's necessary to keep {{q7}} and check the opening hours when you leave your luggage at the station.",
            '8. The Lost Property Office can be found at both {{q8a}} and {{q8b}}.'
          ],
          blanks: {
            q1: { num: '1', answers: ['more'], displayAnswer: 'more', width: 'sm' },
            q2: { num: '2', answers: ['the hotel safe', 'hotel safe'], displayAnswer: 'the hotel safe', width: 'md' },
            q3: { num: '3', answers: ['the serial numbers', 'serial numbers'], displayAnswer: 'the serial numbers', width: 'md' },
            q4: {
              num: '4',
              answers: ['pocket / a handbag', 'pocket', 'a handbag', 'handbag', 'pocket or a handbag', 'pocket or handbag'],
              displayAnswer: 'pocket / a handbag',
              width: 'lg'
            },
            q5: { num: '5', answers: ['special care of'], displayAnswer: 'special care of', width: 'md' },
            q6: { num: '6', answers: ['luggage office'], displayAnswer: 'luggage office', width: 'md' },
            q7: { num: '7', answers: ['the receipt', 'receipt'], displayAnswer: 'the receipt', width: 'md' },
            q8a: { num: '8a', answers: ['the airport', 'airport'], displayAnswer: 'the airport', width: 'md' },
            q8b: { num: '8b', answers: ['the station', 'station'], displayAnswer: 'the station', width: 'md' }
          }
        }
      ],
      tapescriptPages: [217],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: "Opening & Cash Safety (Q1–Q3): The speaker introduces travel theft risks in busy UK cities and lists practical do's and don'ts—starting with daily cash limits, using a hotel safe for large sums, and separating serial-number records from traveller's cheques."
        },
        {
          speaker: 'Key Cue',
          text: 'Personal Belongings & Documents (Q4–Q5): Listen for emphatic imperatives ("Do carry...", "Do take...") indicating where to place wallets/purses and the extra attention needed for passports and tickets at stations and airports.'
        },
        {
          speaker: 'Key Cue',
          text: 'Left Luggage & Lost Items (Q6–Q8): The final two paragraphs shift to heavy bags at major stations (leaving them, keeping the claim slip, checking hours) and reporting missing items at transport hubs.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'keep your valuables in ___',
          audioPhrase: 'hotel safe',
          note: 'Mentioned as a free service provided by the hotel manager with a receipt.',
          category: 'Expression'
        },
        {
          questionWord: 'keep a note of ___',
          audioPhrase: 'serial numbers',
          note: 'Keep these separately from traveller\'s cheques so the bank can cancel lost ones.',
          category: 'Synonym'
        },
        {
          questionWord: 'should be taken ___',
          audioPhrase: 'take special care of',
          note: 'Passive voice transformation in Q5 requires including the preposition "of".',
          category: 'Expression'
        },
        {
          questionWord: 'reclaim your luggage',
          audioPhrase: 'keep the receipt',
          note: 'Watch spelling of "receipt" (silent p, ei order).',
          category: 'Spelling'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 2
    // =========================================================================
    {
      id: 'u6-a02',
      unitId: 'unit-6',
      num: '2',
      title: 'Travelling Around Britain (Part 1)',
      skillTag: 'Notes Completion',
      audio: 'audio/unit-6/u6-a02.mp3',
      duration: '00:03:08',
      recommendedMinutes: 5,
      instructions:
        'You are going to hear a lecture on some useful information for your travelling around Britain. Listen to the first part of the lecture and complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–10)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            "You will find Tourist Information Centres at major {{q1}}, airports, stations, {{q2}} and towns and holiday centres. You will see two kinds of public telephones in operation. One is {{q3}} and the other is cardphones. For the latter ones, you can buy at {{q4}}, news kiosks, station bars and {{q5}}. Banks are normally open from {{q6}} Monday to Friday but at London's two {{q7}} there are 24-hour banks. Trafalgar Square Office opens from {{q8}} weekdays and Saturdays. On Sunday, it opens from 10:00 to 17:00. The Bureau de Change services are available to {{q9}}. You can also change money at Bureau de Change, large hotels, {{q10}} and travel agents."
          ],
          blanks: {
            q1: { num: '1', answers: ['ports'], displayAnswer: 'ports', width: 'sm' },
            q2: { num: '2', answers: ['historic landmarks'], displayAnswer: 'historic landmarks', width: 'lg' },
            q3: { num: '3', answers: ['payphones', 'pay phones', 'pay-phones'], displayAnswer: 'payphones', width: 'md' },
            q4: { num: '4', answers: ['post offices'], displayAnswer: 'post offices', width: 'md' },
            q5: { num: '5', answers: ['shops'], displayAnswer: 'shops', width: 'sm' },
            q6: {
              num: '6',
              answers: ['9:30 to 15:30', '9:30-15:30', '09:30 to 15:30', '9:30 to 3:30', '9:30am to 3:30pm'],
              displayAnswer: '9:30 to 15:30',
              width: 'md'
            },
            q7: { num: '7', answers: ['main airports'], displayAnswer: 'main airports', width: 'md' },
            q8: {
              num: '8',
              answers: ['8:00 to 20:00', '8:00-20:00', '08:00 to 20:00', '8:00 to 8:00', '8am to 8pm'],
              displayAnswer: '8:00 to 20:00',
              width: 'md'
            },
            q9: { num: '9', answers: ['overseas visitors'], displayAnswer: 'overseas visitors', width: 'md' },
            q10: { num: '10', answers: ['department stores'], displayAnswer: 'department stores', width: 'lg' }
          }
        }
      ],
      tapescriptPages: [],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Tourist Information Centres (Q1–Q2): Listen for a rapid list of transport hubs and sightseeing locations where TIC offices operate across Britain.'
        },
        {
          speaker: 'Key Cue',
          text: 'Public Telephones (Q3–Q5): The speaker contrasts coin-operated payphones with cardphones, then enumerates outlets that sell phonecards (listen closely around "news kiosks" and "station bars").'
        },
        {
          speaker: 'Key Cue',
          text: 'Banking & Currency Exchange (Q6–Q10): Pay close attention to 24-hour clock conversions (9:30–15:30 vs 8:00–20:00), London airport exceptions, and where Bureau de Change services are offered. (Note: Original book tapescript page 213 was omitted in the source PDF scan.)'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'two kinds of public telephones',
          audioPhrase: 'payphones / cardphones',
          note: 'Watch compound spelling of "payphones" and plural forms in lists.',
          category: 'Spelling'
        },
        {
          questionWord: 'normally open from ___',
          audioPhrase: '9:30 to 15:30',
          note: 'Standard UK banking hours; keep both start and end times in 24-hour format.',
          category: 'Number'
        },
        {
          questionWord: 'Trafalgar Square Office opens from ___',
          audioPhrase: '8:00 to 20:00',
          note: 'Do not confuse weekday/Saturday hours with the Sunday hours (10:00 to 17:00) given next.',
          category: 'Distractor'
        },
        {
          questionWord: 'change money at ...',
          audioPhrase: 'department stores',
          note: 'Appears in a four-item list alongside Bureau de Change, large hotels, and travel agents.',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 3
    // =========================================================================
    {
      id: 'u6-a03',
      unitId: 'unit-6',
      num: '3',
      title: 'Travelling Around Britain (Part 2)',
      skillTag: 'Notes Completion',
      audio: 'audio/unit-6/u6-a03.mp3',
      duration: '00:04:18',
      recommendedMinutes: 6,
      instructions:
        'Listen to the second part of the lecture. As you listen, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–14)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            "In Britain shops usually open at 9:00 and close at 17:30, but in many cities, they have a {{q1}} once a week. They stay open {{q2}} about 20:00. British voltage is {{q3}} V AC, 50 HZ. Many hotels will be able to supply {{q4}} for electric shavers. Stamps can be bought at {{q5}}. Most hotel bills include a service charge, usually {{q6}}, but in some larger hotels it's 15%. People often leave {{q7}}% for the waiter in the restaurants, and give {{q8}} per suitcase for porters, {{q9}}% of the fare for taxis and {{q10}} for hairdressers and 50p to the assistant who {{q11}} your hair. You must remember it is the rule to drive on the {{q12}} and overtake on the {{q13}}. Driver as well as front-seat passengers must wear {{q14}}."
          ],
          blanks: {
            q1: { num: '1', answers: ['late night'], displayAnswer: 'late night', width: 'md' },
            q2: { num: '2', answers: ['until', 'till'], displayAnswer: 'until', width: 'sm' },
            q3: { num: '3', answers: ['240', '240V', '240 V'], displayAnswer: '240', width: 'sm' },
            q4: { num: '4', answers: ['adapters', 'adaptors'], displayAnswer: 'adapters', width: 'md' },
            q5: { num: '5', answers: ['post offices'], displayAnswer: 'post offices', width: 'md' },
            q6: {
              num: '6',
              answers: ['10-12%', '10-12', '10 to 12%', '10 to 12', '10-12 per cent', '10% to 12%'],
              displayAnswer: '10-12%',
              width: 'md'
            },
            q7: {
              num: '7',
              answers: ['10-15', '10-15%', '10 to 15', '10 to 15%', '10-15 per cent'],
              displayAnswer: '10-15',
              width: 'sm'
            },
            q8: {
              num: '8',
              answers: ['30p-50p', '30p to 50p', '30-50p', '30 to 50p', '30p - 50p'],
              displayAnswer: '30p-50p',
              width: 'md'
            },
            q9: {
              num: '9',
              answers: ['10-15', '10-15%', '10 to 15', '10 to 15%'],
              displayAnswer: '10-15',
              width: 'sm'
            },
            q10: { num: '10', answers: ['2 pounds', '£2', 'two pounds'], displayAnswer: '2 pounds', width: 'md' },
            q11: { num: '11', answers: ['washed'], displayAnswer: 'washed', width: 'sm' },
            q12: { num: '12', answers: ['left'], displayAnswer: 'left', width: 'sm' },
            q13: { num: '13', answers: ['right'], displayAnswer: 'right', width: 'sm' },
            q14: { num: '14', answers: ['seat belts', 'seatbelts'], displayAnswer: 'seat belts', width: 'md' }
          }
        }
      ],
      tapescriptPages: [218],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Shopping Hours & Electricity (Q1–Q4): Starts with once-a-week extended shopping evenings, then switches to standard UK voltage (240V AC, 50Hz) and shaver adapters at hotels.'
        },
        {
          speaker: 'Key Cue',
          text: 'Post & Tipping Guidelines (Q5–Q11): After postcard stamps at post offices, listen carefully to a dense sequence of percentages and small British currency tips—distinguish hotel service charges (10–12% vs 15%) from restaurant, porter, taxi, and hairdresser amounts.'
        },
        {
          speaker: 'Key Cue',
          text: 'Driving Rules (Q12–Q14): Signposted by "If you drive in Britain..."—note the left/right road rule and compulsory seat belts for drivers and front-seat passengers (the concluding medical/AA info has no blanks).'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'service charge, usually ___',
          audioPhrase: '10-12 per cent',
          note: 'Do not mix up 10–12% (hotel service charge) with 10–15% (restaurant waiters and taxis).',
          category: 'Distractor'
        },
        {
          questionWord: '___ per suitcase for porters',
          audioPhrase: '30p to 50p',
          note: 'British "p" stands for pence; include the unit when no symbol follows the blank.',
          category: 'Number'
        },
        {
          questionWord: 'assistant who ___ your hair',
          audioPhrase: 'washed',
          note: 'Listen for the past tense "-ed" ending matching the speaker\'s exact wording.',
          category: 'Spelling'
        },
        {
          questionWord: 'must wear ___',
          audioPhrase: 'wearing of seat belts is compulsory',
          note: '"Compulsory" in the audio paraphrases "must wear" in the summary.',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 4
    // =========================================================================
    {
      id: 'u6-a04',
      unitId: 'unit-6',
      num: '4',
      title: 'How Parliament Makes New Laws',
      skillTag: 'Process Notes Completion',
      audio: 'audio/unit-6/u6-a04.mp3',
      duration: '00:02:51',
      recommendedMinutes: 5,
      instructions:
        'You are going to hear a dialogue between two students talking about how parliament makes new laws. As you listen, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–10)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            'New laws can start in either the House of Lords or the House of Commons. They are usually proposed by {{q1}}. A law which is being proposed is called {{q2}} until it is passed. Then, it becomes {{q3}} of Parliament.',
            'The bill goes through its {{q4}} which means that the title of the bill is set to be discussed, then it goes through its Second Reading which is the {{q5}} stage. If the bill is passed it will go on to the {{q6}} stage where a small group of members meet and discuss it in detail. The Report stage will be the stage in which {{q7}} can be made. After the Report stage, the bill is taken for its {{q8}} where a vote is taken. If the bill is passed, it will go to the {{q9}}. When both Houses pass the bill, it goes to the {{q10}} for the Royal Assent. When the Queen gives her assent the bill becomes an act.'
          ],
          blanks: {
            q1: { num: '1', answers: ['the Government', 'Government'], displayAnswer: 'the Government', width: 'md' },
            q2: { num: '2', answers: ['a bill', 'bill'], displayAnswer: 'a bill', width: 'sm' },
            q3: { num: '3', answers: ['an act', 'act'], displayAnswer: 'an act', width: 'sm' },
            q4: { num: '4', answers: ['First Reading', '1st Reading'], displayAnswer: 'First Reading', width: 'md' },
            q5: { num: '5', answers: ['Debate'], displayAnswer: 'Debate', width: 'sm' },
            q6: { num: '6', answers: ['Committee'], displayAnswer: 'Committee', width: 'md' },
            q7: { num: '7', answers: ['more changes'], displayAnswer: 'more changes', width: 'md' },
            q8: { num: '8', answers: ['Third Reading', '3rd Reading'], displayAnswer: 'Third Reading', width: 'md' },
            q9: { num: '9', answers: ['other House', 'the other House'], displayAnswer: 'other House', width: 'md' },
            q10: { num: '10', answers: ['Queen', 'the Queen'], displayAnswer: 'Queen', width: 'sm' }
          }
        }
      ],
      tapescriptPages: [218, 219],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Proposals & Terminology (Q1–Q3): Alison asks Chris for help with her tutorial paper; Chris explains which chambers can initiate a law, who normally proposes it, and the terminology shift from "bill" to "act".'
        },
        {
          speaker: 'Key Cue',
          text: 'Readings & Scrutiny Stages (Q4–Q8): Track Alison\'s transition questions ("what is the next stage?", "what will happen?") as Chris walks sequentially through First Reading, Second Reading (Debate), Committee, Report, and Third Reading.'
        },
        {
          speaker: 'Key Cue',
          text: 'Second Chamber & Royal Assent (Q9–Q10): Listen for the correction when Alison assumes the Report stage is final—after Third Reading, a passed bill moves to the other House and finally to the Queen.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'usually proposed by ___',
          audioPhrase: 'the Government (distractor: ordinary members)',
          note: 'Chris adds "although they may be proposed by ordinary members", which is a contrast distractor.',
          category: 'Distractor'
        },
        {
          questionWord: 'small group of members meet',
          audioPhrase: 'Committee stage',
          note: 'Double m, double t, double e — classic IELTS spelling trap.',
          category: 'Spelling'
        },
        {
          questionWord: 'Royal Assent',
          audioPhrase: 'goes to the Queen',
          note: 'Notice "the" already appears before blank 10 in the summary text.',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 5
    // =========================================================================
    {
      id: 'u6-a05',
      unitId: 'unit-6',
      num: '5',
      title: 'The English Policeman',
      skillTag: 'Notes Completion',
      audio: 'audio/unit-6/u6-a05.mp3',
      duration: '00:02:59',
      recommendedMinutes: 5,
      instructions:
        'You are going to hear a talk about the English policeman. As you listen, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–12)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            'A "copper" is one of {{q1}}\'s nicknames. It comes from the verb "cop" which means to {{q2}}. "Bobby" comes from the {{q3}} name of Sir Robert Peel who was the founder of {{q4}}. "Peeler" used to be an {{q5}} nickname for the policeman but this one has {{q6}}.',
            'The British bobby is a very {{q7}} sort of character. They are very busy {{q8}} visitors about the city. British bobby has some very distinctive features. For example, he doesn\'t carry {{q9}}. An English policeman can be seen from a distance because of his height and {{q10}}. The police are aware that they are the country\'s {{q11}} and not its {{q12}}.'
          ],
          blanks: {
            q1: { num: '1', answers: ['the English policeman', 'English policeman'], displayAnswer: 'the English policeman', width: 'lg' },
            q2: { num: '2', answers: ['take or capture', 'take / capture'], displayAnswer: 'take or capture', width: 'md' },
            q3: { num: '3', answers: ['first', '1st'], displayAnswer: 'first', width: 'sm' },
            q4: { num: '4', answers: ['the police force', 'police force'], displayAnswer: 'the police force', width: 'md' },
            q5: { num: '5', answers: ['early'], displayAnswer: 'early', width: 'sm' },
            q6: { num: '6', answers: ['died out'], displayAnswer: 'died out', width: 'sm' },
            q7: { num: '7', answers: ['friendly and helpful'], displayAnswer: 'friendly and helpful', width: 'lg' },
            q8: { num: '8', answers: ['directing'], displayAnswer: 'directing', width: 'sm' },
            q9: { num: '9', answers: ['a pistol', 'pistol'], displayAnswer: 'a pistol', width: 'sm' },
            q10: { num: '10', answers: ['his helmet', 'helmet'], displayAnswer: 'his helmet', width: 'md' },
            q11: { num: '11', answers: ['servants'], displayAnswer: 'servants', width: 'sm' },
            q12: { num: '12', answers: ['masters'], displayAnswer: 'masters', width: 'sm' }
          }
        }
      ],
      tapescriptPages: [219, 220],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Origin of Nicknames (Q1–Q6): Opens directly with the etymology of "copper", "bobby" (from Sir Robert Peel), and the obsolete nickname "peeler"—skip over the later paragraph on derogatory American slang.'
        },
        {
          speaker: 'Key Cue',
          text: 'Character & Public Role (Q7–Q8): Listen for the speaker describing the British bobby\'s personality and how much time London officers spend helping tourists navigate the city.'
        },
        {
          speaker: 'Key Cue',
          text: 'Distinctive Features & Ethos (Q9–Q12): Signposted by "Two things are immediately noticeable..." (unarmed + distinctive helmet) and concludes with the contrasting pair describing their duty to the public.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'means to ___',
          audioPhrase: '"to take" or "to capture"',
          note: 'Both verbs fit within the three-word limit as "take or capture".',
          category: 'Expression'
        },
        {
          questionWord: 'this one has ___',
          audioPhrase: 'died out',
          note: 'Phrasal verb meaning no longer used.',
          category: 'Expression'
        },
        {
          questionWord: 'busy ___ visitors',
          audioPhrase: 'spend so much of their time directing visitors',
          note: 'Requires the -ing participle "directing" after "busy".',
          category: 'Synonym'
        },
        {
          questionWord: 'country\'s ___ and not its ___',
          audioPhrase: 'servants / masters',
          note: 'Check plural "-s" on both nouns to match "they are".',
          category: 'Spelling'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 6
    // =========================================================================
    {
      id: 'u6-a06',
      unitId: 'unit-6',
      num: '6',
      title: 'Student Banking in Britain',
      skillTag: 'Statement Completion',
      audio: 'audio/unit-6/u6-a06.mp3',
      duration: '00:03:26',
      recommendedMinutes: 6,
      instructions:
        'You are going to hear a short talk about the banks in Britain. As you listen, complete the statements below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Statements 1–10',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            '1. The safest place to keep your money is {{q1}}.',
            '2. A {{q2}} account is the most useful type of account offered by the banks for students in Britain.',
            '3. There will be an {{q3}} if you overdraw on your account.',
            '4. You should open {{q4}} account if you have more money than you need for month-to-month expenses.',
            '5. You do {{q5}} tax on the interest if you are not normally resident in Britain.',
            '6. A check card can be used as a check guarantee card. With this card, you can draw up to {{q6a}} cash from almost any bank in Britain. A Eurocheck card can be used to draw cash from most banks in {{q6b}}.',
            '7. Many shops will not accept a check unless a {{q7}} backs it.',
            '8. Many banks provide a cash card, which can be used to draw cash from {{q8}}.',
            '9. Most banks provide dispensing machines which are set {{q9}} of the bank outside.',
            '10. When the bank is closed, a cash card allows you to draw up to {{q10}} a day.'
          ],
          blanks: {
            q1: { num: '1', answers: ['a bank', 'bank'], displayAnswer: 'a bank', width: 'sm' },
            q2: { num: '2', answers: ['current'], displayAnswer: 'current', width: 'sm' },
            q3: { num: '3', answers: ['interest charge'], displayAnswer: 'interest charge', width: 'md' },
            q4: { num: '4', answers: ['a deposit', 'deposit'], displayAnswer: 'a deposit', width: 'sm' },
            q5: { num: '5', answers: ['not pay'], displayAnswer: 'not pay', width: 'sm' },
            q6a: { num: '6a', answers: ['£50', '50 pounds', '50'], displayAnswer: '£50', width: 'sm' },
            q6b: { num: '6b', answers: ['Europe'], displayAnswer: 'Europe', width: 'sm' },
            q7: {
              num: '7',
              answers: ['check guarantee card', 'cheque guarantee card'],
              displayAnswer: 'check guarantee card',
              width: 'lg'
            },
            q8: { num: '8', answers: ['machines', 'dispensing machines'], displayAnswer: 'machines', width: 'md' },
            q9: { num: '9', answers: ['in the wall'], displayAnswer: 'in the wall', width: 'md' },
            q10: { num: '10', answers: ['£100', '100 pounds', '100'], displayAnswer: '£100', width: 'sm' }
          }
        }
      ],
      tapescriptPages: [220, 221],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Opening an Account & Current Accounts (Q1–Q3): The speaker introduces student banking in the UK, explains current accounts and crossed cheques, and warns about borrowing/overdrawing fees.'
        },
        {
          speaker: 'Key Cue',
          text: 'Deposit Accounts & Non-Resident Tax (Q4–Q5): Listen for the contrast between everyday expenses and surplus savings, followed by the tax exemption rule for overseas students not normally resident in Britain.'
        },
        {
          speaker: 'Key Cue',
          text: 'Check Cards vs Cash Cards (Q6–Q10): Distinguish the £50 check card / Eurocheck limit (Q6–Q7) from the £100 daily cash-card withdrawal limit at outside wall dispensing machines (Q8–Q10).'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'most useful type of account',
          audioPhrase: 'current account',
          note: 'UK banking term for an everyday checking account.',
          category: 'Expression'
        },
        {
          questionWord: 'draw up to ___ cash (check card)',
          audioPhrase: '£50 vs £100',
          note: 'Do not confuse the £50 check card limit (Q6a) with the £100 cash card daily limit (Q10).',
          category: 'Distractor'
        },
        {
          questionWord: 'unless a ___ backs it',
          audioPhrase: 'check guarantee card',
          note: 'Both UK "cheque" and US "check" spellings are equivalent.',
          category: 'Spelling'
        },
        {
          questionWord: 'overdraw on your account',
          audioPhrase: 'withdraw more money than you have in',
          note: 'Defined inline by the speaker right before mentioning the interest charge.',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 7
    // =========================================================================
    {
      id: 'u6-a07',
      unitId: 'unit-6',
      num: '7',
      title: 'Visiting a British Home & Customs',
      skillTag: 'Notes Completion',
      audio: 'audio/unit-6/u6-a07.mp3',
      duration: '00:03:49',
      recommendedMinutes: 6,
      instructions:
        'You are going to hear a talk about some British customs. Listen carefully and complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–9)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            'In Britain, there is a common saying, "An Englishman\'s home is {{q1}}." It\'s important to act thoughtfully if you are living in a {{q2}} or are visiting a British home. There are a few British {{q3}}. You should be {{q4}} for meals. Make your own bed and keep your room {{q5}}. When you stay with a British family for several days you should give {{q6}} when you leave. British people normally wait until {{q7}} has got their food before they start eating. You\'d better use {{q8}} and title if you are unsure how to call them. At a formal meal, the host {{q9}} expect guests to help with household chores.'
          ],
          blanks: {
            q1: { num: '1', answers: ['his castle'], displayAnswer: 'his castle', width: 'md' },
            q2: { num: '2', answers: ['British home'], displayAnswer: 'British home', width: 'md' },
            q3: { num: '3', answers: ['customs'], displayAnswer: 'customs', width: 'sm' },
            q4: { num: '4', answers: ['punctual'], displayAnswer: 'punctual', width: 'sm' },
            q5: { num: '5', answers: ['clean and tidy'], displayAnswer: 'clean and tidy', width: 'md' },
            q6: { num: '6', answers: ['a small present', 'small present', 'a small gift'], displayAnswer: 'a small present', width: 'md' },
            q7: { num: '7', answers: ['everyone', 'everybody'], displayAnswer: 'everyone', width: 'sm' },
            q8: {
              num: '8',
              answers: ['their family name', 'family name', 'surname', 'their surname'],
              displayAnswer: 'their family name',
              width: 'lg'
            },
            q9: { num: '9', answers: ["won't normally", 'will not normally'], displayAnswer: "won't normally", width: 'md' }
          }
        }
      ],
      tapescriptPages: [221, 222],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Privacy & Household Etiquette (Q1–Q5): Marcia Smith from Student Services opens with a famous British proverb on privacy, then outlines daily etiquette—punctuality at meals and keeping one\'s room tidy.'
        },
        {
          speaker: 'Key Cue',
          text: 'Gifts & Forms of Address (Q6, Q8): Notice that the summary puts Q7 (table manners) BEFORE Q8 (names/titles), whereas in the recording the speaker covers gifts and family names first—read ahead so you do not miss Q8!'
        },
        {
          speaker: 'Key Cue',
          text: 'Table Manners & Chores (Q7, Q9): Listen to the closing advice on waiting for everyone to be served and the contrast between informal visits (offer to help) and formal meals (host will not normally expect help).'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'An Englishman\'s home is ___',
          audioPhrase: 'his castle',
          note: 'Classic idiom emphasizing personal privacy in British culture.',
          category: 'Expression'
        },
        {
          questionWord: 'give ___ when you leave',
          audioPhrase: 'a small present',
          note: 'Distinguish the arrival gift (flowers/chocolates for one meal) from the parting gift after staying several days.',
          category: 'Distractor'
        },
        {
          questionWord: 'use ___ and title',
          audioPhrase: 'their family name (surname)',
          note: 'Appears earlier in the audio than Q7—watch for non-sequential ordering between Q7 and Q8.',
          category: 'Distractor'
        },
        {
          questionWord: 'the host ___ expect guests to help',
          audioPhrase: "won't normally",
          note: 'Pay attention to negative polarity at a formal meal vs an informal stay.',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 8
    // =========================================================================
    {
      id: 'u6-a08',
      unitId: 'unit-6',
      num: '8',
      title: 'Irish Culture, Literature & Music (Part 1)',
      skillTag: 'Lecture Summary',
      audio: 'audio/unit-6/u6-a08.mp3',
      duration: '00:02:59',
      recommendedMinutes: 5,
      instructions:
        'You are going to hear a series of lectures on Irish culture. Listen to the first part of the lecture. As you listen, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–16)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            "Riverdance is based on a culture which had its {{q1}} from the 6th to the 9th century. Before that period, {{q2}} was oral and based on a love of complicated stories and {{q3}}. In the 6th century, missionaries introduced {{q4}}. Since then the culture of Ireland began to develop and had {{q5}} in northern Europe. In the 9th century this golden age {{q6}} because of the invasions and there never was real recovery. At the end of the {{q7}} Irish Nationalism began to influence {{q8}} in English to write in a way that was {{q9}} from English writers of the period. A distinct style of writing in English called {{q10}} literature came out. There are many {{q11}} writers, for example William Butler Yeats, George Bernard Shaw and Samuel Beckett. All of them have received {{q12}} for Literature. Irish music was {{q13}} as people move to the cities. Some efforts were made to make it {{q14}} to city people but without success. Since 1980's this has begun to change. Modern Ireland has been {{q15}} more than just a revival of traditional music. There are {{q16}} people employed in Ireland in the music industry."
          ],
          blanks: {
            q1: { num: '1', answers: ['golden era'], displayAnswer: 'golden era', width: 'md' },
            q2: { num: '2', answers: ['Irish culture'], displayAnswer: 'Irish culture', width: 'md' },
            q3: { num: '3', answers: ['poetic styles'], displayAnswer: 'poetic styles', width: 'md' },
            q4: { num: '4', answers: ['writing'], displayAnswer: 'writing', width: 'sm' },
            q5: { num: '5', answers: ['influence', 'considerable influence'], displayAnswer: 'influence', width: 'md' },
            q6: { num: '6', answers: ['collapsed'], displayAnswer: 'collapsed', width: 'sm' },
            q7: { num: '7', answers: ['19th century', 'nineteenth century'], displayAnswer: '19th century', width: 'md' },
            q8: { num: '8', answers: ['writers'], displayAnswer: 'writers', width: 'sm' },
            q9: { num: '9', answers: ['different'], displayAnswer: 'different', width: 'sm' },
            q10: { num: '10', answers: ['Anglo-Irish', 'Anglo Irish'], displayAnswer: 'Anglo-Irish', width: 'md' },
            q11: { num: '11', answers: ['famous'], displayAnswer: 'famous', width: 'sm' },
            q12: { num: '12', answers: ['Nobel Prize', 'the Nobel Prize'], displayAnswer: 'Nobel Prize', width: 'md' },
            q13: { num: '13', answers: ['dying out'], displayAnswer: 'dying out', width: 'sm' },
            q14: { num: '14', answers: ['attractive'], displayAnswer: 'attractive', width: 'sm' },
            q15: { num: '15', answers: ['looking for'], displayAnswer: 'looking for', width: 'md' },
            q16: { num: '16', answers: ['10,000', '10000', 'ten thousand'], displayAnswer: '10,000', width: 'sm' }
          }
        }
      ],
      tapescriptPages: [222, 223],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Early Golden Era (Q1–Q6): Traces Irish culture from its pre-6th-century oral storytelling tradition through missionary-introduced writing to the 9th-century collapse caused by invasions.'
        },
        {
          speaker: 'Key Cue',
          text: 'Literary Revival (Q7–Q12): Moves forward to late-19th-century Irish Nationalism, Anglo-Irish literature, and famous Nobel Prize-winning authors (Yeats, Shaw, Beckett).'
        },
        {
          speaker: 'Key Cue',
          text: 'Modern Music Industry (Q13–Q16): Signposted by "Now, let me talk about the music"—follows the urban decline of traditional music, the post-1980s resurgence (U2, Enya, The Cranberries), and total industry employment.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'called ___ literature',
          audioPhrase: 'Anglo-Irish',
          note: 'Capitalize both proper adjectives and include the hyphen.',
          category: 'Spelling'
        },
        {
          questionWord: 'way that was ___ from English writers',
          audioPhrase: 'distinctive Irish style',
          note: 'Audio uses "distinctive", summarized in Q9 as "different from".',
          category: 'Synonym'
        },
        {
          questionWord: 'received ___ for Literature',
          audioPhrase: 'Nobel Prize',
          note: 'Watch spelling: "Nobel" (not "Noble").',
          category: 'Spelling'
        },
        {
          questionWord: '___ people employed',
          audioPhrase: '10,000',
          note: 'Comes shortly after the famous Irish bands are listed.',
          category: 'Number'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 9
    // =========================================================================
    {
      id: 'u6-a09',
      unitId: 'unit-6',
      num: '9',
      title: 'The Great Famine in Ireland (Part 2)',
      skillTag: 'Lecture Summary',
      audio: 'audio/unit-6/u6-a09.mp3',
      duration: '00:03:14',
      recommendedMinutes: 5,
      instructions:
        'Listen to the second part of the lecture. As you listen, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–10)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            'In 1840 Irish people were largely {{q1}} and living in the countryside. There was a {{q2}} in the agricultural system. All crops were grown to pay the rent of the land and all that was grown to eat was {{q3}}. A great famine struck the Irish people. From 1845 to 1848 the crops failed so {{q4}} people died or left the country by {{q5}}. The population continued to {{q6}} until 1961. The people left their homes and went to England, {{q7}} or Australia. Ireland has the highest {{q8}} rate of any country in Europe for the {{q9}} centuries. Almost every family in Ireland has {{q10}} abroad.'
          ],
          blanks: {
            q1: { num: '1', answers: ['poor'], displayAnswer: 'poor', width: 'sm' },
            q2: { num: '2', answers: ['serious problem'], displayAnswer: 'serious problem', width: 'md' },
            q3: { num: '3', answers: ['potato', 'the potato', 'potatoes'], displayAnswer: 'potato', width: 'sm' },
            q4: { num: '4', answers: ['2 million', 'two million', '2,000,000'], displayAnswer: '2 million', width: 'md' },
            q5: { num: '5', answers: ['1851'], displayAnswer: '1851', width: 'sm' },
            q6: { num: '6', answers: ['go down'], displayAnswer: 'go down', width: 'sm' },
            q7: { num: '7', answers: ['America', 'the USA', 'USA'], displayAnswer: 'America', width: 'sm' },
            q8: { num: '8', answers: ['emigration'], displayAnswer: 'emigration', width: 'md' },
            q9: { num: '9', answers: ['last two', 'last 2'], displayAnswer: 'last two', width: 'sm' },
            q10: { num: '10', answers: ['relatives'], displayAnswer: 'relatives', width: 'sm' }
          }
        }
      ],
      tapescriptPages: [223, 224],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Background to the Famine (Q1–Q3): After linking Riverdance to the Great Famine, the speaker shifts to 1840 demographics (8 million population), rural poverty, and complete dependence on a single food crop.'
        },
        {
          speaker: 'Key Cue',
          text: 'Crop Failure & Population Loss (Q4–Q6): Track the chronological dates carefully—1845–1848 crop failure, total deaths/departures by 1851, and continuous decline until 1961 (skip the China comparison example).'
        },
        {
          speaker: 'Key Cue',
          text: 'Mass Emigration Legacy (Q7–Q10): Listen for the three destination countries, Europe\'s highest emigration rate across two centuries, the "American Wake" aside, and the closing remark about relatives overseas.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: '___ people died or left',
          audioPhrase: '2 million (vs 8,000,000 in 1840)',
          note: 'Do not confuse the 1840 starting population (8 million) with the 1851 famine loss (2 million).',
          category: 'Distractor'
        },
        {
          questionWord: 'highest ___ rate',
          audioPhrase: 'emigration',
          note: 'Starts with "e-" (leaving a country), not "immigration".',
          category: 'Spelling'
        },
        {
          questionWord: 'continued to ___ until 1961',
          audioPhrase: 'go down',
          note: 'Informal verbal phrase used directly in the lecture instead of "decline".',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 10
    // =========================================================================
    {
      id: 'u6-a10',
      unitId: 'unit-6',
      num: '10',
      title: 'Irish Emigrants & Global Identity (Part 3)',
      skillTag: 'Lecture Summary',
      audio: 'audio/unit-6/u6-a10.mp3',
      duration: '00:02:45',
      recommendedMinutes: 5,
      instructions:
        'Listen to the last part of the lecture. As you listen, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–14)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            'The emigrants experienced a lot of {{q1}} in their new countries. In England, there used to be signs for {{q2}} which read "Irish need not apply". The emigrants often experienced {{q3}} so they formed many organizations to {{q4}} their own fellow emigrants. In America, the Irish chose {{q5}} and some significant cities were controlled by {{q6}}. President {{q7}}\'s grandparents came from Ireland and his election had a significant impact in {{q8}}, helping the process of recovery of {{q9}}, which they have today. Today there are {{q10}} people of Irish descent living {{q11}} Ireland. In America there are {{q12}} who have 100% Irish background. Many emigrants who came back to live in Ireland often found it {{q13}} to fit into Irish society, but they have always had {{q14}} in the old country.'
          ],
          blanks: {
            q1: { num: '1', answers: ['hardship'], displayAnswer: 'hardship', width: 'sm' },
            q2: { num: '2', answers: ['jobs'], displayAnswer: 'jobs', width: 'sm' },
            q3: { num: '3', answers: ['discrimination'], displayAnswer: 'discrimination', width: 'md' },
            q4: { num: '4', answers: ['look after'], displayAnswer: 'look after', width: 'sm' },
            q5: { num: '5', answers: ['politics'], displayAnswer: 'politics', width: 'sm' },
            q6: { num: '6', answers: ['Irish politicians'], displayAnswer: 'Irish politicians', width: 'md' },
            q7: {
              num: '7',
              answers: ['John F. Kennedy', 'John F Kennedy', 'John Kennedy', 'Kennedy', 'JFK'],
              displayAnswer: 'John F. Kennedy',
              width: 'lg'
            },
            q8: { num: '8', answers: ['Ireland'], displayAnswer: 'Ireland', width: 'sm' },
            q9: { num: '9', answers: ['self-confidence', 'self confidence'], displayAnswer: 'self-confidence', width: 'md' },
            q10: {
              num: '10',
              answers: ['70,000,000', '70000000', '70 million', 'seventy million'],
              displayAnswer: '70,000,000',
              width: 'md'
            },
            q11: { num: '11', answers: ['outside'], displayAnswer: 'outside', width: 'sm' },
            q12: {
              num: '12',
              answers: ['10,000,000', '10000000', '10 million', 'ten million'],
              displayAnswer: '10,000,000',
              width: 'md'
            },
            q13: { num: '13', answers: ['very difficult'], displayAnswer: 'very difficult', width: 'md' },
            q14: { num: '14', answers: ['an interest', 'interest'], displayAnswer: 'an interest', width: 'md' }
          }
        }
      ],
      tapescriptPages: [224],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Hardship & Mutual Support (Q1–Q4): Begins with the struggles Irish emigrants faced abroad, including discriminatory job signs in England up to the 1950s and the community organizations they built.'
        },
        {
          speaker: 'Key Cue',
          text: 'Political Rise in America (Q5–Q9): Follows the Irish entry into US politics, control of major cities, and the milestone 1960 election of John F. Kennedy restoring pride back in Ireland.'
        },
        {
          speaker: 'Key Cue',
          text: 'Global Diaspora Figures & Return (Q10–Q14): Watch the three big population numbers carefully—70 million globally outside Ireland, 40 million total in America (distractor!), and 10 million with 100% Irish background—before the final comment on returning home.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: '100% Irish background',
          audioPhrase: '10 million (distractor: 40 million)',
          note: '40 million is total Irish-Americans; only 10 million have 100% Irish background.',
          category: 'Distractor'
        },
        {
          questionWord: 'experienced ___',
          audioPhrase: 'discrimination',
          note: 'Long academic noun—verify spelling carefully.',
          category: 'Spelling'
        },
        {
          questionWord: 'recovery of ___',
          audioPhrase: 'self-confidence',
          note: 'Hyphenated compound noun expressing renewed national pride.',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 11
    // =========================================================================
    {
      id: 'u6-a11',
      unitId: 'unit-6',
      num: '11',
      title: 'Universities & Colleges in Britain',
      skillTag: 'Academic Notes Completion',
      audio: 'audio/unit-6/u6-a11.mp3',
      duration: '00:06:08',
      recommendedMinutes: 8,
      instructions:
        'You are going to hear a talk about universities and colleges in Britain. As you listen to the talk, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–12)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            'There are {{q1}} universities and {{q2}} polytechnics in the UK. In 1973-1974, there were over {{q3}} full-time students in universities. 10% of them were from {{q4}}. University first degree courses usually last three or four years. The academic year normally has {{q5}} terms, beginning from {{q6}}. You should apply to a university at least {{q7}} months before the proposed date of admission. When you have filled in your application form you must send it to {{q8}}. If you want to enter Oxford or Cambridge University, you should remember to return your application by the closing date, in {{q9}}. The usual minimum qualifications for entry to a first degree course in a university are good passes in the {{q10}} or an {{q11}} examination. All enquiries should be accompanied by a copy of the {{q12}} certificate and where appropriate an approved translation.'
          ],
          blanks: {
            q1: { num: '1', answers: ['45', 'forty-five', 'forty five'], displayAnswer: '45', width: 'sm' },
            q2: { num: '2', answers: ['30', 'thirty'], displayAnswer: '30', width: 'sm' },
            q3: { num: '3', answers: ['251,200', '251200'], displayAnswer: '251,200', width: 'md' },
            q4: { num: '4', answers: ['overseas'], displayAnswer: 'overseas', width: 'sm' },
            q5: { num: '5', answers: ['3', 'three'], displayAnswer: '3', width: 'sm' },
            q6: { num: '6', answers: ['October to June', 'October'], displayAnswer: 'October to June', width: 'md' },
            q7: { num: '7', answers: ['12', 'twelve'], displayAnswer: '12', width: 'sm' },
            q8: { num: '8', answers: ['the UCCA', 'UCCA'], displayAnswer: 'the UCCA', width: 'md' },
            q9: { num: '9', answers: ['October', 'Oct'], displayAnswer: 'October', width: 'sm' },
            q10: { num: '10', answers: ['GCE', 'General Certificate of Education'], displayAnswer: 'GCE', width: 'sm' },
            q11: { num: '11', answers: ['equivalent'], displayAnswer: 'equivalent', width: 'md' },
            q12: { num: '12', answers: ['original'], displayAnswer: 'original', width: 'sm' }
          }
        }
      ],
      tapescriptPages: [225, 226],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'UK Higher Education Statistics (Q1–Q4): Opens with institutional counts (45 universities, 30 polytechnics, ~1,000 technical colleges) and 1973–74 student numbers—ignore the further-education (276,350) and colleges-of-education (130,270) figures that follow.'
        },
        {
          speaker: 'Key Cue',
          text: 'Course Structure & UCCA Deadlines (Q5–Q9): Covers degree length, three academic terms (October to June), applying 12 months ahead via UCCA, and distinguishing the general December deadline from the earlier October closing date for Oxford and Cambridge.'
        },
        {
          speaker: 'Key Cue',
          text: 'Entry Qualifications & Certificates (Q10–Q12): Skip the long country list and transfer paragraph—listen for "To be considered for admission..." leading to GCE passes, equivalent exams, and submitting a copy of the original certificate.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'full-time students in universities',
          audioPhrase: '251,200 (distractors: 276,350 / 130,270)',
          note: 'Multiple six-digit totals appear in one sentence; match "universities" specifically.',
          category: 'Distractor'
        },
        {
          questionWord: 'Oxford or Cambridge closing date',
          audioPhrase: 'October (distractor: December / 15 December)',
          note: 'Standard UCCA applications close in December, while Oxbridge closes in October.',
          category: 'Distractor'
        },
        {
          questionWord: 'send it to ___',
          audioPhrase: 'the UCCA (Universities Central Council on Admissions)',
          note: 'Listen for the acronym announced right after the full organization title.',
          category: 'Spelling'
        },
        {
          questionWord: '___ or an ___ examination',
          audioPhrase: 'GCE / equivalent',
          note: 'GCE stands for General Certificate of Education; watch spelling of "equivalent".',
          category: 'Spelling'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 12
    // =========================================================================
    {
      id: 'u6-a12',
      unitId: 'unit-6',
      num: '12',
      title: 'Geography & History of Canada',
      skillTag: 'Lecture Summary',
      audio: 'audio/unit-6/u6-a12.mp3',
      duration: '00:04:16',
      recommendedMinutes: 7,
      instructions:
        'You are going to hear a talk on Canada. As you listen to the talk, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–15)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            'Canada is located in the northern half of the continent of {{q1}}. The most northern parts of Canada are called the land of {{q2}} because at certain times of the year the sun {{q3}}. This northern part of Canada is cold and mostly {{q4}} with snow all year round. The original people in the northern part of Canada are called "{{q5}}". They are also called the "First Nation". The populations in the Atlantic provinces of Nova Scotia, Newfoundland, New Brunswick and Prince Edward Island are {{q6}}. The land there is not very fertile so their main industries are forestry, {{q7}} and mining. The province of British Columbia is in the {{q8}} of Canada and is an attractive place for {{q9}} because of its mild climate, mountains, seacoast and {{q10}}. The original settlers came from {{q11}}. In the 16th century, the first Europeans arrived in {{q12}} Canada. They came from {{q13}}. By the end of the {{q14}} all of Canada was under British rule. In this century, Canada has had an influence of settlers from all {{q15}}.'
          ],
          blanks: {
            q1: { num: '1', answers: ['North America'], displayAnswer: 'North America', width: 'md' },
            q2: { num: '2', answers: ['the midnight sun', 'midnight sun'], displayAnswer: 'the midnight sun', width: 'md' },
            q3: { num: '3', answers: ['never sets'], displayAnswer: 'never sets', width: 'sm' },
            q4: { num: '4', answers: ['covered', 'snow-covered'], displayAnswer: 'covered', width: 'sm' },
            q5: { num: '5', answers: ['Eskimos', 'Inuit', 'Inuit or Dene'], displayAnswer: 'Eskimos', width: 'sm' },
            q6: { num: '6', answers: ['small'], displayAnswer: 'small', width: 'sm' },
            q7: { num: '7', answers: ['fishing'], displayAnswer: 'fishing', width: 'sm' },
            q8: { num: '8', answers: ['far west'], displayAnswer: 'far west', width: 'sm' },
            q9: { num: '9', answers: ['tourists'], displayAnswer: 'tourists', width: 'sm' },
            q10: { num: '10', answers: ['beautiful forests', 'forests'], displayAnswer: 'beautiful forests', width: 'md' },
            q11: { num: '11', answers: ['Asia'], displayAnswer: 'Asia', width: 'sm' },
            q12: { num: '12', answers: ['eastern'], displayAnswer: 'eastern', width: 'sm' },
            q13: { num: '13', answers: ['Britain and France'], displayAnswer: 'Britain and France', width: 'lg' },
            q14: { num: '14', answers: ['18th century', 'eighteenth century'], displayAnswer: '18th century', width: 'md' },
            q15: { num: '15', answers: ['over the world'], displayAnswer: 'over the world', width: 'md' }
          }
        }
      ],
      tapescriptPages: [226, 227],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Northern Canada & First Nation (Q1–Q5): Moves from continental location to the Arctic "land of the midnight sun", year-round snow cover, and northern indigenous peoples (note the quotation marks around Q5).'
        },
        {
          speaker: 'Key Cue',
          text: 'Regional Tour East to West (Q6–Q10): Travels across the Atlantic provinces (small populations, main industries), skips over Central Canada/Quebec details, and lands on British Columbia in the far west.'
        },
        {
          speaker: 'Key Cue',
          text: 'Settlement Timeline (Q11–Q15): Signposted by "The people of this land of Canada..."—tracks migration chronologically from Asia across the Bering Strait, 16th-century European arrivals, British rule by the end of the 18th century, and modern global immigration.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'mostly ___ with snow',
          audioPhrase: 'mostly snow-covered',
          note: 'The summary splits the compound "snow-covered" into "covered with snow".',
          category: 'Synonym'
        },
        {
          questionWord: 'attractive place for ___',
          audioPhrase: 'tourists',
          note: 'Check plural "-s" following "for".',
          category: 'Spelling'
        },
        {
          questionWord: 'By the end of the ___',
          audioPhrase: '18th century',
          note: 'Do not confuse with "16th century" mentioned two sentences earlier.',
          category: 'Number'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 13
    // =========================================================================
    {
      id: 'u6-a13',
      unitId: 'unit-6',
      num: '13',
      title: 'English Bars, Drinks & VAT',
      skillTag: 'Dialogue Summary',
      audio: 'audio/unit-6/u6-a13.mp3',
      duration: '00:05:00',
      recommendedMinutes: 7,
      instructions:
        'You are going to hear a conversation between two students. They are talking about the English bars. As you listen, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–16)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            "Bar is the place where {{q1}} are kept. At the bar, people don't wait for someone to take {{q2}}, instead, they go to the bar directly to {{q3}} their drinks. They pay as soon as they {{q4}}. It's not the custom to give {{q5}}. When you want to have another drink you ought to take your {{q6}} back to the bar for refill. You can get {{q7}} alcoholic and non-alcoholic drinks in the bar. Alcoholic drinks include beer and wine. Cider is made from {{q8}}, port is a type of {{q9}} wine from Portugal, and sherry is a type of wine from {{q10}}. Spirits are a kind of {{q11}} drinks. Non-alcoholic drinks include all kinds of fruit juices, such as orange and {{q12}}. Soft drinks are sweet drinks made with {{q13}}. Cordials are strong and sweet drinks tasting of {{q14}}. VAT stands for {{q15}} Tax. VAT can be {{q16}} to you if you take the goods with you when you leave Britain."
          ],
          blanks: {
            q1: { num: '1', answers: ['drinks'], displayAnswer: 'drinks', width: 'sm' },
            q2: { num: '2', answers: ['their orders', 'orders'], displayAnswer: 'their orders', width: 'md' },
            q3: { num: '3', answers: ['buy / get', 'buy', 'get'], displayAnswer: 'buy / get', width: 'sm' },
            q4: { num: '4', answers: ['are served', 'get served'], displayAnswer: 'are served', width: 'md' },
            q5: { num: '5', answers: ['a tip', 'tip', 'tips'], displayAnswer: 'a tip', width: 'sm' },
            q6: { num: '6', answers: ['glass', 'glasses'], displayAnswer: 'glass', width: 'sm' },
            q7: { num: '7', answers: ['both'], displayAnswer: 'both', width: 'sm' },
            q8: { num: '8', answers: ['apples'], displayAnswer: 'apples', width: 'sm' },
            q9: { num: '9', answers: ['sweet', 'thick, sweet', 'thick sweet'], displayAnswer: 'sweet', width: 'sm' },
            q10: { num: '10', answers: ['Spain'], displayAnswer: 'Spain', width: 'sm' },
            q11: { num: '11', answers: ['strong alcoholic'], displayAnswer: 'strong alcoholic', width: 'md' },
            q12: { num: '12', answers: ['tomato'], displayAnswer: 'tomato', width: 'sm' },
            q13: { num: '13', answers: ['carbonated water'], displayAnswer: 'carbonated water', width: 'md' },
            q14: { num: '14', answers: ['fruit'], displayAnswer: 'fruit', width: 'sm' },
            q15: { num: '15', answers: ['Value Added'], displayAnswer: 'Value Added', width: 'md' },
            q16: { num: '16', answers: ['returned', 'refunded'], displayAnswer: 'returned', width: 'sm' }
          }
        }
      ],
      tapescriptPages: [227, 228],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Pub Bar Etiquette (Q1–Q6): Tom asks Kevin how English bars work; Kevin explains counter ordering, paying immediately when served, tipping customs (buying in rounds), and taking your glass back for a refill.'
        },
        {
          speaker: 'Key Cue',
          text: 'Alcoholic & Soft Drinks (Q7–Q14): Tom asks what drinks are available—listen sequentially through cider, port, sherry, spirits, then non-alcoholic fruit juices, soft drinks/lemonade, and cordials.'
        },
        {
          speaker: 'Key Cue',
          text: 'VAT & Retail Export Scheme (Q15–Q16): Tom changes topic ("one more question. What is VAT?")—catch the full expansion of VAT and how overseas visitors reclaim tax on goods taken out of Britain (note hotels/restaurants are NOT refundable).'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'sweet drinks made with ___',
          audioPhrase: 'carbonated water',
          note: 'Mentioned while describing lemonade right after Coke and Fanta.',
          category: 'Spelling'
        },
        {
          questionWord: 'VAT stands for ___ Tax',
          audioPhrase: 'Value Added Tax',
          note: 'Do not repeat "Tax" since it already follows blank 15.',
          category: 'Expression'
        },
        {
          questionWord: 'VAT can be ___ to you',
          audioPhrase: 'returned (distractor: not refundable on hotels)',
          note: 'Goods taken abroad under the Retail Export Scheme qualify; services like hotels and car hire do not.',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 14
    // =========================================================================
    {
      id: 'u6-a14',
      unitId: 'unit-6',
      num: '14',
      title: 'English Pubs & Beer Styles',
      skillTag: 'Lecture Summary',
      audio: 'audio/unit-6/u6-a14.mp3',
      duration: '00:03:43',
      recommendedMinutes: 6,
      instructions:
        'You are going to hear a talk about the English pubs. As you listen, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–16)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            "There are {{q1}} different methods of serving beer in Britain. Some beer is {{q2}} and draught beer is a kind of beer that comes from {{q3}}. There are two different methods of serving draught beer. Keg beer is served with modern method which uses {{q4}} and traditional draught uses {{q5}} to pull the beer up the pipe and out of the tap. Keg beer is sold almost {{q6}} in Britain, and you can always have exactly {{q7}} in any pub. Traditional beer is not served {{q8}} but allows you to taste {{q9}}. Lager is served cold and available in {{q10}}. Guinness is a thick, almost black, bitter tasting {{q11}} beer. Pale ale is less strong and {{q12}} than bitter. The pub's opening times are regulated by {{q13}} and usually a pub is open from {{q14}} and from 5:30 to 11:00. {{q15}} is forbidden in pubs. Children are {{q16}} to enter pubs according to the law."
          ],
          blanks: {
            q1: { num: '1', answers: ['three', '3'], displayAnswer: 'three', width: 'sm' },
            q2: { num: '2', answers: ['bottled', 'in bottles'], displayAnswer: 'bottled', width: 'sm' },
            q3: { num: '3', answers: ['a tap', 'tap'], displayAnswer: 'a tap', width: 'sm' },
            q4: {
              num: '4',
              answers: ['gas/carbon dioxide', 'gas / carbon dioxide', 'gas', 'carbon dioxide'],
              displayAnswer: 'gas / carbon dioxide',
              width: 'lg'
            },
            q5: { num: '5', answers: ['a pump', 'pump'], displayAnswer: 'a pump', width: 'sm' },
            q6: { num: '6', answers: ['everywhere'], displayAnswer: 'everywhere', width: 'sm' },
            q7: {
              num: '7',
              answers: ['the same drinks', 'the same drink', 'same drinks', 'same drink'],
              displayAnswer: 'the same drinks',
              width: 'md'
            },
            q8: { num: '8', answers: ['cold', 'very cold'], displayAnswer: 'cold', width: 'sm' },
            q9: { num: '9', answers: ['the beer better', 'beer better'], displayAnswer: 'the beer better', width: 'md' },
            q10: { num: '10', answers: ['bottles'], displayAnswer: 'bottles', width: 'sm' },
            q11: { num: '11', answers: ['Irish'], displayAnswer: 'Irish', width: 'sm' },
            q12: { num: '12', answers: ['sweeter', 'a bit sweeter'], displayAnswer: 'sweeter', width: 'sm' },
            q13: { num: '13', answers: ['law', 'the law'], displayAnswer: 'law', width: 'sm' },
            q14: {
              num: '14',
              answers: ['11:30 to 3:00', '11:30-3:00', '11:30 - 3:00', '11:30 to 15:00', 'half past eleven to three'],
              displayAnswer: '11:30 to 3:00',
              width: 'md'
            },
            q15: { num: '15', answers: ['Betting'], displayAnswer: 'Betting', width: 'sm' },
            q16: { num: '16', answers: ['not allowed'], displayAnswer: 'not allowed', width: 'md' }
          }
        }
      ],
      tapescriptPages: [228, 229],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Three Serving Methods (Q1–Q9): After a brief intro on pub food, the talk breaks down bottled vs draught beer, comparing gas-pressurized keg beer (consistent nationwide) with hand-pumped traditional draught (warmer, fuller flavour).'
        },
        {
          speaker: 'Key Cue',
          text: 'Beer Types (Q10–Q12): Listen through the quick catalogue of pub beers—Lager (cold, bottled), Bitter, Guinness (thick, dark Irish beer), and Pale ale (milder, sweeter than bitter).'
        },
        {
          speaker: 'Key Cue',
          text: 'Pub Laws & Hours (Q13–Q16): Signposted by "Law regulates the pub\'s opening times"—convert spoken "half past eleven to three o\'clock" into numerals and catch the prohibitions on betting and children.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'uses ___ (keg beer)',
          audioPhrase: 'a gas called carbon dioxide',
          note: 'Either "gas" or "carbon dioxide" captures the mechanism clearly.',
          category: 'Expression'
        },
        {
          questionWord: 'open from ___',
          audioPhrase: 'half past eleven to three o\'clock',
          note: 'Write compactly as "11:30 to 3:00" to stay within the three-word limit.',
          category: 'Number'
        },
        {
          questionWord: 'Children are ___ to enter pubs',
          audioPhrase: 'not allowed on licensed premises',
          note: '"Licensed premises" in the audio is a formal synonym for pubs.',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 15
    // =========================================================================
    {
      id: 'u6-a15',
      unitId: 'unit-6',
      num: '15',
      title: 'The Tall Ships Race',
      skillTag: 'Historical Notes Completion',
      audio: 'audio/unit-6/u6-a15.mp3',
      duration: '00:03:38',
      recommendedMinutes: 6,
      instructions:
        'You are going to hear a talk about the Tall Ships Race in Britain. As you listen, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–18)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            'In July 1956, a fleet of 21 sailing ships from {{q1}} countries raced each other from Torbay in Devon to {{q2}}. The purpose of the gathering was to mark the passing of the {{q3}}. They raced again {{q4}}. Since then the title "the Tall Ships" was given to them. As race succeeded race, {{q5}} ships began to be built and young people from all {{q6}} wanted to participate. The race ship has to satisfy {{q7}} requirements. First of all, it has to have a minimum {{q8}} of 9.09 metres, then half its crew must be between the ages of {{q9}}, and its principal means of propulsion must be a sail. The race has {{q10}} huge crowds of spectators. In 1984 more than {{q11}} people watched the fleet set off in the River Mersey in {{q12}}, and in 1986 two million spectators with {{q13}} watched the parade at Newcastle-upon-Tyne. The Ship Race started from London in {{q14}}. A grand fleet of up to 100 vessels gathered on the River Thames near {{q15}}. All of their crews were {{q16}} and few were expert sailors. The ships were berthed on {{q17}} side of Tower Bridge. Many of the large ships were open to {{q18}}. It was an amazing and historic spectacle as the ships sailed slowly up the River Thames.'
          ],
          blanks: {
            q1: { num: '1', answers: ['11', 'eleven'], displayAnswer: '11', width: 'sm' },
            q2: { num: '2', answers: ['Lisbon'], displayAnswer: 'Lisbon', width: 'sm' },
            q3: { num: '3', answers: ['age of sail'], displayAnswer: 'age of sail', width: 'md' },
            q4: { num: '4', answers: ['two years later', '2 years later'], displayAnswer: 'two years later', width: 'md' },
            q5: {
              num: '5',
              answers: ['new sail-training', 'new sail training', 'sail-training'],
              displayAnswer: 'new sail-training',
              width: 'lg'
            },
            q6: { num: '6', answers: ['walks of life'], displayAnswer: 'walks of life', width: 'md' },
            q7: { num: '7', answers: ['three', '3'], displayAnswer: 'three', width: 'sm' },
            q8: { num: '8', answers: ['waterline length'], displayAnswer: 'waterline length', width: 'md' },
            q9: { num: '9', answers: ['16 and 25', '16-25', 'sixteen and twenty-five'], displayAnswer: '16 and 25', width: 'md' },
            q10: { num: '10', answers: ['attracted'], displayAnswer: 'attracted', width: 'sm' },
            q11: { num: '11', answers: ['250,000', '250000'], displayAnswer: '250,000', width: 'md' },
            q12: { num: '12', answers: ['Liverpool'], displayAnswer: 'Liverpool', width: 'sm' },
            q13: { num: '13', answers: ['Queen Elizabeth', 'Her Majesty Queen Elizabeth'], displayAnswer: 'Queen Elizabeth', width: 'md' },
            q14: { num: '14', answers: ['1989'], displayAnswer: '1989', width: 'sm' },
            q15: { num: '15', answers: ['Tower Bridge'], displayAnswer: 'Tower Bridge', width: 'md' },
            q16: { num: '16', answers: ['young'], displayAnswer: 'young', width: 'sm' },
            q17: { num: '17', answers: ['either'], displayAnswer: 'either', width: 'sm' },
            q18: { num: '18', answers: ['the public', 'public'], displayAnswer: 'the public', width: 'sm' }
          }
        }
      ],
      tapescriptPages: [229, 230],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Origins & Growth (Q1–Q6): Begins with the first 1956 race from Torbay to Lisbon, the unexpected repeat two years later that coined "the Tall Ships", and the rise of sail-training vessels for young people.'
        },
        {
          speaker: 'Key Cue',
          text: 'Eligibility Requirements (Q7–Q9): Listen for "just three requirements"—minimum hull measurement (waterline length of 9.09 m), youth age bracket for half the crew, and sail propulsion.'
        },
        {
          speaker: 'Key Cue',
          text: 'Crowds & the 1989 London Spectacle (Q10–Q18): Track the sequence of years—1972 sponsorship, 1984 Liverpool (250,000 spectators), 1986 Newcastle (2 million with Queen Elizabeth), and 1989 London (River Thames, Tower Bridge, public boarding).'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'young people from all ___',
          audioPhrase: 'walks of life',
          note: 'Idiom meaning people from all social and economic backgrounds.',
          category: 'Expression'
        },
        {
          questionWord: 'minimum ___ of 9.09 metres',
          audioPhrase: 'waterline length',
          note: 'Compound nautical measurement term.',
          category: 'Spelling'
        },
        {
          questionWord: 'River Mersey in ___',
          audioPhrase: 'Liverpool',
          note: 'Verify exact city spelling (note the printed answer key contained a typo "Livepool").',
          category: 'Spelling'
        },
        {
          questionWord: 'berthed on ___ side of Tower Bridge',
          audioPhrase: 'either side',
          note: 'Means both the Pool of London (west) and east of Tower Bridge.',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 16
    // =========================================================================
    {
      id: 'u6-a16',
      unitId: 'unit-6',
      num: '16',
      title: 'Recorded Delivery & Registered Post',
      skillTag: 'Service Comparison Notes',
      audio: 'audio/unit-6/u6-a16.mp3',
      duration: '00:05:00',
      recommendedMinutes: 7,
      instructions:
        'You are going to hear a conversation about using recorded delivery and registered post. As you listen, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–16)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            'You can use the recorded delivery to send all kinds of {{q1}} postal packets except parcels and airway and railway letters. You can get a Certificate of {{q2}} from the container in the post office. The certificate {{q3}} your record of posting. You can obtain confirmation of delivery by completing an {{q4}} form. This form will be signed by the post office official, not by the {{q5}}. The compensation is very limited and {{q6}} paid for loss or damage, but will not be paid for {{q7}} or any other inadmissible item. Registered post is a {{q8}} service. All registered mail receives special security treatment. Packing is very {{q9}}. You will get the compensation if you send your articles in one of the {{q10}} envelopes sold by the post office since these envelopes are already stamped for {{q11}} postage and have the {{q12}} registration fee. The registered mail is signed by {{q13}} on delivery. The post office delivers registered mail to the {{q14}}. You can obtain confirmation of delivery by paying an {{q15}} and completing an Advice of Delivery form either at the time of posting or later. The Advice of Delivery fee is lower if the form is handed in {{q16}} of posting.'
          ],
          blanks: {
            q1: { num: '1', answers: ['inland'], displayAnswer: 'inland', width: 'sm' },
            q2: { num: '2', answers: ['Posting form', 'Posting'], displayAnswer: 'Posting form', width: 'md' },
            q3: { num: '3', answers: ['will be'], displayAnswer: 'will be', width: 'sm' },
            q4: { num: '4', answers: ['Advice of Delivery'], displayAnswer: 'Advice of Delivery', width: 'lg' },
            q5: { num: '5', answers: ['recipient'], displayAnswer: 'recipient', width: 'sm' },
            q6: { num: '6', answers: ['may be'], displayAnswer: 'may be', width: 'sm' },
            q7: { num: '7', answers: ['money'], displayAnswer: 'money', width: 'sm' },
            q8: { num: '8', answers: ['speedy'], displayAnswer: 'speedy', width: 'sm' },
            q9: { num: '9', answers: ['important'], displayAnswer: 'important', width: 'sm' },
            q10: { num: '10', answers: ['registered letter'], displayAnswer: 'registered letter', width: 'md' },
            q11: {
              num: '11',
              answers: ['first-class', 'first class', '1st-class', '1st class'],
              displayAnswer: 'first-class',
              width: 'md'
            },
            q12: { num: '12', answers: ['minimum'], displayAnswer: 'minimum', width: 'sm' },
            q13: { num: '13', answers: ['the recipient', 'recipient'], displayAnswer: 'the recipient', width: 'md' },
            q14: { num: '14', answers: ['address shown', 'the address shown'], displayAnswer: 'address shown', width: 'md' },
            q15: { num: '15', answers: ['additional fee'], displayAnswer: 'additional fee', width: 'md' },
            q16: { num: '16', answers: ['at the time'], displayAnswer: 'at the time', width: 'md' }
          }
        }
      ],
      tapescriptPages: [230, 231],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Recorded Delivery (Q1–Q7): Susan advises Tom before he sends packets to Leeds—covering eligible inland mail, Certificate of Posting, Advice of Delivery signed by an official, and excluded items like money.'
        },
        {
          speaker: 'Key Cue',
          text: 'Registered Post Features (Q8–Q12): Shifts to Registered Post as a speedy, high-security service emphasizing careful packing and official pre-stamped first-class registered letter envelopes with the minimum fee.'
        },
        {
          speaker: 'Key Cue',
          text: 'Delivery Signatures & Fees (Q13–Q16): Listen closely to the closing exchange on p. 231—registered items are delivered to the address shown (not strictly the named individual), signed by the recipient, with a lower Advice of Delivery fee if submitted at the time of posting. (Note: Original book tapescript page 227 was omitted in the source PDF scan.)'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'not by the ___ / signed by ___',
          audioPhrase: 'recipient',
          note: 'Watch spelling: r-e-c-i-p-i-e-n-t (the person receiving the mail).',
          category: 'Spelling'
        },
        {
          questionWord: 'delivers registered mail to the ___',
          audioPhrase: 'address shown (distractor: addressee in person)',
          note: 'Susan explicitly states it is NOT delivered to the addressee in person, but to the address shown.',
          category: 'Distractor'
        },
        {
          questionWord: 'all kinds of ___ postal packets',
          audioPhrase: 'inland',
          note: 'Domestic UK mail (explicitly excludes the Irish Republic).',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 17
    // =========================================================================
    {
      id: 'u6-a17',
      unitId: 'unit-6',
      num: '17',
      title: 'American Culture & Values (Part 1)',
      skillTag: 'Table & Lecture Summary',
      audio: 'audio/unit-6/u6-a17.mp3',
      duration: '00:06:50',
      recommendedMinutes: 8,
      instructions:
        'You are going to hear the first part of a lecture on American culture and American customs. As you listen, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'table',
          tableTitle: 'U.S. Population & Ethnic Diversity (Questions 1–3)',
          instruction: 'Complete the missing percentages in the population breakdown.',
          headers: ['Population Category', 'Figure / Percentage'],
          rows: [
            ['The population of the USA', '260 million'],
            [
              'The population of White',
              { id: 'q1', num: '1', kind: 'text', answers: ['73%', '73'], displayAnswer: '73%' }
            ],
            ['African American', '12%'],
            [
              'Hispanic',
              { id: 'q2', num: '2', kind: 'text', answers: ['8%', '8'], displayAnswer: '8%' }
            ],
            [
              'Asian or Pacific Islanders',
              { id: 'q3', num: '3', kind: 'text', answers: ['3%', '3'], displayAnswer: '3%' }
            ],
            ['American Indian or Eskimo', '1%']
          ]
        },
        {
          type: 'cloze',
          heading: 'Core Values & Social Etiquette (Questions 4–20)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            'Americans value individualism, independence, {{q4}}, directness, {{q5}}, achievement and {{q6}}. Individualism is the most highly {{q7}} value in American culture and an important {{q8}} to understanding American behavior. If a group of friends go to a restaurant everyone wants to pay {{q9}}. If you do too many favors, this may create an {{q10}} situation for the American. Americans are direct. They are quick to get {{q11}} and do not spend much time on {{q12}} amenities. They think it gives an indication of {{q13}} to look at the person if they speak to him or her. It is considered better to refuse graciously than to {{q14}} an invitation and not go. Punctuality is an important {{q15}} in the U.S. You should be {{q16}} for school or business appointments at the {{q17}} agreed upon. In social appointments you can arrive {{q18}} minutes after the agreed-upon time without giving offense. But, if you are more than 15 minutes late for an {{q19}}, you need to offer an {{q20}} and an explanation.'
          ],
          blanks: {
            q4: { num: '4', answers: ['informality'], displayAnswer: 'informality', width: 'md' },
            q5: { num: '5', answers: ['punctuality'], displayAnswer: 'punctuality', width: 'md' },
            q6: { num: '6', answers: ['competition'], displayAnswer: 'competition', width: 'md' },
            q7: { num: '7', answers: ['esteemed'], displayAnswer: 'esteemed', width: 'sm' },
            q8: { num: '8', answers: ['key'], displayAnswer: 'key', width: 'sm' },
            q9: { num: '9', answers: ['their own way'], displayAnswer: 'their own way', width: 'md' },
            q10: { num: '10', answers: ['uncomfortable'], displayAnswer: 'uncomfortable', width: 'md' },
            q11: { num: '11', answers: ['to the point'], displayAnswer: 'to the point', width: 'md' },
            q12: { num: '12', answers: ['formal social'], displayAnswer: 'formal social', width: 'md' },
            q13: { num: '13', answers: ['honesty'], displayAnswer: 'honesty', width: 'sm' },
            q14: { num: '14', answers: ['accept'], displayAnswer: 'accept', width: 'sm' },
            q15: { num: '15', answers: ['attribute'], displayAnswer: 'attribute', width: 'sm' },
            q16: { num: '16', answers: ['present'], displayAnswer: 'present', width: 'sm' },
            q17: { num: '17', answers: ['exact time'], displayAnswer: 'exact time', width: 'md' },
            q18: { num: '18', answers: ['10 to 15', '10-15', 'ten to fifteen'], displayAnswer: '10 to 15', width: 'sm' },
            q19: { num: '19', answers: ['invited dinner', 'dinner'], displayAnswer: 'invited dinner', width: 'md' },
            q20: { num: '20', answers: ['apology'], displayAnswer: 'apology', width: 'sm' }
          }
        }
      ],
      tapescriptPages: [231, 232],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Demographics & Seven Core Values (Q1–Q6): Opens quickly with the U.S. ethnic percentage table (listen immediately after "260 million"!) followed by the seven headline American values.'
        },
        {
          speaker: 'Key Cue',
          text: 'Individualism & Informality (Q7–Q10): Explains individualism through splitting restaurant bills ("pay their own way") and avoiding excessive dependency in friendships; skip over the numbered campus-informality examples.'
        },
        {
          speaker: 'Key Cue',
          text: 'Directness & Punctuality (Q11–Q20): Tracks straightforward communication (eye contact = honesty, gracious refusal) and time expectations—comparing business/school exactness, 10–15 minute social grace periods, and apologizing when late for dinner.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'most highly ___ value',
          audioPhrase: 'esteemed',
          note: 'Formal adjective meaning greatly respected or valued.',
          category: 'Spelling'
        },
        {
          questionWord: 'everyone wants to pay ___',
          audioPhrase: 'their own way',
          note: 'Idiom meaning paying for oneself rather than being someone\'s guest.',
          category: 'Expression'
        },
        {
          questionWord: 'Punctuality is an important ___',
          audioPhrase: 'attribute',
          note: 'Listen closely as the lecture defines time etiquette.',
          category: 'Synonym'
        },
        {
          questionWord: 'social vs dinner lateness',
          audioPhrase: '10-15 minutes / more than 15 minutes',
          note: 'Keep the two time windows distinct for Q18 and Q19.',
          category: 'Number'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 18
    // =========================================================================
    {
      id: 'u6-a18',
      unitId: 'unit-6',
      num: '18',
      title: 'American Habits, Manners & Safety (Part 2)',
      skillTag: 'Lecture Summary',
      audio: 'audio/unit-6/u6-a18.mp3',
      duration: '00:06:16',
      recommendedMinutes: 8,
      instructions:
        'Listen to the second part of the lecture. As you listen, complete the notes below by writing no more than three words in the spaces provided.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–18)',
          instruction: 'Write NO MORE THAN THREE WORDS for each blank.',
          lines: [
            'Americans are often {{q1}} but they also have a good sense of {{q2}} and cooperate with others to achieve a goal. They are friendly, but in their {{q3}}. Friendships among Americans tend to be {{q4}} and more casual than friendships among people from {{q5}}. Americans are not comfortable with {{q6}}. They are open and usually eager to {{q7}}. When you accidentally bump someone you should say "{{q8}}". Men don\'t hold hands or link arms {{q9}} with other men. This is acceptable between women and it is quite {{q10}} between men and women. For your safety, don\'t walk alone {{q11}}. Don\'t carry too much cash or wear {{q12}} of great value. Don\'t {{q13}} when you travel. You should give up your {{q14}} and observe as much as possible about {{q15}} to tell the police when you are threatened by one. Don\'t judge what you see as {{q16}}, but make it a challenge to try to {{q17}} the variety of American behaviors. You do not have to {{q18}} in something you disagree with, but you can try to understand it.'
          ],
          blanks: {
            q1: { num: '1', answers: ['competitive'], displayAnswer: 'competitive', width: 'md' },
            q2: { num: '2', answers: ['teamwork'], displayAnswer: 'teamwork', width: 'sm' },
            q3: { num: '3', answers: ['own way'], displayAnswer: 'own way', width: 'sm' },
            q4: { num: '4', answers: ['shorter'], displayAnswer: 'shorter', width: 'sm' },
            q5: { num: '5', answers: ['other cultures'], displayAnswer: 'other cultures', width: 'md' },
            q6: { num: '6', answers: ['silence'], displayAnswer: 'silence', width: 'sm' },
            q7: { num: '7', answers: ['explain'], displayAnswer: 'explain', width: 'sm' },
            q8: { num: '8', answers: ['Excuse me'], displayAnswer: 'Excuse me', width: 'md' },
            q9: { num: '9', answers: ['in public'], displayAnswer: 'in public', width: 'sm' },
            q10: { num: '10', answers: ['common'], displayAnswer: 'common', width: 'sm' },
            q11: { num: '11', answers: ['at night'], displayAnswer: 'at night', width: 'sm' },
            q12: { num: '12', answers: ['jewelry', 'jewellery'], displayAnswer: 'jewelry', width: 'sm' },
            q13: { num: '13', answers: ['hitchhike', 'hitch-hike', 'hitch hike'], displayAnswer: 'hitchhike', width: 'sm' },
            q14: { num: '14', answers: ['valuables'], displayAnswer: 'valuables', width: 'sm' },
            q15: { num: '15', answers: ['the robber', 'robber'], displayAnswer: 'the robber', width: 'md' },
            q16: { num: '16', answers: ['right or wrong'], displayAnswer: 'right or wrong', width: 'md' },
            q17: { num: '17', answers: ['understand'], displayAnswer: 'understand', width: 'sm' },
            q18: { num: '18', answers: ['participate'], displayAnswer: 'participate', width: 'sm' }
          }
        }
      ],
      tapescriptPages: [232, 233, 234],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Six National Traits (Q1–Q7): Follow the speaker\'s numbered list—#1 teamwork vs competition, #2 shorter/casual friendships, skip #3–#4 (asking questions & international naivete), then catch #5 discomfort with silence and #6 eagerness to explain.'
        },
        {
          speaker: 'Key Cue',
          text: 'Manners & Public Courtesy (Q8–Q10): From the second numbered list on personal habits, listen to #1 queuing/bumping ("Excuse me"), skip #2–#4 (tissues, chewing, personal questions), and capture #5 on public physical contact.'
        },
        {
          speaker: 'Key Cue',
          text: 'Personal Safety & Open-Minded Conclusion (Q11–Q18): Signposted by "Now, a few words about personal safety"—follow rules #1, #3, #4, and #6 (robbery advice), then listen to the "final note" on cultural understanding.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'wear ___ of great value',
          audioPhrase: 'jewelry',
          note: 'Both US "jewelry" and UK "jewellery" are accepted.',
          category: 'Spelling'
        },
        {
          questionWord: "Don't ___ when you travel",
          audioPhrase: 'Do not hitchhike',
          note: 'Check double "h" in the compound verb "hitchhike".',
          category: 'Spelling'
        },
        {
          questionWord: 'do not have to ___ in something',
          audioPhrase: 'participate',
          note: 'Preposition "in" after blank 18 confirms the verb "participate".',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 19
    // =========================================================================
    {
      id: 'u6-a19',
      unitId: 'unit-6',
      num: '19',
      title: 'Two Famous American Presidents: Kennedy & Lincoln',
      skillTag: 'Compare & Contrast Notes',
      audio: 'audio/unit-6/u6-a19.mp3',
      duration: '00:03:31',
      recommendedMinutes: 6,
      instructions:
        'You are going to hear a talk on two famous American presidents. As you listen, fill in the gaps in the notes below. Write no more than three words for each answer.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–12)',
          instruction: 'Write NO MORE THAN THREE WORDS for each answer.',
          lines: [
            'John F. Kennedy and Abraham Lincoln lived in different times. Kennedy was born in {{q1}}, whereas Lincoln was born more than {{q2}} earlier. As for their family backgrounds, Kennedy came from a rich family. He was able to attend expensive private schools. He graduated from {{q3}} University. Lincoln had only one year of formal schooling. In spite of his lack of {{q4}}, he became a well-known lawyer. He was {{q5}} man.',
            "In spite of these differences in Kennedy and Lincoln's backgrounds, some interesting {{q6}} between the two men are evident. For example, take their political careers. Both of them began their political career as a {{q7}}. They went to the Congress just {{q8}} apart. Another interesting coincidence is that each man was elected president of the United States in a year ending with the number {{q9}}. Furthermore, both men were President during years of civil {{q10}} in the country. Both of them died by {{q11}} while in office. Both presidents were shot while they were sitting next to {{q12}}."
          ],
          blanks: {
            q1: { num: '1', answers: ['1917'], displayAnswer: '1917', width: 'sm' },
            q2: { num: '2', answers: ['100 years', 'a hundred years', 'one hundred years'], displayAnswer: '100 years', width: 'md' },
            q3: { num: '3', answers: ['Harvard'], displayAnswer: 'Harvard', width: 'sm' },
            q4: { num: '4', answers: ['normal schooling', 'formal schooling'], displayAnswer: 'normal schooling', width: 'md' },
            q5: { num: '5', answers: ['a self-educated', 'self-educated'], displayAnswer: 'a self-educated', width: 'md' },
            q6: { num: '6', answers: ['similarities'], displayAnswer: 'similarities', width: 'md' },
            q7: { num: '7', answers: ['congressman', 'U.S. congressman', 'US congressman'], displayAnswer: 'congressman', width: 'md' },
            q8: { num: '8', answers: ['100 years', 'a hundred years', 'one hundred years'], displayAnswer: '100 years', width: 'md' },
            q9: { num: '9', answers: ['60', 'sixty'], displayAnswer: '60', width: 'sm' },
            q10: { num: '10', answers: ['unrest'], displayAnswer: 'unrest', width: 'sm' },
            q11: { num: '11', answers: ['assassination'], displayAnswer: 'assassination', width: 'md' },
            q12: { num: '12', answers: ['their wives'], displayAnswer: 'their wives', width: 'md' }
          }
        }
      ],
      tapescriptPages: [234, 235],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Contrasting Backgrounds (Q1–Q5): Compares birth eras (1917 vs 1809—more than 100 years earlier) and education (Kennedy\'s private schools and Harvard vs Lincoln\'s single year of schooling and self-taught law career).'
        },
        {
          speaker: 'Key Cue',
          text: 'Political Coincidences (Q6–Q10): Signposted by "In spite of these differences..."—lists eerie parallels: starting as congressmen 100 years apart (1847 vs 1947), election years ending in 60 (1860 vs 1960), and governing during civil unrest.'
        },
        {
          speaker: 'Key Cue',
          text: 'Tragic Deaths in Office (Q11–Q12): Listen for the verb-to-noun shift—"both were assassinated" becomes "died by assassination"—and the final detail about who sat beside both presidents.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'died by ___ while in office',
          audioPhrase: 'were both assassinated',
          note: 'Convert the spoken passive verb "assassinated" into the noun "assassination" (two double-s pairs!).',
          category: 'Spelling'
        },
        {
          questionWord: 'year ending with the number ___',
          audioPhrase: '60 (1860 and 1960)',
          note: 'Do not write the full four-digit years; only the final two-digit number "60" fits.',
          category: 'Number'
        },
        {
          questionWord: 'He was ___ man',
          audioPhrase: 'a self-educated man',
          note: 'Summarizes "He taught himself law by reading law books".',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 20
    // =========================================================================
    {
      id: 'u6-a20',
      unitId: 'unit-6',
      num: '20',
      title: 'The American Civil War',
      skillTag: 'History Lecture Summary',
      audio: 'audio/unit-6/u6-a20.mp3',
      duration: '00:05:10',
      recommendedMinutes: 7,
      instructions:
        'You are going to listen to a lecture on American history. As you listen, fill in the gaps in the notes below.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Notes (Questions 1–14)',
          instruction: 'Fill in each gap accurately based on the lecture.',
          lines: [
            'The American Civil War was {{q1}} over 140 years ago. It lasted {{q2}} years. The American Civil War resulted in the death of {{q3}} Americans. What caused this terrible civil war between the North and the South? There were many causes of the war. One of the important causes of the war was the {{q4}} between the North and the South over the {{q5}} of slavery. The southern way of life and the southern economy {{q6}} on the use of slave labor. Many Northerners were opposed to slavery and they wanted to {{q7}} slavery. The growth of industry in the North resulted in increased population and money. It also made the Southerners fear northern political and economic {{q8}}. So many Southerners wanted to leave {{q9}} and form their own country. By June of 1861, {{q10}} southern states had seceded and established a new country. The North went to war in order to {{q11}} the United States one country. {{q12}} won the war because of its economic and industrial strength and power. The Civil War had two important results for the United States:',
            '(1) The Civil War preserved the United States as {{q13}}.',
            '(2) It ended {{q14}} in the United States.'
          ],
          blanks: {
            q1: { num: '1', answers: ['fought'], displayAnswer: 'fought', width: 'sm' },
            q2: { num: '2', answers: ['four', '4'], displayAnswer: 'four', width: 'sm' },
            q3: { num: '3', answers: ['800,000', '800000'], displayAnswer: '800,000', width: 'md' },
            q4: { num: '4', answers: ['friction'], displayAnswer: 'friction', width: 'sm' },
            q5: { num: '5', answers: ['issue'], displayAnswer: 'issue', width: 'sm' },
            q6: { num: '6', answers: ['were based'], displayAnswer: 'were based', width: 'md' },
            q7: { num: '7', answers: ['end'], displayAnswer: 'end', width: 'sm' },
            q8: { num: '8', answers: ['domination'], displayAnswer: 'domination', width: 'md' },
            q9: { num: '9', answers: ['the Union', 'Union'], displayAnswer: 'the Union', width: 'md' },
            q10: { num: '10', answers: ['eleven', '11'], displayAnswer: 'eleven', width: 'sm' },
            q11: { num: '11', answers: ['keep'], displayAnswer: 'keep', width: 'sm' },
            q12: { num: '12', answers: ['The North', 'North'], displayAnswer: 'The North', width: 'md' },
            q13: { num: '13', answers: ['one country', '1 country'], displayAnswer: 'one country', width: 'md' },
            q14: { num: '14', answers: ['slavery'], displayAnswer: 'slavery', width: 'sm' }
          }
        }
      ],
      tapescriptPages: [235, 236],
      tapescript: [
        {
          section: 'Structure & Listening Cues',
          speaker: 'Key Cue',
          text: 'Overview & Scale (Q1–Q3): Opens directly with the timeframe (1861–1865 -> calculate/confirm four years) and massive human toll (800,000 deaths).'
        },
        {
          speaker: 'Key Cue',
          text: 'Two Core Causes (Q4–Q9): First examines North–South friction over the issue of slavery (southern plantation economy vs northern abolitionism), then moves to northern industrialization causing southern fear of political and economic domination.'
        },
        {
          speaker: 'Key Cue',
          text: 'Secession, Victory & Two Outcomes (Q10–Q14): Tracks 1861 secession (eleven southern states), the North\'s goal to keep the country united, why the North won, and the explicitly numbered pair of historical results at the end.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'It lasted ___ years',
          audioPhrase: 'began in 1861 and lasted until 1865 (later: "After 4 years")',
          note: 'Infer 4 years at the start or confirm when the speaker says "4 years" later in the lecture.',
          category: 'Number'
        },
        {
          questionWord: '___ between the North and the South',
          audioPhrase: 'friction',
          note: 'Academic noun meaning conflict or tension between opposing groups.',
          category: 'Synonym'
        },
        {
          questionWord: 'fear northern political and economic ___',
          audioPhrase: 'domination',
          note: 'Watch spelling: d-o-m-i-n-a-t-i-o-n.',
          category: 'Spelling'
        },
        {
          questionWord: 'wanted to leave ___',
          audioPhrase: 'the Union',
          note: 'Historical proper noun referring to the unified United States.',
          category: 'Expression'
        }
      ]
    }
  ]
};
