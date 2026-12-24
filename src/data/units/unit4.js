export const unit4 = {
  id: 'unit-4',
  number: 4,
  title: 'Answering Questions and Multiple Choice',
  shortTitle: 'Q&A & Multiple Choice',
  subtitle: 'Short answers, sentence completion, single/multi-select MCQ, True/False & Accurate/Inaccurate',
  accentColor: '#7C3AED',
  badge: 'UNIT 04',
  isPracticeTestUnit: false,
  strategyTip: {
    heading: 'Preview Multiple Questions & Listen for Meaning',
    summary:
      'Unit 4 mirrors complete IELTS Listening sections across everyday life and campus contexts, blending sentence completion, short-answer questions, single and multi-select multiple choice, and Accurate / Inaccurate / Not Given checks.',
    bullets: [
      'Split your 30-second preview: skim all questions in the first 10 seconds to grasp the whole section, then read the next 3–4 items closely in the remaining 20 seconds.',
      'Never stare at just one question — natural speech often delivers answers quickly or out of sequence across adjacent items.',
      'Watch instructions for "letter" vs "letter(s)" and verify every detail on Accurate / Inaccurate / Not Given items so you do not confuse unmentioned ideas with contradictions.'
    ]
  },
  activities: [
    // =========================================================================
    // ACTIVITY 1
    // =========================================================================
    {
      id: 'u4-a01',
      unitId: 'unit-4',
      num: '1',
      title: 'Pay Phone & Crossed Lines',
      skillTag: 'True / False / Not Mentioned',
      audio: 'audio/unit-4/u4-a01.mp3',
      duration: '00:01:49',
      recommendedMinutes: 4,
      instructions:
        'You are going to hear a telephone conversation. Indicate whether the following statements are true or false by writing T for true, F for false and N if the statement is not mentioned.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–9',
          instruction: 'Write T for true, F for false, or N if the statement is not mentioned.',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'choice-pill',
              prompt: 'A man is calling from home.',
              options: ['T', 'F', 'N'],
              answers: ['F'],
              displayAnswer: 'F'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'choice-pill',
              prompt: 'He has been phoning for about 15 minutes.',
              options: ['T', 'F', 'N'],
              answers: ['T'],
              displayAnswer: 'T'
            },
            {
              id: 'q3',
              num: '3',
              kind: 'choice-pill',
              prompt: 'The man dialed a wrong number.',
              options: ['T', 'F', 'N'],
              answers: ['F'],
              displayAnswer: 'F'
            },
            {
              id: 'q4',
              num: '4',
              kind: 'choice-pill',
              prompt: 'The man keeps making a funny noise.',
              options: ['T', 'F', 'N'],
              answers: ['F'],
              displayAnswer: 'F'
            },
            {
              id: 'q5',
              num: '5',
              kind: 'choice-pill',
              prompt: "The man hasn't put enough money in the phone box.",
              options: ['T', 'F', 'N'],
              answers: ['F'],
              displayAnswer: 'F'
            },
            {
              id: 'q6',
              num: '6',
              kind: 'choice-pill',
              prompt: 'The operator said the lines were overloaded.',
              options: ['T', 'F', 'N'],
              answers: ['F'],
              displayAnswer: 'F'
            },
            {
              id: 'q7',
              num: '7',
              kind: 'choice-pill',
              prompt: 'The problem is because of crossed lines.',
              options: ['T', 'F', 'N'],
              answers: ['T'],
              displayAnswer: 'T'
            },
            {
              id: 'q8',
              num: '8',
              kind: 'choice-pill',
              prompt: 'The man got through after talking to the operator.',
              options: ['T', 'F', 'N'],
              answers: ['T'],
              displayAnswer: 'T'
            },
            {
              id: 'q9',
              num: '9',
              kind: 'choice-pill',
              prompt: 'The man is calling a friend in Manchester.',
              options: ['T', 'F', 'N'],
              answers: ['N'],
              displayAnswer: 'N'
            }
          ]
        }
      ],
      tapescript: [
        { section: 'Telephone Conversation', speaker: 'Operator', text: 'Operator. Can I help you?' },
        {
          speaker: 'Tom',
          text: "I'm calling from a pay phone in Ealing Shopping Centre. I've been trying to get through to a number for the past 15 minutes, but I keep getting a funny noise."
        },
        { speaker: 'Operator', text: "Are you sure it's the right number, Sir?" },
        { speaker: 'Tom', text: "Yes. I've checked in the telephone book. Are the lines busy?" },
        { speaker: 'Operator', text: 'What kind of sound are you getting?' },
        { speaker: 'Tom', text: 'A continuous humming sound.' },
        { speaker: 'Operator', text: 'Did you put in enough money?' },
        { speaker: 'Tom', text: 'Yes. I put in the correct amount.' },
        { speaker: 'Operator', text: 'What number are you calling, Sir?' },
        { speaker: 'Tom', text: '567 0802' },
        { speaker: 'Operator', text: "I'm sorry, Sir. Could you repeat that once more slowly, please?" },
        { speaker: 'Tom', text: '567 0802' },
        {
          speaker: 'Operator',
          text: "Ah, that explains it then. We've been having a lot of trouble with that area because of crossed lines. One moment, and I'll try and get the number for you... I'm just trying to connect you, Sir. ... (ringing of the telephone) Your number's ringing now, Sir. Put in 20p, please."
        },
        { speaker: 'Tom', text: 'Thank you very much.' },
        { speaker: 'Operator', text: 'Go ahead, please.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'calling from home',
          audioPhrase: 'calling from a pay phone in Ealing Shopping Centre',
          note: 'Directly contradicts "from home", making Q1 False.',
          category: 'Distractor'
        },
        {
          questionWord: 'making a funny noise',
          audioPhrase: 'keep getting a funny noise',
          note: 'Notice the verb swap: hearing ("getting") vs producing ("making") changes the truth value.',
          category: 'Distractor'
        },
        {
          questionWord: 'got through',
          audioPhrase: "Your number's ringing now, Sir... Go ahead, please.",
          note: '"Get through" means successfully connecting a telephone call.',
          category: 'Expression'
        },
        {
          questionWord: 'crossed lines',
          audioPhrase: 'a lot of trouble with that area because of crossed lines',
          note: 'Telecom fault where two phone circuits interfere with each other.',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 2
    // =========================================================================
    {
      id: 'u4-a02',
      unitId: 'unit-4',
      num: '2',
      title: 'Conference Closing Announcements',
      skillTag: 'Short Answers, MCQ & A/I/N',
      audio: 'audio/unit-4/u4-a02.mp3',
      duration: '00:02:57',
      recommendedMinutes: 5,
      instructions: 'You are going to hear some announcements. As you listen, answer the questions below.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–3',
          instruction: 'Answer the questions by writing up to three words or a number.',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'text',
              prompt: 'Which session of the conference is it?',
              answers: ['The final session', 'final session', 'The final', 'final'],
              displayAnswer: 'The final (session)'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'text',
              prompt: 'Which room will the grammar session be held in?',
              answers: ['Room 302', '302'],
              displayAnswer: 'Room 302'
            },
            {
              id: 'q3',
              num: '3',
              kind: 'text',
              prompt: 'Where should people return their keys?',
              answers: ['The reception desk', 'reception desk', 'reception', 'to the reception desk'],
              displayAnswer: 'The reception desk'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 4–7',
          instruction: 'Circle the appropriate letter.',
          layout: 'list',
          items: [
            {
              id: 'q4',
              num: '4',
              kind: 'mcq',
              prompt: 'What should be returned to the session chairpeople?',
              options: [
                { value: 'A', label: 'A. Discussion handouts.' },
                { value: 'B', label: 'B. Tape recorders.' },
                { value: 'C', label: 'C. Discussion records.' },
                { value: 'D', label: 'D. Section recorders.' }
              ],
              answers: ['C'],
              displayAnswer: 'C'
            },
            {
              id: 'q5',
              num: '5',
              kind: 'mcq',
              prompt: 'By what time does the speaker want people to gather to take the 3:30 buses?',
              options: [
                { value: 'A', label: 'A. 2:30.' },
                { value: 'B', label: 'B. 3:15.' },
                { value: 'C', label: 'C. 3:30.' },
                { value: 'D', label: 'D. 3:25.' }
              ],
              answers: ['D'],
              displayAnswer: 'D'
            },
            {
              id: 'q6',
              num: '6',
              kind: 'mcq',
              prompt: 'Where should people gather to take the buses?',
              options: [
                { value: 'A', label: 'A. Outside the airport.' },
                { value: 'B', label: 'B. Outside Room 203.' },
                { value: 'C', label: 'C. Outside the main building.' },
                { value: 'D', label: 'D. Outside Room 302.' }
              ],
              answers: ['C'],
              displayAnswer: 'C'
            },
            {
              id: 'q7',
              num: '7',
              kind: 'mcq',
              prompt: 'Who is not asked to collect reprints from the conference desk?',
              options: [
                { value: 'A', label: 'A. Professor Hurst.' },
                { value: 'B', label: 'B. Professor Cole.' },
                { value: 'C', label: 'C. Professor Malnachurk.' },
                { value: 'D', label: 'D. Professor Olsen.' }
              ],
              answers: ['D'],
              displayAnswer: 'D'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 8–10',
          instruction:
            'Indicate whether the following statements are accurate or not by writing A for an accurate statement, I for an inaccurate statement, or N if the information is not given.',
          layout: 'list',
          items: [
            {
              id: 'q8',
              num: '8',
              kind: 'choice-pill',
              prompt: 'Professor Olsen is from the Leeds University.',
              options: ['A', 'I', 'N'],
              answers: ['A'],
              displayAnswer: 'A'
            },
            {
              id: 'q9',
              num: '9',
              kind: 'choice-pill',
              prompt: 'The sixth Annual Convention of EFL will be held soon.',
              options: ['A', 'I', 'N'],
              answers: ['N'],
              displayAnswer: 'N'
            },
            {
              id: 'q10',
              num: '10',
              kind: 'choice-pill',
              prompt: 'All people have to leave their names at the conference desk.',
              options: ['A', 'I', 'N'],
              answers: ['I'],
              displayAnswer: 'I'
            }
          ]
        }
      ],
      tapescript: [
        {
          section: 'Conference Announcements',
          speaker: 'Announcer',
          text: "Ladies and gentlemen, if I could have your attention for a moment, please. I have the final notices for this final session of the conference. Now, first of all I'd like to mention that the cross cultural session has been very popular, so we're moving the final discussion to Room 203. That's Room 203, which means that the grammar session will be changed from Room 203 to Room 302. That's the grammar session in Room 302. I hope everybody's got that."
        },
        {
          speaker: 'Announcer',
          text: 'Now, I have a notice here that you must return your keys to the reception desk before you leave. Thank you.'
        },
        {
          speaker: 'Announcer',
          text: "Turning now to your discussion records, I would like to see you return them to the session chairpeople by four o'clock this afternoon. That's 16:00 hours. Thank you."
        },
        {
          speaker: 'Announcer',
          text: "Regarding coaches for the airport... er... they will be gathering outside the main building at 3:30. That's... er... 15:30 hours. And there will be another one a little later than that at 16 hou... that's 17:15. That's 5:15. I'd like to ask you all to be there, ready for the buses, at least five minutes before the departure times, so we can all leave promptly and everybody will get home on time. Thank you."
        },
        {
          speaker: 'Announcer',
          text: "I have particular messages for... er, Professor Hurst and Professor Cole and Professor Malnachurk. I'd like to ask you three—are you here? Professor Hurst, Professor Cole? Yes. And Professor Malnachurk? I'd like to ask you to collect your reprints from the conference desk before you leave. Thank you."
        },
        {
          speaker: 'Announcer',
          text: "Finally, I have a reminder from Professor Olsen of Leeds University, that the Sixth Annual Convention of EFL will be held in Bangkok October... er, 2006. I think you'll all be... er interested in marking that date on your calendar. That's the Sixth Annual Convention of EFL October, 2006. And I'd like anybody that's interested in that conference to leave your name at the conference desk. Thank you very much."
        },
        {
          speaker: 'Announcer',
          text: 'Ladies and gentlemen, I know it has been a very happy event for me, this conference, and I hope that you, too, have found it a happy and productive time. Thank you all for coming.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'grammar session room',
          audioPhrase: 'changed from Room 203 to Room 302',
          note: 'Room 203 is a distractor (the old room, now used for the cross-cultural session).',
          category: 'Distractor'
        },
        {
          questionWord: 'gather by 3:25',
          audioPhrase: 'at least five minutes before the departure times',
          note: 'Requires quick mental arithmetic: 3:30 minus 5 minutes = 3:25.',
          category: 'Number'
        },
        {
          questionWord: 'buses',
          audioPhrase: 'coaches for the airport',
          note: 'British English "coach" is a long-distance or chartered bus.',
          category: 'Synonym'
        },
        {
          questionWord: 'All people have to leave their names',
          audioPhrase: "anybody that's interested in that conference",
          note: 'Absolute quantifiers like "all" often signal an Inaccurate statement.',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 3
    // =========================================================================
    {
      id: 'u4-a03',
      unitId: 'unit-4',
      num: '3',
      title: 'The High Telephone Bill',
      skillTag: 'Short Answers, MCQ & A/I/N',
      audio: 'audio/unit-4/u4-a03.mp3',
      duration: '00:02:05',
      recommendedMinutes: 4,
      instructions:
        'You are going to hear a conversation between Jane and her parents. Listen to the conversation carefully and answer the questions.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–2',
          instruction: 'Answer the questions by writing a few words.',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'text',
              prompt: 'Whom is the letter for?',
              answers: ["Jane's mother", "Jane's mum", 'Mum', 'her mother', 'mother'],
              displayAnswer: "Jane's mother"
            },
            {
              id: 'q2',
              num: '2',
              kind: 'text',
              prompt: 'What does the mother complain about?',
              answers: ['Phone bill', 'The phone bill', 'Telephone bill', 'The telephone bill', 'a high phone bill'],
              displayAnswer: 'Phone bill'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 3–4',
          instruction: 'Circle the appropriate letter.',
          layout: 'list',
          items: [
            {
              id: 'q3',
              num: '3',
              kind: 'mcq',
              prompt: 'How much is the phone bill for 3 months?',
              options: [
                { value: 'A', label: 'A. £30.94' },
                { value: 'B', label: 'B. £140.44' },
                { value: 'C', label: 'C. £130.94' },
                { value: 'D', label: 'D. £300.44' }
              ],
              answers: ['C'],
              displayAnswer: 'C'
            },
            {
              id: 'q4',
              num: '4',
              kind: 'mcq',
              prompt: 'The phone calls are more expensive',
              options: [
                { value: 'A', label: 'A. between midnight and 6 am.' },
                { value: 'B', label: 'B. in the evenings.' },
                { value: 'C', label: 'C. after 6 pm.' },
                { value: 'D', label: 'D. before 6 pm.' }
              ],
              answers: ['D'],
              displayAnswer: 'D'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 5–8',
          instruction:
            'Indicate whether the following statements are accurate or not by writing A for an accurate statement, I for an inaccurate statement, or N if the information is not given.',
          layout: 'list',
          items: [
            {
              id: 'q5',
              num: '5',
              kind: 'choice-pill',
              prompt: 'Jane works on Saturdays.',
              options: ['A', 'I', 'N'],
              answers: ['A'],
              displayAnswer: 'A'
            },
            {
              id: 'q6',
              num: '6',
              kind: 'choice-pill',
              prompt: 'Jane has to use the phone box down the road.',
              options: ['A', 'I', 'N'],
              answers: ['I'],
              displayAnswer: 'I'
            },
            {
              id: 'q7',
              num: '7',
              kind: 'choice-pill',
              prompt: 'The phone box down the road is expensive.',
              options: ['A', 'I', 'N'],
              answers: ['N'],
              displayAnswer: 'N'
            },
            {
              id: 'q8',
              num: '8',
              kind: 'choice-pill',
              prompt: 'Jane has to pay half of the bill.',
              options: ['A', 'I', 'N'],
              answers: ['A'],
              displayAnswer: 'A'
            }
          ]
        }
      ],
      tapescript: [
        { section: 'Family Conversation', speaker: 'Jane', text: "There's a letter here for you, mum." },
        { speaker: 'Mum', text: 'Thanks, Jane. Oh, no, not another telephone bill. I hope it is not as much as last time.' },
        { speaker: 'Jane', text: 'How much is it?' },
        {
          speaker: 'Mum',
          text: '£130.94 for three months. How can it be so much? Your father and I hardly make any calls. You must have been using the phone all the time.'
        },
        { speaker: 'Jane', text: 'Only to speak to my friends.' },
        {
          speaker: 'Mum',
          text: "Jane, I don't think you realise just how much it costs when you telephone your school friends, and you speak to them for so long, especially during the day. Why can't you call them after 6 pm when it is cheaper. Your father is going to be upset when he finds out."
        },
        { speaker: 'Jane', text: "I'm sorry." },
        {
          speaker: 'Mum',
          text: "Well, being sorry just isn't good enough. I've told you often enough not to use the telephone so much. If you had to pay the bill, you wouldn't be so irresponsible with the telephone. You see your friends every day. Why do you need to phone them up as well?"
        },
        { speaker: 'Dad', text: 'Hello.' },
        { speaker: 'Mum', text: 'Hello. Look at this bill for the telephone. Jane has been phoning all her friends again.' },
        {
          speaker: 'Dad',
          text: "£130.94 for three months. Jane, this has got to stop. We both told you the last time to be more responsible when phoning your friends and not to take so long speaking to them. It costs too much. You'll have to pay half of this bill out of your wages from your Saturday job."
        },
        { speaker: 'Jane', text: "But Dad, that's not fair." },
        {
          speaker: 'Dad',
          text: "To teach you that the phone costs a lot of money you will have to pay half of this bill. You are lucky I'm not going to make you use the phone box down the road to make your calls."
        },
        { speaker: 'Jane', text: "OK. But it'll take me weeks to pay your half of £130.94." },
        {
          speaker: 'Mum',
          text: "We may have to get one of those phone locks and I'll keep the key, then you won't be able to make any calls."
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'more expensive before 6 pm',
          audioPhrase: 'especially during the day. Why can\'t you call them after 6 pm when it is cheaper.',
          note: 'Inverse inference: cheaper after 6 pm means more expensive before 6 pm.',
          category: 'Synonym'
        },
        {
          questionWord: 'works on Saturdays',
          audioPhrase: 'out of your wages from your Saturday job',
          note: 'A Saturday job confirms she works on Saturdays.',
          category: 'Synonym'
        },
        {
          questionWord: 'has to use the phone box',
          audioPhrase: "You are lucky I'm not going to make you use the phone box",
          note: 'Negation trap: Dad says he is NOT forcing her to use it.',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 4
    // =========================================================================
    {
      id: 'u4-a04',
      unitId: 'unit-4',
      num: '4',
      title: 'London Underground & Travelcards',
      skillTag: 'Completion, Multi-Select MCQ & A/I/N',
      audio: 'audio/unit-4/u4-a04.mp3',
      duration: '00:02:24',
      recommendedMinutes: 5,
      instructions:
        'You are going to hear a talk about underground tickets in London. Look at questions 1–8. Now listen to the talk and answer questions 1–8.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–2',
          instruction: 'Complete the statements below.',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'text',
              prompt: 'Underground tickets are available at {{blank}}.',
              answers: ['all underground stations', 'underground stations'],
              displayAnswer: 'all underground stations'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'text',
              prompt: 'Ticket prices for the underground vary according to the travel {{blank}}.',
              answers: ['distance'],
              displayAnswer: 'distance'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Question 3',
          instruction: 'Answer the question.',
          layout: 'list',
          items: [
            {
              id: 'q3',
              num: '3',
              kind: 'text',
              prompt: 'How many zones are within the travelcard area? {{blank}}',
              answers: ['5', 'five'],
              displayAnswer: '5'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 4–5',
          instruction: 'Circle the appropriate letter(s).',
          layout: 'list',
          items: [
            {
              id: 'q4',
              num: '4',
              kind: 'mcq-multi',
              prompt: 'Where can you get travelcards?',
              options: [
                { value: 'A', label: 'A. At travel agencies.' },
                { value: 'B', label: 'B. At train stations.' },
                { value: 'C', label: 'C. At underground stations.' },
                { value: 'D', label: 'D. At bus stops.' }
              ],
              answers: ['B', 'C'],
              displayAnswer: 'B, C'
            },
            {
              id: 'q5',
              num: '5',
              kind: 'mcq-multi',
              prompt: 'What time can the travelcards be bought?',
              options: [
                { value: 'A', label: 'A. Anytime during the day.' },
                { value: 'B', label: 'B. After 9:30 at weekends.' },
                { value: 'C', label: 'C. Anytime at weekends.' },
                { value: 'D', label: 'D. After 9:30 am on weekdays.' }
              ],
              answers: ['C', 'D'],
              displayAnswer: 'C, D'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 6–8',
          instruction:
            'Indicate whether the following statements are accurate or not by writing A for an accurate statement, I for an inaccurate statement, or N if the information is not given.',
          layout: 'list',
          items: [
            {
              id: 'q6',
              num: '6',
              kind: 'choice-pill',
              prompt: 'The easiest and most economical way to travel around London is with a travelcard.',
              options: ['A', 'I', 'N'],
              answers: ['A'],
              displayAnswer: 'A'
            },
            {
              id: 'q7',
              num: '7',
              kind: 'choice-pill',
              prompt: 'You need a passport for a travelcard season ticket.',
              options: ['A', 'I', 'N'],
              answers: ['N'],
              displayAnswer: 'N'
            },
            {
              id: 'q8',
              num: '8',
              kind: 'choice-pill',
              prompt: 'Smoking is allowed on the underground.',
              options: ['A', 'I', 'N'],
              answers: ['I'],
              displayAnswer: 'I'
            }
          ]
        }
      ],
      tapescript: [
        {
          section: 'London Transport Guide',
          speaker: 'Speaker',
          text: 'Underground tickets are available at all underground stations. Ticket prices for the underground vary according to the distance you travel. The network is divided into five zones, a central zone and four outer zones. Generally, your fare will increase, the more zones you travel through. You must buy your ticket before you start your journey, from a ticket office or machine. Keep your ticket for inspection and collection at your destination.'
        },
        {
          speaker: 'Speaker',
          text: "The easiest and most economical way to travel around London is with a travelcard. This gives you the freedom of London's trains, tubes and buses in whichever zones you choose. It's perfect for the visitor because one ticket combines travel on the trains of Network Southeast with the underground, Dockland Light railway and most of London buses. It's more convenient than buying separate tickets for each journey. Travelcards are available from any train or tube station."
        },
        {
          speaker: 'Speaker',
          text: "A one-day travelcard is ideal for a day's shopping, sightseeing, and all tourist trips in London. You can travel anywhere you like within the vast 650 square mile travelcard area. No need to keep queuing for tickets or carry a pocketful of change for ticket machines, just use whatever form of transport suits you best for any combination of trips. One-day travelcards can be bought from staffed train or tube stations after 9:30 am at weekdays and any time at weekends."
        },
        {
          speaker: 'Speaker',
          text: 'Travelcard season tickets include 7-day, monthly and annual tickets. This is the modern, convenient and flexible ticket for your daily journey to work. For travelcard season tickets, please bring a passport-size photograph with you. Smoking is not allowed anywhere on the underground. Smoking is permitted, however, on the back of the upper deck of buses.'
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'underground stations',
          audioPhrase: 'any train or tube station',
          note: '"Tube" is the everyday London synonym for the Underground.',
          category: 'Synonym'
        },
        {
          questionWord: 'passport',
          audioPhrase: 'a passport-size photograph',
          note: 'Word-match trap: the audio requires a passport-size photo, not a passport itself.',
          category: 'Distractor'
        },
        {
          questionWord: 'five zones',
          audioPhrase: 'a central zone and four outer zones',
          note: 'The total (5) is stated first and then broken down (1 + 4).',
          category: 'Number'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 5
    // =========================================================================
    {
      id: 'u4-a05',
      unitId: 'unit-4',
      num: '5',
      title: 'Looking for a Sales Job',
      skillTag: 'Completion, Short Answers & A/I/N',
      audio: 'audio/unit-4/u4-a05.mp3',
      duration: '00:01:41',
      recommendedMinutes: 4,
      instructions:
        'You are going to hear a talk about looking for a job. Look at questions 1–8. Now listen to the talk and answer questions 1–8.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–2',
          instruction: 'Complete the statements below.',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'text',
              prompt: 'They are talking about a job at a {{blank}}.',
              answers: ['textile company'],
              displayAnswer: 'textile company'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'text',
              prompt: 'The company is seeking {{blank}}.',
              answers: ['a junior sales manager', 'junior sales manager'],
              displayAnswer: 'a junior sales manager'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 3–4',
          instruction: 'Answer the following questions.',
          layout: 'list',
          items: [
            {
              id: 'q3',
              num: '3',
              kind: 'text',
              prompt: 'What does the company provide for people to travel in? {{blank}}',
              answers: ['A car', 'car', 'a company car', 'company car'],
              displayAnswer: 'A car'
            },
            {
              id: 'q4',
              num: '4',
              kind: 'text',
              prompt: 'What does the company offer in addition to a salary? {{blank}}',
              answers: ['A sales commission', 'sales commission', 'commission'],
              displayAnswer: 'A sales commission'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Question 5',
          instruction: 'Circle the appropriate letter.',
          layout: 'list',
          items: [
            {
              id: 'q5',
              num: '5',
              kind: 'mcq',
              prompt: 'The job offers excellent prospects for',
              options: [
                { value: 'A', label: 'A. a retired person.' },
                { value: 'B', label: 'B. a person who has a car.' },
                { value: 'C', label: 'C. a young person with ambition and enthusiasm.' },
                { value: 'D', label: 'D. a young person with ambition and experience.' }
              ],
              answers: ['C'],
              displayAnswer: 'C'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 6–8',
          instruction:
            'Indicate whether the following statements are accurate or not by writing A for an accurate statement, I for an inaccurate statement, or N if the information is not given.',
          layout: 'list',
          items: [
            {
              id: 'q6',
              num: '6',
              kind: 'choice-pill',
              prompt: 'The applicant must write to the personnel manager.',
              options: ['A', 'I', 'N'],
              answers: ['N'],
              displayAnswer: 'N'
            },
            {
              id: 'q7',
              num: '7',
              kind: 'choice-pill',
              prompt: 'The man is interested in the job.',
              options: ['A', 'I', 'N'],
              answers: ['A'],
              displayAnswer: 'A'
            },
            {
              id: 'q8',
              num: '8',
              kind: 'choice-pill',
              prompt: 'The applicant has to be good on a team.',
              options: ['A', 'I', 'N'],
              answers: ['A'],
              displayAnswer: 'A'
            }
          ]
        }
      ],
      tapescript: [
        { section: 'Job Advertisement Discussion', speaker: 'Ann', text: "Look. Here's one that might interest you." },
        { speaker: 'Philip', text: 'What is it? Are you sure? The last one you sent me off to was a disaster.' },
        {
          speaker: 'Ann',
          text: "Yes. Look. It says they want a junior sales manager, and it looks like it's a big international company. That'd be good. You might get to travel."
        },
        { speaker: 'Philip', text: 'What kind of company is it, though?' },
        {
          speaker: 'Ann',
          text: "Um, let's see. Yes, it's a textile company that seems to import from abroad. That's odd, isn't it? What else?... They say the salary is really good. They operate a system of paying you a basic salary and then offering a sales commission on top of that. They say it's high. And, oh look! They give you a car to travel round in. Gosh! That's not bad, is it?"
        },
        { speaker: 'Philip', text: 'Um... do they say anything about experience?' },
        {
          speaker: 'Ann',
          text: "Um... let's see. No, they want someone young with ambition and enthusiasm. Oh yes, they want graduates, so that's OK. You've been to university. Now what else? Let's see."
        },
        { speaker: 'Philip', text: 'There must be some catch.' },
        {
          speaker: 'Ann',
          text: "No. The only thing is you have to travel, but then that's what the company car's for. Oh, and you have to be able to get on well with other people 'cause it says you have to be good on a team."
        },
        { speaker: 'Philip', text: "Um, perhaps I'll have a closer look at that one." }
      ],
      keyVocabulary: [
        {
          questionWord: 'in addition to a salary',
          audioPhrase: 'offering a sales commission on top of that',
          note: '"On top of that" paraphrases "in addition to".',
          category: 'Synonym'
        },
        {
          questionWord: 'ambition and enthusiasm',
          audioPhrase: 'No, they want someone young with ambition and enthusiasm',
          note: 'Philip asks about "experience" (Option D distractor), which Ann explicitly rules out.',
          category: 'Distractor'
        },
        {
          questionWord: 'interested in the job',
          audioPhrase: "perhaps I'll have a closer look at that one",
          note: 'Understated British phrasing expressing genuine interest.',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 6
    // =========================================================================
    {
      id: 'u4-a06',
      unitId: 'unit-4',
      num: '6',
      title: 'Sharing a Flat with Friends',
      skillTag: 'Short Answers & Multiple Choice',
      audio: 'audio/unit-4/u4-a06.mp3',
      duration: '00:02:04',
      recommendedMinutes: 4,
      instructions: 'You will listen to a conversation between two friends. As you listen, answer the questions below.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–2',
          instruction: 'Answer the questions by writing a word.',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'text',
              prompt: 'Who is Mike talking about? {{blank}}',
              answers: ['Landlady', 'his landlady', 'the landlady'],
              displayAnswer: 'Landlady'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'text',
              prompt: 'What was the first complaint about Mike? {{blank}}',
              answers: ['Noise', 'the noise'],
              displayAnswer: 'Noise'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 3–7',
          instruction: 'Circle the appropriate letter.',
          layout: 'list',
          items: [
            {
              id: 'q3',
              num: '3',
              kind: 'mcq',
              prompt: 'Mike often talks about',
              options: [
                { value: 'A', label: 'A. his difficulties at his house.' },
                { value: 'B', label: 'B. finding a place to live.' },
                { value: 'C', label: 'C. the parties he went to.' },
                { value: 'D', label: "D. his friend's house." }
              ],
              answers: ['A'],
              displayAnswer: 'A'
            },
            {
              id: 'q4',
              num: '4',
              kind: 'mcq',
              prompt: 'Mike wants to move, but he wants to live',
              options: [
                { value: 'A', label: 'A. alone.' },
                { value: 'B', label: 'B. in a quiet place.' },
                { value: 'C', label: 'C. near the school.' },
                { value: 'D', label: 'D. with his parents.' }
              ],
              answers: ['C'],
              displayAnswer: 'C'
            },
            {
              id: 'q5',
              num: '5',
              kind: 'mcq',
              prompt: "How many people live in Tom's house besides Tom?",
              options: [
                { value: 'A', label: 'A. 2' },
                { value: 'B', label: 'B. 3' },
                { value: 'C', label: 'C. 4' },
                { value: 'D', label: 'D. 5' }
              ],
              answers: ['B'],
              displayAnswer: 'B'
            },
            {
              id: 'q6',
              num: '6',
              kind: 'mcq',
              prompt: 'The expenses which Tom and his housemates share do not include',
              options: [
                { value: 'A', label: 'A. food.' },
                { value: 'B', label: 'B. rent.' },
                { value: 'C', label: 'C. light.' },
                { value: 'D', label: 'D. heating.' }
              ],
              answers: ['A'],
              displayAnswer: 'A'
            },
            {
              id: 'q7',
              num: '7',
              kind: 'mcq',
              prompt: 'If Mike goes to live with Tom, he will likely have',
              options: [
                { value: 'A', label: 'A. more food.' },
                { value: 'B', label: 'B. more expense.' },
                { value: 'C', label: 'C. more noise.' },
                { value: 'D', label: 'D. more freedom.' }
              ],
              answers: ['D'],
              displayAnswer: 'D'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 8–10',
          instruction: 'Write a word or a number in the spaces provided.',
          layout: 'list',
          items: [
            {
              id: 'q8',
              num: '8',
              kind: 'text',
              prompt: 'What day is it when Tom and Mike are talking? {{blank}}',
              answers: ['Tuesday'],
              displayAnswer: 'Tuesday'
            },
            {
              id: 'q9',
              num: '9',
              kind: 'text',
              prompt: 'On what date will Jane vacate her room? {{blank}}',
              answers: ['29th', '29', 'the 29th'],
              displayAnswer: '29th'
            },
            {
              id: 'q10',
              num: '10',
              kind: 'text',
              prompt: 'When is Mike moving into the house? {{blank}}',
              answers: ['30th', '30', 'the 30th'],
              displayAnswer: '30th'
            }
          ]
        }
      ],
      tapescript: [
        { section: 'Conversation Between Friends', speaker: 'Tom', text: "Hello, Mike. What's up with you?" },
        { speaker: 'Mike', text: "Oh, Tom. It's my landlady again." },
        { speaker: 'Tom', text: "You're always in trouble. What is it this time?" },
        { speaker: 'Mike', text: 'You see, she left a note for me. Just read it.' },
        { speaker: 'Tom', text: 'Well, did you leave the front door open?' },
        {
          speaker: 'Mike',
          text: "I honestly don't remember. I got back late from a party. Anyway, what does it matter? It's all complaints in that house: first noise, then the bathroom."
        },
        { speaker: 'Tom', text: "Well, in that case, why don't you look around for another place?" },
        {
          speaker: 'Mike',
          text: "I've already started. I looked in the paper this morning, plenty of advertisements as usual, but most of the places are too far from school."
        },
        { speaker: 'Tom', text: "Look, why don't you come and share with us?" },
        { speaker: 'Mike', text: "But surely there are four of you in the flat already, aren't there?" },
        {
          speaker: 'Tom',
          text: "Yes, but, you know, Jane is leaving at the end of the month. She's got a job down south. There will be a spare room. It's rather small, but you can sleep there for the moment till you find a nice one."
        },
        { speaker: 'Mike', text: "That's a good idea. How many rooms do you have?" },
        { speaker: 'Tom', text: 'We have four bedrooms and a big living room.' },
        { speaker: 'Mike', text: 'What are the arrangements?' },
        { speaker: 'Tom', text: 'Oh, we share all expenses, of course, rent, light, and heating.' },
        { speaker: 'Mike', text: 'What about food?' },
        {
          speaker: 'Tom',
          text: 'Oh, we each buy our own. It works out fine that way. And you can do anything you like in your own room, but there is one thing...'
        },
        { speaker: 'Mike', text: "What's that?" },
        { speaker: 'Tom', text: "Don't leave the front door open. Strange people may wander in." },
        { speaker: 'Mike', text: "All right. I promise that won't happen again. By the way, when is Jane leaving?" },
        { speaker: 'Tom', text: 'Let me see... yes, this time next week.' },
        {
          speaker: 'Mike',
          text: "Today is the 22nd, Tuesday, so she's leaving on the 29th. Well, I will move in one day after she leaves."
        },
        { speaker: 'Tom', text: 'Yes, no problem. We will get ready by then.' },
        { speaker: 'Mike', text: 'Thanks a lot.' },
        { speaker: 'Tom', text: "You're welcome." }
      ],
      keyVocabulary: [
        {
          questionWord: 'besides Tom',
          audioPhrase: 'there are four of you in the flat already',
          note: 'Total is 4 including Tom, so "besides Tom" = 3 people.',
          category: 'Number'
        },
        {
          questionWord: 'more freedom',
          audioPhrase: 'you can do anything you like in your own room',
          note: 'Paraphrases having greater personal freedom than with his strict landlady.',
          category: 'Synonym'
        },
        {
          questionWord: 'moving into the house (30th)',
          audioPhrase: "she's leaving on the 29th. Well, I will move in one day after she leaves.",
          note: 'Requires adding 1 day to the 29th.',
          category: 'Number'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 7
    // =========================================================================
    {
      id: 'u4-a07',
      unitId: 'unit-4',
      num: '7',
      title: 'Library Survey & Improvements',
      skillTag: 'Multi-Select MCQ & A/I/N',
      audio: 'audio/unit-4/u4-a07.mp3',
      duration: '00:01:45',
      recommendedMinutes: 4,
      instructions:
        'You will hear a dialogue between a researcher and a chief librarian. Listen to the dialogue and answer the following questions.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–2',
          instruction: 'Answer the questions by writing up to three words.',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'text',
              prompt: 'When did the researcher finish her survey? {{blank}}',
              answers: ['Last week'],
              displayAnswer: 'Last week'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'text',
              prompt: 'What do the science students complain about? {{blank}}',
              answers: ['The catalogues', 'catalogues', 'library catalogues', 'the library catalogues'],
              displayAnswer: 'The catalogues'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 3–5',
          instruction: 'Circle the appropriate letter(s).',
          layout: 'list',
          items: [
            {
              id: 'q3',
              num: '3',
              kind: 'mcq-multi',
              prompt: 'Circle the complaints that students made about the library catalogues.',
              options: [
                { value: 'A', label: 'A. They are too complicated.' },
                { value: 'B', label: 'B. They are incomplete.' },
                { value: 'C', label: 'C. They are really bad.' },
                { value: 'D', label: 'D. They are out of date.' }
              ],
              answers: ['B', 'C', 'D'],
              displayAnswer: 'B, C, D'
            },
            {
              id: 'q4',
              num: '4',
              kind: 'mcq-multi',
              prompt: 'When the chief librarian heard the criticisms, he indicated it might be possible to',
              options: [
                { value: 'A', label: 'A. buy some new books.' },
                { value: 'B', label: 'B. change the librarians there.' },
                { value: 'C', label: 'C. check all the cards and reprint them where necessary.' },
                { value: 'D', label: 'D. change to a computer system.' }
              ],
              answers: ['C', 'D'],
              displayAnswer: 'C, D'
            },
            {
              id: 'q5',
              num: '5',
              kind: 'mcq',
              prompt: 'How much would it cost to do the first option?',
              options: [
                { value: 'A', label: 'A. About £1 000.' },
                { value: 'B', label: 'B. About £6 000.' },
                { value: 'C', label: 'C. About £60 000.' },
                { value: 'D', label: 'D. About £600.' }
              ],
              answers: ['B'],
              displayAnswer: 'B'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 6–8',
          instruction:
            'Indicate whether the following statements are accurate or not by writing A for an accurate statement, I for an inaccurate statement, or N if the information is not given.',
          layout: 'list',
          items: [
            {
              id: 'q6',
              num: '6',
              kind: 'choice-pill',
              prompt: 'It would take about a year to change the catalogue system to a computer system.',
              options: ['A', 'I', 'N'],
              answers: ['I'],
              displayAnswer: 'I'
            },
            {
              id: 'q7',
              num: '7',
              kind: 'choice-pill',
              prompt: 'The chief librarian suggested two possible ways to improve the catalogue system.',
              options: ['A', 'I', 'N'],
              answers: ['A'],
              displayAnswer: 'A'
            },
            {
              id: 'q8',
              num: '8',
              kind: 'choice-pill',
              prompt: 'The chief librarian agreed to try to improve the borrowing facilities as well.',
              options: ['A', 'I', 'N'],
              answers: ['A'],
              displayAnswer: 'A'
            }
          ]
        }
      ],
      tapescript: [
        { section: 'Library Survey Review', speaker: 'Librarian', text: 'Good morning, Julia.' },
        { speaker: 'Researcher', text: 'Good morning, Peter.' },
        { speaker: 'Librarian', text: "Do come in. You've brought the results with you, I see." },
        { speaker: 'Researcher', text: 'Yes, in fact, I completed the survey last week.' },
        { speaker: 'Librarian', text: 'So, I can hear the criticisms now, then?' },
        { speaker: 'Researcher', text: "That's right. And perhaps you'll be able to tell me what can be done about them." },
        { speaker: 'Librarian', text: "I'll certainly do my best. Well, what would you like to start with?" },
        {
          speaker: 'Researcher',
          text: "The catalogues. I'm afraid many of the Science students complain that they're incomplete and out of date. They think they're really bad. Is there anything you can do to improve things there?"
        },
        {
          speaker: 'Librarian',
          text: 'Oh yes. We can either check all the cards and reprint them where necessary, or we can change to a computer system.'
        },
        { speaker: 'Researcher', text: 'How much would it cost to do the first?' },
        { speaker: 'Librarian', text: 'About six thousand pounds.' },
        { speaker: 'Researcher', text: 'And how long would it take?' },
        { speaker: 'Librarian', text: 'Oh, maybe three months.' },
        { speaker: 'Researcher', text: 'And how much would it cost to do the second?' },
        { speaker: 'Librarian', text: 'Change to a computer system? Yes, oh, about sixty thousand pounds.' },
        { speaker: 'Researcher', text: 'And how long would that take?' },
        { speaker: 'Librarian', text: "Oh, nine months, I'd say. About nine months." },
        {
          speaker: 'Researcher',
          text: "Thank you. Now... next I'd like to move on to the borrowing facilities. The Social Science students described these as rather disappointing. They complained that they were only allowed to borrow three books. Most of them felt they ought to be able to borrow more books, perhaps five or six for undergraduates and up to ten for graduates."
        },
        { speaker: 'Librarian', text: 'That may be possible.' },
        {
          speaker: 'Researcher',
          text: "Also, they'd like to be able to keep the books for a longer period, say three weeks instead of the present two."
        },
        { speaker: 'Librarian', text: "That also sounds reasonable. I'll see what I can do." }
      ],
      keyVocabulary: [
        {
          questionWord: 'About £6 000 vs £60 000',
          audioPhrase: 'six thousand pounds ... sixty thousand pounds',
          note: 'Keep track of which cost belongs to option 1 (reprinting cards) vs option 2 (computer system).',
          category: 'Number'
        },
        {
          questionWord: 'about a year',
          audioPhrase: "Oh, nine months, I'd say. About nine months.",
          note: 'Nine months is notably shorter than a year, making Q6 Inaccurate.',
          category: 'Distractor'
        },
        {
          questionWord: 'agreed to try to improve',
          audioPhrase: "That may be possible ... That also sounds reasonable. I'll see what I can do.",
          note: 'Polite administrative phrasing meaning he agrees to look into improving borrowing rules.',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 8
    // =========================================================================
    {
      id: 'u4-a08',
      unitId: 'unit-4',
      num: '8',
      title: 'Academic Counselling for Further Study',
      skillTag: 'Short Answers & Multiple Choice',
      audio: 'audio/unit-4/u4-a08.mp3',
      duration: '00:02:44',
      recommendedMinutes: 5,
      instructions:
        'You are going to hear a conversation between a student and a counsellor. Listen to the conversation and answer the questions.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–3',
          instruction: 'Answer the following questions by writing up to three words.',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'text',
              prompt: 'Where does the student come from? {{blank}}',
              answers: ['Italy'],
              displayAnswer: 'Italy'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'text',
              prompt: 'How long has the student been in this country? {{blank}}',
              answers: ['About six months', 'six months', 'about 6 months', '6 months'],
              displayAnswer: 'About six months'
            },
            {
              id: 'q3',
              num: '3',
              kind: 'text',
              prompt: 'What is the student studying at the moment? {{blank}}',
              answers: ['English'],
              displayAnswer: 'English'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 4–5',
          instruction: 'Circle the correct answer.',
          layout: 'list',
          items: [
            {
              id: 'q4',
              num: '4',
              kind: 'mcq',
              prompt: 'What does the student worry about now?',
              options: [
                { value: 'A', label: 'A. His English study hours.' },
                { value: 'B', label: 'B. That her qualifications may not be accepted here.' },
                { value: 'C', label: 'C. Her working experience in her own country.' },
                { value: 'D', label: 'D. Her tutoring at school.' }
              ],
              answers: ['B'],
              displayAnswer: 'B'
            },
            {
              id: 'q5',
              num: '5',
              kind: 'mcq',
              prompt: 'What kind of course does the counsellor suggest the student to apply for?',
              options: [
                { value: 'A', label: 'A. Civil engineering diploma course.' },
                { value: 'B', label: "B. Master's degree in English." },
                { value: 'C', label: 'C. English diploma.' },
                { value: 'D', label: "D. Master's in engineering." }
              ],
              answers: ['D'],
              displayAnswer: 'D'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 6–8',
          instruction: 'Write up to three words in the spaces provided.',
          layout: 'list',
          items: [
            {
              id: 'q6',
              num: '6',
              kind: 'text',
              prompt: 'Did the student study engineering at a university? {{blank}}',
              answers: ['Yes', 'Yes, she did'],
              displayAnswer: 'Yes'
            },
            {
              id: 'q7',
              num: '7',
              kind: 'text',
              prompt: 'How long did the student work for a big company? {{blank}}',
              answers: ['Two years', 'about two years', '2 years', 'about 2 years'],
              displayAnswer: 'Two years'
            },
            {
              id: 'q8',
              num: '8',
              kind: 'text',
              prompt: 'When does the counsellor suggest the student apply for a degree course? {{blank}}',
              answers: ['Next year', 'for next year'],
              displayAnswer: 'Next year'
            }
          ]
        }
      ],
      tapescript: [
        { section: 'Counselling Session', speaker: 'Counsellor', text: 'Good morning. Sit down, please.' },
        { speaker: 'Student', text: 'Good morning.' },
        { speaker: 'Counsellor', text: 'What can I do for you?' },
        {
          speaker: 'Student',
          text: "I've come for some advice. My name is Sophie Cole and I'm Italian. I came to this country about six months ago."
        },
        { speaker: 'Counsellor', text: 'Yes?' },
        {
          speaker: 'Student',
          text: "And I don't know if I can use my... qualifications here. Maybe I need to do another course. And then I'm worried about my English. You see, I'm worried about not understanding... er... people very well."
        },
        {
          speaker: 'Counsellor',
          text: 'I see. Mm... Well, I need to get a bit more information about you. What are you doing at the moment?'
        },
        { speaker: 'Student', text: "Now I'm studying English because my English is very poor." },
        { speaker: 'Counsellor', text: 'How many hours a week?' },
        { speaker: 'Student', text: 'Twelve hours a week.' },
        {
          speaker: 'Counsellor',
          text: 'Yes, but how many... well, never mind. What sort of job do you see yourself doing in this country?'
        },
        {
          speaker: 'Student',
          text: "Well, in this country... er... well, it seems that it's very difficult for me to get a job. They want experience in this country and I have not got any. My qualifications may not be accepted here and with... all the unemployment and everything I'm... I'm really worried."
        },
        { speaker: 'Counsellor', text: 'Yes, but... what kind of work do you want to do?' },
        {
          speaker: 'Student',
          text: "I'm a civil engineer, but that's not the problem. If I have a degree, I can work for myself."
        },
        { speaker: 'Counsellor', text: 'Do you have any engineering qualifications?' },
        { speaker: 'Student', text: 'Yes. I studied civil engineering at the university in Rome.' },
        { speaker: 'Counsellor', text: 'Oh, when was that?' },
        { speaker: 'Student', text: 'About three years ago.' },
        {
          speaker: 'Counsellor',
          text: 'Mmhmm. And then, what did you do? I mean did you have any work experience in your own country?'
        },
        {
          speaker: 'Student',
          text: 'Oh, yes. I worked for a big company for about two years after the university. Now, I would like to get... a Master degree in this country. But first I need to study more English.'
        },
        {
          speaker: 'Counsellor',
          text: 'Yes. I think you are quite right. First you need to improve your English, then you could start looking for a university and apply for the degree in engineering for next year. Have you enrolled in our intensive English courses?'
        },
        { speaker: 'Student', text: 'Yes.' },
        {
          speaker: 'Counsellor',
          text: 'I suggest you study English for another six months, then take the IELTS test. This test will check how well your English is and the score will be accepted by all the universities in the UK. Here is the IELTS test booklet. You can get more detail about this test.'
        },
        { speaker: 'Student', text: "That's a great help. Thank you very much." },
        { speaker: 'Counsellor', text: 'You are welcome.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Italy',
          audioPhrase: "I'm Italian ... at the university in Rome",
          note: 'Nationality ("Italian") must be converted into the country name ("Italy").',
          category: 'Synonym'
        },
        {
          questionWord: 'Two years',
          audioPhrase: 'About three years ago ... worked for a big company for about two years',
          note: 'Distinguish graduation timing ("three years ago") from job duration ("two years").',
          category: 'Number'
        },
        {
          questionWord: "Master's in engineering",
          audioPhrase: 'a Master degree in this country ... apply for the degree in engineering',
          note: 'Combine both speakers’ turns to match Option D.',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 9 (NO AUDIO FILE IN ARCHIVE)
    // =========================================================================
    {
      id: 'u4-a09',
      unitId: 'unit-4',
      num: '9',
      title: 'Ealing College Student & Medical Services',
      skillTag: 'Short Answers, Multi-Select MCQ & A/I/N',
      audio: 'audio/unit-4/u4-a09.mp3',
      duration: '00:02:25',
      recommendedMinutes: 5,
      instructions:
        'You are going to hear a talk about the services in Ealing College. Look at questions 1–10. Now listen to the first part of the talk and answer questions 1–10.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–4',
          instruction: 'Answer the questions by writing a few words.',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'text',
              prompt: 'Where are all student services to be found at the college?',
              answers: ['The North Building', 'North Building', 'in the North Building'],
              displayAnswer: 'The North Building'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'text',
              prompt: 'Are all students automatically members of the Student Union?',
              answers: ['Yes', 'Yes, they are'],
              displayAnswer: 'Yes'
            },
            {
              id: 'q3',
              num: '3',
              kind: 'text',
              prompt: 'What document do the students need to get their student cards?',
              answers: ['An enrolment receipt', 'enrolment receipt', 'enrollment receipt', 'an enrollment receipt', 'their receipt', 'receipt'],
              displayAnswer: 'An enrolment receipt'
            },
            {
              id: 'q4',
              num: '4',
              kind: 'text',
              prompt: 'Where do students go to get their student cards?',
              answers: ['The Student Union', 'Student Union'],
              displayAnswer: 'The Student Union'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 5–7',
          instruction: 'Circle the appropriate letter(s).',
          layout: 'list',
          items: [
            {
              id: 'q5',
              num: '5',
              kind: 'mcq-multi',
              prompt: 'When is the student health centre open?',
              options: [
                { value: 'A', label: 'A. From 9:30 to 8:45 on weekdays.' },
                { value: 'B', label: 'B. From 9:30 to 5:00 on Fridays.' },
                { value: 'C', label: 'C. From 9:30 to 5:00 on weekdays.' },
                { value: 'D', label: 'D. From 9:30 to 8:45 Monday to Thursday.' }
              ],
              answers: ['B', 'D'],
              displayAnswer: 'B, D'
            },
            {
              id: 'q6',
              num: '6',
              kind: 'mcq-multi',
              prompt: 'Circle the days when Dr. B. Kearns holds a surgery in the Medical Centre.',
              options: [
                { value: 'A', label: 'A. Monday and Tuesday mornings.' },
                { value: 'B', label: 'B. All weekday mornings except Friday.' },
                { value: 'C', label: 'C. Either Wednesday or Friday afternoons.' },
                { value: 'D', label: 'D. Thursday afternoons.' }
              ],
              answers: ['A', 'C', 'D'],
              displayAnswer: 'A, C, D'
            },
            {
              id: 'q7',
              num: '7',
              kind: 'mcq',
              prompt: 'Whom do students have to register with if they stay in England?',
              options: [
                { value: 'A', label: 'A. A college doctor.' },
                { value: 'B', label: 'B. Dr. B. Kearns.' },
                { value: 'C', label: 'C. A local doctor.' },
                { value: 'D', label: 'D. A hospital doctor.' }
              ],
              answers: ['C'],
              displayAnswer: 'C'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 8–10',
          instruction:
            'Indicate whether the following statements are accurate or not by writing A for an accurate statement, I for an inaccurate statement, or N if the information is not given.',
          layout: 'list',
          items: [
            {
              id: 'q8',
              num: '8',
              kind: 'choice-pill',
              prompt: 'The nurses will make appointments for you.',
              options: ['A', 'I', 'N'],
              answers: ['A'],
              displayAnswer: 'A'
            },
            {
              id: 'q9',
              num: '9',
              kind: 'choice-pill',
              prompt: 'Dr. Kearns can be found at her surgery any time during the day.',
              options: ['A', 'I', 'N'],
              answers: ['I'],
              displayAnswer: 'I'
            },
            {
              id: 'q10',
              num: '10',
              kind: 'choice-pill',
              prompt: "Dr. Kearns' surgery is located at No. 2 Ascott Avenue, W5.",
              options: ['A', 'I', 'N'],
              answers: ['A'],
              displayAnswer: 'A'
            }
          ]
        }
      ],
      tapescript: [
        {
          section: 'Ealing College Orientation (Part 1)',
          speaker: 'Speaker',
          text: "Welcome to Ealing College of Higher Education. Today I'll talk about student services at the college."
        },
        {
          speaker: 'Speaker',
          text: 'All student services are to be found in the North Building. Social life and some of the welfare services are run by the Student Union, of which all students are automatically members. After enrolment, take your receipt to the Student Union and they will give you your student card. Your student card also entitles you to membership in the Student and Staff Club.'
        },
        {
          speaker: 'Speaker',
          text: 'The Student Union will give you a handbook which gives more details on all the services offered plus more information on the health service, accommodation and so on.'
        },
        {
          speaker: 'Speaker',
          text: "Let's talk about medical services first. ECHE has a student health centre. The centre is open from 9:30 to 8:45 Monday to Thursday and from 9:30 to 5 on Fridays during term time. The college doctor, Dr. B. Kearns, holds a surgery in the Medical Centre four days a week: Monday and Tuesday mornings, Thursday afternoons and either Wednesday or Friday afternoons. The Nurse will tell you which on any particular week. Appointments for these are made through the nurses and are usually for the following day. Outside of these times Dr. Kearns can be found at her surgery which is located at No. 2 Ascott Avenue, W5 (very close to college). During your stay in England you must register with a local doctor and if you live in the London Borough of Ealing you can register with Dr. Kearns."
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'holds a surgery',
          audioPhrase: 'Dr. B. Kearns, holds a surgery in the Medical Centre four days a week',
          note: 'In British English, a doctor\'s "surgery" means consultation clinic hours or office.',
          category: 'Expression'
        },
        {
          questionWord: 'any time during the day',
          audioPhrase: 'Outside of these times Dr. Kearns can be found at her surgery',
          note: 'She is at her own surgery ONLY outside her Medical Centre clinic hours.',
          category: 'Distractor'
        },
        {
          questionWord: 'enrolment receipt',
          audioPhrase: 'After enrolment, take your receipt to the Student Union',
          note: 'British spelling "enrolment" (one "l") vs American "enrollment" (two "l"s).',
          category: 'Spelling'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 10
    // =========================================================================
    {
      id: 'u4-a10',
      unitId: 'unit-4',
      num: '10',
      title: 'College Counselling Services',
      skillTag: 'Short Answers, Multi-Select MCQ & A/I/N',
      audio: 'audio/unit-4/u4-a10.mp3',
      duration: '00:02:22',
      recommendedMinutes: 5,
      instructions:
        'You will hear the last part of the talk about the services in the college. Look at questions 1–10. Now listen to the rest of the talk and answer questions 1–10.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–4',
          instruction: 'Answer the following questions by writing a number or up to three words.',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'text',
              prompt: 'Who is Ms. Penny Rawson? {{blank}}',
              answers: ['A counsellor', 'counsellor', 'a counselor', 'counselor'],
              displayAnswer: 'A counsellor'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'text',
              prompt: 'What is Ms. Rawson going to discuss? {{blank}}',
              answers: [
                "A counsellor's role",
                'Counselling services',
                'their role',
                "a counselor's role",
                'counseling services',
                'the counselling services'
              ],
              displayAnswer: "A counsellor's role / Counselling services"
            },
            {
              id: 'q3',
              num: '3',
              kind: 'text',
              prompt: 'How many counsellors are there in the college? {{blank}}',
              answers: ['2', 'two'],
              displayAnswer: '2'
            },
            {
              id: 'q4',
              num: '4',
              kind: 'text',
              prompt: 'Are counsellors full-time at the college? {{blank}}',
              answers: ['Yes', 'Yes, they are'],
              displayAnswer: 'Yes'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 5–6',
          instruction: 'Circle the appropriate letter(s).',
          layout: 'list',
          items: [
            {
              id: 'q5',
              num: '5',
              kind: 'mcq-multi',
              prompt: 'Circle the ways students are referred to the counsellors.',
              options: [
                { value: 'A', label: 'A. By themselves.' },
                { value: 'B', label: 'B. By their parents.' },
                { value: 'C', label: 'C. By their teachers.' },
                { value: 'D', label: 'D. By a tutor.' }
              ],
              answers: ['A', 'D'],
              displayAnswer: 'A, D'
            },
            {
              id: 'q6',
              num: '6',
              kind: 'mcq',
              prompt: 'How do counsellors meet students?',
              options: [
                { value: 'A', label: 'A. See the students only individually.' },
                { value: 'B', label: 'B. See the students only in groups.' },
                { value: 'C', label: 'C. See the students in any way necessary.' },
                { value: 'D', label: 'D. See the students only in the courses.' }
              ],
              answers: ['C'],
              displayAnswer: 'C'
            }
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 7–10',
          instruction:
            'Indicate whether the following statements are accurate or not by writing A for an accurate statement, I for an inaccurate statement, or N if the information is not given.',
          layout: 'list',
          items: [
            {
              id: 'q7',
              num: '7',
              kind: 'choice-pill',
              prompt: "Counselling Service can solve all students' problems.",
              options: ['A', 'I', 'N'],
              answers: ['N'],
              displayAnswer: 'N'
            },
            {
              id: 'q8',
              num: '8',
              kind: 'choice-pill',
              prompt: 'Counselling Service is a confidential service.',
              options: ['A', 'I', 'N'],
              answers: ['A'],
              displayAnswer: 'A'
            },
            {
              id: 'q9',
              num: '9',
              kind: 'choice-pill',
              prompt: 'Counselling Service has a small fee.',
              options: ['A', 'I', 'N'],
              answers: ['I'],
              displayAnswer: 'I'
            },
            {
              id: 'q10',
              num: '10',
              kind: 'choice-pill',
              prompt: 'No one, according to Ms. Rawson, ever has problems at this university.',
              options: ['A', 'I', 'N'],
              answers: ['I'],
              displayAnswer: 'I'
            }
          ]
        }
      ],
      tapescript: [
        {
          section: 'College Counselling Orientation (Part 2)',
          speaker: 'Host',
          text: "Last time I talked about the student services in the college. Today I'd like to talk about the Counselling Services."
        },
        {
          speaker: 'Host',
          text: 'The College Counselling Service is located in the North Building. The Counsellors are Ms. Penny Rawson and Ms. Ann David. I have asked Ms. Rawson to join us today to discuss their role. Ms. Rawson...'
        },
        {
          speaker: 'Ms. Rawson',
          text: "Thank you. Both Ann and I are full-time counsellors. Students either come to us on their own or are referred to us by a tutor. We see students individually, run group therapy sessions and courses of sessions as we think necessary. We are here to help with any problems, no matter how great or small, such as homesickness, relationship difficulties, death and separation, personal problems, undue stress due to work and so on. You will not be the first to be homesick, find college life stressful, or decisions problematic. So please don't hesitate to come and have a chat if there is anything bothering you."
        },
        {
          speaker: 'Ms. Rawson',
          text: "This is a confidential service but we are willing to arrange with your course directors, your tutors, Student Union officers, career department or doctors. We can also put you in touch with outside counselling services. As a part of the university, all counselling is free of charge for full-time students. I know some of you may feel that seeing a counsellor has a stigma attached to it, but let me assure you even the best balanced individuals encounter situations where they need someone to talk with. So please don't hesitate."
        },
        {
          speaker: 'Ms. Rawson',
          text: "You're welcome to make use of this service. We hope you will enjoy your studies at the university. Thank you."
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'By themselves',
          audioPhrase: 'come to us on their own',
          note: '"On their own" paraphrases self-referral ("by themselves").',
          category: 'Synonym'
        },
        {
          questionWord: 'solve all problems (Not Given)',
          audioPhrase: 'We are here to help with any problems',
          note: 'Offering help with any problem does not state they can solve every problem.',
          category: 'Distractor'
        },
        {
          questionWord: 'has a small fee',
          audioPhrase: 'all counselling is free of charge for full-time students',
          note: '"Free of charge" directly contradicts paying a fee.',
          category: 'Distractor'
        }
      ]
    },
    {
      id: 'u4-a11',
      unitId: 'unit-4',
      num: '11',
      title: 'Opening a Barclays Instant Account',
      skillTag: 'Short Answers & Financial Details',
      audio: 'audio/unit-4/u4-a11.mp3',
      duration: '00:02:06',
      recommendedMinutes: 5,
      instructions: 'Listen to Susan talk to a bank clerk and answer the questions.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–8',
          instruction: 'Answer using a few words or a number.',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'Which account does the clerk recommend?', answers: ['Instant Account', 'An Instant Account'], displayAnswer: 'Instant Account' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'Name one facility included with the account.', answers: ['Cashcard', 'A cashcard', 'Deposit book', 'A deposit book'], displayAnswer: 'Cashcard or deposit book' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'Which usual current-account item is not included?', answers: ['A chequebook', 'Chequebook', 'Cheque book'], displayAnswer: 'A chequebook' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'What interest rate applies to a balance below £500?', answers: ['5.25%', '5.25'], displayAnswer: '5.25%' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'What is the higher interest rate for a balance of £500 or more?', answers: ['7.25%', '7.25'], displayAnswer: '7.25%' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'How can Susan withdraw money without a chequebook?', answers: ['Use her cashcard', 'Visit her branch', 'Use her card or visit her branch'], displayAnswer: 'Use her cashcard or visit her branch' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'What does the account statement provide?', answers: ['A permanent record of income and expenditure', 'A record of income and expenditure'], displayAnswer: 'A permanent record of income and expenditure' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'What can Susan use to check her balance?', answers: ['Her cashcard', 'Cashcard'], displayAnswer: 'Her cashcard' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Susan', text: 'Good morning. I’d like to open a bank account. I’ll be a college student, supporting myself, and need a safe place for my money with easy access.' },
        { speaker: 'Clerk', text: 'You could open an Instant Account. It is an interest account with the usual current-account facilities, such as a cashcard and deposit book, except a chequebook. If your balance is up to £500, the interest is 5.25%. A balance of £500 or over attracts a higher rate, up to 7.25%. You can withdraw money with your card at Barclays machines or by visiting your branch.' },
        { speaker: 'Susan', text: 'How can I find out how much money I have in my account?' },
        { speaker: 'Clerk', text: 'You can ask your branch how often to receive a statement. It provides a permanent record of income and expenditure, shows each transaction and the balance remaining at the end of each day. You can also use your cashcard to check your balance.' },
        { speaker: 'Susan', text: 'That’s fine. I think I’ll open an Instant Account.' }
      ],
      keyVocabulary: [
        { questionWord: 'balance of £500 or over', audioPhrase: 'five hundred or over', note: 'The higher interest rate applies starting at exactly £500.', category: 'Number' },
        { questionWord: 'statement', audioPhrase: 'a permanent record of income and expenditure', note: 'A statement summarizes account transactions and balance.', category: 'Synonym' }
      ]
    },
    {
      id: 'u4-a12',
      unitId: 'unit-4',
      num: '12',
      title: 'Journalism Job Interview',
      skillTag: 'Short Answers & Paraphrase',
      audio: 'audio/unit-4/u4-a12.mp3',
      duration: '00:03:10',
      recommendedMinutes: 6,
      instructions: 'Listen to Peter Wilson’s preliminary interview and answer the questions.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–10',
          instruction: 'Answer with a few words.',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'Which newspaper does Peter currently work for?', answers: ['Evening News', 'The Evening News'], displayAnswer: 'Evening News' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'How long has Peter held his present position?', answers: ['More than three years', 'Over three years', '3 years'], displayAnswer: 'More than three years' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'Why does Peter want to change jobs?', answers: ['He wants to get promoted', 'Promotion', 'He is ambitious'], displayAnswer: 'He wants to get promoted' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'What does Peter like most about his current job?', answers: ['Room for initiative', 'Making decisions', 'He is given room for initiative'], displayAnswer: 'Room for initiative' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'Does Peter mind working irregular hours?', answers: ['No', 'No, he does not', 'He does not mind'], displayAnswer: 'No' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'Which university did Peter attend?', answers: ['Leeds University', 'The University of Leeds', 'Leeds'], displayAnswer: 'Leeds University' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'What diploma did Peter complete after changing courses?', answers: ['Social and Public Policy', 'A postgraduate diploma in Social and Public Policy'], displayAnswer: 'A postgraduate diploma in Social and Public Policy' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'What was Peter’s first course at university?', answers: ['Design', 'A diploma course in design'], displayAnswer: 'A diploma course in design' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'In what year did Peter leave university?', answers: ['2002'], displayAnswer: '2002' },
            { id: 'q10', num: '10', kind: 'text', prompt: 'How long was Peter unemployed after leaving university?', answers: ['About two months', 'Two months'], displayAnswer: 'About two months' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Jane Smith', text: 'Please sit down, Mr. Wilson. This is a short preliminary interview. I’d like to talk about your present job and what you have done up till now.' },
        { speaker: 'Peter Wilson', text: 'I work for Evening News. I left university in 2002, was unemployed for about two months, and travelled around Britain for a few weeks, so I have held my present position for more than three years. I like my job and the salary is fine, but I’m ambitious and keen to get promoted.' },
        { speaker: 'Peter Wilson', text: 'My colleagues are nice and there’s a good cooperative atmosphere. I regularly write articles about events at home and in the world, so I have to make decisions and be responsible for what I write. I like having room for initiative. I don’t mind long or irregular hours; I often had to work at night.' },
        { speaker: 'Peter Wilson', text: 'After leaving school I started a diploma course in design at Leeds University, but changed courses and did a postgraduate diploma in Social and Public Policy instead.' },
        { speaker: 'Jane Smith', text: 'Good, and have you done any courses since?' }
      ],
      keyVocabulary: [
        { questionWord: 'keen to get promoted', audioPhrase: 'ambitious and keen to get promoted', note: 'Peter’s reason is career progression, not dissatisfaction with pay.', category: 'Synonym' },
        { questionWord: 'room for initiative', audioPhrase: 'I must be responsible ... They give me lots of room for initiative', note: 'This is what Peter says he likes most about the job.', category: 'Expression' }
      ]
    },
    {
      id: 'u4-a13',
      unitId: 'unit-4',
      num: '13',
      title: 'British Medical Scheme, Hospitals & Dental Care',
      skillTag: 'Short Answers & Numbers',
      audio: 'audio/unit-4/u4-a13.mp3',
      duration: '00:04:36',
      recommendedMinutes: 7,
      instructions: 'Listen to the Student Union officer explain healthcare for overseas students.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–10',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'How long must a course last for a student to qualify for NHS treatment?', answers: ['Six months or more', 'At least six months', '6 months'], displayAnswer: 'Six months or more' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'What is the 1987 charge for each item of medicine?', answers: ['£2.40', '2 pounds 40', '2.40'], displayAnswer: '£2.40' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'Who should an eligible student register with?', answers: ['A local doctor', 'Any doctor close to where they live'], displayAnswer: 'A local doctor' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'What will an accepted patient receive by post?', answers: ['A medical card'], displayAnswer: 'A medical card' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'What does the medical card carry?', answers: ['The National Health Service number', 'NHS number'], displayAnswer: 'The NHS number' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'Which hospital treatment is free for everyone?', answers: ['Casualty or emergency treatment', 'Emergency treatment after accidents'], displayAnswer: 'Casualty or emergency treatment' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'What is the possible charge for basic dental treatment?', answers: ['Up to £17', '£17', '17 pounds'], displayAnswer: 'Up to £17' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'How often is a free NHS dental check-up available?', answers: ['Every six months', 'Six-monthly', 'Twice a year'], displayAnswer: 'Every six months' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'Where can students find lists of NHS dentists?', answers: ['At local main post offices', 'Local post offices', 'Post offices'], displayAnswer: 'At local main post offices' },
            { id: 'q10', num: '10', kind: 'text', prompt: 'What should a student do if a doctor cannot accept them as a patient?', answers: ['Try elsewhere or contact the local Family Practitioner Committee', 'Contact the Family Practitioner Committee'], displayAnswer: 'Try elsewhere or contact the local Family Practitioner Committee' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Student', text: 'I’d like to know about the British Medical Scheme. Can I use British doctors if I fall ill?' },
        { speaker: 'Officer', text: 'If your course is six months or more, you are entitled to treatment from the National Health Service as if you were a British citizen. Doctor consultations are free, but you pay toward the cost of medicines. In 1987 this is £2.40 for each item. You are also entitled to free treatment in British hospitals. Make sure the doctor knows you want NHS treatment, since doctors also have private patients.' },
        { speaker: 'Officer', text: 'If eligible, register with a doctor close to where you live. If accepted, you will receive a medical card by post carrying your NHS number. If the doctor cannot accept you, try elsewhere or contact the local Family Practitioner Committee. Hospitals provide specialist treatment or treatment requiring an extended stay. Casualty or emergency treatment after accidents is free for everyone. Find out which local hospitals provide it.' },
        { speaker: 'Officer', text: 'Lists of dentists providing NHS treatment are available at local main post offices. You do not register with a dentist, but check whether the dentist will accept you for NHS treatment. Basic dental treatment could cost up to £17. Give notice if you cannot attend an appointment. The NHS entitles you to a free six-monthly check-up.' }
      ],
      keyVocabulary: [
        { questionWord: 'six months or more', audioPhrase: 'registered on a course of six months or longer', note: 'Eligibility includes courses lasting exactly six months.', category: 'Number' },
        { questionWord: 'NHS number', audioPhrase: 'a medical card ... will carry your National Health Service number', note: 'The number is printed on the medical card sent by post.', category: 'Number' }
      ]
    },
    {
      id: 'u4-a14',
      unitId: 'unit-4',
      num: '14',
      title: 'A Polytechnic College Welcome',
      skillTag: 'Short Answers & Main Ideas',
      audio: 'audio/unit-4/u4-a14.mp3',
      duration: '00:02:36',
      recommendedMinutes: 5,
      instructions: 'Listen to the college director describe the institution and its students.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–10',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'What kind of institution does the director aim to create?', answers: ['A student-centred institution', 'Student-centred'], displayAnswer: 'A student-centred institution' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'What is the institution’s special emphasis?', answers: ['Flexibility'], displayAnswer: 'Flexibility' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'Which two qualities are considered alongside formal qualifications?', answers: ['Motivation and commitment', 'Motivation and commitment to study'], displayAnswer: 'Motivation and commitment to study' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'How many academic staff are employed?', answers: ['500', 'Five hundred'], displayAnswer: '500' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'How many support staff are employed?', answers: ['500', 'Five hundred'], displayAnswer: '500' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'What kind of institution does the student body show the college is close to being?', answers: ['A polytechnic for the whole community', 'Polytechnic for the whole community'], displayAnswer: 'A polytechnic for the whole community' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'What does the college promise to do for a suitable applicant?', answers: ['Find them a place', 'Find a place'], displayAnswer: 'Find them a place' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'Name one area students may study.', answers: ['Scientific knowledge', 'Technological knowledge', 'Commercial knowledge', 'Environmental, social or cultural issues'], displayAnswer: 'Any stated study area' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'What kind of student population has the college developed experience in serving?', answers: ['A diverse student population', 'Students with differing needs'], displayAnswer: 'A diverse student population' },
            { id: 'q10', num: '10', kind: 'text', prompt: 'How does the college aim to make students’ experience?', answers: ['Enjoyable, stimulating and educationally rewarding'], displayAnswer: 'Enjoyable, stimulating and educationally rewarding' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Director', text: 'Many of you already have a firm idea of what you wish to study; others are still searching. Whatever your situation, I hope we have a course that meets your needs. Our firm aim is to be a student-centred institution, with a special emphasis on flexibility. We judge people on their motivation and commitment to study as much as, if not more than, formal qualifications.' },
        { speaker: 'Director', text: 'Some students come directly from school or college; others return after a gap. Some seek skills for a particular profession, while others retrain or give their careers a new direction. Students study scientific, technological and commercial subjects, or explore environmental, social and cultural issues. This diversity suggests that we are close to being a polytechnic for the whole community.' },
        { speaker: 'Director', text: 'We have probably the longest experience of understanding and dealing with the differing needs of a diverse student population. We have 500 academic staff and a further 500 support staff committed to good teaching, high standards and student care. If we consider you suitable, we will do our best to find you a place and make your experience enjoyable, stimulating and educationally rewarding.' }
      ],
      keyVocabulary: [
        { questionWord: 'student-centred', audioPhrase: 'our firm aim is to be a student-centred institution', note: 'The college describes its approach as focused on students’ needs.', category: 'Synonym' },
        { questionWord: 'motivation and commitment', audioPhrase: 'as much as, if not more than, formal qualifications', note: 'These qualities are given at least equal weight to formal qualifications.', category: 'Distractor' }
      ]
    },
    {
      id: 'u4-a15',
      unitId: 'unit-4',
      num: '15',
      title: 'Bell College Overview',
      skillTag: 'Short Answers & Multiple Choice',
      audio: 'audio/unit-4/u4-a15.mp3',
      duration: '00:02:25',
      recommendedMinutes: 5,
      instructions: 'Listen to the introduction to Bell College and answer questions 1–10.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–10',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'What is one aim of Bell College?', answers: ['Foster international understanding', 'Develop teaching English as a foreign language', 'Make a positive contribution to English teaching'], displayAnswer: 'Foster international understanding' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'Who is the residential setting intended for?', answers: ['Adult students from abroad', 'Adult overseas students'], displayAnswer: 'Adult students from abroad' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'What kind of organization runs Bell College?', answers: ['Bell Educational Trust', 'A non-profit-making educational foundation'], displayAnswer: 'Bell Educational Trust' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'What is the minimum age for students?', answers: ['18', '18 years old', 'Eighteen'], displayAnswer: '18' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'How many students live on campus?', answers: ['160', 'A hundred and sixty'], displayAnswer: '160' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'How many students live with local families?', answers: ['70 or 80', 'Seventy or eighty', '70–80'], displayAnswer: '70 or 80' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'Name one of the three course areas.', answers: ['Main English Programme', 'Teacher Training', 'English for Specific Purposes'], displayAnswer: 'Any one course area' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'How many nationalities are represented in the international community?', answers: ['Thirty or more', '30 or more', 'Over 30'], displayAnswer: 'Thirty or more' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'What medical facility does the college have?', answers: ['Its own medical centre', 'A medical centre'], displayAnswer: 'Its own medical centre' },
            { id: 'q10', num: '10', kind: 'text', prompt: 'When are sporting, cultural and social activities provided?', answers: ['In the evenings and at weekends', 'Evenings and weekends'], displayAnswer: 'In the evenings and at weekends' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Speaker', text: 'Welcome to Bell College. Its aims are to foster international understanding through high-standard educational courses, provide a residential setting for adult students from abroad, and contribute positively to teaching English as a foreign language. Bell College is one of a group of schools run by the Bell Educational Trust, a non-profit-making educational foundation.' },
        { speaker: 'Speaker', text: 'The college offers an attractive environment for study and leisure for students aged 18 or over. One hundred and sixty students live in single and twin study bedrooms on campus, and a further seventy or eighty live with carefully selected local families. The college has common-room facilities, gardens, sports fields, a modern learning centre, a library and computer networks.' },
        { speaker: 'Speaker', text: 'Courses are offered in the Main English Programme, Teacher Training and English for Specific Purposes. The teaching staff are qualified native speakers with experience around the world. The college community includes thirty or more nationalities, has its own medical centre, and provides sporting, cultural and social activities in the evenings and at weekends.' }
      ],
      keyVocabulary: [
        { questionWord: 'residential setting', audioPhrase: 'adult students from abroad', note: 'The college combines study with accommodation.', category: 'Synonym' },
        { questionWord: 'English for Specific Purposes', audioPhrase: 'a wide range of courses ... in three areas', note: 'Keep the three course areas distinct when selecting a response.', category: 'Expression' }
      ]
    },
    {
      id: 'u4-a16',
      unitId: 'unit-4',
      num: '16',
      title: 'Looking After Peter’s Cats',
      skillTag: 'Short Answers & Listening for Corrections',
      audio: 'audio/unit-4/u4-a16.mp3',
      duration: '00:02:57',
      recommendedMinutes: 5,
      instructions: 'Listen to Anna and Peter discuss looking after his cats while he is away.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–10',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'How long will Peter be away?', answers: ['A week', 'One week'], displayAnswer: 'A week' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'How many cats does Peter have?', answers: ['Two', '2'], displayAnswer: 'Two' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'What special condition does one cat have?', answers: ['She is pregnant', 'Pregnant'], displayAnswer: 'She is pregnant' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'How many kittens did the mother cat have last time?', answers: ['Six', '6'], displayAnswer: 'Six' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'How long does the mother nurse the kittens?', answers: ['Five to six weeks', '5–6 weeks', '5 to 6 weeks'], displayAnswer: 'Five to six weeks' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'What should Anna feed the mother cat?', answers: ['Cat food and milk', 'Milk and cat food'], displayAnswer: 'Cat food and milk' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'How often should Anna give the mother milk?', answers: ['Two or three times a day', '2 or 3 times a day', '2–3 times daily'], displayAnswer: 'Two or three times a day' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'What does Peter offer to bring?', answers: ['A large bottle of fresh milk and a large box of cat food', 'Fresh milk and cat food'], displayAnswer: 'Fresh milk and cat food' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'How can Anna tell that the mother cat is about to have kittens?', answers: ['She spends more time in her box and meows', 'Spends more time in her box and meows'], displayAnswer: 'She spends more time in her box and meows' },
            { id: 'q10', num: '10', kind: 'text', prompt: 'What was the condition of Anna’s old box?', answers: ['Worn out and a bit dirty', 'Worn out and dirty'], displayAnswer: 'Worn out and a bit dirty' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Peter', text: 'I’m going to London for a week and need a home for my two cats.' },
        { speaker: 'Anna', text: 'I think I still have a box, but it is pretty worn out and a bit dirty.' },
        { speaker: 'Peter', text: 'That will be all right as long as you clean it up. One of the cats is pregnant and will be delivering pretty soon.' },
        { speaker: 'Anna', text: 'I’m a little nervous. How will I know when she is going to have the babies?' },
        { speaker: 'Peter', text: 'The mother starts spending more time in her box and meowing a lot. She looks after her babies; she had six last time. The mother nurses them for about five to six weeks. Just give her cat food and fresh milk. She needs milk two or three times a day.' },
        { speaker: 'Anna', text: 'Why don’t you bring what they need, so I won’t have to worry about it?' },
        { speaker: 'Peter', text: 'I’ll bring a big bottle of fresh milk and a large box of cat food. I’ll be away for a week.' }
      ],
      keyVocabulary: [
        { questionWord: 'spends more time in her box', audioPhrase: 'starts spending more time in her box and starts meowing a lot', note: 'These are signs that the mother cat is ready to have kittens.', category: 'Expression' },
        { questionWord: 'fresh milk', audioPhrase: 'No, just fresh milk.', note: 'Anna asks whether the milk should be hot; Peter corrects her.', category: 'Distractor' }
      ]
    },
    {
      id: 'u4-a17',
      unitId: 'unit-4',
      num: '17',
      title: 'Reducing Sugar in the Diet',
      skillTag: 'Short Answers & Advice',
      audio: 'audio/unit-4/u4-a17.mp3',
      duration: '00:03:13',
      recommendedMinutes: 5,
      instructions: 'Listen to the talk about sugar, dental health and practical ways to reduce sugar.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–10',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'What two health reasons are given for eating less sugar?', answers: ['To prevent tooth decay and avoid overweight', 'Dental decay and excess calories', 'Teeth and weight'], displayAnswer: 'To protect teeth and avoid overweight' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'What do bacteria feed on to form plaque and acid?', answers: ['Carbohydrates', 'Sugar and starch'], displayAnswer: 'Carbohydrates (sugar and starch)' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'What is the worst habit for teeth mentioned?', answers: ['Nibbling sweet things between meals', 'Eating sweets between meals'], displayAnswer: 'Nibbling sweet things between meals' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'Which type of toothpaste is recommended?', answers: ['Fluoride toothpaste', 'Toothpaste with fluoride'], displayAnswer: 'Fluoride toothpaste' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'Name one suggested low-sugar snack.', answers: ['Fresh fruit', 'Raw vegetables', 'Crackers', 'Milk', 'Low-fat natural yogurt'], displayAnswer: 'Fresh fruit / vegetables / crackers / milk / low-fat yogurt' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'Which dried fruit is mentioned as high in sugar?', answers: ['Raisins'], displayAnswer: 'Raisins' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'What could be used instead of sugar in tea or coffee?', answers: ['Sweeteners', 'A sweetener'], displayAnswer: 'Sweeteners' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'Which foods should be cut back on in cooking?', answers: ['Sugar', 'The sugar used in cooking'], displayAnswer: 'Sugar' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'What can plaque prevent from removing bacteria?', answers: ['Saliva'], displayAnswer: 'Saliva' },
            { id: 'q10', num: '10', kind: 'text', prompt: 'What should people do regularly to help remove particles from their teeth?', answers: ['Brush regularly with fluoride toothpaste', 'Regular brushing', 'Brush their teeth'], displayAnswer: 'Brush regularly, preferably with fluoride toothpaste' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Speaker', text: 'Welcome to The Food We Eat, sponsored by Safeway. Today we are talking about sugar. Doctors advise eating less sugar for two reasons: sugar consumption is linked to tooth decay, and sugar is a source of calories that can contribute to being overweight.' },
        { speaker: 'Speaker', text: 'Bacteria in the mouth feed on carbohydrates—sugar and starch—to form plaque and acid. Plaque is a sticky coating that prevents bacteria from being removed by saliva, and acid attacks the tooth. Avoid sticky foods such as sweets. Brush regularly, preferably with fluoride toothpaste. The worst thing is to nibble sweet things between meals.' },
        { speaker: 'Speaker', text: 'Gradually cut down sugar in tea and coffee or switch to sweeteners. Choose snacks with less sugar, such as fresh fruit, raw vegetables, crackers, milk or low-fat natural yogurt; remember that raisins contain lots of sugar. Look for reduced-sugar alternatives, including diet drinks, yogurts, jams and sauces. Gradually reduce the sugar used in cooking, especially baking.' }
      ],
      keyVocabulary: [
        { questionWord: 'plaque', audioPhrase: 'a sticky coating that prevents the bacteria from being removed by saliva', note: 'The talk links plaque formation with tooth decay.', category: 'Expression' },
        { questionWord: 'cut down', audioPhrase: 'Gradually cut down the sugar', note: 'Reduce the amount step by step rather than stopping suddenly.', category: 'Synonym' }
      ]
    },
    {
      id: 'u4-a18',
      unitId: 'unit-4',
      num: '18',
      title: 'Au Pair Rules in the UK',
      skillTag: 'Short Answers & Conditions',
      audio: 'audio/unit-4/u4-a18.mp3',
      duration: '00:03:08',
      recommendedMinutes: 6,
      instructions: 'Listen to the talk about au pair eligibility, duties and stay conditions.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–10',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'Who can become an au pair under the rules described?', answers: ['A single girl without dependants', 'A single girl'], displayAnswer: 'A single girl without dependants' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'How many hours a day may she help in the house?', answers: ['Up to five hours', '5 hours'], displayAnswer: 'Up to five hours' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'What is the weekly pocket-money range?', answers: ['£15–£20', '15 to 20 pounds', '£15 to £20'], displayAnswer: '£15–£20' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'How many completely free days should she have each week?', answers: ['One', '1'], displayAnswer: 'One day' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'What is the minimum age when she first becomes an au pair?', answers: ['17', 'Seventeen'], displayAnswer: '17' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'What is the maximum age when she first becomes an au pair?', answers: ['27', 'Twenty-seven'], displayAnswer: '27' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'What is the longest total period she may stay in the UK as an au pair?', answers: ['Two years', '2 years'], displayAnswer: 'Two years' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'Which countries should her nationality be from?', answers: ['A Western European country', 'Western Europe'], displayAnswer: 'A Western European country' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'What should an eligible au pair bring when registering with the police?', answers: ['Her passport and two passport-size photographs', 'Passport and two photographs'], displayAnswer: 'Her passport and two passport-size photographs' },
            { id: 'q10', num: '10', kind: 'text', prompt: 'What is the approximate police registration fee?', answers: ['£25', '25 pounds', '25'], displayAnswer: 'About £25' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Speaker', text: 'An au pair is a single girl without dependants who comes to the UK to learn English and live as part of an English-speaking family. She is not a domestic servant, but may help with light housework and childcare for up to five hours a day for pocket money. She should have one day each week completely free, be able to attend language classes and religious services if she wishes, receive £15–£20 a week and have her own room.' },
        { speaker: 'Speaker', text: 'An au pair must be a single girl aged at least 17 and no older than 27 when she first becomes an au pair. She must be a national of a Western European country. The longest she may stay in the UK as an au pair is two years. Au pair duties are not regarded as employment.' },
        { speaker: 'Speaker', text: 'An au pair from a country outside the Commonwealth or European Community who is admitted for longer than six months will normally have to register with the police. She must take her passport and two passport-size photographs to a police station and pay a fee of about £25. She should apply to extend her stay before the permitted period runs out and may change host families if the new arrangements are also those of an au pair.' }
      ],
      keyVocabulary: [
        { questionWord: 'up to five hours', audioPhrase: 'may help in the house for up to 5 hours a day', note: 'The figure is a daily maximum, not a weekly total.', category: 'Number' },
        { questionWord: 'not regarded as employment', audioPhrase: 'light household duties ... are not regarded as employment', note: 'Au pair household duties are treated differently from taking a job.', category: 'Distractor' }
      ]
    },
    {
      id: 'u4-a19',
      unitId: 'unit-4',
      num: '19',
      title: 'Booking a July Holiday',
      skillTag: 'Short Answers & Corrected Preferences',
      audio: 'audio/unit-4/u4-a19.mp3',
      duration: '00:03:39',
      recommendedMinutes: 6,
      instructions: 'Listen to two customers discuss dates, destinations and prices with a travel agent.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–10',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'In which month must the holiday take place?', answers: ['July'], displayAnswer: 'July' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'When can Customer 2 begin her holiday?', answers: ['July 7', 'The seventh of July', '7 July'], displayAnswer: 'July 7' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'By what date must Customer 1 be back?', answers: ['Before July 23', 'Before the 23rd', 'Before the twenty-third'], displayAnswer: 'Before July 23' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'What length of holiday do they ask the agent to find?', answers: ['Two weeks', 'A fortnight', 'Fourteen nights'], displayAnswer: 'Two weeks' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'Why do they reject France?', answers: ['It was crowded with noisy, drunk teenagers', 'Too noisy and crowded'], displayAnswer: 'It was crowded and noisy' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'How much is the Sweden holiday offer?', answers: ['£540', '540 pounds'], displayAnswer: '£540' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'What is the price of the Portugal offer in Albufeira?', answers: ['£385', '385 pounds'], displayAnswer: '£385' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'Which departure airport do the customers prefer?', answers: ['Manchester', 'Glasgow', 'Manchester or Glasgow'], displayAnswer: 'Manchester or Glasgow' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'What was the price of the Italian holiday in Sorrento?', answers: ['£345', '345 pounds'], displayAnswer: '£345' },
            { id: 'q10', num: '10', kind: 'text', prompt: 'On what date did the Sorrento holiday depart?', answers: ['July 14', '14 July', 'The fourteenth'], displayAnswer: 'July 14' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Customer 1', text: 'We’d like to book a holiday for July, somewhere hot. I have the whole month except the last five days, but my friend cannot start until the seventh, so it will have to be the middle two weeks. I must be back before the twenty-third.' },
        { speaker: 'Customer 2', text: 'We do not want France again. It was packed with noisy teenagers. We definitely want somewhere quieter, and we don’t mind paying a bit more for peace and quiet.' },
        { speaker: 'Agent', text: 'For Italy, I have fourteen nights bed and breakfast in Sorrento for £345 from Manchester on the fourteenth.' },
        { speaker: 'Customer 1', text: 'That will not do; we would not get back until the twenty-eighth.' },
        { speaker: 'Agent', text: 'Sweden is two weeks, half-board, for £540 from Manchester.' },
        { speaker: 'Customer 2', text: 'That seems too much.' },
        { speaker: 'Agent', text: 'Portugal is another possibility: fourteen nights in Albufeira, half-board, from Gatwick for £385.' },
        { speaker: 'Customer 1', text: 'We would prefer a flight from the north somewhere, perhaps Manchester or even Glasgow.' }
      ],
      keyVocabulary: [
        { questionWord: 'the middle two weeks', audioPhrase: 'my friend here doesn’t start until the seventh ... the middle two weeks', note: 'The shared dates must fit both customers’ availability.', category: 'Distractor' },
        { questionWord: 'peace and quiet', audioPhrase: 'somewhere quieter this year', note: 'The customers’ key preference is a quieter resort, not a specific country.', category: 'Synonym' }
      ]
    },
    {
      id: 'u4-a20',
      unitId: 'unit-4',
      num: '20',
      title: 'The History of Tea in Britain',
      skillTag: 'Lecture Notes & Historical Dates',
      audio: 'audio/unit-4/u4-a20.mp3',
      duration: '00:04:45',
      recommendedMinutes: 7,
      instructions: 'Listen to the talk about the history of tea drinking in Britain and complete the notes.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–15',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'In which centuries did the English custom of drinking tea begin?', answers: ['The seventeenth and eighteenth centuries', '17th and 18th centuries'], displayAnswer: 'The seventeenth and eighteenth centuries' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'What was the first coffee house to offer tea called?', answers: ['Tom’s Coffee House', 'Toms Coffee House'], displayAnswer: 'Tom’s Coffee House' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'In what year did it first offer tea?', answers: ['1706'], displayAnswer: '1706' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'Who owned Tom’s Coffee House?', answers: ['Thomas Twining'], displayAnswer: 'Thomas Twining' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'Under what sign did Twining open a tea shop?', answers: ['The Golden Lion'], displayAnswer: 'The Golden Lion' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'Who is credited with introducing the small four o’clock meal with tea?', answers: ['The Duchess of Bedford', 'Duchess of Bedford'], displayAnswer: 'The Duchess of Bedford' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'When did the first shipment of Assam tea arrive in Britain?', answers: ['1839'], displayAnswer: '1839' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'When did the first limited shipments of Ceylon tea begin to arrive?', answers: ['1879'], displayAnswer: '1879' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'What is the address of the Twining shop still on the original site?', answers: ['216 Strand', 'No. 216 Strand'], displayAnswer: '216 Strand' },
            { id: 'q10', num: '10', kind: 'text', prompt: 'Which Prime Minister reduced the high tax on tea?', answers: ['William Pitt', 'Pitt'], displayAnswer: 'William Pitt' },
            { id: 'q11', num: '11', kind: 'text', prompt: 'What was the title of the popular song about tea in the 1930s?', answers: ['Everything Stops for Tea'], displayAnswer: 'Everything Stops for Tea' },
            { id: 'q12', num: '12', kind: 'text', prompt: 'What was Lloyd’s insurance business originally?', answers: ['Lloyd’s Coffee House', 'Lloyds Coffee House'], displayAnswer: 'Lloyd’s Coffee House' },
            { id: 'q13', num: '13', kind: 'text', prompt: 'What did the mistress of the house keep the key to?', answers: ['The locked tea-caddy', 'The tea-caddy', 'A locked tea caddy'], displayAnswer: 'The locked tea-caddy' },
            { id: 'q14', num: '14', kind: 'text', prompt: 'Which tea clipper is now a museum at Greenwich?', answers: ['The Cutty Sark', 'Cutty Sark'], displayAnswer: 'The Cutty Sark' },
            { id: 'q15', num: '15', kind: 'text', prompt: 'How long has the Twining name been linked with tea?', answers: ['Over 280 years', 'More than 280 years', '280 years'], displayAnswer: 'Over 280 years' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Speaker', text: 'During the 1930s there was a popular song called “Everything Stops for Tea”, and for millions of British people a restful cuppa remains a way to relax. The English custom of drinking tea has roots in the seventeenth and eighteenth centuries. When first imported, tea was a rare, exotic and expensive drink enjoyed by men in London coffee houses. The famous Lloyd’s insurance underwriters started out as Lloyd’s Coffee House.' },
        { speaker: 'Speaker', text: 'In 1706 the first coffee house to offer tea was Tom’s Coffee House, owned by Thomas Twining. Tea helped him compete with other coffee houses, and he opened a tea shop under the sign of the Golden Lion in the Strand. In the eighteenth century affluent women displayed Chinese porcelain and tea sets. Tea was kept in locked tea-caddies; only the mistress of the house held the key and prepared tea for guests.' },
        { speaker: 'Speaker', text: 'The Duchess of Bedford is usually credited with introducing a small four o’clock meal served with tea to relieve late-afternoon hunger. Tea became more popular, but the first shipment of Assam Indian tea arrived in Britain in 1839. Tea clippers such as the Cutty Sark were reaching the peak of their sailing days. The first limited shipments of Ceylon tea began arriving in 1879, and by 1880 it was established alongside Indian and China teas.' },
        { speaker: 'Speaker', text: 'London remains the centre of tea trading. Twining still has a shop at 216 Strand on the site of the original Tom’s Coffee House. The name Twining has been linked with tea for over 280 years. In 1784 Richard Twining, as Chairman of the Dealers of Tea, persuaded Prime Minister William Pitt to reduce the high tax on tea, making it more accessible to the public.' }
      ],
      keyVocabulary: [
        { questionWord: 'tea-caddy', audioPhrase: 'kept in locked “tea-caddies”', note: 'A container used to store valuable tea securely.', category: 'Expression' },
        { questionWord: 'reduce the high tax', audioPhrase: 'making the beverage more accessible to the general public', note: 'The tax reduction made tea more affordable.', category: 'Synonym' }
      ]
    }
  ],
};
