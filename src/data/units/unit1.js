export const unit1 = {
  id: 'unit-1',
  number: 1,
  title: 'Letters, Numbers & Numeral Relationships',
  shortTitle: 'Letters & Numbers',
  subtitle: 'Telephone numbers, addresses, spelling, timetables, percentages & data tables',
  accentColor: '#E85D2A',
  badge: 'UNIT 01',
  isPracticeTestUnit: false,
  strategyTip: {
    heading: 'Master Digits, Spelling & Rapid Corrections',
    summary:
      'IELTS Listening frequently tests exact names, addresses, postcodes, timetables, dates, and statistical figures. Build the habit of writing while listening instead of holding sequences in memory.',
    bullets: [
      'In British phone numbers, "0" is pronounced "oh" and repeated digits use "double" (e.g., 506 6423 -> five-oh-double six-four-two-three).',
      'Watch closely for commonly confused letters such as G/J, M/N, A/E/I, and "double" vs "W" when names or postcodes are spelled aloud.',
      'Group large figures in sets of three digits (hundreds, thousands, millions) and check table headers for units like "(thousand)" or "%" before the recording starts.',
    ],
  },
  activities: [
    {
      id: 'u1-a01',
      unitId: 'unit-1',
      num: '1',
      title: 'Telephone Numbers & Names',
      skillTag: 'Numbers & Names',
      audio: 'audio/unit-1/u1-a01.mp3',
      duration: '00:01:45',
      recommendedMinutes: 4,
      instructions:
        'Listen to some dialogues between a caller on the phone and a secretary. As you listen, write the telephone numbers and names in the spaces below.',
      blocks: [
        {
          type: 'instructions',
          heading: 'British Telephone Numbers Note',
          text: "In Britain, when giving or asking for telephone numbers, we don't say thousand, hundred or million; we say each number separately. So 421 6759 is four-two-one, six-seven-five-nine. The '0' is pronounced 'Oh'. When the same number occurs twice the word 'double' is used (e.g. 1994422 is one-double nine, double-four, double-two).",
        },
        {
          type: 'cloze',
          heading: 'Dialogues 1–5',
          lines: [
            'Dialogue 1',
            'Caller: Is that {{q1}}?',
            'Secretary: Yes. Can I help you?',
            'Caller: I\'d like to speak to {{q2}}, please.',
            'Dialogue 2',
            'Caller: Hi. Is that {{q3}}?',
            'Secretary: Yes. Who do you want to speak to?',
            'Caller: {{q4}}, please.',
            'Dialogue 3',
            'Caller: Hello. Is that {{q5}}?',
            'Secretary: Who do you wish to speak to?',
            'Caller: {{q6}}, please.',
            'Dialogue 4',
            'Caller: Good morning. Is that {{q7}}?',
            'Secretary: Yes. Can I help you?',
            'Caller: I\'d like to speak to {{q8}}, please.',
            'Dialogue 5',
            'Caller: I\'m sorry to disturb you, but is that {{q9}}?',
            'Secretary: Who do you want to speak to?',
            'Caller: {{q10}}, please.',
          ],
          blanks: {
            q1: { num: '1a', answers: ['4013745', '401 3745'], displayAnswer: '4013745', width: 'sm' },
            q2: { num: '1b', answers: ['Miss Jones', 'Ms Jones', 'Ms. Jones'], displayAnswer: 'Miss Jones', width: 'md' },
            q3: { num: '2a', answers: ['2016453', '201 6453'], displayAnswer: '2016453', width: 'sm' },
            q4: { num: '2b', answers: ['Helen Parker'], displayAnswer: 'Helen Parker', width: 'md' },
            q5: { num: '3a', answers: ['7849253', '784 9253'], displayAnswer: '7849253', width: 'sm' },
            q6: { num: '3b', answers: ['Dr. Robinson', 'Dr Robinson', 'Doctor Robinson'], displayAnswer: 'Dr. Robinson', width: 'md' },
            q7: { num: '4a', answers: ['5066423', '506 6423'], displayAnswer: '5066423', width: 'sm' },
            q8: { num: '4b', answers: ['Mr. Egge', 'Mr Egge'], displayAnswer: 'Mr. Egge', width: 'md' },
            q9: { num: '5a', answers: ['5094287', '509 4287'], displayAnswer: '5094287', width: 'sm' },
            q10: { num: '5b', answers: ['Jane Casting'], displayAnswer: 'Jane Casting', width: 'md' },
          },
        },
      ],
      tapescript: [
        { section: 'Dialogue 1', speaker: 'Caller', text: 'Is that 401 3745?' },
        { speaker: 'Secretary', text: 'Yes. Can I help you?' },
        { speaker: 'Caller', text: "I'd like to speak to Miss Jones, please." },
        { section: 'Dialogue 2', speaker: 'Caller', text: 'Hi. Is that 201 6453?' },
        { speaker: 'Secretary', text: 'Yes. Who do you want to speak to?' },
        { speaker: 'Caller', text: 'Helen Parker, please.' },
        { section: 'Dialogue 3', speaker: 'Caller', text: 'Hello. Is that 784 9253?' },
        { speaker: 'Secretary', text: 'Who do you wish to speak to?' },
        { speaker: 'Caller', text: 'Dr. Robinson, please.' },
        { section: 'Dialogue 4', speaker: 'Caller', text: 'Good morning. Is that 506 6423?' },
        { speaker: 'Secretary', text: 'Yes. Can I help you?' },
        { speaker: 'Caller', text: "I'd like to speak to Mr. Egge, please." },
        { section: 'Dialogue 5', speaker: 'Caller', text: "I'm sorry to disturb you, but is that 509 4287?" },
        { speaker: 'Secretary', text: 'Who do you want to speak to?' },
        { speaker: 'Caller', text: 'Jane Casting, please.' },
      ],
      keyVocabulary: [
        {
          questionWord: '0 in phone numbers',
          audioPhrase: 'four-oh-one / two-oh-one / five-oh-six',
          note: 'Zero is almost always spoken as "oh" in British telephone numbers.',
          category: 'Number',
        },
        {
          questionWord: '66 (5066423)',
          audioPhrase: 'double six',
          note: 'Repeated digits in UK phone numbers are read with "double" instead of saying the digit twice.',
          category: 'Number',
        },
        {
          questionWord: 'Mr. Egge',
          audioPhrase: 'E-double G-E / Egge',
          note: 'Unfamiliar surnames require attentive listening to titles (Mr., Dr., Miss) and exact spelling.',
          category: 'Spelling',
        },
      ],
    },
    {
      id: 'u1-a02',
      unitId: 'unit-1',
      num: '2',
      title: 'Addresses & Telephone Numbers',
      skillTag: 'Addresses & Numbers',
      audio: 'audio/unit-1/u1-a02.mp3',
      duration: '00:02:26',
      recommendedMinutes: 5,
      instructions:
        'Listen to the following short dialogues and fill in the missing information in the spaces below.',
      blocks: [
        {
          type: 'instructions',
          heading: 'UK Address Format Note',
          text: 'In the UK the house number is given first and is followed by the name of the street. These two items are written on the same line. Next, the name of the city and county are written and are followed by the post code and the country if you are abroad.',
        },
        {
          type: 'cloze',
          heading: 'Addresses 1–8',
          lines: [
            '1. My new address is 23A Smithfield Road, Ealing W5, London. My telephone number is {{q1}}.',
            '2. My sister lives at {{q2}} Avenue, Nottingham. Her telephone number is {{q3}}.',
            '3. My friend Alan lives in London. His address is {{q4}} Road, Ealing, London W5 5RF. His telephone number is {{q5}}.',
            "4. My brother Larry's address is {{q6}}, {{q7}}. His telephone number is {{q8}}.",
            '5. My parents live at {{q9}}, {{q10}}. Their telephone number is {{q11}}.',
            '6. My uncle George lives at {{q12}}, {{q13}}. His telephone number is {{q14}}.',
            '7. Mrs. Harper lives at {{q15}}, {{q16}}. Her telephone number is {{q17}}.',
            '8. Mr. Johnson lives at {{q18}}, {{q19}}. His telephone number is {{q20}}.',
          ],
          blanks: {
            q1: { num: '1', answers: ['71 8402146', '718402146'], displayAnswer: '71 8402146', width: 'md' },
            q2: { num: '2a', answers: ['27 Greenford', '27 Greenford Avenue'], displayAnswer: '27 Greenford', width: 'md' },
            q3: { num: '2b', answers: ['602 5795942', '6025795942'], displayAnswer: '602 5795942', width: 'md' },
            q4: {
              num: '3a',
              answers: ["25 St. Mary's", "25 St Mary's", "25 Saint Mary's", "25 St. Mary's Road", "25 Saint Mary's Road"],
              displayAnswer: "25 St. Mary's",
              width: 'md',
            },
            q5: { num: '3b', answers: ['71 5795076', '715795076'], displayAnswer: '71 5795076', width: 'md' },
            q6: { num: '4a', answers: ['3 Gresik Road', '3 Gresik Rd'], displayAnswer: '3 Gresik Road', width: 'md' },
            q7: { num: '4b', answers: ['Birmingham'], displayAnswer: 'Birmingham', width: 'sm' },
            q8: { num: '4c', answers: ['21 9920221', '219920221'], displayAnswer: '21 9920221', width: 'md' },
            q9: { num: '5a', answers: ['64 Manor Drive', '64 Manor Dr'], displayAnswer: '64 Manor Drive', width: 'md' },
            q10: { num: '5b', answers: ['Edinburgh'], displayAnswer: 'Edinburgh', width: 'sm' },
            q11: { num: '5c', answers: ['31 3246738', '313246738'], displayAnswer: '31 3246738', width: 'md' },
            q12: { num: '6a', answers: ["30 King's Road", '30 Kings Road', "30 King's Rd"], displayAnswer: "30 King's Road", width: 'md' },
            q13: { num: '6b', answers: ['Leeds'], displayAnswer: 'Leeds', width: 'sm' },
            q14: { num: '6c', answers: ['532 8375029', '5328375029'], displayAnswer: '532 8375029', width: 'md' },
            q15: { num: '7a', answers: ['17 Green Street', '17 Green St'], displayAnswer: '17 Green Street', width: 'md' },
            q16: { num: '7b', answers: ['Liverpool'], displayAnswer: 'Liverpool', width: 'sm' },
            q17: { num: '7c', answers: ['51 3627884', '513627884'], displayAnswer: '51 3627884', width: 'md' },
            q18: { num: '8a', answers: ['48 Church Street', '48 Church St'], displayAnswer: '48 Church Street', width: 'md' },
            q19: { num: '8b', answers: ['Brighton'], displayAnswer: 'Brighton', width: 'sm' },
            q20: { num: '8c', answers: ['273 843065', '273843065'], displayAnswer: '273 843065', width: 'md' },
          },
        },
      ],
      tapescript: [
        { section: '1', speaker: 'Speaker', text: 'My new address is 23A Smithfield Road, Ealing W5, London. My telephone number is 71 8402146.' },
        { section: '2', speaker: 'Speaker', text: 'My sister lives at 27 Greenford Avenue, Nottingham. Her telephone number is 602 5795942.' },
        { section: '3', speaker: 'Speaker', text: "My friend Alan lives in London. His address is 25 Saint Mary's Road, Ealing, London W5 5RF. His telephone number is 71 5795076." },
        { section: '4', speaker: 'Speaker', text: "My brother Larry's address is 3 Gresik Road, Birmingham. His telephone number is 21 9920221." },
        { section: '5', speaker: 'Speaker', text: 'My parents live at 64 Manor Drive, Edinburgh. Their telephone number is 31 3246738.' },
        { section: '6', speaker: 'Speaker', text: "My uncle George lives at 30 King's Road, Leeds. His telephone number is 532 8375029." },
        { section: '7', speaker: 'Speaker', text: 'Mrs. Harper lives at 17 Green Street, Liverpool. Her number is 51 3627884.' },
        { section: '8', speaker: 'Speaker', text: 'Mr. Johnson lives at 48 Church Street, Brighton. His telephone number is 273 843065.' },
      ],
      keyVocabulary: [
        {
          questionWord: "St. Mary's Road",
          audioPhrase: "Saint Mary's Road",
          note: '"Saint" in street names is commonly abbreviated to "St." in written UK addresses.',
          category: 'Spelling',
        },
        {
          questionWord: 'Area code + local number',
          audioPhrase: '21 9920221 / 532 8375029',
          note: 'UK city area codes precede the local telephone number with a short pause.',
          category: 'Number',
        },
        {
          questionWord: 'Edinburgh',
          audioPhrase: 'Edinburgh',
          note: 'Major UK city names (Edinburgh, Birmingham, Brighton, Nottingham) are not always spelled out on IELTS.',
          category: 'Spelling',
        },
      ],
    },
    {
      id: 'u1-a03',
      unitId: 'unit-1',
      num: '3',
      title: 'EF Language Schools Address Check',
      skillTag: 'Error Checking',
      audio: 'audio/unit-1/u1-a03.mp3',
      duration: '00:02:46',
      recommendedMinutes: 5,
      instructions:
        'Look at this address list, tick (✓) if the information is correct, or write in the necessary changes.',
      blocks: [
        {
          type: 'instructions',
          heading: 'Context',
          text: 'In Great Britain, the British Council operates a voluntary scheme for the inspection of English language schools. The schools must comply with strict regulations regarding teacher qualifications and school facilities. EF international language schools in Cambridge, Hastings and Brighton are recognised as efficient by the British Council, and they are members of the Association for Recognised English Language Teaching Establishments in Britain. Here are their addresses.',
        },
        {
          type: 'questions',
          heading: '1. EF Language School',
          layout: 'list',
          items: [
            { id: 'q1', num: '1.1', kind: 'tick-or-change', prompt: 'EF House', answers: ['✓', 'correct'], displayAnswer: '✓' },
            { id: 'q2', num: '1.2', kind: 'tick-or-change', prompt: '1 Farman Street', answers: ['✓', 'correct'], displayAnswer: '✓' },
            { id: 'q3', num: '1.3', kind: 'tick-or-change', prompt: 'Hove, Brighton', answers: ['✓', 'correct'], displayAnswer: '✓' },
            {
              id: 'q4',
              num: '1.4',
              kind: 'tick-or-change',
              prompt: 'Sussex BN3 1AW',
              answers: ['1AL', 'BN3 1AL', 'Sussex BN3 1AL'],
              displayAnswer: '1AL',
            },
            { id: 'q5', num: '1.5', kind: 'tick-or-change', prompt: 'Tel: 723651', answers: ['✓', 'correct'], displayAnswer: '✓' },
            {
              id: 'q6',
              num: '1.6',
              kind: 'tick-or-change',
              prompt: 'Telex: 77843',
              answers: ['877743', 'Telex: 877743'],
              displayAnswer: '877743',
            },
          ],
        },
        {
          type: 'questions',
          heading: '2. EF International School of English (Cambridge)',
          layout: 'list',
          items: [
            {
              id: 'q7',
              num: '2.1',
              kind: 'tick-or-change',
              prompt: '21 Hills Road',
              answers: ['221', '221 Hills Road'],
              displayAnswer: '221',
            },
            { id: 'q8', num: '2.2', kind: 'tick-or-change', prompt: 'Cambridge', answers: ['✓', 'correct'], displayAnswer: '✓' },
            {
              id: 'q9',
              num: '2.3',
              kind: 'tick-or-change',
              prompt: 'CB2 2RL',
              answers: ['2RW', 'CB2 2RW'],
              displayAnswer: '2RW',
            },
            {
              id: 'q10',
              num: '2.4',
              kind: 'tick-or-change',
              prompt: 'Tel: 240020',
              answers: ['240040', 'Tel: 240040'],
              displayAnswer: '240040',
            },
            { id: 'q11', num: '2.5', kind: 'tick-or-change', prompt: 'Telex: 817713', answers: ['✓', 'correct'], displayAnswer: '✓' },
          ],
        },
        {
          type: 'questions',
          heading: '3. EF International School of English (Brighton)',
          layout: 'list',
          items: [
            { id: 'q12', num: '3.1', kind: 'tick-or-change', prompt: '1-2 Sussex Road', answers: ['✓', 'correct'], displayAnswer: '✓' },
            { id: 'q13', num: '3.2', kind: 'tick-or-change', prompt: 'Brighton', answers: ['✓', 'correct'], displayAnswer: '✓' },
            { id: 'q14', num: '3.3', kind: 'tick-or-change', prompt: 'Sussex BN2 1FJ', answers: ['✓', 'correct'], displayAnswer: '✓' },
            {
              id: 'q15',
              num: '3.4',
              kind: 'tick-or-change',
              prompt: 'Tel: 571802',
              answers: ['571780', 'Tel: 571780'],
              displayAnswer: '571780',
            },
            {
              id: 'q16',
              num: '3.5',
              kind: 'tick-or-change',
              prompt: 'Telex: 957005',
              answers: ['94012032', 'Telex: 94012032'],
              displayAnswer: '94012032',
            },
          ],
        },
        {
          type: 'questions',
          heading: '4. EF International School of English (Hastings)',
          layout: 'list',
          items: [
            {
              id: 'q17',
              num: '4.1',
              kind: 'tick-or-change',
              prompt: '64/80 Warrior Square',
              answers: ['74/80', '74/80 Warrior Square'],
              displayAnswer: '74/80',
            },
            { id: 'q18', num: '4.2', kind: 'tick-or-change', prompt: 'Hastings', answers: ['✓', 'correct'], displayAnswer: '✓' },
            {
              id: 'q19',
              num: '4.3',
              kind: 'tick-or-change',
              prompt: 'East Sussex TN7 6BP',
              answers: ['TN3', 'TN3 6BP', 'East Sussex TN3 6BP'],
              displayAnswer: 'TN3',
            },
            {
              id: 'q20',
              num: '4.4',
              kind: 'tick-or-change',
              prompt: 'Tel: 432898',
              answers: ['423998', 'Tel: 423998'],
              displayAnswer: '423998',
            },
            { id: 'q21', num: '4.5', kind: 'tick-or-change', prompt: 'Telex: 957005', answers: ['✓', 'correct'], displayAnswer: '✓' },
          ],
        },
      ],
      tapescript: [
        { section: '1. EF Language School', speaker: 'Speaker', text: 'EF Language School, EF House, 1 Farman Street, Hove, Brighton, Sussex BN3 1AL. Tel: 723651. Telex: 877743.' },
        { section: '2. EF International School of English (Cambridge)', speaker: 'Speaker', text: 'EF International School of English, 221 Hills Road, Cambridge, CB2 2RW. Tel: 240040. Telex: 817713.' },
        { section: '3. EF International School of English (Brighton)', speaker: 'Speaker', text: 'EF International School of English, 1-2 Sussex Road, Brighton, Sussex BN2 1FJ. Tel: 571780. Telex: 94012032.' },
        { section: '4. EF International School of English (Hastings)', speaker: 'Speaker', text: 'EF International School of English, 74/80 Warrior Square, Hastings, East Sussex TN3 6BP. Tel: 423998. Telex: 957005.' },
      ],
      keyVocabulary: [
        {
          questionWord: 'BN3 1AW -> 1AL',
          audioPhrase: 'B-N-3, 1-A-L',
          note: 'Postcodes mix letters and digits; verify every single character instead of only the first part.',
          category: 'Distractor',
        },
        {
          questionWord: '432898 -> 423998',
          audioPhrase: 'four-two-three, double nine-eight',
          note: 'Transposed digits (32 vs 23) and single-digit swaps (8 vs 9) are classic verification traps.',
          category: 'Number',
        },
        {
          questionWord: 'Telex: 77843 -> 877743',
          audioPhrase: 'eight-seven-seven-seven-four-three',
          note: 'Watch for missing leading digits or repeated "7"s in long code strings.',
          category: 'Number',
        },
      ],
    },
    {
      id: 'u1-a04',
      unitId: 'unit-1',
      num: '4',
      title: 'Telephone Services in London',
      skillTag: 'Fact Checking',
      audio: 'audio/unit-1/u1-a04.mp3',
      duration: '00:01:48',
      recommendedMinutes: 4,
      instructions:
        'Listen carefully to a conversation between Alison and Alan. Tick (✓) if the information is correct, or write in the necessary changes.',
      blocks: [
        {
          type: 'questions',
          heading: 'Verify Statements 1–7',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'tick-or-change',
              prompt: 'Alison wants to make a phone call.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓',
            },
            {
              id: 'q2',
              num: '2',
              kind: 'tick-or-change',
              prompt: "It's cheaper to make a call before 6 pm.",
              answers: ['after 6 pm', 'after 6pm', 'after 6:00 pm', 'after'],
              displayAnswer: 'after 6 pm',
            },
            {
              id: 'q3',
              num: '3',
              kind: 'tick-or-change',
              prompt: 'Telephone directory provides gardening information.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓',
            },
            {
              id: 'q4',
              num: '4',
              kind: 'tick-or-change',
              prompt: 'Arrange an alarm call before 10:30 pm',
              answers: ['✓', 'correct'],
              displayAnswer: '✓',
            },
            {
              id: 'q5',
              num: '5',
              kind: 'tick-or-change',
              prompt: 'Tuesday evening.',
              answers: ['previous evening', 'the previous evening'],
              displayAnswer: 'previous evening',
            },
            {
              id: 'q6',
              num: '6',
              kind: 'tick-or-change',
              prompt: 'You would pay until you talk to the right person.',
              answers: ['not pay', 'would not pay', "wouldn't pay", 'you would not pay'],
              displayAnswer: 'not pay',
            },
            {
              id: 'q7',
              num: '7',
              kind: 'tick-or-change',
              prompt: 'Alison will make a personal call.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓',
            },
          ],
        },
      ],
      tapescript: [
        { section: 'Dialogue (Alison and Alan are in London talking about telephones.)', speaker: 'Alison', text: "I've got to make a phone call. There is a phone-box over there." },
        { speaker: 'Alan', text: "Now it is 5:30 already. Why don't you make a call later? It is cheaper after 6 pm." },
        { speaker: 'Alison', text: "Is it? Oh, good. I thought it cost the same. I'll wait till I get home then. Where can you find out how much phone calls cost?" },
        { speaker: 'Alan', text: 'You can find out at the front of any telephone directory.' },
        { speaker: 'Alison', text: 'Ah, I must have a good look. Does it give any other information?' },
        { speaker: 'Alan', text: 'Yes, you will get any information you need, such as the weather forecast, gardening information, etc.' },
        { speaker: 'Alison', text: "Good. I'll have a look. How can I arrange an alarm call? My brother's arriving from Paris early tomorrow and I must get to the airport very early in the morning." },
        { speaker: 'Alan', text: "Well, you'd better book before 10:30 pm the previous evening." },
        { speaker: 'Alison', text: "That seems simple enough. Actually I think I'll phone my brother this afternoon. I've got the phone number of his hotel but what if he isn't in when I phone? It could be expensive and I can't afford to keep phoning all afternoon." },
        { speaker: 'Alan', text: "Well, you could make a personal call. You can tell the operator your brother's name, then your message can be left for your brother and you would not pay any money until you talk to him." },
        { speaker: 'Alison', text: "Perfect. I'll do that. Thank you, Alan." },
      ],
      keyVocabulary: [
        {
          questionWord: 'before 6 pm',
          audioPhrase: 'It is cheaper after 6 pm',
          note: 'Prepositions of time (before vs after) reverse the meaning completely.',
          category: 'Distractor',
        },
        {
          questionWord: 'Tuesday evening',
          audioPhrase: 'the previous evening',
          note: 'No specific day of the week is mentioned—always check for invented details.',
          category: 'Distractor',
        },
        {
          questionWord: 'would pay until',
          audioPhrase: 'would not pay any money until you talk to him',
          note: 'Missing negation ("not") is a frequent True/False and fact-checking trap.',
          category: 'Distractor',
        },
      ],
    },
    {
      id: 'u1-a05',
      unitId: 'unit-1',
      num: '5',
      title: 'Spelling Names & Places',
      skillTag: 'Spelling',
      audio: 'audio/unit-1/u1-a05.mp3',
      duration: '00:02:49',
      recommendedMinutes: 5,
      instructions: 'Listen carefully to the tape and write down the following names and places.',
      blocks: [
        {
          type: 'questions',
          heading: 'Names and Places 1–8',
          layout: 'grid-2',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'Name 1:', answers: ['Barbara Cooper'], displayAnswer: 'Barbara Cooper' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'Name 2:', answers: ['John Murphy'], displayAnswer: 'John Murphy' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'Name 3:', answers: ['Stephen'], displayAnswer: 'Stephen' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'Place 4:', answers: ['Adelaide'], displayAnswer: 'Adelaide' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'Name 5:', answers: ['Martha Hunt'], displayAnswer: 'Martha Hunt' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'Name 6:', answers: ['James Black'], displayAnswer: 'James Black' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'Place 7:', answers: ['Greenwich'], displayAnswer: 'Greenwich' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'Name 8:', answers: ['Terry Fisher'], displayAnswer: 'Terry Fisher' },
          ],
        },
      ],
      tapescript: [
        { section: '1', speaker: 'Speaker', text: "My name is Barbara Cooper. I'll spell it for you. Barbara, B-A-R-B-A-R-A, Cooper, C-O-O-P-E-R. Did you get it? I'm Barbara Cooper." },
        { section: '2', speaker: 'Speaker', text: "Do you need my full name? My first name's John, J-O-H-N. Yes, J-O-H-N. And my surname's Murphy, M-U-R-P-H-Y." },
        { section: '3', speaker: 'A', text: 'My Christian name is Stephen.' },
        { speaker: 'B', text: "Now, there are different ways of spelling that, aren't there?" },
        { speaker: 'A', text: "Yes. Mine's P-H." },
        { speaker: 'B', text: 'Pardon?' },
        { speaker: 'A', text: 'You spell it S-T-E-P-H-E-N.' },
        { speaker: 'B', text: 'Thank you.' },
        { section: '4', speaker: 'A', text: 'Place of birth, please madam.' },
        { speaker: 'B', text: 'Adelaide. A-D-E-L-A-I-D-E. Would you like me to spell it again? A-D-E-L-A-I-D-E.' },
        { section: '5', speaker: 'Speaker', text: "Hello, I'd like to order a book by Martha Hunt. Hello? It's not a very good line, is it? Martha Hunt, M-A-R-T-H-A H-U-N-T. That's it. The title of the book is Slight." },
        { section: '6', speaker: 'Speaker', text: "Hello, er... I have a reservation. The name's James, James Black." },
        { section: '7', speaker: 'A', text: 'Where do you live?' },
        { speaker: 'B', text: 'A suburb of London called Greenwich.' },
        { speaker: 'A', text: 'Gren.' },
        { speaker: 'B', text: 'No, no. G-R-double E-N-W-I-C-H, Greenwich.' },
        { section: '8', speaker: 'A', text: 'Hello, I have an appointment with Miss Parker.' },
        { speaker: 'B', text: 'Your name, please?' },
        { speaker: 'A', text: "Terry Fisher. That's T-E-R-R-Y, Terry. F-I-S-H-E-R, Fisher." },
        { speaker: 'B', text: 'Thank you.' },
      ],
      keyVocabulary: [
        {
          questionWord: 'Stephen',
          audioPhrase: "Mine's P-H ... S-T-E-P-H-E-N",
          note: 'Distinguish spelling variants such as Stephen (PH) vs Steven (V).',
          category: 'Spelling',
        },
        {
          questionWord: 'Greenwich',
          audioPhrase: 'G-R-double E-N-W-I-C-H',
          note: 'Pronounced /ˈɡrenɪtʃ/—silent W and non-phonetic spelling make it an IELTS favorite.',
          category: 'Spelling',
        },
        {
          questionWord: 'Christian name',
          audioPhrase: 'My Christian name is Stephen',
          note: 'Traditional British English expression meaning "first name" / "given name".',
          category: 'Expression',
        },
      ],
    },
    {
      id: 'u1-a06',
      unitId: 'unit-1',
      num: '6',
      title: 'Long-Distance Operator Call',
      skillTag: 'Dialogue Completion',
      audio: 'audio/unit-1/u1-a06.mp3',
      duration: '00:00:53',
      recommendedMinutes: 3,
      instructions:
        'Listen to the following dialogue between an operator and an enquirer. As you listen, write down the type of call, name and phone number in the spaces below.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Operator Dialogue',
          lines: [
            'Operator: Long distance. May I help you?',
            'Caller: Yes. I want to {{q1}}, please.',
            'Operator: What is the name of the person, please?',
            'Caller: {{q2}}.',
            'Operator: What is the number?',
            'Caller: {{q3}}.',
          ],
          blanks: {
            q1: {
              num: '1',
              answers: [
                'make a person-to-person call to Leeds',
                'make a person to person call to Leeds',
                'person-to-person call to Leeds',
              ],
              displayAnswer: 'make a person-to-person call to Leeds',
              width: 'lg',
            },
            q2: { num: '2', answers: ['David Barker'], displayAnswer: 'David Barker', width: 'md' },
            q3: { num: '3', answers: ['5027745', '502 7745'], displayAnswer: '5027745', width: 'sm' },
          },
        },
      ],
      tapescript: [
        { speaker: 'Operator', text: 'Long distance. May I help you?' },
        { speaker: 'Caller', text: 'Yes. I want to make a person-to-person call to Leeds, please.' },
        { speaker: 'Operator', text: 'What is the name of the person, please?' },
        { speaker: 'Caller', text: 'David Barker.' },
        { speaker: 'Operator', text: 'How do you spell that?' },
        { speaker: 'Caller', text: "It's B-A-R-K-E-R." },
        { speaker: 'Operator', text: 'And what is the number?' },
        { speaker: 'Caller', text: "It's 5027745, but I don't have the area code." },
        { speaker: 'Operator', text: 'Just a minute, please.' },
      ],
      keyVocabulary: [
        {
          questionWord: 'person-to-person call',
          audioPhrase: 'make a person-to-person call to Leeds',
          note: 'An operator-assisted call where you are only connected (and charged) when the named recipient answers.',
          category: 'Expression',
        },
        {
          questionWord: 'David Barker',
          audioPhrase: 'B-A-R-K-E-R',
          note: 'Careful not to confuse "Barker" with "Parker" (B vs P initial stop consonant).',
          category: 'Spelling',
        },
        {
          questionWord: '5027745',
          audioPhrase: 'five-oh-two-double seven-four-five',
          note: 'Catch both "oh" (= 0) and "double seven" (= 77) in rapid succession.',
          category: 'Number',
        },
      ],
    },
    {
      id: 'u1-a07',
      unitId: 'unit-1',
      num: '7',
      title: 'Directory Enquiries — Manchester',
      skillTag: 'Directory Enquiries',
      audio: 'audio/unit-1/u1-a07.mp3',
      duration: '00:01:00',
      recommendedMinutes: 3,
      instructions:
        'Listen to the following dialogue between an operator and an enquirer. As you listen, write down the name, address and phone number in the spaces below.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Directory Enquiries Dialogue',
          lines: [
            'Operator: Directory Enquiries. What city please?',
            'Enquirer: {{q1}}.',
            'Operator: Name?',
            'Enquirer: {{q2}}.',
            'Operator: Thank you. And could you tell me his address?',
            'Enquirer: {{q3}}.',
            'Operator: The number is {{q4}}.',
          ],
          blanks: {
            q1: { num: '1', answers: ['Manchester'], displayAnswer: 'Manchester', width: 'md' },
            q2: { num: '2', answers: ['John Abel', 'Mr. John Abel', 'Mr John Abel'], displayAnswer: 'John Abel', width: 'md' },
            q3: { num: '3', answers: ['2418 Grestone Road', '2418 Grestone Rd'], displayAnswer: '2418 Grestone Road', width: 'md' },
            q4: { num: '4', answers: ['3659783', '365 9783'], displayAnswer: '3659783', width: 'sm' },
          },
        },
      ],
      tapescript: [
        { speaker: 'Operator', text: 'Directory Enquiries. What city please?' },
        { speaker: 'Enquirer', text: "Manchester. I'd like to have the telephone number of Mr. John Abel, please." },
        { speaker: 'Operator', text: "Yes, ma'am. How do you spell his last name?" },
        { speaker: 'Enquirer', text: "It's A-B-E-L, Abel." },
        { speaker: 'Operator', text: 'Thank you. And could you tell me his address?' },
        { speaker: 'Enquirer', text: "It's 2418 Grestone Road." },
        { speaker: 'Operator', text: 'The number is 3659783.' },
        { speaker: 'Enquirer', text: '3659783. Thank you very much.' },
        { speaker: 'Operator', text: "You're welcome. Have a good day." },
      ],
      keyVocabulary: [
        {
          questionWord: 'John Abel',
          audioPhrase: 'A-B-E-L, Abel',
          note: 'Distinguish the surname "Abel" from the adjective "able".',
          category: 'Spelling',
        },
        {
          questionWord: '2418 Grestone Road',
          audioPhrase: 'twenty-four eighteen Grestone Road',
          note: 'Four-digit street numbers are often spoken in two-digit pairs (24-18).',
          category: 'Number',
        },
        {
          questionWord: 'Directory Enquiries',
          audioPhrase: 'Directory Enquiries',
          note: 'British English term for telephone information / lookup service.',
          category: 'Expression',
        },
      ],
    },
    {
      id: 'u1-a08',
      unitId: 'unit-1',
      num: '8',
      title: 'Directory Enquiries — Edinburgh',
      skillTag: 'Directory Enquiries',
      audio: 'audio/unit-1/u1-a08.mp3',
      duration: '00:01:00',
      recommendedMinutes: 3,
      instructions:
        'Listen to the following dialogue between an operator and an enquirer. As you listen, write down the name, address and phone number in the spaces below.',
      blocks: [
        {
          type: 'cloze',
          heading: 'Directory Enquiries Dialogue',
          lines: [
            'Operator: Directory Enquiries. What city please?',
            'Enquirer: {{q1}}.',
            'Operator: Name?',
            'Enquirer: {{q2}}.',
            'Operator: And her address?',
            'Enquirer: {{q3}}.',
            'Operator: The number is {{q4}}.',
          ],
          blanks: {
            q1: { num: '1', answers: ['Edinburgh'], displayAnswer: 'Edinburgh', width: 'md' },
            q2: { num: '2', answers: ['Diana Paxton', 'Mrs. Diana Paxton', 'Mrs Diana Paxton'], displayAnswer: 'Diana Paxton', width: 'md' },
            q3: { num: '3', answers: ['932 Beach Road', '932 Beach Rd'], displayAnswer: '932 Beach Road', width: 'md' },
            q4: { num: '4', answers: ['4023685', '402 3685'], displayAnswer: '4023685', width: 'sm' },
          },
        },
      ],
      tapescript: [
        { speaker: 'Operator', text: 'Directory Enquiries. What city please?' },
        { speaker: 'Enquirer', text: 'Edinburgh. I want to have the telephone number of Mrs. Diana Paxton, please.' },
        { speaker: 'Operator', text: "Yes, ma'am. Could you spell her last name, please?" },
        { speaker: 'Enquirer', text: "Yes. It's P-A-X-T-O-N, Paxton." },
        { speaker: 'Operator', text: 'Thank you. And her address?' },
        { speaker: 'Enquirer', text: '932 Beach Road.' },
        { speaker: 'Operator', text: 'The number is 4023685.' },
        { speaker: 'Enquirer', text: '4023685. Thank you very much.' },
        { speaker: 'Operator', text: "You're welcome." },
      ],
      keyVocabulary: [
        {
          questionWord: 'Diana Paxton',
          audioPhrase: 'P-A-X-T-O-N, Paxton',
          note: 'Listen carefully to the X-T cluster so it is not miswritten as "Packston".',
          category: 'Spelling',
        },
        {
          questionWord: 'Beach Road',
          audioPhrase: '932 Beach Road',
          note: 'Distinguish common street homophones like Beach vs Beech when context does not spell them.',
          category: 'Spelling',
        },
        {
          questionWord: '4023685',
          audioPhrase: 'four-oh-two-three-six-eight-five',
          note: 'The caller repeats the full number at the end—use the echo to verify every digit.',
          category: 'Number',
        },
      ],
    },
    {
      id: 'u1-a09',
      unitId: 'unit-1',
      num: '9',
      title: 'Course Application Form — Peter Williams',
      skillTag: 'Form Completion',
      audio: 'audio/unit-1/u1-a09.mp3',
      duration: '00:01:11',
      recommendedMinutes: 4,
      instructions:
        'You will hear a conversation between a secretary and a student. The secretary is asking the student for information in order to complete an application form for a course. As you listen, fill in the appropriate information on the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'COURSE APPLICATION FORM',
          rows: [
            {
              label: 'Surname (IN CAPITAL LETTERS)',
              field: { id: 'q1', num: '1', kind: 'text', answers: ['WILLIAMS', 'Williams'], displayAnswer: 'WILLIAMS' },
            },
            {
              label: 'First name',
              field: { id: 'q2', num: '2', kind: 'text', answers: ['Peter'], displayAnswer: 'Peter' },
            },
            {
              label: 'Country',
              field: { id: 'q3', num: '3', kind: 'text', answers: ['Canada'], displayAnswer: 'Canada' },
            },
            {
              label: 'Age',
              field: { id: 'q4', num: '4', kind: 'text', answers: ['25', '25 years old'], displayAnswer: '25' },
            },
            {
              label: 'Address',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['9 Crew Street RC4', '9 Crew Street, RC4', '9 Crew St RC4'],
                displayAnswer: '9 Crew Street RC4',
              },
            },
            {
              label: 'Telephone No.',
              field: { id: 'q6', num: '6', kind: 'text', answers: ['2342965', '234 2965'], displayAnswer: '2342965' },
            },
          ],
        },
      ],
      tapescript: [
        { speaker: 'Secretary', text: 'Good morning. Can I help you?' },
        { speaker: 'Student', text: "Yes. I'd like to enrol for the course." },
        { speaker: 'Secretary', text: "Certainly. What's your surname please?" },
        { speaker: 'Student', text: 'Williams.' },
        { speaker: 'Secretary', text: 'Could you spell that for me?' },
        { speaker: 'Student', text: "Yes. It's W-I-L-L-I-A-M-S." },
        { speaker: 'Secretary', text: "Thank you. What's your first name?" },
        { speaker: 'Student', text: "Peter. That's spelled P-E-T-E-R." },
        { speaker: 'Secretary', text: 'Thanks. Where are you from, Mr. Williams?' },
        { speaker: 'Student', text: 'Canada.' },
        { speaker: 'Secretary', text: 'I see. Where do you live now?' },
        { speaker: 'Student', text: 'I live at 9 Crew Street RC4 and my telephone number is 2342965.' },
        { speaker: 'Secretary', text: 'Your number is 2342965.' },
        { speaker: 'Student', text: "Yes, that's right." },
        { speaker: 'Secretary', text: 'Thank you. How old are you?' },
        { speaker: 'Student', text: '25.' },
        { speaker: 'Secretary', text: 'Thanks.' },
      ],
      keyVocabulary: [
        {
          questionWord: 'Age (Row 4) vs Address (Row 5)',
          audioPhrase: 'Where do you live now? ... How old are you?',
          note: 'The audio gives Address and Telephone BEFORE Age—scan the whole form first so out-of-order answers do not catch you off guard.',
          category: 'Distractor',
        },
        {
          questionWord: '9 Crew Street RC4',
          audioPhrase: '9 Crew Street RC4',
          note: 'Always include the trailing postcode ("RC4") as part of the full UK address.',
          category: 'Spelling',
        },
        {
          questionWord: 'enrol for the course',
          audioPhrase: "I'd like to enrol for the course",
          note: 'British spelling "enrol" (single L) corresponds to American "enroll" (double L).',
          category: 'Expression',
        },
      ],
    },
    {
      id: 'u1-a10',
      unitId: 'unit-1',
      num: '10',
      title: 'Course Application Form — Gill Turnball',
      skillTag: 'Form Completion',
      audio: 'audio/unit-1/u1-a10.mp3',
      duration: '00:01:14',
      recommendedMinutes: 4,
      instructions:
        'You will hear a conversation between a secretary and a student. The secretary is asking the student for information in order to complete an application form for a course. As you listen, fill in the appropriate information on the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'COURSE APPLICATION FORM',
          rows: [
            {
              label: 'Surname (IN CAPITAL LETTERS)',
              field: { id: 'q1', num: '1', kind: 'text', answers: ['TURNBALL', 'Turnball'], displayAnswer: 'TURNBALL' },
            },
            {
              label: 'First name',
              field: { id: 'q2', num: '2', kind: 'text', answers: ['Gill'], displayAnswer: 'Gill' },
            },
            {
              label: 'Country',
              field: { id: 'q3', num: '3', kind: 'text', answers: ['Australia'], displayAnswer: 'Australia' },
            },
            {
              label: 'Age',
              field: { id: 'q4', num: '4', kind: 'text', answers: ['23', '23 years old'], displayAnswer: '23' },
            },
            {
              label: 'Address',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['32 Broadway SE23', '32 Broadway, SE23'],
                displayAnswer: '32 Broadway SE23',
              },
            },
            {
              label: 'Telephone No.',
              field: { id: 'q6', num: '6', kind: 'text', answers: ['2073346', '207 3346'], displayAnswer: '2073346' },
            },
          ],
        },
      ],
      tapescript: [
        { speaker: 'Secretary', text: 'Good morning. Can I help you?' },
        { speaker: 'Student', text: "Yes. I'd like to enrol for the course." },
        { speaker: 'Secretary', text: "Certainly. What's your surname please?" },
        { speaker: 'Student', text: 'Turnball.' },
        { speaker: 'Secretary', text: 'Could you spell that for me?' },
        { speaker: 'Student', text: "Yes. It's T-U-R-N-B-A-L-L." },
        { speaker: 'Secretary', text: "Thank you... and what's your first name?" },
        { speaker: 'Student', text: "Gill. That's spelled G-I-L-L." },
        { speaker: 'Secretary', text: 'Thanks. Where do you come from, Miss Turnball?' },
        { speaker: 'Student', text: 'I come from Australia.' },
        { speaker: 'Secretary', text: 'I see. Where do you live now?' },
        { speaker: 'Student', text: 'Now I live with my sister. Her address is 32 Broadway SE23. The telephone number is 2073346.' },
        { speaker: 'Secretary', text: 'Thank you. And how old are you?' },
        { speaker: 'Student', text: '23.' },
        { speaker: 'Secretary', text: 'Thank you.' },
      ],
      keyVocabulary: [
        {
          questionWord: 'Gill',
          audioPhrase: "Gill. That's spelled G-I-L-L",
          note: 'Classic IELTS letter trap: G (/dʒiː/) vs J (/dʒeɪ/)—listeners often miswrite "Gill" as "Jill".',
          category: 'Spelling',
        },
        {
          questionWord: 'TURNBALL',
          audioPhrase: 'T-U-R-N-B-A-L-L',
          note: 'Do not guess familiar spellings like "Turnbull"; write the exact letters spelled by the speaker.',
          category: 'Spelling',
        },
        {
          questionWord: '32 Broadway SE23',
          audioPhrase: '32 Broadway SE23',
          note: 'London compass postcode "SE23" stands for South East London district 23.',
          category: 'Number',
        },
      ],
    },
    {
      id: 'u1-a11',
      unitId: 'unit-1',
      num: '11',
      title: 'Course Application Form — Mike Potters',
      skillTag: 'Form Completion',
      audio: 'audio/unit-1/u1-a11.mp3',
      duration: '00:01:10',
      recommendedMinutes: 4,
      instructions:
        'You will hear a conversation between a secretary and a student. The secretary is asking the student for information in order to complete an application form for a course. As you listen, fill in the appropriate information on the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: 'COURSE APPLICATION FORM',
          rows: [
            {
              label: 'Surname (IN CAPITAL LETTERS)',
              field: { id: 'q1', num: '1', kind: 'text', answers: ['POTTERS', 'Potters'], displayAnswer: 'POTTERS' },
            },
            {
              label: 'First name',
              field: { id: 'q2', num: '2', kind: 'text', answers: ['Mike'], displayAnswer: 'Mike' },
            },
            {
              label: 'Country',
              field: {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: ['The United States', 'United States', 'USA', 'US'],
                displayAnswer: 'The United States',
              },
            },
            {
              label: 'Age',
              field: { id: 'q4', num: '4', kind: 'text', answers: ['27', '27 years old'], displayAnswer: '27' },
            },
            {
              label: 'Address',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['45 Hardcourt Lane E24', '45 Hardcourt Lane, E24', '45 Hardcourt Ln E24'],
                displayAnswer: '45 Hardcourt Lane E24',
              },
            },
            {
              label: 'Telephone No.',
              field: { id: 'q6', num: '6', kind: 'text', answers: ['3653241', '365 3241'], displayAnswer: '3653241' },
            },
          ],
        },
      ],
      tapescript: [
        { speaker: 'Secretary', text: 'Good afternoon. Can I help you?' },
        { speaker: 'Student', text: "Yes. I'd like to enrol for the English short training course." },
        { speaker: 'Secretary', text: "Certainly. What's your surname please?" },
        { speaker: 'Student', text: 'Potters.' },
        { speaker: 'Secretary', text: 'Could you spell that for me?' },
        { speaker: 'Student', text: "Yes. It's P-O-T-T-E-R-S." },
        { speaker: 'Secretary', text: "Thank you... and what's your first name?" },
        { speaker: 'Student', text: "Mike. That's spelled M-I-K-E." },
        { speaker: 'Secretary', text: 'Thank you. Where are you from?' },
        { speaker: 'Student', text: 'The United States.' },
        { speaker: 'Secretary', text: 'I see. How old are you?' },
        { speaker: 'Student', text: '27.' },
        { speaker: 'Secretary', text: 'Good. Where do you live now?' },
        { speaker: 'Student', text: 'I live at 45 Hardcourt Lane E24.' },
        { speaker: 'Secretary', text: 'I see... and do you have a telephone number?' },
        { speaker: 'Student', text: 'Yes, 3653241.' },
        { speaker: 'Secretary', text: 'Thanks.' },
      ],
      keyVocabulary: [
        {
          questionWord: 'POTTERS',
          audioPhrase: 'P-O-T-T-E-R-S',
          note: 'Listen all the way to the final "-S"; missing final consonants costs the entire mark.',
          category: 'Spelling',
        },
        {
          questionWord: '45 Hardcourt Lane E24',
          audioPhrase: '45 Hardcourt Lane E24',
          note: 'Compound street name "Hardcourt" is written as one word followed by "Lane" and postcode "E24".',
          category: 'Spelling',
        },
        {
          questionWord: 'The United States',
          audioPhrase: 'The United States',
          note: 'Unlike Activities 9 and 10, this form follows the exact audio sequence (Country -> Age -> Address -> Telephone).',
          category: 'Expression',
        },
      ],
    },
    {
      id: 'u1-a12a',
      unitId: 'unit-1',
      num: '12A',
      title: 'Asking & Telling the Time',
      skillTag: 'Time Expressions',
      audio: 'audio/unit-1/u1-a12a.mp3',
      duration: '00:01:48',
      recommendedMinutes: 4,
      instructions:
        'Listen to some short dialogues. In each dialogue, you will hear someone ask a question about the time. When the answer is given, write down the time in the space below.',
      blocks: [
        {
          type: 'questions',
          heading: 'Dialogues 1–10',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'text',
              prompt: 'A: Excuse me. Can you tell me the time, please. — B: Yes. It\'s {{blank}}.',
              answers: ['2:45', '02:45', 'a quarter to three', 'quarter to three', '14:45'],
              displayAnswer: '2:45',
            },
            {
              id: 'q2',
              num: '2',
              kind: 'text',
              prompt: "A: Do you have the right time, please? — B: I think it's {{blank}}.",
              answers: ['5:20', '05:20', 'twenty past five'],
              displayAnswer: '5:20',
            },
            {
              id: 'q3',
              num: '3',
              kind: 'text',
              prompt: "A: Do you know what time the next bus is, please? — B: Yes. It's {{blank}}.",
              answers: ['7:30', '07:30', 'half past seven'],
              displayAnswer: '7:30',
            },
            {
              id: 'q4',
              num: '4',
              kind: 'text',
              prompt: 'A: What time do you finish your work today? — B: {{blank}}.',
              answers: ['6:20', '06:20', 'twenty past six'],
              displayAnswer: '6:20',
            },
            {
              id: 'q5',
              num: '5',
              kind: 'text',
              prompt: 'A: When do the shops open, please? — B: {{blank}}.',
              answers: ['8:00', '08:00', "at eight o'clock", "eight o'clock", "8 o'clock", 'at 8:00', '8'],
              displayAnswer: '8:00',
            },
            {
              id: 'q6',
              num: '6',
              kind: 'text',
              prompt: 'A: What time does the London train leave, please? — B: {{blank}}.',
              answers: ['12:30', 'twelve thirty'],
              displayAnswer: '12:30',
            },
            {
              id: 'q7',
              num: '7',
              kind: 'text',
              prompt: "A: What's the next train to Birmingham, please? — B: {{blank}}.",
              answers: ['11:05', 'eleven five', 'eleven oh five'],
              displayAnswer: '11:05',
            },
            {
              id: 'q8',
              num: '8',
              kind: 'text',
              prompt: 'A: Excuse me, please. What time does the Liverpool train arrive? — B: {{blank}}.',
              answers: ['17:40', 'seventeen forty', '5:40 pm'],
              displayAnswer: '17:40',
            },
            {
              id: 'q9',
              num: '9',
              kind: 'text',
              prompt: 'A: When does the Paris flight leave, please? — B: {{blank}}.',
              answers: ['22:50', 'twenty-two fifty', '10:50 pm'],
              displayAnswer: '22:50',
            },
            {
              id: 'q10',
              num: '10',
              kind: 'text',
              prompt: "A: What time's the next flight to Amsterdam, please? — B: {{blank}}.",
              answers: ['15:30', 'fifteen thirty', '3:30 pm'],
              displayAnswer: '15:30',
            },
          ],
        },
      ],
      tapescript: [
        { section: '1', speaker: 'A', text: 'Excuse me. Can you tell me the time, please.' },
        { speaker: 'B', text: "Yes. It's a quarter to three." },
        { section: '2', speaker: 'A', text: 'Do you have the right time, please?' },
        { speaker: 'B', text: "I think it's twenty past five." },
        { section: '3', speaker: 'A', text: 'Do you know what time the next bus is, please?' },
        { speaker: 'B', text: "Yes. It's half past seven." },
        { section: '4', speaker: 'A', text: 'What time do you finish your work today?' },
        { speaker: 'B', text: 'Twenty past six.' },
        { section: '5', speaker: 'A', text: 'When do the shops open, please?' },
        { speaker: 'B', text: "At eight o'clock." },
        { section: '6', speaker: 'A', text: 'What time does the London train leave, please?' },
        { speaker: 'B', text: 'Twelve thirty.' },
        { section: '7', speaker: 'A', text: "What's the next train to Birmingham, please?" },
        { speaker: 'B', text: 'Eleven five.' },
        { section: '8', speaker: 'A', text: 'Excuse me, please. What time does the Liverpool train arrive?' },
        { speaker: 'B', text: 'Seventeen forty.' },
        { section: '9', speaker: 'A', text: 'When does the Paris flight leave, please?' },
        { speaker: 'B', text: 'Twenty-two fifty.' },
        { section: '10', speaker: 'A', text: "What time's the next flight to Amsterdam, please?" },
        { speaker: 'B', text: 'Fifteen thirty.' },
      ],
      keyVocabulary: [
        {
          questionWord: '2:45',
          audioPhrase: 'a quarter to three',
          note: '"Quarter to X" means 15 minutes before X (2:45, NOT 3:15 or 3:45).',
          category: 'Number',
        },
        {
          questionWord: '11:05',
          audioPhrase: 'Eleven five',
          note: 'Always write the leading zero for single-digit minutes in digital time format (11:05, not 11:5).',
          category: 'Number',
        },
        {
          questionWord: '17:40 / 22:50 / 15:30',
          audioPhrase: 'Seventeen forty / Twenty-two fifty / Fifteen thirty',
          note: 'Train and flight timetables use the 24-hour clock—write the exact digits immediately.',
          category: 'Number',
        },
      ],
    },
    {
      id: 'u1-a12b',
      unitId: 'unit-1',
      num: '12B',
      title: "Dr. Kent's Lecture Schedule",
      skillTag: 'Timetable Form',
      audio: 'audio/unit-1/u1-a12b.mp3',
      duration: '00:00:39',
      recommendedMinutes: 3,
      instructions: 'You will hear a dialogue. As you listen, fill in the form below.',
      blocks: [
        {
          type: 'form',
          formTitle: "Time of Dr. Kent's Lecture",
          rows: [
            {
              label: 'Monday',
              fields: [
                {
                  id: 'q1',
                  num: '1',
                  kind: 'text',
                  prefix: 'Time:',
                  answers: ['9:30; 11:30', '9:30, 11:30', '9:30 and 11:30', '09:30; 11:30'],
                  displayAnswer: '9:30; 11:30',
                },
                {
                  id: 'q2',
                  num: '2',
                  kind: 'text',
                  prefix: 'Room No.',
                  answers: ['50', 'Room 50'],
                  displayAnswer: '50',
                },
              ],
            },
            {
              label: 'Friday',
              fields: [
                {
                  id: 'q3',
                  num: '3',
                  kind: 'text',
                  prefix: 'Time:',
                  answers: ['10:30'],
                  displayAnswer: '10:30',
                },
                {
                  id: 'q4',
                  num: '4',
                  kind: 'text',
                  prefix: 'Room No.',
                  answers: ['15', 'Room 15'],
                  displayAnswer: '15',
                },
              ],
            },
            {
              label: 'Length of each lecture',
              field: {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: ['an hour', '1 hour', 'one hour', '60 minutes'],
                displayAnswer: 'an hour',
              },
            },
          ],
        },
      ],
      tapescript: [
        { speaker: 'A', text: 'Have you got your timetable?' },
        { speaker: 'B', text: 'Yes, I have.' },
        { speaker: 'A', text: "When do we have Dr. Kent's lecture?" },
        { speaker: 'B', text: 'Monday morning at nine thirty and then at eleven thirty, erm... also Friday morning at ten thirty.' },
        { speaker: 'A', text: 'How long do they last?' },
        { speaker: 'B', text: 'An hour.' },
        { speaker: 'A', text: 'Which rooms are they in?' },
        { speaker: 'B', text: 'The Monday morning lectures take place in Room 50. The Friday morning one is in Room 15.' },
      ],
      keyVocabulary: [
        {
          questionWord: 'Room 50 vs Room 15',
          audioPhrase: 'Room 50 ... Room 15',
          note: 'Classic -ty vs -teen stress contrast: FIF-ty (first syllable) vs fif-TEEN (second syllable).',
          category: 'Number',
        },
        {
          questionWord: 'Length of each lecture',
          audioPhrase: 'How long do they last? — An hour.',
          note: 'Length is answered BEFORE the room numbers in the audio—track non-linear question ordering.',
          category: 'Distractor',
        },
        {
          questionWord: 'Monday (2 times)',
          audioPhrase: 'at nine thirty and then at eleven thirty',
          note: 'Do not stop after the first time; catch both Monday sessions.',
          category: 'Number',
        },
      ],
    },
    {
      id: 'u1-a13',
      unitId: 'unit-1',
      num: '13',
      title: 'Railway & Airport Announcements',
      skillTag: 'Numbers, Times & Platforms',
      audio: 'audio/unit-1/u1-a13.mp3',
      duration: '00:03:12',
      recommendedMinutes: 5,
      instructions: 'Listen to the station and airport announcements. Complete the details in the table.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–17',
          instruction: 'Write the platform, time, flight number or destination requested.',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'The train to Cambridge is at which platform?', answers: ['Platform 4', '4'], displayAnswer: 'Platform 4' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'The Birmingham express is due at what time?', answers: ['14:20', '2:20 pm'], displayAnswer: '14:20' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'The Birmingham express is due on which platform?', answers: ['Platform 2', '2'], displayAnswer: 'Platform 2' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'The Liverpool train arrives on which platform?', answers: ['Platform 3', '3'], displayAnswer: 'Platform 3' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'What time is the Liverpool train?', answers: ['16:40', '4:40 pm'], displayAnswer: '16:40' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'The delayed British Rail service departs at what time?', answers: ['9:10', '09:10'], displayAnswer: '9:10' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'The delayed service departs from which platform?', answers: ['Platform 5', '5'], displayAnswer: 'Platform 5' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'The Oxford train leaves from which platform?', answers: ['Platform 2', '2'], displayAnswer: 'Platform 2' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'What time does the Oxford train leave?', answers: ['10:30'], displayAnswer: '10:30' },
            { id: 'q10', num: '10', kind: 'text', prompt: 'The train to Leeds is standing at which platform?', answers: ['Platform 5', '5'], displayAnswer: 'Platform 5' },
            { id: 'q11', num: '11', kind: 'text', prompt: 'The delayed Manchester train leaves from which platform?', answers: ['Platform 3', '3'], displayAnswer: 'Platform 3' },
            { id: 'q12', num: '12', kind: 'text', prompt: 'What is the flight number for the 8:30 flight to Paris?', answers: ['BA207'], displayAnswer: 'BA207' },
            { id: 'q13', num: '13', kind: 'text', prompt: 'What time does Olympic Airways flight OA535 leave for Athens?', answers: ['12:05'], displayAnswer: '12:05' },
            { id: 'q14', num: '14', kind: 'text', prompt: 'What is the flight number for the next Belfast flight?', answers: ['BA965'], displayAnswer: 'BA965' },
            { id: 'q15', num: '15', kind: 'text', prompt: 'SAS flight SK506 leaves for which destination?', answers: ['Stockholm'], displayAnswer: 'Stockholm' },
            { id: 'q16', num: '16', kind: 'text', prompt: 'What time does British Airways flight BA305 leave for Paris?', answers: ['11:30'], displayAnswer: '11:30' },
            { id: 'q17', num: '17', kind: 'text', prompt: 'What time does flight BA707 leave for Edinburgh?', answers: ['15:05'], displayAnswer: '15:05' }
          ]
        }
      ],
      tapescript: [
        {
          section: 'Railway and Airport Announcements',
          speaker: 'Announcer',
          text: 'The train now standing at Platform 4 is the 7:13 to Cambridge. The express train to Birmingham is due in on Platform 2 at 14:20. The next train to arrive at Platform 3 is the 16:40 to Liverpool. The next train to London will depart from Platform 1. British Rail apologises for the delay to the service; it will now depart at 9:10 from Platform 5. The next train to Oxford will depart from Platform 2 at 10:30. The train now standing at Platform 5 is the 11:00 to Leeds. British Rail apologises for the delay to the Manchester train. It will now depart at 11:00 from Platform 3.'
        },
        {
          speaker: 'Announcer',
          text: 'British Airways announces the departure of Flight BA207 at 8:30 to Paris. Olympic Airways Flight OA535 for Athens will depart at 12:05. British Airways next flight to Belfast is Flight BA965 at 12:00. SAS Flight SK506 to Stockholm will depart at 17:15. British Airways announces the departure of Flight BA205 at 9:30 to Dublin. British Airways next flight to Paris is Flight BA305 at 11:30. Olympic Airways next flight to Athens is Flight OA593 at 14:40. British Airways Flight BA707 for Edinburgh will depart at 15:05.'
        }
      ],
      keyVocabulary: [
        { questionWord: 'Platform', audioPhrase: 'Platform 4 / Platform 2 / Platform 3', note: 'Match each platform to the correct destination; announcements change rapidly.', category: 'Number' },
        { questionWord: 'Delayed service', audioPhrase: 'will now depart at 9:10 from Platform 5', note: 'Listen for corrected departure details after an apology.', category: 'Distractor' },
        { questionWord: 'Flight number', audioPhrase: 'BA207 / OA535 / SK506', note: 'Keep airline letters and digits together as one flight identifier.', category: 'Number' }
      ]
    },
    {
      id: 'u1-a14',
      unitId: 'unit-1',
      num: '14',
      title: 'UK Population & City Statistics',
      skillTag: 'Population Figures & Data Tables',
      audio: 'audio/unit-1/u1-a14.mp3',
      duration: '00:03:02',
      recommendedMinutes: 6,
      instructions: 'Listen to a report about population density and major British cities. Complete the figures.',
      blocks: [
        {
          type: 'table',
          tableTitle: 'Population Density (people per square kilometre)',
          headers: ['Place', 'Population density'],
          rows: [
            ['United Kingdom', { id: 'q1', num: '1', kind: 'text', answers: ['234'], displayAnswer: '234' }],
            ['European Community average', { id: 'q2', num: '2', kind: 'text', answers: ['143'], displayAnswer: '143' }],
            ['England', { id: 'q3', num: '3', kind: 'text', answers: ['364'], displayAnswer: '364' }],
            ['Greater London', { id: 'q4', num: '4', kind: 'text', answers: ['4263', '4,263'], displayAnswer: '4,263' }],
            ['Scotland', { id: 'q5', num: '5', kind: 'text', answers: ['56'], displayAnswer: '56' }],
            ['Wales', { id: 'q6', num: '6', kind: 'text', answers: ['138'], displayAnswer: '138' }],
            ['Northern Ireland', { id: 'q7', num: '7', kind: 'text', answers: ['112'], displayAnswer: '112' }]
          ]
        },
        {
          type: 'table',
          tableTitle: 'Selected Cities (1988 population, thousands)',
          headers: ['City', 'Area (km²)', 'Population (thousands)'],
          rows: [
            ['Greater London', { id: 'q8', num: '8', kind: 'text', answers: ['1580', '1,580'], displayAnswer: '1,580' }, { id: 'q9', num: '9', kind: 'text', answers: ['6735.4', '6,735.4'], displayAnswer: '6,735.4' }],
            ['Birmingham', { id: 'q10', num: '10', kind: 'text', answers: ['264'], displayAnswer: '264' }, { id: 'q11', num: '11', kind: 'text', answers: ['993.7'], displayAnswer: '993.7' }],
            ['Leeds', { id: 'q12', num: '12', kind: 'text', answers: ['562'], displayAnswer: '562' }, { id: 'q13', num: '13', kind: 'text', answers: ['709.6'], displayAnswer: '709.6' }],
            ['Glasgow', { id: 'q14', num: '14', kind: 'text', answers: ['198'], displayAnswer: '198' }, { id: 'q15', num: '15', kind: 'text', answers: ['703.2'], displayAnswer: '703.2' }],
            ['Edinburgh', { id: 'q16', num: '16', kind: 'text', answers: ['261'], displayAnswer: '261' }, { id: 'q17', num: '17', kind: 'text', answers: ['433.5'], displayAnswer: '433.5' }],
            ['Manchester', { id: 'q18', num: '18', kind: 'text', answers: ['116'], displayAnswer: '116' }, { id: 'q19', num: '19', kind: 'text', answers: ['445.9'], displayAnswer: '445.9' }],
            ['Bristol', { id: 'q20', num: '20', kind: 'text', answers: ['110'], displayAnswer: '110' }, { id: 'q21', num: '21', kind: 'text', answers: ['377.7'], displayAnswer: '377.7' }],
            ['Coventry', { id: 'q22', num: '22', kind: 'text', answers: ['97'], displayAnswer: '97' }, { id: 'q23', num: '23', kind: 'text', answers: ['306.2'], displayAnswer: '306.2' }]
          ]
        }
      ],
      tapescript: [
        {
          section: 'UK Population',
          speaker: 'Speaker',
          text: 'The population density of the UK is about 234 inhabitants per square kilometre, well above the European Community average of 143. England is the most densely populated EC member, with 364 people per square kilometre; Greater London has 4,263. Scotland is the least densely populated, with 56, while Wales and Northern Ireland have 138 and 112 respectively.'
        },
        {
          section: 'Major Urban Areas',
          speaker: 'Speaker',
          text: 'Greater London has an area of 1,580 square kilometres and a population of 6,735.4 thousand in 1988. Birmingham is 264 square kilometres with 993.7 thousand people. Leeds is 562 square kilometres with 709.6 thousand. Glasgow has an area of 198 square kilometres and 703.2 thousand people. Edinburgh is 261 square kilometres with 433.5 thousand. Manchester is 116 square kilometres with 445.9 thousand. Bristol is 110 square kilometres with 377.7 thousand. Coventry is the smallest city in this list, at 97 square kilometres and 306.2 thousand people.'
        }
      ],
      keyVocabulary: [
        { questionWord: 'Population density', audioPhrase: 'inhabitants per square kilometre', note: 'Keep density figures separate from total population figures.', category: 'Number' },
        { questionWord: 'Population in thousands', audioPhrase: '6,735.4 thousand in 1988', note: 'The city population column is stated in thousands.', category: 'Number' }
      ]
    },
    {
      id: 'u1-a15',
      unitId: 'unit-1',
      num: '15',
      title: 'Undergraduate Students by Subject',
      skillTag: 'Table Completion & Statistics',
      audio: 'audio/unit-1/u1-a15.mp3',
      duration: '00:02:14',
      recommendedMinutes: 5,
      instructions: 'Listen to the report about university students in 1985. Complete the table with the number of men and women.',
      blocks: [
        {
          type: 'table',
          tableTitle: 'Full-Time Undergraduate Students (1985)',
          headers: ['Field', 'Men', 'Women'],
          rows: [
            ['Total', { id: 'q1', num: '1', kind: 'text', answers: ['3472', '3,472'], displayAnswer: '3,472' }, { id: 'q2', num: '2', kind: 'text', answers: ['2742', '2,742'], displayAnswer: '2,742' }],
            ['Science', { id: 'q3', num: '3', kind: 'text', answers: ['1137', '1,137'], displayAnswer: '1,137' }, { id: 'q4', num: '4', kind: 'text', answers: ['616'], displayAnswer: '616' }],
            ['Social science', { id: 'q5', num: '5', kind: 'text', answers: ['484'], displayAnswer: '484' }, { id: 'q6', num: '6', kind: 'text', answers: ['401'], displayAnswer: '401' }],
            ['Engineering', { id: 'q7', num: '7', kind: 'text', answers: ['509'], displayAnswer: '509' }, { id: 'q8', num: '8', kind: 'text', answers: ['56'], displayAnswer: '56' }],
            ['Arts', { id: 'q9', num: '9', kind: 'text', answers: ['593'], displayAnswer: '593' }, { id: 'q10', num: '10', kind: 'text', answers: ['943'], displayAnswer: '943' }],
            ['Medicine', { id: 'q11', num: '11', kind: 'text', answers: ['306'], displayAnswer: '306' }, { id: 'q12', num: '12', kind: 'text', answers: ['336'], displayAnswer: '336' }],
            ['Dentistry', { id: 'q13', num: '13', kind: 'text', answers: ['139'], displayAnswer: '139' }, { id: 'q14', num: '14', kind: 'text', answers: ['107'], displayAnswer: '107' }],
            ['Law', { id: 'q15', num: '15', kind: 'text', answers: ['182'], displayAnswer: '182' }, { id: 'q16', num: '16', kind: 'text', answers: ['171'], displayAnswer: '171' }],
            ['Veterinary science', { id: 'q17', num: '17', kind: 'text', answers: ['110'], displayAnswer: '110' }, { id: 'q18', num: '18', kind: 'text', answers: ['137'], displayAnswer: '137' }]
          ]
        }
      ],
      tapescript: [
        {
          speaker: 'Speaker',
          text: 'In 1985, there were 6,261 full-time undergraduate students at the university, with 3,472 men and 2,742 women. In science there were 1,137 men and 616 women; in social science, 484 men and 401 women. Engineering had 509 men and 56 women. Arts had 593 men and 943 women. In medicine there were 306 men and 336 women, and in dentistry 139 men and 107 women. Law had 182 men and 171 women. Veterinary science had 110 men and 137 women.'
        }
      ],
      keyVocabulary: [
        { questionWord: 'Total students', audioPhrase: '6,261 full-time undergraduate students', note: 'The source figures for men and women are given separately; enter each in its own column.', category: 'Number' },
        { questionWord: 'Arts', audioPhrase: '593 men and 943 women', note: 'This is one of the fields in which women outnumber men.', category: 'Distractor' }
      ]
    },
    {
      id: 'u1-a16',
      unitId: 'unit-1',
      num: '16',
      title: 'British Household Amenities',
      skillTag: 'Percentages & Trend Language',
      audio: 'audio/unit-1/u1-a16.mp3',
      duration: '00:02:22',
      recommendedMinutes: 5,
      instructions: 'Listen to a report comparing household amenities in 1975 and 1985. Complete the statements.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–8',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'What percentage of households had one car in 1975?', answers: ['46.4%', '46.4'], displayAnswer: '46.4%' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'What percentage had one car in 1985?', answers: ['45.2%', '45.2'], displayAnswer: '45.2%' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'What percentage of homes had a telephone in 1975?', answers: ['51.9%', '51.9'], displayAnswer: '51.9%' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'What percentage of homes had a telephone in 1985?', answers: ['80.5%', '80.5'], displayAnswer: '80.5%' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'What percentage of homes had a computer in 1975?', answers: ['2.5%', '2.5'], displayAnswer: '2.5%' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'What percentage had a home computer in 1985?', answers: ['12.6%', '12.6'], displayAnswer: '12.6%' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'More than what percentage of households had a television throughout the period?', answers: ['90%', '90'], displayAnswer: '90%' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'What percentage of British homes had a video recorder in 1985?', answers: ['30%', '30'], displayAnswer: '30%' }
          ]
        }
      ],
      tapescript: [
        {
          speaker: 'Speaker',
          text: 'From 1975 to 1985, the percentage of households with one car decreased slightly from 46.4% to 45.2%, while the percentage with two or more cars rose. More households had a television than a washing machine; the percentage with a television was over 90% throughout the ten years. Central heating rose from 30% in 1975. The percentage of households with a telephone increased steeply from 51.9% in 1975 to 80.5% in 1985. The number of UK households with home computers rose from only 2.5% to 12.6%. In 1985, 30% of British homes had video recorders. Both video recorders and home computers were expected to become more common.'
        }
      ],
      keyVocabulary: [
        { questionWord: 'decreased slightly', audioPhrase: 'from 46.4% in 1975 to 45.2% in 1985', note: 'A small downward change is described as a slight decrease.', category: 'Expression' },
        { questionWord: 'rose steeply', audioPhrase: 'from 51.9% ... to 80.5%', note: 'Compare the starting and ending values before deciding whether a trend rose or fell.', category: 'Number' }
      ]
    },
    {
      id: 'u1-a17',
      unitId: 'unit-1',
      num: '17',
      title: 'British Trade by Geographical Distribution',
      skillTag: 'Pie Charts & Percentages',
      audio: 'audio/unit-1/u1-a17.mp3',
      duration: '00:03:03',
      recommendedMinutes: 6,
      instructions: 'Study the export and import charts. Listen to the lecture and complete the percentages.',
      blocks: [
        {
          type: 'visual',
          visualType: 'svg',
          svgId: 'u1-a17-pies',
          caption: 'British Trade by Geographical Distribution (1987)',
          alt: 'Two pie charts comparing British exports and imports by region in 1987'
        },
        {
          type: 'questions',
          heading: 'Questions 1–10',
          instruction: 'Write the percentage stated in the talk.',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'European Community share of exports', answers: ['49%', '49'], displayAnswer: '49%' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'Rest of Western Europe share of exports', answers: ['10%', '10'], displayAnswer: '10%' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'Other developing countries (excluding oil exporters), exports', answers: ['11%', '11'], displayAnswer: '11%' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'Oil-exporting countries, exports', answers: ['7%', '7'], displayAnswer: '7%' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'Former centrally planned economies, exports', answers: ['2%', '2'], displayAnswer: '2%' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'European Community share of imports', answers: ['53%', '53'], displayAnswer: '53%' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'Rest of Western Europe share of imports (after correction)', answers: ['14%', '14'], displayAnswer: '14%' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'Other developed countries share of imports', answers: ['8%', '8'], displayAnswer: '8%' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'Other developing countries share of imports', answers: ['10%', '10'], displayAnswer: '10%' },
            { id: 'q10', num: '10', kind: 'text', prompt: 'Oil-exporting countries share of imports', answers: ['2%', '2'], displayAnswer: '2%' }
          ]
        }
      ],
      tapescript: [
        {
          section: 'British Trade in 1987',
          speaker: 'Lecturer',
          text: 'The two pie charts show British trade by geographical distribution in 1987: exports on the left and imports on the right. The European Community accounted for 49% of exports. The rest of Western Europe accounted for 10%. Other developing countries, excluding oil-exporting countries, accounted for 11%; oil-exporting countries received 7%, and former centrally planned economies accounted for 2%. For imports, the European Community accounted for 53%. The rest of Western Europe was 14%—not 40%, as first stated. Other developed countries represented 8%; other developing countries accounted for about 10%; oil-exporting countries accounted for 2%, and centrally planned economies also accounted for 2%.'
        }
      ],
      keyVocabulary: [
        { questionWord: 'exports vs imports', audioPhrase: 'The left pie chart is for exports and the right one is for imports.', note: 'Check the chart heading before entering a percentage.', category: 'Distractor' },
        { questionWord: 'self-correction', audioPhrase: '40% ... oh pardon me, 14%', note: 'Use the corrected value, not the first number mentioned.', category: 'Distractor' }
      ]
    },
    {
      id: 'u1-a18',
      unitId: 'unit-1',
      num: '18',
      title: "Young People's Views on Gender Roles",
      skillTag: 'Cross-Country Percentages',
      audio: 'audio/unit-1/u1-a18.mp3',
      duration: '00:03:22',
      recommendedMinutes: 6,
      instructions: 'Listen to a report comparing young people’s views in four countries. Complete the percentage table.',
      blocks: [
        {
          type: 'table',
          tableTitle: 'Attitudes Toward Gender Roles',
          headers: ['Statement', 'China', 'Japan', 'Korea', 'Thailand'],
          rows: [
            ['A woman’s place is in the home', { id: 'q1', num: '1', kind: 'text', answers: ['12%'], displayAnswer: '12%' }, { id: 'q2', num: '2', kind: 'text', answers: ['52%'], displayAnswer: '52%' }, { id: 'q3', num: '3', kind: 'text', answers: ['39%'], displayAnswer: '39%' }, { id: 'q4', num: '4', kind: 'text', answers: ['45%'], displayAnswer: '45%' }],
            ['Housework should be shared', { id: 'q5', num: '5', kind: 'text', answers: ['93%'], displayAnswer: '93%' }, { id: 'q6', num: '6', kind: 'text', answers: ['89%'], displayAnswer: '89%' }, { id: 'q7', num: '7', kind: 'text', answers: ['75%'], displayAnswer: '75%' }, { id: 'q8', num: '8', kind: 'text', answers: ['86%'], displayAnswer: '86%' }],
            ['Same pay for the same job', { id: 'q9', num: '9', kind: 'text', answers: ['85%'], displayAnswer: '85%' }, { id: 'q10', num: '10', kind: 'text', answers: ['89%'], displayAnswer: '89%' }, 'Not stated clearly', { id: 'q11', num: '11', kind: 'text', answers: ['87%'], displayAnswer: '87%' }],
            ['Mining is men’s work', { id: 'q12', num: '12', kind: 'text', answers: ['90%'], displayAnswer: '90%' }, { id: 'q13', num: '13', kind: 'text', answers: ['90%'], displayAnswer: '90%' }, { id: 'q14', num: '14', kind: 'text', answers: ['87%'], displayAnswer: '87%' }, { id: 'q15', num: '15', kind: 'text', answers: ['95%'], displayAnswer: '95%' }]
          ]
        },
        {
          type: 'questions',
          heading: 'Questions 16–18',
          layout: 'list',
          items: [
            { id: 'q16', num: '16', kind: 'text', prompt: 'In China, what percentage believe cooking is solely a woman’s job?', answers: ['13%'], displayAnswer: '13%' },
            { id: 'q17', num: '17', kind: 'text', prompt: 'In Japan, what percentage believe women should do the washing?', answers: ['75%'], displayAnswer: '75%' },
            { id: 'q18', num: '18', kind: 'text', prompt: 'In Thailand, what percentage believe women should do the cooking?', answers: ['47%'], displayAnswer: '47%' }
          ]
        }
      ],
      tapescript: [
        {
          section: 'China and Japan',
          speaker: 'Speaker',
          text: 'Researchers investigated what young people believe a woman’s place in society should be. In China, 12% believe a woman’s place is in the home, 93% support sharing housework, and 85% believe women should receive equal pay for equal work. Ninety percent think mining is men’s work; 13% believe cooking is solely a woman’s job, and 7% think only women should do the washing. In Japan, 52% think women belong in the home. Eighty-nine percent support sharing housework and equal pay. Sixty-five percent consider nursing a good job for women, 90% consider mining men’s work, 75% think women should do the washing, and 82% think they should do the cooking.'
        },
        {
          section: 'Korea and Thailand',
          speaker: 'Speaker',
          text: 'In Korea, 39% believe a woman’s place is in the home and 75% believe housework should be shared if both people work. Sixty-five percent believe women should do the washing, 85% think nursing is women’s work, and 87% think mining is men’s work. In Thailand, 45% believe women should stay at home. Sixty-seven percent support women doing the washing and 47% feel the same about cooking. Eighty-six percent believe housework should be shared, 87% support equal pay, 92% think nursing is women’s work, and 95% believe mining should be done by men.'
        }
      ],
      keyVocabulary: [
        { questionWord: 'same pay for the same job', audioPhrase: 'paid the same for doing the same job', note: 'Match this statement to the equal-pay percentages, not the household-work figures.', category: 'Synonym' },
        { questionWord: 'women’s work / men’s work', audioPhrase: 'nursing ... mining', note: 'Keep the two occupations and their reported beliefs separate.', category: 'Distractor' }
      ]
    },
    {
      id: 'u1-a19',
      unitId: 'unit-1',
      num: '19',
      title: 'Important Dates & Holidays',
      skillTag: 'Dates & Ordinal Numbers',
      audio: 'audio/unit-1/u1-a19.mp3',
      duration: '00:02:40',
      recommendedMinutes: 5,
      instructions: 'Listen to the questions about holidays and write the date for each one.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–12',
          instruction: 'Write the month and day.',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'When is Lincoln’s birthday?', answers: ['February 12', '12 February', 'February 12th', '12th February'], displayAnswer: 'February 12' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'When is Valentine’s Day?', answers: ['February 14', '14 February', 'February 14th', '14th February'], displayAnswer: 'February 14' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'When is Washington’s birthday?', answers: ['February 21', '21 February', 'February 21st', '21st February'], displayAnswer: 'February 21' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'When is April Fools’ Day?', answers: ['April 1', '1 April', 'April 1st', '1st April'], displayAnswer: 'April 1' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'When is Easter?', answers: ['April 3', '3 April', 'April 3rd', '3rd April'], displayAnswer: 'April 3' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'When is Mother’s Day?', answers: ['May 8', '8 May', 'May 8th', '8th May'], displayAnswer: 'May 8' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'When is Memorial Day?', answers: ['May 30', '30 May', 'May 30th', '30th May'], displayAnswer: 'May 30' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'When is Father’s Day?', answers: ['June 19', '19 June', 'June 19th', '19th June'], displayAnswer: 'June 19' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'When is Independence Day?', answers: ['July 4', '4 July', 'July 4th', '4th July'], displayAnswer: 'July 4' },
            { id: 'q10', num: '10', kind: 'text', prompt: 'When is Friendship Day?', answers: ['August 7', '7 August', 'August 7th', '7th August'], displayAnswer: 'August 7' },
            { id: 'q11', num: '11', kind: 'text', prompt: 'When is Halloween?', answers: ['October 31', '31 October', 'October 31st', '31st October'], displayAnswer: 'October 31' },
            { id: 'q12', num: '12', kind: 'text', prompt: 'When is Thanksgiving Day?', answers: ['November 24', '24 November', 'November 24th', '24th November'], displayAnswer: 'November 24' }
          ]
        }
      ],
      tapescript: [
        { section: '1–12', speaker: 'A', text: 'When’s Lincoln’s birthday? Do you know Valentine’s Day? When’s Washington’s birthday? Do you know when April Fools’ Day is? When’s Easter? When’s Mother’s Day? What date is Memorial Day? Do you know when Father’s Day is? Do you know when Independence Day is? Is there a Friendship Day? When’s Halloween? And when is Thanksgiving Day?' },
        { speaker: 'B', text: 'Lincoln’s birthday is February 12. Valentine’s Day is February 14. Washington’s birthday is February 21. April Fools’ Day is April 1. Easter is April 3. Mother’s Day is May 8. Memorial Day is May 30. Father’s Day is June 19. Independence Day is July 4. Friendship Day is August 7. Halloween is October 31. Thanksgiving Day is November 24.' }
      ],
      keyVocabulary: [
        { questionWord: 'February 14th', audioPhrase: 'February the fourteenth', note: 'Listen for ordinal endings and record the correct day of the month.', category: 'Number' },
        { questionWord: 'Thanksgiving', audioPhrase: 'the 24th of November', note: 'Do not confuse the holiday name with its month or ordinal date.', category: 'Number' }
      ]
    },
    {
      id: 'u1-a20',
      unitId: 'unit-1',
      num: '20',
      title: 'British Newspaper Circulation & Founding Dates',
      skillTag: 'Large Numbers & Dates',
      audio: 'audio/unit-1/u1-a20.mp3',
      duration: '00:03:55',
      recommendedMinutes: 6,
      instructions: 'Listen to the report about British newspapers. Complete the circulation and founding-date details.',
      blocks: [
        {
          type: 'instructions',
          heading: 'Context',
          text: 'The report distinguishes quality newspapers from popular newspapers and gives selected circulation figures for 2003 together with founding dates.'
        },
        {
          type: 'table',
          tableTitle: 'Quality Newspapers',
          headers: ['Newspaper', 'Founded', 'Circulation (2003)'],
          rows: [
            ['The Daily Telegraph', { id: 'q1', num: '1', kind: 'text', answers: ['1855'], displayAnswer: '1855' }, { id: 'q2', num: '2', kind: 'text', answers: ['990000', '990,000'], displayAnswer: '990,000' }],
            ['The Times', { id: 'q3', num: '3', kind: 'text', answers: ['1785'], displayAnswer: '1785' }, { id: 'q4', num: '4', kind: 'text', answers: ['690000', '690,000'], displayAnswer: '690,000' }],
            ['The Guardian', { id: 'q5', num: '5', kind: 'text', answers: ['1821'], displayAnswer: '1821' }, { id: 'q6', num: '6', kind: 'text', answers: ['410000', '410,000'], displayAnswer: '410,000' }],
            ['Financial Times', { id: 'q7', num: '7', kind: 'text', answers: ['1888'], displayAnswer: '1888' }, { id: 'q8', num: '8', kind: 'text', answers: ['450000', '450,000'], displayAnswer: '450,000' }],
            ['Sunday Times', { id: 'q9', num: '9', kind: 'text', answers: ['1822'], displayAnswer: '1822' }, { id: 'q10', num: '10', kind: 'text', answers: ['145000', '145,000'], displayAnswer: '145,000' }],
            ['The Observer', { id: 'q11', num: '11', kind: 'text', answers: ['1791'], displayAnswer: '1791' }, { id: 'q12', num: '12', kind: 'text', answers: ['480000', '480,000'], displayAnswer: '480,000' }],
            ['Sunday Telegraph', { id: 'q13', num: '13', kind: 'text', answers: ['1961'], displayAnswer: '1961' }, { id: 'q14', num: '14', kind: 'text', answers: ['830000', '830,000'], displayAnswer: '830,000' }]
          ]
        },
        {
          type: 'table',
          tableTitle: 'Popular Newspapers',
          headers: ['Newspaper', 'Founded', 'Circulation (2003)'],
          rows: [
            ['The Sun', { id: 'q15', num: '15', kind: 'text', answers: ['1964'], displayAnswer: '1964' }, { id: 'q16', num: '16', kind: 'text', answers: ['3730000', '3,730,000'], displayAnswer: '3,730,000' }],
            ['The Mirror', { id: 'q17', num: '17', kind: 'text', answers: ['1903'], displayAnswer: '1903' }, { id: 'q18', num: '18', kind: 'text', answers: ['2130000', '2,130,000'], displayAnswer: '2,130,000' }],
            ['Daily Mail', { id: 'q19', num: '19', kind: 'text', answers: ['1896'], displayAnswer: '1896' }, { id: 'q20', num: '20', kind: 'text', answers: ['2470000', '2,470,000'], displayAnswer: '2,470,000' }],
            ['News of the World', { id: 'q21', num: '21', kind: 'text', answers: ['1843'], displayAnswer: '1843' }, { id: 'q22', num: '22', kind: 'text', answers: ['4100000', '4,100,000'], displayAnswer: '4,100,000' }],
            ['Sunday Mirror', { id: 'q23', num: '23', kind: 'text', answers: ['1963'], displayAnswer: '1963' }, { id: 'q24', num: '24', kind: 'text', answers: ['1880000', '1,880,000'], displayAnswer: '1,880,000' }],
            ['The People', { id: 'q25', num: '25', kind: 'text', answers: ['1881'], displayAnswer: '1881' }, { id: 'q26', num: '26', kind: 'text', answers: ['1390000', '1,390,000'], displayAnswer: '1,390,000' }],
            ['Mail on Sunday', { id: 'q27', num: '27', kind: 'text', answers: ['1982'], displayAnswer: '1982' }, { id: 'q28', num: '28', kind: 'text', answers: ['710000', '710,000'], displayAnswer: '710,000' }],
            ['Sunday Express', { id: 'q29', num: '29', kind: 'text', answers: ['1918'], displayAnswer: '1918' }, { id: 'q30', num: '30', kind: 'text', answers: ['850000', '850,000'], displayAnswer: '850,000' }]
          ]
        }
      ],
      tapescript: [
        {
          speaker: 'Speaker',
          text: 'The British are a nation of newspaper readers. Newspapers can be divided into quality and popular papers. Quality papers are more serious and cover home and foreign news thoughtfully, while popular papers also feature sensational personal stories. Quality newspapers are about twice the size of popular newspapers. The report gives circulation in 2003 and founding dates. The Daily Telegraph was founded in 1855 and had a circulation of 990,000. The Times was founded in 1785 and circulated 690,000. The Guardian was founded in 1821 and circulated 410,000. The Financial Times was founded in 1888 and circulated 450,000.'
        },
        {
          speaker: 'Speaker',
          text: 'The Sunday Times was established in 1822 and circulated 145,000. The Observer was founded in 1791 and circulated 480,000. The Sunday Telegraph was established in 1961 and circulated 830,000. The Sun was founded in 1964 and circulated 3,730,000. The Mirror was established in 1903 and circulated 2,130,000. The Daily Mail was founded in 1896 and circulated 2,470,000. The News of the World was founded in 1843 and circulated 4,100,000. The Sunday Mirror was founded in 1963 and circulated 1,880,000. The People was founded in 1881 and circulated 1,390,000. The Mail on Sunday was founded in 1982 and circulated 710,000. The Sunday Express was founded in 1918 and circulated 850,000.'
        }
      ],
      keyVocabulary: [
        { questionWord: 'circulation', audioPhrase: 'circulation ... in 2003', note: 'Circulation means the number of copies sold or distributed, not the founding year.', category: 'Synonym' },
        { questionWord: 'founded / established', audioPhrase: 'was founded / was established', note: 'These verbs both introduce a newspaper’s founding date.', category: 'Synonym' }
      ]
    }
  ],
};
