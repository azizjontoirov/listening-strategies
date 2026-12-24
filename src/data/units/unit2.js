export const unit2 = {
  id: 'unit-2',
  number: 2,
  title: 'Form Filling and Table Completion',
  shortTitle: 'Forms & Tables',
  subtitle: 'Listening for Specific Details — forms, tables, phone messages, interviews & corrections',
  accentColor: '#0D9488',
  badge: 'UNIT 02',
  isPracticeTestUnit: false,
  strategyTip: {
    heading: 'Scan Rows, Columns & Field Labels Before Listening',
    summary:
      'Form filling and table completion test your accuracy in catching specific everyday details—names, numbers, dates, prices, rules, and schedules—across real-life conversations.',
    bullets: [
      'Preview every row label and column header before the audio begins so you know whether to expect a name, number, reason, or yes/no answer.',
      'Read tables both horizontally and vertically to anchor yourself with existing clues and place every detail in the right cell.',
      'Stay alert for spelled-out proper nouns, rapid self-corrections, and distractors such as changed appointment times or extra deposits.'
    ]
  },
  activities: [
    // =========================================================================
    // ACTIVITY 1
    // =========================================================================
    {
      id: 'u2-a01',
      unitId: 'unit-2',
      num: '1',
      title: 'English Study Assessment Form',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a01.mp3',
      duration: '00:01:27',
      recommendedMinutes: 4,
      instructions: 'You will hear a dialogue. As you listen, fill in the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'English Study Assessment Form',
          rows: [
            {
              label: 'Family name',
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['Riley'],
                displayAnswer: 'Riley'
              }
            },
            {
              label: 'First name',
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['Peter'],
                displayAnswer: 'Peter'
              }
            },
            {
              label: 'Length of English study',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['6 years', 'six years', '6'],
                displayAnswer: '6 years'
              }
            },
            {
              label: 'Examinations passed',
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['IELTS', 'IELTS test', 'the IELTS test'],
                displayAnswer: 'IELTS'
              }
            },
            {
              label: 'Score',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['6', 'six', 'band 6'],
                displayAnswer: '6'
              }
            },
            {
              label: 'Subjects needing help',
              field: {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: [
                  'listening, writing, speaking',
                  'listening, writing and speaking',
                  'listening writing speaking'
                ],
                displayAnswer: 'listening, writing, speaking'
              }
            },
            {
              label: 'Biggest problem',
              field: {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: ['speaking'],
                displayAnswer: 'speaking'
              }
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'A', text: "If you wouldn't mind answering just a few more questions, your family name is Riley, isn't it?" },
        { speaker: 'B', text: "That's right." },
        { speaker: 'A', text: 'How do you spell it, please?' },
        { speaker: 'B', text: 'R-I-L-E-Y.' },
        { speaker: 'A', text: 'Thank you. And could you let me have your first name, as well?' },
        { speaker: 'B', text: 'Certainly. Peter.' },
        { speaker: 'A', text: "Could you tell me how long you've been studying English, Mr. Riley?" },
        { speaker: 'B', text: 'Six years.' },
        { speaker: 'A', text: 'And what examinations have you passed?' },
        { speaker: 'B', text: 'The IELTS test and my overall band is 6.' },
        { speaker: 'A', text: "Thank you, Mr. Riley. Now I have to ask you to try and assess your English in relation to your special subject needs. Let's start with reading. How much help do you need as regards reading?" },
        { speaker: 'B', text: 'I read quite a lot in my special subject. None, really.' },
        { speaker: 'A', text: 'What about listening? Do you need any help with that?' },
        { speaker: 'B', text: 'Yes, I think so. I need a lot of help there.' },
        { speaker: 'A', text: 'And what about writing?' },
        { speaker: 'B', text: 'Erm... some help, I think. My main problem in that area is time.' },
        { speaker: 'A', text: 'And speaking?' },
        { speaker: 'B', text: "A lot of help there. That's certainly my biggest worry." }
      ],
      keyVocabulary: [
        {
          questionWord: 'Family name',
          audioPhrase: 'R-I-L-E-Y',
          note: 'Always catch spelled-out surnames letter by letter.',
          category: 'Spelling'
        },
        {
          questionWord: 'Score',
          audioPhrase: 'my overall band is 6',
          note: 'IELTS score is stated as "overall band".',
          category: 'Synonym'
        },
        {
          questionWord: 'Subjects needing help',
          audioPhrase: 'reading... None, really',
          note: 'Reading is mentioned first as a distractor—he needs no help with it.',
          category: 'Distractor'
        },
        {
          questionWord: 'Biggest problem',
          audioPhrase: "That's certainly my biggest worry",
          note: '"Biggest worry" paraphrases "biggest problem".',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 2
    // =========================================================================
    {
      id: 'u2-a02',
      unitId: 'unit-2',
      num: '2',
      title: 'University Course Preferences',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a02.mp3',
      duration: '00:01:58',
      recommendedMinutes: 4,
      instructions: 'You will hear a dialogue. As you listen, fill in the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'Subject Priority Survey',
          rows: [
            {
              label: 'Which subject put first',
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['Computer Science', 'Computer', 'Computers'],
                displayAnswer: 'Computer Science'
              }
            },
            {
              label: 'Reasons',
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: [
                  "It's very popular, easier to find a job, well-paid, has a big effect on our lives",
                  'very popular, easier to find a job, well-paid, big effect on our lives',
                  'popular, easier to find a job, well-paid, big effect on our lives',
                  'very popular, easier to find a job, well paid, has a big effect on our lives'
                ],
                displayAnswer: "It's very popular, easier to find a job, well-paid, has a big effect on our lives"
              }
            },
            {
              label: 'Second',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['Medicine'],
                displayAnswer: 'Medicine'
              }
            },
            {
              label: 'Third',
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['Dentistry'],
                displayAnswer: 'Dentistry'
              }
            },
            {
              label: 'Fourth',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['Engineering'],
                displayAnswer: 'Engineering'
              }
            },
            {
              label: 'Which subject put last',
              field: {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: ['Arts', 'Art'],
                displayAnswer: 'Arts'
              }
            },
            {
              label: 'Reasons',
              field: {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: [
                  "Don't have talent in that area",
                  "I don't have talent in that area",
                  "doesn't have talent in that area",
                  'no talent in that area'
                ],
                displayAnswer: "Don't have talent in that area"
              }
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'A', text: "Good morning. I'm Peter Smith from Indian." },
        { speaker: 'B', text: 'Good morning. My name is Li Ying from China.' },
        { speaker: 'A', text: 'Ah, have you registered for the courses yet?' },
        { speaker: 'B', text: 'Yes, I have.' },
        { speaker: 'A', text: 'Good. So, what subject did you put first?' },
        { speaker: 'B', text: 'Computer Science.' },
        { speaker: 'A', text: 'I see. And what subject did you put last then?' },
        { speaker: 'B', text: 'Oh, Arts.' },
        { speaker: 'A', text: "That's interesting. Could you give any reasons for your choice? I mean why did you put Computer first, for example?" },
        { speaker: 'B', text: "Well, now in my country, computers are very popular and it will be easier to find a job after graduation and also computer-related jobs are well paid. I suppose that makes a difference. Besides, information technology does have a very big effect on our lives, doesn't it?" },
        { speaker: 'A', text: 'Yes, I agree. It allows us to store very large amounts of information, transmit a lot of information quickly and process a lot of information as soon as we receive it.' },
        { speaker: 'B', text: 'Yes. With developments in information technology we can use computers in so many different ways, such as sending messages directly and receiving TV programmes from one country to another and processing all kinds of information.' },
        { speaker: 'A', text: 'Yes, it is more commonly used in my country too. And why did you put Arts last?' },
        { speaker: 'B', text: "Oh, yes, that's simple. I've nothing against Arts. It's quite interesting and creative but I really don't have talent in that area. So I put it last." },
        { speaker: 'A', text: 'I see. What about the other subjects? What order did you put those in?' },
        { speaker: 'B', text: 'Medicine second, Dentistry third and Engineering fourth.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Which subject put last',
          audioPhrase: 'what subject did you put last then? ... Oh, Arts.',
          note: 'Notice that Q6 is answered right after Q1—the dialogue does not follow the form order strictly!',
          category: 'Distractor'
        },
        {
          questionWord: 'Reasons (first choice)',
          audioPhrase: 'very popular ... easier to find a job ... well paid ... big effect on our lives',
          note: 'Summarize multiple key reasons spoken in a single turn.',
          category: 'Expression'
        },
        {
          questionWord: 'Reasons (last choice)',
          audioPhrase: "I've nothing against Arts ... but I really don't have talent in that area",
          note: 'Positive concession ("interesting and creative") comes before the actual reason introduced by "but".',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 3
    // =========================================================================
    {
      id: 'u2-a03',
      unitId: 'unit-2',
      num: '3',
      title: 'Telephone Invitations',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a03.mp3',
      duration: '00:01:47',
      recommendedMinutes: 4,
      instructions: 'You will hear two telephone conversations involving an invitation. As you listen, fill in the forms below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'Conversation 1',
          rows: [
            {
              label: "Receiver's telephone No.",
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['4217845', '421 7845', '421-7845'],
                displayAnswer: '4217845'
              }
            },
            {
              label: "Receiver's name",
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['Mary'],
                displayAnswer: 'Mary'
              }
            },
            {
              label: 'Reason for phoning',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: [
                  'To have a night out/invitation',
                  'To have a night out',
                  'invitation',
                  'to invite them for a night out',
                  'have a night out'
                ],
                displayAnswer: 'To have a night out / invitation'
              }
            },
            {
              label: 'What will they do',
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: [
                  'See a film, eat out',
                  'See a film and eat out',
                  'go and see a film, have something to eat',
                  'see a film, have something to eat'
                ],
                displayAnswer: 'See a film, eat out'
              }
            },
            {
              label: 'When will they do it',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['Friday', 'on Friday'],
                displayAnswer: 'Friday'
              }
            }
          ]
        },
        {
          type: 'form',
          formTitle: 'Conversation 2',
          rows: [
            {
              label: "Receiver's telephone No.",
              field: {
                id: 'q6',
                num: '1',
                kind: 'text',
                answers: ['2045789', '204 5789', '204-5789'],
                displayAnswer: '2045789'
              }
            },
            {
              label: "Caller's name",
              field: {
                id: 'q7',
                num: '2',
                kind: 'text',
                answers: ['Mary'],
                displayAnswer: 'Mary'
              }
            },
            {
              label: "Receiver's name",
              field: {
                id: 'q8',
                num: '3',
                kind: 'text',
                answers: ['Peter'],
                displayAnswer: 'Peter'
              }
            },
            {
              label: "Why can't they meet on Friday",
              field: {
                id: 'q9',
                num: '4',
                kind: 'text',
                answers: [
                  'David and Mary are going to a party.',
                  'David and Mary are going to a party',
                  'They are going to a party',
                  'going to a party',
                  'a party'
                ],
                displayAnswer: 'David and Mary are going to a party.'
              }
            },
            {
              label: "Why can't they meet on Saturday",
              field: {
                id: 'q10',
                num: '5',
                kind: 'text',
                answers: [
                  "Freda's parents are coming over.",
                  "Freda's parents are coming over",
                  "Freda's parents are visiting"
                ],
                displayAnswer: "Freda's parents are coming over."
              }
            }
          ]
        }
      ],
      tapescript: [
        { section: 'Conversation 1', speaker: 'Mary', text: '4217845' },
        { speaker: 'Peter', text: 'Hello. May I speak to Mary?' },
        { speaker: 'Mary', text: 'Speaking.' },
        { speaker: 'Peter', text: 'Mary, Freda and I were wondering if you and David would like to have a night out with us sometime.' },
        { speaker: 'Mary', text: "All right, we'd like that very much. What did you have in mind?" },
        { speaker: 'Peter', text: 'Well, perhaps we could go and see a film, and then have something to eat afterwards.' },
        { speaker: 'Mary', text: 'That would be great. When?' },
        { speaker: 'Peter', text: 'We were thinking of Friday.' },
        { speaker: 'Mary', text: "That should be OK. I'll have to check with David, but I don't think we are doing anything." },
        { speaker: 'Peter', text: 'All right. Perhaps you could let me know tomorrow?' },
        { speaker: 'Mary', text: "OK. Or I'll phone later. See you then! And thanks for the invitation." },
        { section: 'Conversation 2', speaker: 'Peter', text: 'Hello, 2045789.' },
        { speaker: 'Mary', text: 'Hello, Peter?' },
        { speaker: 'Peter', text: 'Yes. Is that Mary?' },
        { speaker: 'Mary', text: 'Yes. How are you?' },
        { speaker: 'Peter', text: 'Fine. Have you spoken to David?' },
        { speaker: 'Mary', text: "Yes. I'm afraid we're busy on Friday. We're going to a party, apparently. What are you doing on Saturday?" },
        { speaker: 'Peter', text: "Freda's parents are coming over." },
        { speaker: 'Mary', text: "Oh, that's a pity. Some other time then." },
        { speaker: 'Peter', text: 'Yes. See you tomorrow then.' },
        { speaker: 'Mary', text: 'Yes, see you.' }
      ],
      keyVocabulary: [
        {
          questionWord: "Receiver's telephone No.",
          audioPhrase: '4217845 / Hello, 2045789',
          note: 'In British phone etiquette, the receiver answers by reading out their own telephone number first.',
          category: 'Number'
        },
        {
          questionWord: 'eat out',
          audioPhrase: 'have something to eat afterwards',
          note: 'Natural paraphrase of dining at a restaurant.',
          category: 'Synonym'
        },
        {
          questionWord: "Caller's vs Receiver's name",
          audioPhrase: 'Hello, Peter? — Yes. Is that Mary?',
          note: 'In Conversation 2 the roles reverse: Mary is now the caller and Peter is the receiver.',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 4
    // =========================================================================
    {
      id: 'u2-a04',
      unitId: 'unit-2',
      num: '4',
      title: 'BBC Weather Forecast',
      skillTag: 'Table Completion',
      audio: 'audio/unit-2/u2-a04.mp3',
      duration: '00:01:58',
      recommendedMinutes: 4,
      instructions: 'You will hear the BBC weather forecast. As you listen, fill in the missing information in the correct column.',
      blocks: [
        {
          type: 'table',
          tableTitle: 'BBC 24-Hour Weather Forecast',
          headers: ['Places', 'Weather', 'Temperature'],
          rows: [
            [
              'S. England and Midlands',
              {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: [
                  'cloudy, showers, cold, westerly wind',
                  'cloudy, showers, cold westerly wind',
                  'mainly cloudy with showers, cold westerly wind',
                  'cloudy, showers, cold wind from the west'
                ],
                displayAnswer: 'cloudy, showers, cold, westerly wind'
              },
              {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['3-5', '3-5°C', '3 to 5', '3-5 degrees', '3-5 degrees Celsius'],
                displayAnswer: '3-5'
              }
            ],
            [
              {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['Wales and Northern Ireland', 'Wales & Northern Ireland'],
                displayAnswer: 'Wales and Northern Ireland'
              },
              'sunny spells, strong winds, rain',
              {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['2-4', '2-4°C', '2 to 4', '2-4 degrees', '2-4 degrees Celsius'],
                displayAnswer: '2-4'
              }
            ],
            [
              {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['East Coast of England', 'The east coast of England', 'East Coast'],
                displayAnswer: 'East Coast of England'
              },
              {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: [
                  'warmer, sunshine, no winds',
                  'warmer, no winds, sunshine',
                  'warm, sunshine, no winds'
                ],
                displayAnswer: 'warmer, sunshine, no winds'
              },
              '—'
            ],
            [
              {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: ['Scotland and Northern Ireland', 'Scotland & Northern Ireland'],
                displayAnswer: 'Scotland and Northern Ireland'
              },
              {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: [
                  'very cold, windy with gales, heavy rain and snow',
                  'heavy rain and snow, very cold, windy with gales',
                  'heavy rain, snow, very cold, windy, gales'
                ],
                displayAnswer: 'very cold, windy with gales, heavy rain and snow'
              },
              {
                id: 'q9',
                num: '9',
                kind: 'text',
                answers: ['-3--10', '-3 to -10', '-3 - -10', '-3, -5, -10', '-3 or -5 to -10'],
                displayAnswer: '-3 to -10'
              }
            ]
          ]
        }
      ],
      tapescript: [
        { speaker: 'Announcer', text: "And now the weather forecast by BBC's Rob McElnee. Rob." },
        { speaker: 'Rob McElnee', text: "Here's the weather forecast for the next twenty-four hours for the whole of England, Wales, and Scotland. Well, in South England and Midlands it'll be mainly cloudy with showers or longer spells of rain, and there will be quite a cold wind coming from the west creating temperatures around 3-5 degrees celsius. I don't think you'll see much of the sun; cloudy all day with showers, I'm afraid." },
        { speaker: 'Rob McElnee', text: 'And in Wales and Northern Ireland, there will be a mixture of sunny spells in the morning and in the afternoon there will be quite a strong northeasterly wind causing the temperature to be lower than yesterday, around 2-4 degrees. You can expect some rain in the evening.' },
        { speaker: 'Rob McElnee', text: "The east coast of England will see the best of today's weather. It will be warmer than yesterday, no winds, and sunshine, so quite warm for the time of the week." },
        { speaker: 'Rob McElnee', text: "In Scotland and Northern Ireland, however, there'll be heavy rain and snow over the highest ground. The temperature will drop to below freezing, -3 or -5 and on the highest spots -10. It will be very cold and very windy everywhere with gales in places and severe gales in parts of the north. Again very cold below freezing and very windy. And that's all from me." }
      ],
      keyVocabulary: [
        {
          questionWord: 'westerly wind',
          audioPhrase: 'quite a cold wind coming from the west',
          note: 'Wind direction "coming from the west" is summarized as "westerly wind".',
          category: 'Synonym'
        },
        {
          questionWord: 'gales',
          audioPhrase: 'very windy everywhere with gales in places and severe gales',
          note: '"Gale" means a very strong wind.',
          category: 'Expression'
        },
        {
          questionWord: '-3 to -10',
          audioPhrase: 'drop to below freezing, -3 or -5 and on the highest spots -10',
          note: 'Watch for negative signs ("minus" / "below freezing") in temperature ranges.',
          category: 'Number'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 5
    // =========================================================================
    {
      id: 'u2-a05',
      unitId: 'unit-2',
      num: '5',
      title: 'Rental Application Form',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a05.mp3',
      duration: '00:01:27',
      recommendedMinutes: 4,
      instructions: 'A man is looking for a new flat. He is talking to an estate agent. Listen carefully and fill in the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'Rental Application Form',
          rows: [
            {
              label: "Caller's full name",
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['Perry Pratley'],
                displayAnswer: 'Perry Pratley'
              }
            },
            {
              label: 'Address',
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                suffix: 'Avenue',
                answers: ['14 Twyford', '14 Twyford Avenue'],
                displayAnswer: '14 Twyford'
              }
            },
            {
              label: 'Telephone No.',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['5638995', '563 8995', '563-8995'],
                displayAnswer: '5638995'
              }
            },
            {
              label: 'Occupation',
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['a bank clerk', 'bank clerk', 'clerk', 'a clerk'],
                displayAnswer: 'a bank clerk'
              }
            },
            {
              label: 'Employer',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['Barclays Bank', 'Barclays Bank in West Ealing', 'Barclays'],
                displayAnswer: 'Barclays Bank'
              }
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'A', text: 'Good morning. May I help you?' },
        { speaker: 'B', text: "Yes. I'm looking for a flat. I'd like one with two bedrooms." },
        { speaker: 'A', text: 'All right. Have a seat, please. Let me ask you a few questions. First of all, may I have your name, please?' },
        { speaker: 'B', text: "My name's Perry Pratley." },
        { speaker: 'A', text: 'How do you spell your last name, Mr. Pratley?' },
        { speaker: 'B', text: "It's P-R-A-T-L-E-Y." },
        { speaker: 'A', text: "P-R-A-T-L-E-Y. First name: Perry. And what's your present address, Mr. Pratley?" },
        { speaker: 'B', text: "It's 14 Twyford Avenue." },
        { speaker: 'A', text: 'How do you spell Twyford?' },
        { speaker: 'B', text: 'T-W-Y-F-O-R-D.' },
        { speaker: 'A', text: "Twyford. That's in West Ealing, isn't it?" },
        { speaker: 'B', text: 'Yes, it is.' },
        { speaker: 'A', text: 'Do you have a phone number?' },
        { speaker: 'B', text: "Yes. It's 5638995." },
        { speaker: 'A', text: '5638995. And could you tell me your occupation, please?' },
        { speaker: 'B', text: "I'm a clerk." },
        { speaker: 'A', text: 'I see. And the name of your employer?' },
        { speaker: 'B', text: 'I work for Barclays Bank in West Ealing.' },
        { speaker: 'A', text: "Barclays Bank, fine. And you're looking for a two bedroom flat." },
        { speaker: 'B', text: "That's right." },
        { speaker: 'A', text: "Could you wait just a minute, please? I'll take a look in our files." }
      ],
      keyVocabulary: [
        {
          questionWord: 'Pratley / Twyford',
          audioPhrase: 'P-R-A-T-L-E-Y / T-W-Y-F-O-R-D',
          note: 'Unfamiliar proper nouns are always spelled out—write down letters immediately as spoken.',
          category: 'Spelling'
        },
        {
          questionWord: '14 Twyford [Avenue]',
          audioPhrase: "It's 14 Twyford Avenue.",
          note: '"Avenue" is already printed after the blank on the form; avoid duplicating it.',
          category: 'Distractor'
        },
        {
          questionWord: 'Occupation',
          audioPhrase: "I'm a clerk. ... I work for Barclays Bank",
          note: 'Combining his job title and employer identifies him as a bank clerk.',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 6
    // =========================================================================
    {
      id: 'u2-a06',
      unitId: 'unit-2',
      num: '6',
      title: 'Room Rental Inquiry',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a06.mp3',
      duration: '00:02:18',
      recommendedMinutes: 5,
      instructions: 'Listen to a conversation between a landlord and a tenant. Imagine you are the tenant. Listen carefully and fill in the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'Room Inquiry Notes',
          rows: [
            {
              label: 'Is the room available?',
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['Yes'],
                displayAnswer: 'Yes'
              }
            },
            {
              label: 'Number of beds in the room',
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['one', '1', 'single', 'a single bed'],
                displayAnswer: 'one'
              }
            },
            {
              label: 'Facilities to be shared with others',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: [
                  'kitchen, toilet and bathroom',
                  'kitchen, toilet, bathroom',
                  'the kitchen, toilet and bathroom'
                ],
                displayAnswer: 'kitchen, toilet and bathroom'
              }
            },
            {
              label: 'Number of people who are sharing the facilities now',
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['four', '4'],
                displayAnswer: 'four'
              }
            },
            {
              label: 'Is there a phone in the house?',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['Yes'],
                displayAnswer: 'Yes'
              }
            },
            {
              label: 'Can the tenants make calls in the house?',
              field: {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: ['No'],
                displayAnswer: 'No'
              }
            },
            {
              label: 'The rent',
              field: {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: ['£200', '200 pounds', '£200 per month', '£200 a month', '200'],
                displayAnswer: '£200'
              }
            },
            {
              label: 'The rent is due',
              field: {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: [
                  'the first day of the month',
                  'first day of the month',
                  'on the first day of the month',
                  '1st of the month'
                ],
                displayAnswer: 'the first day of the month'
              }
            },
            {
              label: "The first month's payment",
              field: {
                id: 'q9',
                num: '9',
                kind: 'text',
                answers: ['£350', '350 pounds', '350', '£200 + £150'],
                displayAnswer: '£350'
              }
            },
            {
              label: 'Telephone number',
              field: {
                id: 'q10',
                num: '10',
                kind: 'text',
                answers: ['4093378', '409 3378', '409-3378'],
                displayAnswer: '4093378'
              }
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Landlord', text: 'Hello. Can I help you?' },
        { speaker: 'Tenant', text: 'Yes. I saw an advert in the local paper for a room to rent. Is it still available?' },
        { speaker: 'Landlord', text: 'Yes, it is. Would you like to see it?' },
        { speaker: 'Tenant', text: 'Thank you.' },
        { speaker: 'Landlord', text: 'Here is the room. As you can see, it is large and has plenty of space. There is a single bed and a settee in the corner. The kitchen, toilet and bathroom are on the first floor.' },
        { speaker: 'Tenant', text: 'I see. Would I share them with anyone else?' },
        { speaker: 'Landlord', text: 'Yes, you would share them with four other people who have rooms here. Is that alright for you?' },
        { speaker: 'Tenant', text: "Yes, that's fine. May I ask you a few questions about the accommodation?" },
        { speaker: 'Landlord', text: 'Certainly. Go ahead.' },
        { speaker: 'Tenant', text: 'Is there a phone in the house I can use?' },
        { speaker: 'Landlord', text: "I am sorry there isn't, but you can receive calls here and you can make calls from the phone box down the road." },
        { speaker: 'Tenant', text: 'I see. Will I have to pay any bills?' },
        { speaker: 'Landlord', text: 'No, your rent covers all the bills.' },
        { speaker: 'Tenant', text: "That's very good. The rent is £200 per month, isn't it? When is it due?" },
        { speaker: 'Landlord', text: 'The rent is due on the first day of the month. Is there anything else you would like to know?' },
        { speaker: 'Tenant', text: "No. I think you've told me all that I need to know. Can I think about the room and call you before 6 pm with my decision?" },
        { speaker: 'Landlord', text: "Certainly, if you decide to take the room you will have to pay £200 plus £150 deposit which is refundable when you leave, providing you haven't damaged anything. If you break anything, though, I can't refund all your deposit." },
        { speaker: 'Tenant', text: 'I understand. Would you please tell me your telephone number?' },
        { speaker: 'Landlord', text: 'Yes. 4093378.' },
        { speaker: 'Tenant', text: '4093378. Thank you very much. I will speak to you later on today.' },
        { speaker: 'Landlord', text: "Fine, but you'd better phone back as soon as you can if you want it because I may rent it out to someone else in an hour or two." }
      ],
      keyVocabulary: [
        {
          questionWord: 'Is there a phone / Can tenants make calls?',
          audioPhrase: "there isn't [one to use], but you can receive calls here and you can make calls from the phone box",
          note: 'Distinguish between having a phone for incoming calls (Yes) and making outgoing calls (No).',
          category: 'Distractor'
        },
        {
          questionWord: "First month's payment (£350)",
          audioPhrase: 'you will have to pay £200 plus £150 deposit',
          note: 'Simple addition required: £200 rent + £150 refundable deposit = £350.',
          category: 'Number'
        },
        {
          questionWord: 'one bed',
          audioPhrase: 'a single bed and a settee in the corner',
          note: 'A settee (sofa) is not a bed—only one bed is in the room.',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 7
    // =========================================================================
    {
      id: 'u2-a07',
      unitId: 'unit-2',
      num: '7',
      title: 'Gatwick Airport Landing Card',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a07.mp3',
      duration: '00:02:03',
      recommendedMinutes: 4,
      instructions: 'You will hear a conversation at the customs in Gatwick Airport. As you listen, fill in the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'Gatwick Airport Disembarkation Card',
          rows: [
            {
              label: 'Surname',
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['Butcher'],
                displayAnswer: 'Butcher'
              }
            },
            {
              label: 'First name',
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['Anthony'],
                displayAnswer: 'Anthony'
              }
            },
            {
              label: 'Sex',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['male', 'M'],
                displayAnswer: 'male'
              }
            },
            {
              label: 'Date of birth',
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: [
                  '14 April, 1966',
                  '14 April 1966',
                  'April 14, 1966',
                  'April 14 1966',
                  '14/4/1966',
                  '14/04/1966'
                ],
                displayAnswer: '14 April, 1966'
              }
            },
            {
              label: 'Nationality',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['Italian'],
                displayAnswer: 'Italian'
              }
            },
            {
              label: 'Occupation',
              field: {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: ['a student', 'student'],
                displayAnswer: 'a student'
              }
            },
            {
              label: 'Reason for travel in the UK',
              field: {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: ['to study English', 'study English', 'studying English'],
                displayAnswer: 'to study English'
              }
            },
            {
              label: 'Address in the UK',
              field: {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: [
                  '35 Halefield Road, Tottenham, London',
                  '35 Halefield Road, Tottenham'
                ],
                displayAnswer: '35 Halefield Road, Tottenham, London'
              }
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Officer', text: 'Next, please. Good morning, Sir. May I have your disembarkation card?' },
        { speaker: 'Student', text: 'What?' },
        { speaker: 'Officer', text: 'Your landing card. Do you have one?' },
        { speaker: 'Student', text: 'No, I have no card.' },
        { speaker: 'Officer', text: "I see. Well, I'm afraid you need one. Here, let me help you. First of all, could I have your surname, please?" },
        { speaker: 'Student', text: 'My name?' },
        { speaker: 'Officer', text: 'Yes, your last name. You know, your family name.' },
        { speaker: 'Student', text: 'Ah, Yes. Anthony Butcher.' },
        { speaker: 'Officer', text: 'I beg your pardon?' },
        { speaker: 'Student', text: 'Anthony Butcher.' },
        { speaker: 'Officer', text: 'Could you spell that for me, please?' },
        { speaker: 'Student', text: 'B-U-T-C-H-E-R, Butcher.' },
        { speaker: 'Officer', text: 'B-U-T-C-H-E-R. And your first name?' },
        { speaker: 'Student', text: 'Anthony.' },
        { speaker: 'Officer', text: "I'm sorry, but I'm afraid you're going to have to spell that one too." },
        { speaker: 'Student', text: 'A-N-T-H-O-N-Y.' },
        { speaker: 'Officer', text: "All right. And what's your occupation, Mr. Butcher? What do you do?" },
        { speaker: 'Student', text: 'My job?' },
        { speaker: 'Officer', text: 'Yes.' },
        { speaker: 'Student', text: "I'm a student. I don't have a job right now." },
        { speaker: 'Officer', text: "And when were you born? Uh, what's your birthday?" },
        { speaker: 'Student', text: '14 April, 1966.' },
        { speaker: 'Officer', text: 'April 14, 1966. And your nationality?' },
        { speaker: 'Student', text: 'Sorry?' },
        { speaker: 'Officer', text: 'What country do you come from?' },
        { speaker: 'Student', text: 'My country?... Italy.' },
        { speaker: 'Officer', text: "So you're an Italian. And what's the reason for your trip? Why have you come to the UK?" },
        { speaker: 'Student', text: 'Why? To study English.' },
        { speaker: 'Officer', text: 'Fine. And where will you be staying?' },
        { speaker: 'Student', text: 'With my brother.' },
        { speaker: 'Officer', text: "All right. What's his address, please?" },
        { speaker: 'Student', text: 'Address?' },
        { speaker: 'Officer', text: "Yes, your brother's address. Where does he live?" },
        { speaker: 'Student', text: '35 Halefield Road, Tottenham, London.' },
        { speaker: 'Officer', text: "35 Halefield Road, Tottenham. OK, that's it. Have a nice stay. Next, please." }
      ],
      keyVocabulary: [
        {
          questionWord: 'Sex (male)',
          audioPhrase: 'Good morning, Sir. ... Mr. Butcher',
          note: 'Not explicitly asked—infer "male" from honorifics "Sir" and "Mr.".',
          category: 'Distractor'
        },
        {
          questionWord: 'Nationality',
          audioPhrase: "Italy. — So you're an Italian.",
          note: 'Use the nationality adjective ("Italian") rather than the country name ("Italy").',
          category: 'Synonym'
        },
        {
          questionWord: 'Occupation before Date of birth',
          audioPhrase: "what's your occupation ... And when were you born?",
          note: 'The officer asks occupation (Q6) before date of birth (Q4) and nationality (Q5).',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 8
    // =========================================================================
    {
      id: 'u2-a08',
      unitId: 'unit-2',
      num: '8',
      title: 'Lost Property Report',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a08.mp3',
      duration: '00:01:42',
      recommendedMinutes: 4,
      instructions: "You're a member of the staff in a lost property office in a department store. A woman comes to your office to report that she has lost something. As you listen, fill in the report form with the information she gives you.",
      blocks: [
        {
          type: 'form',
          formTitle: 'Lost Property Report',
          rows: [
            {
              label: 'Item',
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['handbag', 'a handbag'],
                displayAnswer: 'handbag'
              }
            },
            {
              label: 'Total value',
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['£250', '250 pounds', '250'],
                displayAnswer: '£250'
              }
            },
            {
              label: 'Description',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: [
                  'oval shaped, leather, black and white checked',
                  'oval-shaped, leather, black and white checked',
                  'oval shaped leather black and white checked'
                ],
                displayAnswer: 'oval shaped, leather, black and white checked'
              }
            },
            {
              label: 'Last time noted',
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['2:30 pm', '2:30', '2.30 pm', '2.30', 'about 2:30'],
                displayAnswer: '2:30 pm'
              }
            },
            {
              label: 'Last place noted',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: [
                  'coffee shop, 6th floor',
                  'coffee shop on the sixth floor',
                  'coffee shop on the 6th floor',
                  'the coffee shop on the sixth floor',
                  '6th floor coffee shop'
                ],
                displayAnswer: 'coffee shop, 6th floor'
              }
            },
            {
              label: 'If found, notify: Name',
              field: {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: ['Janet Thomas', 'Mrs. Janet Thomas', 'Mrs. Thomas'],
                displayAnswer: 'Janet Thomas'
              }
            },
            {
              label: 'Address',
              field: {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: ['25 King Street', '25 King St'],
                displayAnswer: '25 King Street'
              }
            },
            {
              label: 'Phone No.',
              field: {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: ['4237689', '423 7689', '423-7689'],
                displayAnswer: '4237689'
              }
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'A', text: 'Excuse me, please. I seem to have lost my handbag.' },
        { speaker: 'B', text: "Oh, I see. Well, I'll have to fill out this lost property report for you. It was a handbag you say?" },
        { speaker: 'A', text: "That's right." },
        { speaker: 'B', text: 'What sort of a handbag?' },
        { speaker: 'A', text: 'Well, it was oval shaped and made of leather.' },
        { speaker: 'B', text: 'I see. And what colour was it?' },
        { speaker: 'A', text: 'It was a black and white checked one.' },
        { speaker: 'B', text: 'And what would it be worth?' },
        { speaker: 'A', text: 'Well, it was quite an expensive one. I bought it last month and I paid fifty pounds for it.' },
        { speaker: 'B', text: 'What was in your bag?' },
        { speaker: 'A', text: 'A purse with two hundred pounds cash, my car keys and my driving licence as well.' },
        { speaker: 'B', text: 'And where did you leave it?' },
        { speaker: 'A', text: "I'm sure I left it in the coffee shop on the sixth floor." },
        { speaker: 'B', text: 'And when was that?' },
        { speaker: 'A', text: 'About 2:30 I think.' },
        { speaker: 'B', text: 'Where did you go when you left the coffee shop?' },
        { speaker: 'A', text: "To the record department. I wanted to buy some magazines there, but I found I'd lost my handbag so I came here." },
        { speaker: 'B', text: "I'm sure it will turn up. Now could you tell me your name?" },
        { speaker: 'A', text: 'Thomas. Janet Thomas.' },
        { speaker: 'B', text: 'And your address, Mrs. Thomas?' },
        { speaker: 'A', text: '25 King Street.' },
        { speaker: 'B', text: 'Your telephone number please?' },
        { speaker: 'A', text: '4237689.' },
        { speaker: 'B', text: 'All right, Mrs. Thomas. We will let you know as soon as we find it.' },
        { speaker: 'A', text: 'Thank you very much.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Total value (£250)',
          audioPhrase: 'paid fifty pounds for it ... A purse with two hundred pounds cash',
          note: 'Add the bag value (£50) plus the cash inside (£200) to get the total value (£250).',
          category: 'Number'
        },
        {
          questionWord: 'Last place noted',
          audioPhrase: 'left it in the coffee shop on the sixth floor ... To the record department',
          note: 'The record department is a distractor—that is where she noticed it was missing, not where she last had it.',
          category: 'Distractor'
        },
        {
          questionWord: 'Description before Total value',
          audioPhrase: 'oval shaped and made of leather ... black and white checked ... fifty pounds',
          note: 'Notice that Q3 (Description) is given before Q2 (Total value), and Q5 (Place) before Q4 (Time).',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 9
    // =========================================================================
    {
      id: 'u2-a09',
      unitId: 'unit-2',
      num: '9',
      title: 'Job Application Interview',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a09.mp3',
      duration: '00:01:55',
      recommendedMinutes: 5,
      instructions: 'You will hear an interview between a young woman who has applied for a position with a company and the personnel officer of the company. As you listen, fill in the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'Applicant Interview Record',
          rows: [
            {
              label: 'Name of applicant',
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['Shirley Sutton'],
                displayAnswer: 'Shirley Sutton'
              }
            },
            {
              label: 'University attended',
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['Leeds University', 'University of Leeds', 'Leeds'],
                displayAnswer: 'Leeds University'
              }
            },
            {
              label: 'Subject',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['English'],
                displayAnswer: 'English'
              }
            },
            {
              label: 'Year of graduation',
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['1990'],
                displayAnswer: '1990'
              }
            },
            {
              label: 'Work experience — Last position',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: [
                  'a secondary school teacher',
                  'secondary school teacher',
                  'teacher',
                  'a teacher'
                ],
                displayAnswer: 'a secondary school teacher'
              }
            },
            {
              label: 'Work experience — Years (last position)',
              field: {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: ['1992-1993', '1992 to 1993', '1992–1993'],
                displayAnswer: '1992-1993'
              }
            },
            {
              label: 'Work experience — Salary',
              field: {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: ['£500 a month', '£500 per month', '£500', '500 pounds a month', '500 a month'],
                displayAnswer: '£500 a month'
              }
            },
            {
              label: 'Work experience — Previous work',
              field: {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: ['sales woman', 'saleswoman', 'shop assistant', 'a shop assistant'],
                displayAnswer: 'sales woman'
              }
            },
            {
              label: 'Work experience — Years (previous work)',
              field: {
                id: 'q9',
                num: '9',
                kind: 'text',
                answers: ['1990-1992', '1990 to 1992', '1990–1992'],
                displayAnswer: '1990-1992'
              }
            },
            {
              label: "New job's salary",
              field: {
                id: 'q10',
                num: '10',
                kind: 'text',
                answers: ['£600 a month', '£600 per month', '£600', '600 pounds a month', '600 a month'],
                displayAnswer: '£600 a month'
              }
            },
            {
              label: 'Benefit of the job',
              field: {
                id: 'q11',
                num: '11',
                kind: 'text',
                answers: [
                  'four hours per week at full pay to attend college courses',
                  'four hours a week at full pay to attend college courses',
                  '4 hours per week at full pay to attend college courses',
                  '4 hours a week at full pay to attend college courses'
                ],
                displayAnswer: 'four hours per week at full pay to attend college courses'
              }
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'A', text: "I wonder if you'd mind telling me your full name please, Miss Sutton." },
        { speaker: 'B', text: 'Shirley Sutton.' },
        { speaker: 'A', text: 'How do you spell Sutton?' },
        { speaker: 'B', text: 'S-U-T-T-O-N.' },
        { speaker: 'A', text: "Thank you. Now let me see. Uhmm, you studied English at college, didn't you?" },
        { speaker: 'B', text: "Yes, that's right. I was at Leeds University." },
        { speaker: 'A', text: 'When was that?' },
        { speaker: 'B', text: 'In 1990.' },
        { speaker: 'A', text: 'So you graduated about 4 years ago.' },
        { speaker: 'B', text: "That's right." },
        { speaker: 'A', text: "And could you tell me what kind of work experience you've had?" },
        { speaker: 'B', text: 'My last position was as a teacher at Smithfield Secondary School in Leeds.' },
        { speaker: 'A', text: 'When was that exactly?' },
        { speaker: 'B', text: 'From 1992 to 1993.' },
        { speaker: 'A', text: 'Uhuh.' },
        { speaker: 'B', text: "Before that I worked for K Mart as a shop assistant. That was from 1990 to 1992. And I've been doing freelance work for the last few months." },
        { speaker: 'A', text: 'Well, Ms. Sutton, your qualifications for the job are excellent. Could you tell me what kind of salary you are expecting?' },
        { speaker: 'B', text: 'Well, in my last job I was making five hundred pounds a month. I understand that this position has a starting salary of around six hundred a month.' },
        { speaker: 'A', text: "That's right." },
        { speaker: 'B', text: 'That would be fine with me.' },
        { speaker: 'A', text: "And is there anything you'd like to ask about the job?" },
        { speaker: 'B', text: "Yes. I'd like to know if the company provides opportunities for further education." },
        { speaker: 'A', text: 'Yes. Our employees are allowed to take up to four hours a week at full pay to attend college courses.' },
        { speaker: 'B', text: "That's very generous." },
        { speaker: 'A', text: "Is there anything you'd like to know?" },
        { speaker: 'B', text: 'No, not at this time.' },
        { speaker: 'A', text: "Well, I've enjoyed meeting and talking with you. We'll call you within the week." },
        { speaker: 'B', text: "Thank you. I appreciate the time you've given me. Bye." },
        { speaker: 'A', text: 'Goodbye.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'sales woman',
          audioPhrase: 'worked for K Mart as a shop assistant',
          note: '"Shop assistant" in British English is equivalent to "sales woman".',
          category: 'Synonym'
        },
        {
          questionWord: 'Salary (Q7 vs Q10)',
          audioPhrase: 'in my last job I was making five hundred pounds ... starting salary of around six hundred',
          note: 'Both salaries are spoken back-to-back near the end—place £500 in Q7 (previous salary) and £600 in Q10 (new job).',
          category: 'Distractor'
        },
        {
          questionWord: 'Benefit of the job',
          audioPhrase: 'opportunities for further education ... up to four hours a week at full pay to attend college courses',
          note: 'Capture both the time allowance (4 hours/week) and the condition (full pay, college courses).',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 10
    // =========================================================================
    {
      id: 'u2-a10',
      unitId: 'unit-2',
      num: '10',
      title: 'Four Telephone Messages',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a10.mp3',
      duration: '00:05:02',
      recommendedMinutes: 7,
      instructions: 'You will hear four telephone messages. As you listen, write down the important information given by the callers.',
      blocks: [
        {
          type: 'form',
          formTitle: 'Message 1',
          rows: [
            {
              label: "Caller's name",
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['Mary Roberts'],
                displayAnswer: 'Mary Roberts'
              }
            },
            {
              label: 'Message for',
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['Bill'],
                displayAnswer: 'Bill'
              }
            },
            {
              label: 'Message',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: [
                  'phone tonight before 10 pm or before 8:30 am tomorrow',
                  'phone tonight before 10:00 or before 8:30 tomorrow morning',
                  'phone me tonight before 10:00 or tomorrow morning before 8:30',
                  'call tonight before 10 pm or before 8:30 am tomorrow'
                ],
                displayAnswer: 'phone tonight before 10 pm or before 8:30 am tomorrow'
              }
            },
            {
              label: 'Ring back',
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['235669', '235 669', '235-669'],
                displayAnswer: '235669'
              }
            }
          ]
        },
        {
          type: 'form',
          formTitle: 'Message 2',
          rows: [
            {
              label: "Receiver's phone No.",
              field: {
                id: 'q5',
                num: '1',
                kind: 'text',
                answers: ['237561', '237 561', '237-561'],
                displayAnswer: '237561'
              }
            },
            {
              label: "Caller's name",
              field: {
                id: 'q6',
                num: '2',
                kind: 'text',
                answers: ['Henry Grey', 'Henry Gray'],
                displayAnswer: 'Henry Grey'
              }
            },
            {
              label: 'Message for',
              field: {
                id: 'q7',
                num: '3',
                kind: 'text',
                answers: ['Tom'],
                displayAnswer: 'Tom'
              }
            },
            {
              label: 'Message',
              field: {
                id: 'q8',
                num: '4',
                kind: 'text',
                answers: [
                  'meeting time changed to 10:30 tomorrow, not 9:30; phone back before 5:30 this afternoon.',
                  'meeting time changed to 10:30 tomorrow, not 9:30; phone back before 5:30 this afternoon',
                  'change meeting to 10:30 tomorrow instead of 9:30; phone back before 5:30 this afternoon',
                  'meeting changed to 10:30 tomorrow, phone back before 5:30'
                ],
                displayAnswer: 'meeting time changed to 10:30 tomorrow, not 9:30; phone back before 5:30 this afternoon.'
              }
            },
            {
              label: 'Phone No.',
              field: {
                id: 'q9',
                num: '5',
                kind: 'text',
                answers: ['488992', '488 992', '488-992'],
                displayAnswer: '488992'
              }
            }
          ]
        },
        {
          type: 'form',
          formTitle: 'Message 3',
          rows: [
            {
              label: "Receiver's phone No.",
              field: {
                id: 'q10',
                num: '1',
                kind: 'text',
                answers: ['345714', '345 714', '345-714'],
                displayAnswer: '345714'
              }
            },
            {
              label: "Caller's name",
              field: {
                id: 'q11',
                num: '2',
                kind: 'text',
                answers: ['Anne Bridge'],
                displayAnswer: 'Anne Bridge'
              }
            },
            {
              label: 'Message for',
              field: {
                id: 'q12',
                num: '3',
                kind: 'text',
                answers: ['Linda'],
                displayAnswer: 'Linda'
              }
            },
            {
              label: 'Message',
              field: {
                id: 'q13',
                num: '4',
                kind: 'text',
                answers: [
                  'Film starts at 8, not 8:30; meeting her at 7:30 in front of the school gate. Please call (her) at lunch time.',
                  'Film starts at 8, not 8:30; meeting her at 7:30 in front of the school gate. Please call at lunch time.',
                  'film at 8:00 instead of 8:30; meet at 7:30 in front of the school gate; call at lunch time',
                  'Film starts at 8, not 8:30; meet at 7:30 in front of school gate; call at lunch time'
                ],
                displayAnswer: 'Film starts at 8, not 8:30; meeting her at 7:30 in front of the school gate. Please call (her) at lunch time.'
              }
            },
            {
              label: 'Phone No.',
              field: {
                id: 'q14',
                num: '5',
                kind: 'text',
                answers: ['4440456', '444 0456', '444-0456'],
                displayAnswer: '4440456'
              }
            }
          ]
        },
        {
          type: 'form',
          formTitle: 'Message 4',
          rows: [
            {
              label: "Receiver's phone No.",
              field: {
                id: 'q15',
                num: '1',
                kind: 'text',
                answers: ['409267', '409 267', '409-267'],
                displayAnswer: '409267'
              }
            },
            {
              label: "Caller's name",
              field: {
                id: 'q16',
                num: '2',
                kind: 'text',
                answers: ['Debbie Harris'],
                displayAnswer: 'Debbie Harris'
              }
            },
            {
              label: 'Message for',
              field: {
                id: 'q17',
                num: '3',
                kind: 'text',
                answers: ['Linda'],
                displayAnswer: 'Linda'
              }
            },
            {
              label: 'Message',
              field: {
                id: 'q18',
                num: '4',
                kind: 'text',
                answers: [
                  'Because of rain tomorrow, have to use the school hall (instead of the playing-ground); come to the school hall at 8:30.',
                  'Because of rain tomorrow, have to use the school hall instead of the playing-ground; come to the school hall at 8:30',
                  'use the school hall instead of the playing-ground because of rain tomorrow; come at 8:30',
                  'use the school hall instead of playground; come at 8:30'
                ],
                displayAnswer: 'Because of rain tomorrow, have to use the school hall (instead of the playing-ground); come to the school hall at 8:30.'
              }
            }
          ]
        }
      ],
      tapescript: [
        { section: 'Message 1', speaker: 'John', text: 'Hello, 562261.' },
        { speaker: 'Mary', text: 'Oh, hallo. Er... could I speak to Bill?' },
        { speaker: 'John', text: "Ah, afraid he's not here at the moment. Could I take a message for him?" },
        { speaker: 'Mary', text: 'Um, yes... er... um yeah, would you ask him to phone me tonight before 10:00, if he gets back before then—I go to bed at 10... yes? Er... or tomorrow morning... er... before I leave for work. I... I leave the house at about 8:30. OK?' },
        { speaker: 'John', text: 'Right, yeah.' },
        { speaker: 'Mary', text: 'My number is 235669.' },
        { speaker: 'John', text: "Right and you, oh... what's your name?" },
        { speaker: 'Mary', text: 'Oh, oh, sorry. Mary... Mary Roberts.' },
        { speaker: 'John', text: 'Mary Roberts.' },
        { speaker: 'Mary', text: 'Right. Thank you. Thank you very much.' },
        { speaker: 'John', text: "Fine. I'll give him the message. Goodbye." },
        { speaker: 'Mary', text: 'Bye.' },
        { section: 'Message 2', speaker: 'Linda', text: 'Hello, 237561.' },
        { speaker: 'Henry', text: 'Oh, Henry Grey here. Can I speak to Tom, please?' },
        { speaker: 'Linda', text: "Ah, I'm afraid Tom's not in. Can I take a message for him?" },
        { speaker: 'Henry', text: "Oh... um... yes... look... look, I've... I've arranged to meet him tomorrow morning in my office." },
        { speaker: 'Linda', text: 'Yeah.' },
        { speaker: 'Henry', text: "At half past nine. Um... look, I can't make it at that... as early as that now. Can you give him a... a... message?" },
        { speaker: 'Linda', text: 'Er... yes.' },
        { speaker: 'Henry', text: 'I want to... want to change the time of the meeting to 10:30 please, instead of 9:30.' },
        { speaker: 'Linda', text: 'Yeah.' },
        { speaker: 'Henry', text: "All right? Now, look, if... if this isn't possible, can you get Tom to phone back at any time this afternoon before 5:30?" },
        { speaker: 'Linda', text: "Yes. What... what's your number?" },
        { speaker: 'Henry', text: 'Er... my number is 488992.' },
        { speaker: 'Linda', text: "488992, 10:30 tomorrow morning in your office. What's your name again?" },
        { speaker: 'Henry', text: 'Henry Grey.' },
        { speaker: 'Linda', text: "Fine. I'll leave him the message." },
        { speaker: 'Henry', text: 'Thanks so much. Bye-bye.' },
        { speaker: 'Linda', text: 'Goodbye.' },
        { section: 'Message 3', speaker: 'John', text: 'Hello, 345714.' },
        { speaker: 'Anne', text: 'Oh... um... is... is Linda there?' },
        { speaker: 'John', text: "Er... no, I'm afraid she's out at the moment." },
        { speaker: 'Anne', text: 'Oh, Lord... um... well, look... um... this is Anne Bridge speaking... um... my...' },
        { speaker: 'John', text: "Oh, hang on. I haven't got a pencil. Hang on just a second... right. Anne Bridge, yeah." },
        { speaker: 'Anne', text: 'Would you please tell Linda that the film will be shown at 8:00 this evening instead of 8:30.' },
        { speaker: 'John', text: 'Yeah.' },
        { speaker: 'Anne', text: "So I think we'd better meet at 7:30 in front of the school gate." },
        { speaker: 'John', text: 'Right, so you are coming to meet her at 7:30 in front of the school gate.' },
        { speaker: 'Anne', text: 'Could you get Linda to call me at lunch time?' },
        { speaker: 'John', text: 'Yeah.' },
        { speaker: 'Anne', text: 'Thanks.' },
        { speaker: 'John', text: "Oh... what's your... what's your number?" },
        { speaker: 'Anne', text: 'Um... 444...' },
        { speaker: 'John', text: 'Yeah.' },
        { speaker: 'Anne', text: '0456.' },
        { speaker: 'John', text: '0456.' },
        { speaker: 'Anne', text: 'Yeah.' },
        { speaker: 'John', text: "Right. I'll give her the message as soon as I see her." },
        { speaker: 'Anne', text: 'Oh, thanks a lot. Sorry to trouble you. Bye.' },
        { speaker: 'John', text: "That's all right. Bye-bye." },
        { section: 'Message 4', speaker: 'John', text: 'Hello, 409267.' },
        { speaker: 'Debbie', text: 'Hello... hallo. Do you think I could speak to Linda?' },
        { speaker: 'John', text: "Er... afraid she's out at the moment. Can I take a message for her?" },
        { speaker: 'Debbie', text: "Ah, now, it's about the arrangements for Sunday." },
        { speaker: 'John', text: 'Yes.' },
        { speaker: 'Debbie', text: "Saturday, no? Um... this is awfully difficult. Now, well, perhaps you could tell her that I've heard the weather forecast this evening. It's going to rain tomorrow, so we have to use the school hall for our stalls in stead of the playing-ground." },
        { speaker: 'John', text: 'Just a minute. Let me get a pencil and write them down. Yes. Use the school hall instead of playing-ground.' },
        { speaker: 'Debbie', text: "Would you please tell her to come earlier tomorrow morning? Let's say at 8:30, yeah, 8:30 at the school hall, so we will have plenty of time to rearrange our stalls. Could you say that? She should be there at 8:30." },
        { speaker: 'John', text: 'Yeah. Who actually are you?' },
        { speaker: 'Debbie', text: 'I... Debbie Harris.' },
        { speaker: 'John', text: 'Yeah. Has she got your number?' },
        { speaker: 'Debbie', text: 'She has. Thank you so much.' },
        { speaker: 'John', text: 'Fine. Do you want to give it to me just in case?' },
        { speaker: 'Debbie', text: "No. It's all right, I think. It's perfectly all right." },
        { speaker: 'John', text: "Fine. I'll give her the message, then. Goodbye." },
        { speaker: 'Debbie', text: 'Goodbye to you.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Time changes ("instead of")',
          audioPhrase: 'change the time of the meeting to 10:30 please, instead of 9:30 / 8:00 ... instead of 8:30',
          note: 'Phone messages frequently revise an earlier scheduled time—capture both the new time and any follow-up action.',
          category: 'Distractor'
        },
        {
          questionWord: 'Split phone numbers',
          audioPhrase: 'Um... 444... — Yeah. — 0456.',
          note: 'Callers often pause mid-number for confirmation; combine both halves (4440456).',
          category: 'Number'
        },
        {
          questionWord: 'Caller identification at the end',
          audioPhrase: "what's your name? — Mary Roberts / Who actually are you? — Debbie Harris",
          note: 'Callers often give their name only after delivering the entire message—keep Q1/Q2 in view.',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 11
    // =========================================================================
    {
      id: 'u2-a11',
      unitId: 'unit-2',
      num: '11',
      title: 'Transportation Survey',
      skillTag: 'Table Completion',
      audio: 'audio/unit-2/u2-a11.mp3',
      duration: '00:02:22',
      recommendedMinutes: 5,
      instructions: 'You are going to hear an interview on transportation. As you listen fill in the form below.',
      blocks: [
        {
          type: 'table',
          tableTitle: 'Student Transportation Survey',
          headers: [
            'Name',
            'How do you get to school?',
            'How far is it from your home to school?',
            'How long does it take you to get to school?',
            'Are you ever late because of transportation problems?',
            'Suggestions for improving the transportation'
          ],
          rows: [
            [
              'Mike',
              'Example: By bus',
              {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['5 miles', 'five miles', 'about 5 miles', 'about five miles'],
                displayAnswer: '5 miles'
              },
              {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: ['15-20 minutes', '15–20 minutes', '15 to 20 minutes', '15 or 20 minutes'],
                displayAnswer: '15-20 minutes'
              },
              {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: ['Yes'],
                displayAnswer: 'Yes'
              },
              {
                id: 'q11',
                num: '11',
                kind: 'text',
                answers: ['Need more buses', 'more buses', 'we need more buses'],
                displayAnswer: 'Need more buses'
              }
            ],
            [
              'Liz',
              {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['By car', 'car', 'drives', 'drive'],
                displayAnswer: 'By car'
              },
              {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['20 miles', 'twenty miles'],
                displayAnswer: '20 miles'
              },
              'It depends.',
              {
                id: 'q9',
                num: '9',
                kind: 'text',
                answers: ['No'],
                displayAnswer: 'No'
              },
              {
                id: 'q12',
                num: '12',
                kind: 'text',
                answers: [
                  '(Need a) better subway system',
                  'Need a better subway system',
                  'better subway system',
                  'a better subway system'
                ],
                displayAnswer: '(Need a) better subway system'
              }
            ],
            [
              'Tom',
              {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['By bike', 'By bicycle', 'bike', 'bicycle'],
                displayAnswer: 'By bike'
              },
              {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['A few blocks', 'few blocks', 'about a few blocks'],
                displayAnswer: 'A few blocks'
              },
              {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: ['15 minutes', 'fifteen minutes', 'about 15 minutes'],
                displayAnswer: '15 minutes'
              },
              {
                id: 'q10',
                num: '10',
                kind: 'text',
                answers: ['No'],
                displayAnswer: 'No'
              },
              '—'
            ]
          ]
        }
      ],
      tapescript: [
        { speaker: 'Interviewer', text: "Excuse me, my name is Kendra Hammer. I'm doing a survey on transportation in the city. Are you college students?" },
        { speaker: 'Mike', text: "Yes, we are. I'm Mike. He is Tom and she is Liz. They are my classmates." },
        { speaker: 'Interviewer', text: "Hi. It's nice to meet you. Can I ask you some questions?" },
        { speaker: 'Mike', text: "Uh... OK, if it's quick." },
        { speaker: 'Interviewer', text: 'Sure. Mike, how do you usually get to work?' },
        { speaker: 'Mike', text: 'By bus.' },
        { speaker: 'Interviewer', text: 'And Liz, how about you?' },
        { speaker: 'Liz', text: 'I drive to school.' },
        { speaker: 'Interviewer', text: 'I see. Do you drive too, Tom?' },
        { speaker: 'Tom', text: 'No. I ride a bicycle to school.' },
        { speaker: 'Interviewer', text: 'How far is your school from your home?' },
        { speaker: 'Tom', text: 'Not very far, only about a few blocks.' },
        { speaker: 'Interviewer', text: 'How long does it usually take you to get to school?' },
        { speaker: 'Tom', text: 'Oh, about fifteen minutes by bike.' },
        { speaker: 'Interviewer', text: 'How far is it from your home, Mike?' },
        { speaker: 'Mike', text: 'About five miles.' },
        { speaker: 'Interviewer', text: 'How many minutes does it take you to get to school?' },
        { speaker: 'Mike', text: 'About 15 minutes or twenty minutes.' },
        { speaker: 'Interviewer', text: 'How about you, Liz? How far is your school from your home?' },
        { speaker: 'Liz', text: 'Twenty miles. But some days it seems like a hundred.' },
        { speaker: 'Interviewer', text: 'How long does it usually take you to get to school?' },
        { speaker: 'Liz', text: 'It depends. In good weather, it takes about one hour. In bad weather, on rainy days like today, ninety minutes.' },
        { speaker: 'Interviewer', text: 'Uh... are you ever late to school because of transportation problems?' },
        { speaker: 'Liz', text: 'Well, no. If there is a car accident, it slows me down a lot, but when it rains, I just leave earlier.' },
        { speaker: 'Interviewer', text: 'How about you, Mike? Are you ever late for school?' },
        { speaker: 'Mike', text: 'Well, yes. Sometimes the bus is late.' },
        { speaker: 'Tom', text: "I'm lucky. I don't have that problem." },
        { speaker: 'Interviewer', text: 'Do you think that transportation is a serious problem in this city?' },
        { speaker: 'Mike', text: 'Yes, it is a problem. We need more buses.' },
        { speaker: 'Liz', text: 'Yes, definitely. We need a better subway system.' },
        { speaker: 'Interviewer', text: "Well, that's all. Thank you very much." },
        { speaker: 'Mike', text: 'You are welcome.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'By car / By bike',
          audioPhrase: 'I drive to school. / I ride a bicycle to school.',
          note: 'Match the parallel grammatical style set by the example ("By bus" -> "By car", "By bike").',
          category: 'Synonym'
        },
        {
          questionWord: '20 miles (not 100)',
          audioPhrase: 'Twenty miles. But some days it seems like a hundred.',
          note: '"A hundred" is a humorous exaggeration/distractor—write the factual distance (20 miles).',
          category: 'Distractor'
        },
        {
          questionWord: 'Speaker rotation',
          audioPhrase: 'Tom -> Mike -> Liz -> Mike -> Tom',
          note: 'The interviewer jumps between the three students in different orders across columns—track names carefully.',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 12
    // =========================================================================
    {
      id: 'u2-a12',
      unitId: 'unit-2',
      num: '12',
      title: 'Air Stewardess Job Inquiry',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a12.mp3',
      duration: '00:02:03',
      recommendedMinutes: 5,
      instructions: 'You will hear a conversation. As you listen, fill in the missing information in the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'Job Inquiry & Interview Schedule',
          rows: [
            {
              label: 'Reason for call',
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: [
                  'job application',
                  'applying for a job',
                  'job advertised in the paper',
                  'advertisement for an air stewardess'
                ],
                displayAnswer: 'job application'
              }
            },
            {
              label: "Personnel manager's name",
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['Mr. Bradshaw', 'Mr Bradshaw', 'Bradshaw'],
                displayAnswer: 'Mr. Bradshaw'
              }
            },
            {
              label: "Caller's name",
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['Penny Jacobs'],
                displayAnswer: 'Penny Jacobs'
              }
            },
            {
              label: "Caller's college",
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: [
                  'University of East Anglia',
                  'The University of East Anglia',
                  'UEA',
                  'UEA, The University of East Anglia'
                ],
                displayAnswer: 'University of East Anglia'
              }
            },
            {
              label: "Caller's subjects in college",
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['Sociology and foreign languages', 'sociology, foreign languages'],
                displayAnswer: 'Sociology and foreign languages'
              }
            },
            {
              label: "Caller's work experience",
              field: {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: [
                  'K Mart (3 months), Jade Travel Agency (6 months)',
                  'K Mart (3 months) and Jade Travel Agency (6 months)',
                  'K Mart for 3 months, Jade Travel Agency for 6 months',
                  'K Mart, Jade Travel Agency'
                ],
                displayAnswer: 'K Mart (3 months), Jade Travel Agency (6 months)'
              }
            },
            {
              label: 'What foreign languages can the caller speak?',
              field: {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: ['French, Italian', 'French and Italian'],
                displayAnswer: 'French, Italian'
              }
            },
            {
              label: 'Interview place',
              field: {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: [
                  '6th floor, ABB Building in Oxford Street',
                  'sixth floor, ABB Building in Oxford Street',
                  'sixth floor of the ABB Building in Oxford Street',
                  '6th floor, ABB Building, Oxford Street'
                ],
                displayAnswer: '6th floor, ABB Building in Oxford Street'
              }
            },
            {
              label: 'Interview time',
              field: {
                id: 'q9',
                num: '9',
                kind: 'text',
                answers: [
                  '9:30 am, Friday',
                  '9:30 am Friday',
                  '9:30 Friday morning',
                  '9:30 on Friday morning',
                  'Friday 9:30 am'
                ],
                displayAnswer: '9:30 am, Friday'
              }
            },
            {
              label: 'Documents caller must take to the interview',
              field: {
                id: 'q10',
                num: '10',
                kind: 'text',
                answers: [
                  'degree and birth certificates',
                  'degree certificate and birth certificate',
                  'degree certificate and her birth certificate'
                ],
                displayAnswer: 'degree and birth certificates'
              }
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Operator', text: 'Good morning. Pan Am.' },
        { speaker: 'Penny', text: "Yes. I'm phoning about the job advertised in this morning's paper." },
        { speaker: 'Operator', text: "Oh, yes. I'll put you through to the personnel manager Mr. Bradshaw. Could I have your name, please?" },
        { speaker: 'Penny', text: "Yes. It's Penny Jacobs." },
        { speaker: 'Operator', text: 'All right, just a second.' },
        { speaker: 'Bradshaw', text: 'Hello, Bradshaw speaking.' },
        { speaker: 'Penny', text: "Er... Mr. Bradshaw. My name is Penny Jacobs. I'm phoning about your advertisement for an air stewardess." },
        { speaker: 'Bradshaw', text: 'Oh, yes. Um... are you a graduate?' },
        { speaker: 'Penny', text: 'Yes. I graduated from college last year.' },
        { speaker: 'Bradshaw', text: 'Which college did you graduate from?' },
        { speaker: 'Penny', text: 'UEA. The University of East Anglia.' },
        { speaker: 'Bradshaw', text: 'I see. And what did you study there?' },
        { speaker: 'Penny', text: 'I did sociology and foreign languages.' },
        { speaker: 'Bradshaw', text: 'Foreign languages? How many languages can you speak?' },
        { speaker: 'Penny', text: 'I can speak French and Italian.' },
        { speaker: 'Bradshaw', text: 'What kind of work experience have you had?' },
        { speaker: 'Penny', text: "Well, I worked at K Mart in West Road for three months, then I began to work for Jade Travel Agency. I've been working for this agency for about six months." },
        { speaker: 'Bradshaw', text: 'I see. And... er... you want to be a stewardess?' },
        { speaker: 'Penny', text: 'Yes, very much. When I was a child I dreamt of being an air stewardess. You see, I really like travelling and meeting people.' },
        { speaker: 'Bradshaw', text: 'OK, Miss Jacobs, well... um. Could you come in for an interview... say 9:30 on Friday morning?' },
        { speaker: 'Penny', text: 'Yes, that would be fine.' },
        { speaker: 'Bradshaw', text: "Good. We're on the sixth floor of the ABB Building in Oxford Street. And could you bring your degree certificate and your birth certificate with you?" },
        { speaker: 'Penny', text: 'Yes, of course.' },
        { speaker: 'Bradshaw', text: 'Good. Miss Jacobs, see you on Friday morning then.' },
        { speaker: 'Penny', text: 'Thank you. Goodbye.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Q7 before Q6',
          audioPhrase: 'French and Italian ... K Mart ... Jade Travel Agency',
          note: 'Foreign languages (Q7) are asked immediately after subjects (Q5), before work experience (Q6).',
          category: 'Distractor'
        },
        {
          questionWord: 'Q9 before Q8',
          audioPhrase: '9:30 on Friday morning ... sixth floor of the ABB Building in Oxford Street',
          note: 'Interview time (Q9) is stated before the interview address (Q8).',
          category: 'Distractor'
        },
        {
          questionWord: 'ABB Building',
          audioPhrase: 'sixth floor of the ABB Building in Oxford Street',
          note: 'Listen carefully to letter acronyms (UEA, ABB) alongside floor numbers and street names.',
          category: 'Spelling'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 13
    // =========================================================================
    {
      id: 'u2-a13',
      unitId: 'unit-2',
      num: '13',
      title: 'Newspaper Interview with Miss Wood',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a13.mp3',
      duration: '00:01:58',
      recommendedMinutes: 5,
      instructions: 'You will hear an interview. As you listen, fill in the form about Miss Wood.',
      blocks: [
        {
          type: 'form',
          formTitle: 'Interview Profile — Miss Wood',
          rows: [
            {
              label: 'Surname',
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['Wood'],
                displayAnswer: 'Wood'
              }
            },
            {
              label: 'First name',
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['Caroline'],
                displayAnswer: 'Caroline'
              }
            },
            {
              label: 'Country',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['England', 'UK', 'Britain'],
                displayAnswer: 'England'
              }
            },
            {
              label: 'Marital status',
              field: {
                id: 'q4',
                num: '4',
                kind: 'choice-pill',
                options: ['Married', 'Single'],
                answers: ['Single'],
                displayAnswer: 'Single'
              }
            },
            {
              label: 'Education',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: [
                  'B. Sc. Mathematics',
                  'B.Sc. Mathematics',
                  'BSc Mathematics',
                  'Mathematics',
                  'degree in Mathematics',
                  'Mathematics degree'
                ],
                displayAnswer: 'B. Sc. Mathematics'
              }
            },
            {
              label: 'Present occupation',
              field: {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: ['air stewardess', 'airline stewardess', 'stewardess'],
                displayAnswer: 'air stewardess'
              }
            },
            {
              label: 'Number of years for the present occupation',
              field: {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: ['over 4 years', 'just over 4 years', 'over four years', 'just over four years', '4 years'],
                displayAnswer: 'over 4 years'
              }
            },
            {
              label: 'How many languages can she speak?',
              field: {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: [
                  '4 (incl. English)',
                  '4',
                  'four',
                  '4 (including English)',
                  'four (including English)',
                  '3',
                  'three'
                ],
                displayAnswer: '4 (incl. English)'
              }
            },
            {
              label: 'Interests',
              field: {
                id: 'q9',
                num: '9',
                kind: 'text',
                answers: [
                  'travel, reading and languages',
                  'travel, reading, languages',
                  'travelling, reading and languages',
                  'travel, meeting people, reading and languages'
                ],
                displayAnswer: 'travel, reading and languages'
              }
            },
            {
              label: 'Previous employment',
              field: {
                id: 'q10',
                num: '10',
                kind: 'text',
                answers: ['none', 'no', 'never had any other job'],
                displayAnswer: 'none'
              }
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'A', text: "I'm from the local newspaper. May I ask you some questions?" },
        { speaker: 'B', text: 'Yes, of course.' },
        { speaker: 'A', text: "What's your name?" },
        { speaker: 'B', text: "I'm Caroline Wood from England." },
        { speaker: 'A', text: 'How long have you been an airline stewardess, Miss Wood?' },
        { speaker: 'B', text: 'Just over four years.' },
        { speaker: 'A', text: "And you've never had any other job?" },
        { speaker: 'B', text: "No. I've worked as a stewardess for Singapore Airlines ever since I left university." },
        { speaker: 'A', text: 'University? What subject did you do?' },
        { speaker: 'B', text: 'Mathematics.' },
        { speaker: 'A', text: "You didn't finish your degree then?" },
        { speaker: 'B', text: 'Oh, I got a degree all right, and quite a good one too.' },
        { speaker: 'A', text: 'But then,... why?' },
        { speaker: 'B', text: "People are always asking me that question. The answer's quite simple. I'm doing what I want to do." },
        { speaker: 'A', text: "Yes, but you don't make any use of your education that way." },
        { speaker: 'B', text: "Well, most people who have degrees don't either, except to make money or to get on in the world. Well, I don't especially want to get on. I like to travel and love meeting people. In my work as a stewardess I meet all kinds of people and travel from one country to another. I really enjoy this work. Besides, I make money too, enough to live on." },
        { speaker: 'A', text: "But in effect, you've thrown away a very expensive education." },
        { speaker: 'B', text: 'Do you think so?' },
        { speaker: 'A', text: 'Hm.' },
        { speaker: 'B', text: 'Actually I make very good use of it.' },
        { speaker: 'A', text: 'Hm.' },
        { speaker: 'B', text: "You see. When I finish work I don't take any problems home with me. I have time to read and I have time to learn foreign languages and then to practise them." },
        { speaker: 'A', text: 'How many languages can you speak?' },
        { speaker: 'B', text: 'I can speak Spanish, French and a little Chinese.' },
        { speaker: 'A', text: 'Chinese?' },
        { speaker: 'B', text: 'Yes. My boyfriend is Chinese and lives in Singapore. I lived there for one year with my father. He was an engineer.' },
        { speaker: 'A', text: 'I see. Well, thank you for your time, Miss Wood.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Marital status (Single)',
          audioPhrase: 'Miss Wood ... My boyfriend is Chinese',
          note: 'Both "Miss Wood" and "my boyfriend" confirm she is single.',
          category: 'Distractor'
        },
        {
          questionWord: '4 (incl. English)',
          audioPhrase: 'from England ... I can speak Spanish, French and a little Chinese.',
          note: 'Remember to count her native language (English) alongside the three foreign languages she lists.',
          category: 'Number'
        },
        {
          questionWord: 'Previous employment (none)',
          audioPhrase: "you've never had any other job? — No.",
          note: 'Q10 is answered early in the interview, right before her university subject (Q5).',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 14
    // =========================================================================
    {
      id: 'u2-a14',
      unitId: 'unit-2',
      num: '14',
      title: 'Overseas Bank Transfer',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a14.mp3',
      duration: '00:02:24',
      recommendedMinutes: 5,
      instructions: 'You will hear a dialogue between a bank officer and a customer. As you listen, fill in the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'International Money Transfer Form',
          rows: [
            {
              label: 'City to which money is to be transferred',
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['New York'],
                displayAnswer: 'New York'
              }
            },
            {
              label: 'Name of the bank',
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['Great Western Bank'],
                displayAnswer: 'Great Western Bank'
              }
            },
            {
              label: 'Recipient of the money',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['Ellen Robbins', 'Mrs. Ellen Robbins', 'Mrs Ellen Robbins'],
                displayAnswer: 'Ellen Robbins'
              }
            },
            {
              label: "Recipient's address",
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['3021 Sagebrush Drive', '3021 Sagebrush Drive, New York'],
                displayAnswer: '3021 Sagebrush Drive'
              }
            },
            {
              label: 'Account number',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['VO233779', 'V0233779'],
                displayAnswer: 'V0233779'
              }
            },
            {
              label: 'Amount of money to be transferred',
              field: {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: ['£300', '300 pounds', '300', 'three hundred pounds'],
                displayAnswer: '£300'
              }
            },
            {
              label: 'That amount in American dollars',
              field: {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: ['$450', 'US$450', '450 dollars', '450 American dollars', '450'],
                displayAnswer: '$450'
              }
            },
            {
              label: 'Sender of the money',
              field: {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: ['Elton John'],
                displayAnswer: 'Elton John'
              }
            },
            {
              label: "Sender's address",
              field: {
                id: 'q9',
                num: '9',
                kind: 'text',
                answers: ['8 Grange Park, Ealing Broadway'],
                displayAnswer: '8 Grange Park, Ealing Broadway'
              }
            },
            {
              label: 'Fastest method of sending money overseas',
              field: {
                id: 'q10',
                num: '10',
                kind: 'text',
                answers: ['Telegraphic transfer', 'telegraph'],
                displayAnswer: 'Telegraphic transfer'
              }
            },
            {
              label: 'Method chosen by customer',
              field: {
                id: 'q11',
                num: '11',
                kind: 'text',
                answers: ['Telegraphic transfer', 'telegraph'],
                displayAnswer: 'Telegraphic transfer'
              }
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Clerk', text: 'Can I help you?' },
        { speaker: 'Customer', text: "Yes. I'd like to transfer some money to a bank account in New York." },
        { speaker: 'Clerk', text: 'Er... um, do you have all the details?' },
        { speaker: 'Customer', text: 'Yes.' },
        { speaker: 'Clerk', text: 'OK. We can fix that up for you right now. Do you have the name of the bank?' },
        { speaker: 'Customer', text: "Yes. It's Great Western Bank in New York." },
        { speaker: 'Clerk', text: 'And who is the money to go to?' },
        { speaker: 'Customer', text: 'Mrs. Ellen Robbins.' },
        { speaker: 'Clerk', text: 'Mm... Right. And her address?' },
        { speaker: 'Customer', text: '3021 Sagebrush Drive in New York.' },
        { speaker: 'Clerk', text: 'Sorry, could you say that again please?' },
        { speaker: 'Customer', text: '3021 Sagebrush Drive, S-A-G-E-B-R-U-S-H Drive, New York.' },
        { speaker: 'Clerk', text: 'Thank you. And her name is Robbins?' },
        { speaker: 'Customer', text: "Yes, that's right." },
        { speaker: 'Clerk', text: 'Good. And the money is to be forwarded to her account at Great Western Bank?' },
        { speaker: 'Customer', text: 'Yes. Her account number is V0233779.' },
        { speaker: 'Clerk', text: 'V0233779. Right. And the amount?' },
        { speaker: 'Customer', text: 'Three hundred pounds.' },
        { speaker: 'Clerk', text: "Three hundred pounds. Mm. OK. Now let's see, the exchange rate today is... er... ah yes. 1.5 dollars to the pound. So three hundred pounds comes to four hundred fifty American dollars. And your name?" },
        { speaker: 'Customer', text: 'Elton John.' },
        { speaker: 'Clerk', text: 'Elton John.' },
        { speaker: 'Customer', text: 'Right.' },
        { speaker: 'Clerk', text: 'Mm... and your address?' },
        { speaker: 'Customer', text: '8 Grange Park, Ealing Broadway.' },
        { speaker: 'Clerk', text: "8 Grange Park, Ealing Broadway. Right. Well, now, there's a transfer fee. It's three pounds for a payment order and six pounds if we telegraph it through." },
        { speaker: 'Customer', text: "What's the difference?" },
        { speaker: 'Clerk', text: 'Well, with a telegraphic transfer it will get there in 3 days. The other way will take about two weeks.' },
        { speaker: 'Customer', text: "Oh, it's fairly urgent, so I think we'd better telegraph it." },
        { speaker: 'Clerk', text: "All right. Well, I'll hand this on to the teller and she'll call out your name in a few minutes." },
        { speaker: 'Customer', text: 'Thank you.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Sagebrush Drive',
          audioPhrase: 'S-A-G-E-B-R-U-S-H Drive',
          note: 'Listen closely for the letter-by-letter spelling when the clerk asks for repetition.',
          category: 'Spelling'
        },
        {
          questionWord: 'V0233779',
          audioPhrase: 'Her account number is V0233779.',
          note: 'Alphanumeric bank codes combine letters and repeated digits ("double three, double seven").',
          category: 'Number'
        },
        {
          questionWord: 'Telegraphic transfer',
          audioPhrase: 'three pounds for a payment order and six pounds if we telegraph it through ... 3 days',
          note: 'Payment order (two weeks) is a distractor; the urgent 3-day telegraphic transfer is chosen.',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 15
    // =========================================================================
    {
      id: 'u2-a15',
      unitId: 'unit-2',
      num: '15',
      title: 'Opening a Barclays Student Account',
      skillTag: 'Tick or Correct',
      audio: 'audio/unit-2/u2-a15.mp3',
      duration: '00:02:14',
      recommendedMinutes: 5,
      instructions: 'You are going to listen to a conversation between a student and a clerk at Barclays Bank. Listen carefully and tick (✓) if the information is correct, or write in the changes.',
      blocks: [
        {
          type: 'instructions',
          heading: 'Examples',
          text: 'Tick (✓) if the statement matches the audio, or write the corrected word/phrase.',
          example: {
            prompt: 'The student wants to open a bank account. -> ✓  |  He is going to London University in August.',
            answer: 'October'
          }
        },
        {
          type: 'questions',
          heading: 'Questions 1–12',
          instruction: 'Tick (✓) if the information is correct, or write in the changes.',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'tick-or-change',
              prompt: 'The grant is paid by the British Council.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'tick-or-change',
              prompt: 'A student account offers a cheque book',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 'q3',
              num: '3',
              kind: 'tick-or-change',
              prompt: 'and an account book.',
              answers: ['a connect card', 'connect card'],
              displayAnswer: 'a connect card'
            },
            {
              id: 'q4',
              num: '4',
              kind: 'tick-or-change',
              prompt: 'The card can be used 24 hours a day in the bank machine.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 'q5',
              num: '5',
              kind: 'tick-or-change',
              prompt: 'It also can be used for a cheque book.',
              answers: ['a cheque guarantee card', 'cheque guarantee card'],
              displayAnswer: 'a cheque guarantee card'
            },
            {
              id: 'q6',
              num: '6',
              kind: 'tick-or-change',
              prompt: 'Up to £500, interest is 6%.',
              answers: ['4%', 'four percent', '4 percent'],
              displayAnswer: '4%'
            },
            {
              id: 'q7',
              num: '7',
              kind: 'tick-or-change',
              prompt: 'A student account offers a £150 overdraft.',
              answers: ['£250', '250', '250 pounds', 'two hundred fifty'],
              displayAnswer: '£250'
            },
            {
              id: 'q8',
              num: '8',
              kind: 'tick-or-change',
              prompt: 'You need: a letter from some authority',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 'q9',
              num: '9',
              kind: 'tick-or-change',
              prompt: 'You need: a library card',
              answers: ['passport', 'a passport', 'your passport'],
              displayAnswer: 'passport'
            },
            {
              id: 'q10',
              num: '10',
              kind: 'tick-or-change',
              prompt: 'You need: simple forms about your course',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 'q11',
              num: '11',
              kind: 'tick-or-change',
              prompt: 'You need: your previous work employment',
              answers: [
                'duration of your stay',
                'the duration of your stay',
                'duration of your stay in the UK'
              ],
              displayAnswer: 'duration of your stay'
            },
            {
              id: 'q12',
              num: '12',
              kind: 'tick-or-change',
              prompt: 'You need: your address and signature',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Tom', text: "Hello. I'd like to open a bank account." },
        { speaker: 'Clerk', text: 'What type of account do you want?' },
        { speaker: 'Tom', text: "Well, I'm going to London University in October and I need somewhere to deposit my grant." },
        { speaker: 'Clerk', text: 'Well, who pays your grant?' },
        { speaker: 'Tom', text: 'The British Council.' },
        { speaker: 'Clerk', text: 'You could open a student account with us.' },
        { speaker: 'Tom', text: 'What does it offer?' },
        { speaker: 'Clerk', text: "Oh, normally, you'd receive a cheque book which saves you having to carry a lot of cash around. You would also get a connect card which you can use twenty-four hours a day in our machine at any branches and in the machines of Lloyds, Bank of Scotland and the Royal Bank of Scotland. You can obtain up to two hundred per day and night by using your connect card. The connect card can also be used for a cheque guarantee card." },
        { speaker: 'Tom', text: 'Sorry, what is that?' },
        { speaker: 'Clerk', text: "A cheque guarantee card enables you to cash up to fifty pounds without prior arrangement at most banks in the UK. And you'll need it to pay shops, garages, hotels, etc. because it guarantees that your cheque will be honoured." },
        { speaker: 'Tom', text: 'I see. Will I get interest on the money in my student account?' },
        { speaker: 'Clerk', text: 'Yes, you will get a small amount of interest, i.e., up to five hundred, interest is four percent. Five hundred and more, the interest goes up to six percent.' },
        { speaker: 'Tom', text: 'What other advantages do student accounts have?' },
        { speaker: 'Clerk', text: 'Well, we offer a two-hundred-fifty overdraft limit at our lower rate of interest.' },
        { speaker: 'Tom', text: 'Can I open a student account then? What do I need?' },
        { speaker: 'Clerk', text: 'You need a letter to prove that you are getting a grant from some authority and identification such as your passport. Then, you need to fill in some simple forms about your course and the duration of your stay in the UK, your address and your signature.' },
        { speaker: 'Tom', text: 'OK, I will bring them in later. Thank you for your time.' },
        { speaker: 'Clerk', text: 'You are welcome. Goodbye.' }
      ],
      keyVocabulary: [
        {
          questionWord: '4% vs 6%',
          audioPhrase: 'up to five hundred, interest is four percent. Five hundred and more, the interest goes up to six percent.',
          note: 'Both rates are mentioned—6% applies only to £500 and above, not "up to £500".',
          category: 'Distractor'
        },
        {
          questionWord: 'a connect card / cheque guarantee card',
          audioPhrase: 'receive a cheque book ... also get a connect card ... used for a cheque guarantee card',
          note: 'Compare every noun phrase carefully against the printed statement.',
          category: 'Expression'
        },
        {
          questionWord: '£250 overdraft',
          audioPhrase: 'we offer a two-hundred-fifty overdraft limit',
          note: 'Spoken numbers like £150 vs £250 are classic IELTS correction traps.',
          category: 'Number'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 16
    // =========================================================================
    {
      id: 'u2-a16',
      unitId: 'unit-2',
      num: '16',
      title: "Jane's Relatives",
      skillTag: 'Tick or Correct',
      audio: 'audio/unit-2/u2-a16.mp3',
      duration: '00:02:03',
      recommendedMinutes: 4,
      instructions: 'Listen to Jane on the tape talking about her relatives. Tick (✓) if the information is correct, or write in the necessary changes.',
      blocks: [
        {
          type: 'instructions',
          heading: 'Examples',
          text: 'Tick (✓) if the information is correct, or write in the necessary changes.',
          example: {
            prompt: "Aunt Elme is my father's sister. -> mother's  |  She has got 2 grown-up children.",
            answer: '✓'
          }
        },
        {
          type: 'questions',
          heading: 'Questions 1–9',
          instruction: 'Tick (✓) if the information is correct, or write in the necessary changes.',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'tick-or-change',
              prompt: 'She is a housewife.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'tick-or-change',
              prompt: 'Louise is a housewife.',
              answers: ['a music teacher', 'music teacher'],
              displayAnswer: 'a music teacher'
            },
            {
              id: 'q3',
              num: '3',
              kind: 'tick-or-change',
              prompt: 'She is divorced.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 'q4',
              num: '4',
              kind: 'tick-or-change',
              prompt: 'Uncle Tom is a bank manager.',
              answers: ['a freelance designer', 'freelance designer'],
              displayAnswer: 'a freelance designer'
            },
            {
              id: 'q5',
              num: '5',
              kind: 'tick-or-change',
              prompt: 'Lewis lives in Paris.',
              answers: ['London', 'in London'],
              displayAnswer: 'London'
            },
            {
              id: 'q6',
              num: '6',
              kind: 'tick-or-change',
              prompt: "Roger is Jane's uncle.",
              answers: ['cousin', 'her cousin', "Jane's cousin"],
              displayAnswer: 'cousin'
            },
            {
              id: 'q7',
              num: '7',
              kind: 'tick-or-change',
              prompt: 'He is a sales manager.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 'q8',
              num: '8',
              kind: 'tick-or-change',
              prompt: 'Mark studies in Oxford University.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 'q9',
              num: '9',
              kind: 'tick-or-change',
              prompt: 'He is talking to his sister.',
              answers: ['girlfriend', 'his girlfriend'],
              displayAnswer: 'girlfriend'
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Jane', text: 'Look at this picture. This is a party my sister had two years ago for her wedding I think it was.' },
        { speaker: 'John', text: "Who's that? I mean the woman on the very left?" },
        { speaker: 'Jane', text: "Oh, that's Aunt Elme. She's my mother's sister. She got married very young and has two grown-up children, now who have all left home. She's great fun and she and I get on really well. She says she's old-fashioned and doesn't know anything about the world 'cause she's always been a housewife, but in fact she is really very broadminded about most things. The lady she's talking to is my aunt, Louise, but on my father's side. She is a music teacher in London University. She married someone really odd but it didn't work out and they ended up in the divorce courts after two years." },
        { speaker: 'John', text: "And who's that man?" },
        { speaker: 'Jane', text: 'The one with his back to the camera?' },
        { speaker: 'John', text: 'Yes, in the middle of the two other men.' },
        { speaker: 'Jane', text: "Oh, that's my uncle, Tom. He is humorous. He's a freelance designer and works in Paris. We see him at Christmas time every year. I like him very much. The man he is talking to is his friend, Lewis. They used to work together. Now he lives in London. Now, let's see.... Who else is there? The man in the middle of the group on the right is my cousin, Roger. He's a sales manager and he's really pompous and full of himself. Thank goodness he lives up in Scotland. And do you see that chap with the long hair and the beard over to the right? He's wearing glasses." },
        { speaker: 'John', text: 'Oh, yes.' },
        { speaker: 'Jane', text: "Well, he's another cousin, Mark. He's a student in Oxford University. He is one of the clever ones in the family. He is talking to his girlfriend. I can't remember her name." }
      ],
      keyVocabulary: [
        {
          questionWord: 'She is divorced (✓)',
          audioPhrase: 'they ended up in the divorce courts after two years',
          note: 'Paraphrase recognition: "ended up in the divorce courts" confirms she is divorced.',
          category: 'Synonym'
        },
        {
          questionWord: 'Lewis lives in London (not Paris)',
          audioPhrase: 'Tom ... works in Paris. ... his friend, Lewis. ... Now he lives in London.',
          note: 'Paris belongs to Uncle Tom, not Lewis—watch for cross-person distractors.',
          category: 'Distractor'
        },
        {
          questionWord: 'Mark studies in Oxford University (✓)',
          audioPhrase: "He's a student in Oxford University.",
          note: '"is a student in" paraphrases "studies in".',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 17
    // =========================================================================
    {
      id: 'u2-a17',
      unitId: 'unit-2',
      num: '17',
      title: "Julia's Room Rental Call",
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a17.mp3',
      duration: '00:02:37',
      recommendedMinutes: 5,
      instructions: 'Julia is a student at university. She is looking for a room to rent. She has seen an advertisement and has decided to phone the landlord. As you listen, fill in the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'Accommodation Enquiry Form',
          rows: [
            {
              label: "Caller's name",
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['Julia Smith'],
                displayAnswer: 'Julia Smith'
              }
            },
            {
              label: 'Address of accommodation',
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['46 West Avenue, Acton', '46 West Avenue, Acton, opposite the post office'],
                displayAnswer: '46 West Avenue, Acton'
              }
            },
            {
              label: 'Telephone No.',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['6593427', '659 3427', '659-3427'],
                displayAnswer: '6593427'
              }
            },
            {
              label: 'The rent',
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['£50 per week', '£50 a week', '£50/week', '50 pounds per week', '£50'],
                displayAnswer: '£50 per week'
              }
            },
            {
              label: 'Type of room available',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['single', 'a single room', 'single room'],
                displayAnswer: 'single'
              }
            },
            {
              label: 'Rooms shared',
              field: {
                id: 'q6',
                num: '6',
                kind: 'mcq-multi',
                prompt: 'Select all rooms shared with others:',
                options: [
                  { value: 'A', label: 'A. living room' },
                  { value: 'B', label: 'B. bathroom' },
                  { value: 'C', label: 'C. kitchen' },
                  { value: 'D', label: 'D. bedroom' }
                ],
                answers: ['B', 'C'],
                displayAnswer: 'B, C'
              }
            },
            {
              label: 'Deposit',
              field: {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: [
                  "one month's rent in advance",
                  "one month's deposit",
                  'one-month deposit, payable in advance',
                  'one month deposit',
                  "one month's rent"
                ],
                displayAnswer: "one month's rent in advance"
              }
            },
            {
              label: 'House rules',
              field: {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: [
                  'deposit for front door key; Guests must leave by 11 pm.',
                  'deposit for front door key; guests must leave by 11 pm',
                  'deposit for front door key; guests should be out by 11 pm',
                  "deposit for front door key, guests out by 11 o'clock"
                ],
                displayAnswer: 'deposit for front door key; Guests must leave by 11 pm.'
              }
            },
            {
              label: 'Is it close to public transportation?',
              field: {
                id: 'q9',
                num: '9',
                kind: 'text',
                answers: ['yes', 'Yes'],
                displayAnswer: 'yes'
              }
            },
            {
              label: 'Appointment time',
              field: {
                id: 'q10',
                num: '10',
                kind: 'text',
                answers: [
                  '4:30 pm tomorrow',
                  '4:30 tomorrow afternoon',
                  '4:30 pm tomorrow afternoon',
                  'tomorrow at 4:30 pm',
                  '4:30 tomorrow'
                ],
                displayAnswer: '4:30 pm tomorrow'
              }
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Landlord', text: 'Hello. 6593427.' },
        { speaker: 'Julia', text: 'Hello. I saw your advertisement on the college accommodation board for a room.' },
        { speaker: 'Landlord', text: "Oh, oh, yeah. That's right." },
        { speaker: 'Julia', text: 'I wonder if you could give me some more information?' },
        { speaker: 'Landlord', text: 'Yeah. Well, well, what would you like to know?' },
        { speaker: 'Julia', text: "Well, I was wondering... er... what's the rent?" },
        { speaker: 'Landlord', text: 'Fifty pounds per week.' },
        { speaker: 'Julia', text: 'And what does that include?' },
        { speaker: 'Landlord', text: "The room, obviously. It's your own room—a single one—so you don't have to share. But you share the bathroom and you can use the kitchen, but there are no meals included." },
        { speaker: 'Julia', text: 'Right. Uhm... and what about heating and cooking arrangements?' },
        { speaker: 'Landlord', text: "No, no, you don't have to pay for that. There's central heating in all the rooms, so there's nothing extra to pay there. The cooker is electric." },
        { speaker: 'Julia', text: 'Oh, lovely. And do you want the rent weekly? Is there a deposit?' },
        { speaker: 'Landlord', text: "You have to pay weekly. And there's a one-month deposit, payable in advance." },
        { speaker: 'Julia', text: "Right, that sounds fair enough. Are there any particular house rules, you know, that I've got to keep to?" },
        { speaker: 'Landlord', text: 'What do you mean?' },
        { speaker: 'Julia', text: 'Well, like what about guests and hours?' },
        { speaker: 'Landlord', text: "Oh, yes. Well, you can come and go as you want, of course, but you must pay a deposit for the front door key. That's separate from the other deposit, I'm afraid." },
        { speaker: 'Julia', text: 'I see.' },
        { speaker: 'Landlord', text: "As for guests, they should be out by eleven o'clock. We don't like to say that, but we've had a bit too much trouble, so we have to." },
        { speaker: 'Julia', text: 'Right. Is it quite near public transport?' },
        { speaker: 'Landlord', text: 'Oh, yes. Five minutes to the tube station, and the bus stop is just round the corner with buses into town every ten minutes or so.' },
        { speaker: 'Julia', text: 'Lovely. It sounds just the thing. Do you think I could come and have a look at it tomorrow afternoon?' },
        { speaker: 'Landlord', text: "Yes, of course. I'll give you the address. Now it's 46 West Avenue, Acton, just opposite the post office." },
        { speaker: 'Julia', text: 'West Avenue, yes, I know it. If I come about 4:30, is that all right?' },
        { speaker: 'Landlord', text: "That's fine. By the way, your name is...?" },
        { speaker: 'Julia', text: 'Julia Smith.' },
        { speaker: 'Landlord', text: "Right, Julia, I'll see you at 4:30 tomorrow afternoon then. Goodbye." },
        { speaker: 'Julia', text: 'Bye-bye.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Caller name & address at the end',
          audioPhrase: '46 West Avenue, Acton ... Julia Smith',
          note: 'Q1 (Caller name) and Q2 (Address) appear at the very end of the call, whereas Q3 (Phone No.) is the first line!',
          category: 'Distractor'
        },
        {
          questionWord: 'Two separate deposits',
          audioPhrase: 'a one-month deposit, payable in advance ... deposit for the front door key',
          note: 'Note the main rent deposit (Q7) separately from the key deposit under house rules (Q8).',
          category: 'Distractor'
        },
        {
          questionWord: 'Rooms shared (B, C)',
          audioPhrase: 'you share the bathroom and you can use the kitchen',
          note: 'Her bedroom is a single room (not shared), so only bathroom (B) and kitchen (C) are shared.',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 18
    // =========================================================================
    {
      id: 'u2-a18',
      unitId: 'unit-2',
      num: '18',
      title: 'Accident Report Form',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a18.mp3',
      duration: '00:02:11',
      recommendedMinutes: 5,
      instructions: 'You will hear a conversation. As you listen, fill in an accident report form with the information you hear.',
      blocks: [
        {
          type: 'form',
          formTitle: 'ACCIDENT REPORT FORM',
          rows: [
            {
              label: 'Name of casualty & Sex',
              fields: [
                {
                  id: 'q1',
                  num: '1',
                  kind: 'text',
                  prefix: 'Name:',
                  answers: ['Susan Thomas'],
                  displayAnswer: 'Susan Thomas'
                },
                {
                  id: 'q2',
                  num: '2',
                  kind: 'choice-pill',
                  prefix: 'Sex:',
                  options: ['M', 'F'],
                  answers: ['F'],
                  displayAnswer: 'F'
                }
              ]
            },
            {
              label: 'Age',
              value: '— (not stated)'
            },
            {
              label: 'Address',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['37 Merton Road, Harrow'],
                displayAnswer: '37 Merton Road, Harrow'
              }
            },
            {
              label: 'Occupation',
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['housewife', 'a housewife'],
                displayAnswer: 'housewife'
              }
            },
            {
              label: 'Details of accident',
              fields: [
                {
                  id: 'q5',
                  num: '5',
                  kind: 'text',
                  prefix: 'Date:',
                  answers: ['2nd March', '2 March', 'March 2', 'March 2nd', '2nd of March'],
                  displayAnswer: '2nd March'
                },
                {
                  id: 'q6',
                  num: '6',
                  kind: 'text',
                  prefix: 'Time:',
                  answers: ['8:50', '8.50', '8:50 am', '8:50 a.m.'],
                  displayAnswer: '8:50'
                }
              ]
            },
            {
              label: 'Category of accident',
              field: {
                id: 'q7',
                num: '7',
                kind: 'choice-pill',
                options: ['Road', 'Domestic', 'Sporting', 'Other'],
                answers: ['Road'],
                displayAnswer: 'Road'
              }
            },
            {
              label: 'Injuries sustained',
              field: {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: [
                  'cuts, bruises, shock',
                  'cuts, bruises and shock',
                  'cuts, bruises, and shock'
                ],
                displayAnswer: 'cuts, bruises, shock'
              }
            },
            {
              label: "Witness's name",
              field: {
                id: 'q9',
                num: '9',
                kind: 'text',
                answers: ['Julia Smith'],
                displayAnswer: 'Julia Smith'
              }
            },
            {
              label: "Witness's address",
              field: {
                id: 'q10',
                num: '10',
                kind: 'text',
                answers: ['32 Westminster Road, Watford'],
                displayAnswer: '32 Westminster Road, Watford'
              }
            },
            {
              label: 'Action',
              field: {
                id: 'q11',
                num: '11',
                kind: 'mcq-multi',
                prompt: 'Select all actions taken:',
                options: [
                  { value: 'Police notified', label: 'Police notified' },
                  { value: 'Family notified', label: 'Family notified' },
                  { value: 'Employer notified', label: 'Employer notified' }
                ],
                answers: ['Police notified', 'Family notified'],
                displayAnswer: 'Police notified, Family notified'
              }
            },
            {
              label: 'Ward',
              field: {
                id: 'q12',
                num: '12',
                kind: 'text',
                answers: ['Windsor', 'Windsor Ward'],
                displayAnswer: 'Windsor'
              }
            },
            {
              label: 'Casualty officer',
              value: '— (not stated)'
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'A', text: "Good morning, nurse. You're early." },
        { speaker: 'B', text: "Really? I don't think so—it's just gone nine." },
        { speaker: 'A', text: 'Oh—so it has.' },
        { speaker: 'B', text: "There's been an accident, then." },
        { speaker: 'A', text: 'Yes. Ten minutes ago. A young woman saw it and telephoned us.' },
        { speaker: 'B', text: "OK. We'd better get this form filled out. Did you get her name?" },
        { speaker: 'A', text: "Yes. It's Julia Smith." },
        { speaker: 'B', text: "And what's her address?" },
        { speaker: 'A', text: '32 Westminster Road, Watford.' },
        { speaker: 'B', text: 'Now let\'s turn to the lady who had the accident. Is the injury bad?' },
        { speaker: 'A', text: "No, I don't think so. Cuts, bruises, and shock." },
        { speaker: 'B', text: 'Oh, not too serious at all.' },
        { speaker: 'A', text: "No, she shouldn't be in for long." },
        { speaker: 'B', text: 'Who is she?' },
        { speaker: 'A', text: 'A housewife.' },
        { speaker: 'B', text: "What's her name?" },
        { speaker: 'A', text: 'Susan Thomas.' },
        { speaker: 'B', text: 'Thomas, OK. Where does she live?' },
        { speaker: 'A', text: '37 Merton Road, Harrow.' },
        { speaker: 'B', text: '37 Merton Road, Harrow. OK, what happened?' },
        { speaker: 'A', text: 'A boy ran in front of her car. She swerved to miss him and the car hit the kerb, and the lady hit the windscreen.' },
        { speaker: 'B', text: 'What about the boy?' },
        { speaker: 'A', text: 'The boy is all right, but the lady is in shock. The casualty officer is sending her to the Windsor Ward.' },
        { speaker: 'B', text: 'Have you got her things?' },
        { speaker: 'A', text: "Yes. These things were in her bag. There's a purse with some money, and her driving licence." },
        { speaker: 'B', text: 'Anything else?' },
        { speaker: 'A', text: 'Yes. There were some things in the car.' },
        { speaker: 'B', text: 'Could you call them out while I write a list?' },
        { speaker: 'A', text: 'Sure.' },
        { speaker: 'B', text: 'Oh, is it the 7th of March today?' },
        { speaker: 'A', text: 'No, the 2nd.' },
        { speaker: 'B', text: 'Right. What have we got, then?' },
        { speaker: 'A', text: 'OK. One Medical Card.' },
        { speaker: 'B', text: 'Oh, good. What else?' },
        { speaker: 'A', text: 'A sort of shopping list, a couple of pictures of her kids, I think.' },
        { speaker: 'B', text: 'Oh, dear. Has the family been notified?' },
        { speaker: 'A', text: 'Yes. I told the police, and they told her husband.' },
        { speaker: 'B', text: 'What else is there?' },
        { speaker: 'A', text: "A dentist's appointment card, some tickets for a film." },
        { speaker: 'B', text: 'Oh, dear, for tonight. What bad luck. Is that all?' },
        { speaker: 'A', text: "That's the lot. OK, see you later, nurse. I hope the lady will be all right." }
      ],
      keyVocabulary: [
        {
          questionWord: 'Time (8:50)',
          audioPhrase: "it's just gone nine ... Ten minutes ago.",
          note: 'Time calculation required: 9:00 minus 10 minutes = 8:50.',
          category: 'Number'
        },
        {
          questionWord: 'Date (2nd March)',
          audioPhrase: 'is it the 7th of March today? — No, the 2nd.',
          note: 'Classic self-correction distractor: reject "7th" and record "2nd March".',
          category: 'Distractor'
        },
        {
          questionWord: 'Witness vs Casualty details',
          audioPhrase: 'Julia Smith (32 Westminster Road) ... Susan Thomas (37 Merton Road)',
          note: 'The witness is discussed first—be careful not to write Julia Smith in the casualty box!',
          category: 'Distractor'
        },
        {
          questionWord: 'Police & Family notified',
          audioPhrase: 'I told the police, and they told her husband.',
          note: 'Both Police notified and Family notified apply (and as a housewife, Employer notified does not).',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 19
    // =========================================================================
    {
      id: 'u2-a19',
      unitId: 'unit-2',
      num: '19',
      title: 'Famous Volcanic Eruptions',
      skillTag: 'Table Completion',
      audio: 'audio/unit-2/u2-a19.mp3',
      duration: '00:02:54',
      recommendedMinutes: 5,
      instructions: 'You are going to hear a talk about some volcanoes. Look at the chart below. Listen carefully to the talk and write down the missing information in the correct place.',
      blocks: [
        {
          type: 'table',
          tableTitle: 'Famous Volcanic Eruptions',
          headers: [
            'Name of the Place',
            'Location',
            'Date of Eruption',
            'Number of People Who Died'
          ],
          rows: [
            [
              'Vesuvius',
              {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['Italy'],
                displayAnswer: 'Italy'
              },
              '79 A.D.',
              {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['2,000', '2000'],
                displayAnswer: '2,000'
              }
            ],
            [
              {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['Cotopaxi'],
                displayAnswer: 'Cotopaxi'
              },
              'Ecuador',
              {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['1877'],
                displayAnswer: '1877'
              },
              '1,000'
            ],
            [
              'Krakatoa',
              {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['Indonesia'],
                displayAnswer: 'Indonesia'
              },
              {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: ['1883'],
                displayAnswer: '1883'
              },
              {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: ['36,000', '36000'],
                displayAnswer: '36,000'
              }
            ],
            [
              {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: ['Mount Pelee', 'Mt. Pelee', 'Mt Pelee', 'Pelee', 'Mount Pelée'],
                displayAnswer: 'Mount Pelee'
              },
              'Martinique',
              {
                id: 'q9',
                num: '9',
                kind: 'text',
                answers: ['1902'],
                displayAnswer: '1902'
              },
              {
                id: 'q10',
                num: '10',
                kind: 'text',
                answers: ['38,000', '38000'],
                displayAnswer: '38,000'
              }
            ],
            [
              'Mount St. Helens',
              {
                id: 'q11',
                num: '11',
                kind: 'text',
                answers: [
                  'Washington State',
                  'Washington State, United States',
                  'Washington State, U.S.A.',
                  'Washington State, USA',
                  'Washington State in the United States'
                ],
                displayAnswer: 'Washington State'
              },
              {
                id: 'q12',
                num: '12',
                kind: 'text',
                answers: ['1980'],
                displayAnswer: '1980'
              },
              '60'
            ],
            [
              'Mount Tambora',
              'Indonesia',
              {
                id: 'q13',
                num: '13',
                kind: 'text',
                answers: ['1815'],
                displayAnswer: '1815'
              },
              {
                id: 'q14',
                num: '14',
                kind: 'text',
                answers: ['12,000', '12000'],
                displayAnswer: '12,000'
              }
            ]
          ]
        }
      ],
      tapescript: [
        {
          speaker: 'Speaker',
          text: "The eruption of Mt. Vesuvius was probably the most famous eruption in history. However, the eruption of Mt. Vesuvius did not kill the most people of any volcanic eruption. Let's compare Mt. Vesuvius with some other famous volcanoes. Here is a chart with the names of six volcanoes. The chart tells you the name of the volcanic mountain, where it is located, the date of an eruption, and the approximate number of people who died in the eruption."
        },
        {
          speaker: 'Speaker',
          text: "Look at Mt. Vesuvius on the chart. It is located in Italy. It erupted in 79 A.D. Approximately 2,000 people died in the eruption. Write the number 2,000 in the correct place. Let's fill in the missing information on the chart for the other volcanic mountains. Are you ready to write in the information and complete the chart? OK."
        },
        {
          speaker: 'Speaker',
          text: "Let's begin with the next mountain on the chart—Cotopaxi. It's C-O-T-O-P-A-X-I. It is located in Ecuador. It erupted in 1877, and about 1,000 people died."
        },
        {
          speaker: 'Speaker',
          text: 'Now look at Krakatoa. It is located in Indonesia. It erupted in 1883 and killed about 36,000 people. Write the year 1883 in the correct place.'
        },
        {
          speaker: 'Speaker',
          text: "Now let's complete the information for Mount Pelee. It's P-E-L-E-E. Mount Pelee is located in Martinique. It erupted in 1902, killing 38,000 people. Did you write 38,000 in the correct space? OK."
        },
        {
          speaker: 'Speaker',
          text: 'Next, fill in the blank for Mount St. Helens in Washington State in the United States. It erupted in 1980 and 60 people were killed.'
        },
        {
          speaker: 'Speaker',
          text: "Finally, let's complete the chart for Mount Tambora in Indonesia. It erupted in 1815, killing 12,000 people. 12,000 people died in 1815. Now your chart should be complete."
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'Cotopaxi / Mount Pelee',
          audioPhrase: 'C-O-T-O-P-A-X-I / P-E-L-E-E',
          note: 'Unfamiliar geographical names are spelled out letter by letter in the recording.',
          category: 'Spelling'
        },
        {
          questionWord: 'Years vs casualty counts',
          audioPhrase: 'erupted in 1883 and killed about 36,000 people / erupted in 1815, killing 12,000 people',
          note: 'Track column alignment carefully so years go in Date of Eruption and thousands go in the final column.',
          category: 'Number'
        },
        {
          questionWord: 'Washington State',
          audioPhrase: 'Mount St. Helens in Washington State in the United States',
          note: 'Use the exact regional location given alongside the volcano name.',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 20
    // =========================================================================
    {
      id: 'u2-a20',
      unitId: 'unit-2',
      num: '20',
      title: 'Highgate Room Rental Call',
      skillTag: 'Form Filling',
      audio: 'audio/unit-2/u2-a20.mp3',
      duration: '00:02:54',
      recommendedMinutes: 5,
      instructions: 'You will hear a dialogue between a student and a landlord. The student has seen an advertisement and is phoning the landlord to find out more about it. As you listen, fill in the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'Room Rental Enquiry Form',
          rows: [
            {
              label: 'Telephone number',
              field: {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: ['6438186', '643 8186', '643-8186'],
                displayAnswer: '6438186'
              }
            },
            {
              label: 'Address',
              field: {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: ['34 Church Road, Highgate', '34 Church Road Highgate'],
                displayAnswer: '34 Church Road, Highgate'
              }
            },
            {
              label: 'Type of room',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['single', 'a single room', 'single room'],
                displayAnswer: 'single'
              }
            },
            {
              label: 'Rent',
              field: {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: ['£40 a week', '£40 per week', '£40/week', '40 pounds a week', '£40'],
                displayAnswer: '£40 a week'
              }
            },
            {
              label: 'Shared rooms',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['bathroom, kitchen', 'bathroom and kitchen', 'the bathroom and the kitchen'],
                displayAnswer: 'bathroom, kitchen'
              }
            },
            {
              label: 'Day rent due',
              field: {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: ['Monday', 'on Monday', 'Mondays'],
                displayAnswer: 'Monday'
              }
            },
            {
              label: 'Deposit amount',
              field: {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: ['£160', '160 pounds', '160', "one month's rent", 'a month\'s rent'],
                displayAnswer: '£160'
              }
            },
            {
              label: 'House rules',
              field: {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: [
                  'Guests should be out by 11 pm.',
                  'Guests should be out by 11 pm',
                  'guests should be out by eleven o\'clock',
                  'guests must leave by 11 pm',
                  'guests out by 11 pm'
                ],
                displayAnswer: 'Guests should be out by 11 pm.'
              }
            },
            {
              label: 'Public transport',
              field: {
                id: 'q9',
                num: '9',
                kind: 'text',
                answers: ['the tube, buses', 'tube, buses', 'the tube and buses', 'tube and buses', 'tube, bus'],
                displayAnswer: 'the tube, buses'
              }
            },
            {
              label: 'When is the room available',
              field: {
                id: 'q10',
                num: '10',
                kind: 'text',
                answers: ['2nd of April', 'the 2nd of April', '2 April', 'April 2', 'April 2nd'],
                displayAnswer: '2nd of April'
              }
            },
            {
              label: 'Nearest tube station',
              field: {
                id: 'q11',
                num: '11',
                kind: 'text',
                answers: ['Highgate', 'Highgate tube station', 'Highgate station'],
                displayAnswer: 'Highgate'
              }
            },
            {
              label: 'Appointment time',
              field: {
                id: 'q12',
                num: '12',
                kind: 'text',
                answers: ['8 pm', '8:00 pm', '8 o\'clock', 'eight', '8 this evening', '8 pm this evening'],
                displayAnswer: '8 pm'
              }
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Landlord', text: 'Hello? 6438186.' },
        { speaker: 'Gretta', text: "Hello, I'm ringing about the room you have advertised." },
        { speaker: 'Landlord', text: 'Oh yes?' },
        { speaker: 'Gretta', text: 'Is it still available?' },
        { speaker: 'Landlord', text: 'Yes, yes it is.' },
        { speaker: 'Gretta', text: 'I wonder if you could tell me something about it.' },
        { speaker: 'Landlord', text: 'Yes, well, what would you like to know?' },
        { speaker: 'Gretta', text: 'Well, I was wondering... er... how much is the rent?' },
        { speaker: 'Landlord', text: "It's 40 pounds a week." },
        { speaker: 'Gretta', text: 'And what does that include?' },
        { speaker: 'Landlord', text: "The room, of course. It's a single room. So you don't have to share. But you do have to share the bathroom and the kitchen." },
        { speaker: 'Gretta', text: 'Are any meals included?' },
        { speaker: 'Landlord', text: 'No, no meals. You have to cook for yourself.' },
        { speaker: 'Gretta', text: 'Right,... and what about heating?' },
        { speaker: 'Landlord', text: 'There is a coin metre in the room. You can turn the heating on any time just by putting some coins in. So the heating is exclusive of the rent.' },
        { speaker: 'Gretta', text: 'Oh, I see. Is the cooker gas or electric?' },
        { speaker: 'Landlord', text: 'Electric. As I said, you share the kitchen with the other tenants.' },
        { speaker: 'Gretta', text: 'OK, and do you want the rent weekly or monthly?' },
        { speaker: 'Landlord', text: 'You have to pay weekly, on Monday.' },
        { speaker: 'Gretta', text: 'And do I have to pay a deposit?' },
        { speaker: 'Landlord', text: "Yes, I'd like a deposit of one month's rent." },
        { speaker: 'Gretta', text: 'Right. That sounds fair enough. Are there any particular rules that I have to keep to?' },
        { speaker: 'Landlord', text: "Well, guests should be out by eleven o'clock. We don't really like to say that, but well, we've had a lot of trouble, so we have to." },
        { speaker: 'Gretta', text: 'Uhuh. Is it quite near public transport?' },
        { speaker: 'Landlord', text: 'Oh yes. Five minutes to the tube station, and the bus stop is just round the corner—the buses into town run every ten minutes or so.' },
        { speaker: 'Gretta', text: 'Lovely. It sounds great. When is the room available?' },
        { speaker: 'Landlord', text: "It'll be available from the 2nd of April." },
        { speaker: 'Gretta', text: 'That will be next week then, good. ... Er... do you think I could come and have a look at it this evening?' },
        { speaker: 'Landlord', text: 'Yes, of course. Do you have the address?' },
        { speaker: 'Gretta', text: "No, I don't. Could you tell me where it is?" },
        { speaker: 'Landlord', text: "All right. It's 34 Church Road, Highgate. How'll you be coming?" },
        { speaker: 'Gretta', text: 'By tube.' },
        { speaker: 'Landlord', text: "Good. It is very close to Highgate tube station. It's near the post office, opposite the school." },
        { speaker: 'Gretta', text: 'I see. I think I know it now. Can I come about six this evening?' },
        { speaker: 'Landlord', text: "Well, I might not be back at six. So let's say eight. Is that OK?" },
        { speaker: 'Gretta', text: 'Fine.' },
        { speaker: 'Landlord', text: 'Oh, could you tell me your name?' },
        { speaker: 'Gretta', text: 'Gretta Faulkner.' },
        { speaker: 'Landlord', text: 'Sorry, the line is not good. Could you say it again?' },
        { speaker: 'Gretta', text: 'Gretta.' },
        { speaker: 'Landlord', text: "Gretta, I'll see you around eight then. Goodbye." },
        { speaker: 'Gretta', text: 'Bye-bye.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Deposit amount (£160)',
          audioPhrase: "It's 40 pounds a week. ... a deposit of one month's rent.",
          note: 'Calculate 4 weeks × £40 = £160 for one month\'s rent deposit.',
          category: 'Number'
        },
        {
          questionWord: 'Appointment time (8 pm)',
          audioPhrase: "Can I come about six this evening? — Well, I might not be back at six. So let's say eight.",
          note: 'Reject the proposed time ("six") and record the agreed final time ("8 pm").',
          category: 'Distractor'
        },
        {
          questionWord: 'Address near the end',
          audioPhrase: "It's 34 Church Road, Highgate.",
          note: 'Like Activity 17, Q2 (Address) is only revealed near the very end of the dialogue.',
          category: 'Distractor'
        }
      ]
    }
  ]
};
