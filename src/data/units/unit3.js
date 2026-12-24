export const unit3 = {
  id: 'unit-3',
  number: 3,
  title: 'Description and Location',
  shortTitle: 'Description & Location',
  subtitle: 'Identifying people, processes, street maps, campus routes, room layouts, timetables & graphs',
  accentColor: '#2D4A9E',
  badge: 'UNIT 03',
  isPracticeTestUnit: false,
  strategyTip: {
    heading: 'Compare Visual Differences & Anchor Yourself with Landmarks',
    summary:
      'Description and location tasks test your ability to match spoken features to pictures and follow step-by-step spatial directions across maps, floor plans, timetables, and trend graphs.',
    bullets: [
      'Before listening to picture descriptions, scan all options to spot shared traits versus distinguishing features (hair, glasses, clothing, height, build).',
      'On maps and floor plans, memorize existing street names and fixed landmarks (e.g., opposite the church, next to the post office) so you can recover immediately if you miss one turn.',
      'For sequence, timetable, and graph tasks, track transition cues (first, then, except, dropped steadily, sharp rise) and verify footnotes or symbols carefully.'
    ]
  },
  activities: [
    // =========================================================================
    // ACTIVITY 1
    // =========================================================================
    {
      id: 'u3-a01',
      unitId: 'unit-3',
      num: '1',
      title: 'How to Make English-Style Tea',
      skillTag: 'Process & Picture Sequencing',
      audio: 'audio/unit-3/u3-a01.mp3',
      duration: '00:01:35',
      recommendedMinutes: 4,
      instructions:
        'You are going to listen to a conversation about how to make English-style tea. Complete the steps in Task 1, then put pictures A–I in the correct order in Task 2.',
      blocks: [
        {
          type: 'instructions',
          heading: 'Task 1',
          text: 'You are going to listen to a conversation about how to make English-style tea. As you listen, put the missing words in the blanks below.'
        },
        {
          type: 'cloze',
          heading: 'Steps for Making English-Style Tea',
          lines: [
            '1. First, put {{t1_q1}} water in a kettle.',
            '2. {{t1_q2}} the water.',
            '3. {{t1_q3}} the teapot.',
            '4. Put {{t1_q4a}} into {{t1_q4b}}.',
            '5. Pour {{t1_q5}} over the tea.',
            '6. Let the tea {{t1_q6a}} for {{t1_q6b}}.',
            '7. Pour a little {{t1_q7}} a cup.',
            '8. Then pour {{t1_q8a}} into {{t1_q8b}} cup.',
            '9. Add some {{t1_q9}} to the tea.'
          ],
          blanks: {
            t1_q1: { num: '1', answers: ['some'], displayAnswer: 'some', width: 'sm' },
            t1_q2: { num: '2', answers: ['Boil'], displayAnswer: 'Boil', width: 'sm' },
            t1_q3: { num: '3', answers: ['Warm'], displayAnswer: 'Warm', width: 'sm' },
            t1_q4a: { num: '4a', answers: ['some tea', 'tea'], displayAnswer: 'some tea', width: 'md' },
            t1_q4b: { num: '4b', answers: ['the teapot', 'teapot'], displayAnswer: 'the teapot', width: 'md' },
            t1_q5: { num: '5', answers: ['the boiling water', 'boiling water'], displayAnswer: 'the boiling water', width: 'md' },
            t1_q6a: { num: '6a', answers: ['stand'], displayAnswer: 'stand', width: 'sm' },
            t1_q6b: { num: '6b', answers: ['a few minutes', 'few minutes'], displayAnswer: 'a few minutes', width: 'md' },
            t1_q7: { num: '7', answers: ['milk into'], displayAnswer: 'milk into', width: 'md' },
            t1_q8a: { num: '8a', answers: ['the tea', 'tea'], displayAnswer: 'the tea', width: 'sm' },
            t1_q8b: { num: '8b', answers: ['the'], displayAnswer: 'the', width: 'sm' },
            t1_q9: { num: '9', answers: ['sugar'], displayAnswer: 'sugar', width: 'sm' }
          }
        },
        {
          type: 'instructions',
          heading: 'Task 2',
          text: 'Listen to the conversation again. As you listen, put the following pictures in the correct order.'
        },
        {
          type: 'visual',
          visualType: 'image',
          src: 'assets/images/u3-a01-tea-grid.png',
          caption: 'Pictures A-I: Making English-style Tea',
          alt: 'Nine illustrations labeled A through I showing the steps of making English-style tea'
        },
        {
          type: 'questions',
          heading: 'Picture Order (Steps 1–9)',
          instruction: 'Select the matching picture letter (A–I) for each step.',
          layout: 'grid-2',
          items: [
            { id: 't2_q1', num: '1', kind: 'choice-pill', prompt: 'Step 1', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], answers: ['I'], displayAnswer: 'I' },
            { id: 't2_q2', num: '2', kind: 'choice-pill', prompt: 'Step 2', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], answers: ['D'], displayAnswer: 'D' },
            { id: 't2_q3', num: '3', kind: 'choice-pill', prompt: 'Step 3', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], answers: ['C'], displayAnswer: 'C' },
            { id: 't2_q4', num: '4', kind: 'choice-pill', prompt: 'Step 4', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], answers: ['G'], displayAnswer: 'G' },
            { id: 't2_q5', num: '5', kind: 'choice-pill', prompt: 'Step 5', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], answers: ['B'], displayAnswer: 'B' },
            { id: 't2_q6', num: '6', kind: 'choice-pill', prompt: 'Step 6', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], answers: ['E'], displayAnswer: 'E' },
            { id: 't2_q7', num: '7', kind: 'choice-pill', prompt: 'Step 7', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], answers: ['H'], displayAnswer: 'H' },
            { id: 't2_q8', num: '8', kind: 'choice-pill', prompt: 'Step 8', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], answers: ['F'], displayAnswer: 'F' },
            { id: 't2_q9', num: '9', kind: 'choice-pill', prompt: 'Step 9', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], answers: ['A'], displayAnswer: 'A' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'A', text: 'Mr. Wang, would you like some tea?' },
        { speaker: 'B', text: 'Yes, please.' },
        { speaker: 'A', text: 'Here you are.' },
        { speaker: 'B', text: 'Thanks. Oh, it tastes different from Chinese tea.' },
        { speaker: 'A', text: 'Do you like it?' },
        { speaker: 'B', text: "Yes. It's not too bad. How do you make English-style tea?" },
        { speaker: 'A', text: "It's easy. Put some water in a kettle and boil the water. Then you should warm the pot." },
        { speaker: 'B', text: 'Warm the pot? How do you do this?' },
        { speaker: 'A', text: 'Just by putting a little hot water into the teapot and swilling it round—you know, to make the very best tea, the water must be as hot as possible.' },
        { speaker: 'B', text: 'Uhuh, so what do you do then?' },
        { speaker: 'A', text: 'So then, you put some tea into the teapot, about two to three teaspoons, and then you pour the boiling water over the tea.' },
        { speaker: 'B', text: 'And then is it ready to drink?' },
        { speaker: 'A', text: 'No, you should let the tea stand for a few minutes to let it brew properly—it has to be quite strong—and then pour a little milk into a cup.' },
        { speaker: 'B', text: 'Some milk?' },
        { speaker: 'A', text: "Yes, if you like tea with milk, which most English people do. Pour the tea into the cup and it's ready to drink, or if you want you can add some sugar to the tea, maybe one or two teaspoons." },
        { speaker: 'B', text: "That's it?" },
        { speaker: 'A', text: "Yes, that's it." },
        { speaker: 'B', text: 'I may give it a go next time, then.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Warm the teapot',
          audioPhrase: 'putting a little hot water into the teapot and swilling it round',
          note: '"Swilling it round" explains the action depicted in picture C.',
          category: 'Expression'
        },
        {
          questionWord: 'Let the tea stand',
          audioPhrase: 'let the tea stand for a few minutes to let it brew properly',
          note: 'Wait before pouring—matches the clock icon in picture E.',
          category: 'Synonym'
        },
        {
          questionWord: 'Order of milk and tea',
          audioPhrase: 'pour a little milk into a cup ... Pour the tea into the cup',
          note: 'Notice milk (H) goes into the cup before the tea (F) is poured in.',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 2
    // =========================================================================
    {
      id: 'u3-a02',
      unitId: 'unit-3',
      num: '2',
      title: 'How to Use the Water Heater',
      skillTag: 'Process & Instruction Order',
      audio: 'audio/unit-3/u3-a02.mp3',
      duration: '00:02:25',
      recommendedMinutes: 5,
      instructions:
        'Listen to a conversation between Mary and her brother, Jack. Complete the water heater instructions in Task 1, then put statements A–E in the right sequence in Task 2.',
      blocks: [
        {
          type: 'instructions',
          heading: 'Task 1',
          text: 'Listen to a conversation between Mary and her brother, Jack. As you listen, complete the instructions about how to use the water heater.'
        },
        {
          type: 'cloze',
          heading: 'Water Heater Instructions (A–E)',
          lines: [
            'A. Plug in the {{t1_qA}}.',
            'B. Close the {{t1_qB}} tap which is the drainage tap.',
            'C. The water tank takes about {{t1_qC}} minutes to fill up.',
            'D. Open the black one which is the {{t1_qD}} tap.',
            'E. About {{t1_qE1}} later, you should have {{t1_qE2}} water.'
          ],
          blanks: {
            t1_qA: {
              num: 'A',
              answers: ['electricity', 'hot water tank', 'the mains', 'mains', 'electricity/hot water tank/the mains'],
              displayAnswer: 'electricity / hot water tank / the mains',
              width: 'lg'
            },
            t1_qB: { num: 'B', answers: ['red'], displayAnswer: 'red', width: 'sm' },
            t1_qC: { num: 'C', answers: ['five', '5'], displayAnswer: 'five', width: 'sm' },
            t1_qD: { num: 'D', answers: ['supply'], displayAnswer: 'supply', width: 'md' },
            t1_qE1: { num: 'E1', answers: ['half an hour', 'a half hour', '30 minutes', 'thirty minutes'], displayAnswer: 'half an hour', width: 'md' },
            t1_qE2: { num: 'E2', answers: ['some hot', 'hot'], displayAnswer: 'some hot', width: 'md' }
          }
        },
        {
          type: 'instructions',
          heading: 'Task 2',
          text: 'Listen to the conversation again. Follow the instructions and put them in the correct order.'
        },
        {
          type: 'questions',
          heading: 'Correct Instruction Order (1–5)',
          instruction: 'Choose the statement letter (A–E) for each step in sequence.',
          layout: 'grid-2',
          items: [
            { id: 't2_q1', num: '1', kind: 'choice-pill', prompt: 'Step 1', options: ['A', 'B', 'C', 'D', 'E'], answers: ['B'], displayAnswer: 'B' },
            { id: 't2_q2', num: '2', kind: 'choice-pill', prompt: 'Step 2', options: ['A', 'B', 'C', 'D', 'E'], answers: ['D'], displayAnswer: 'D' },
            { id: 't2_q3', num: '3', kind: 'choice-pill', prompt: 'Step 3', options: ['A', 'B', 'C', 'D', 'E'], answers: ['C'], displayAnswer: 'C' },
            { id: 't2_q4', num: '4', kind: 'choice-pill', prompt: 'Step 4', options: ['A', 'B', 'C', 'D', 'E'], answers: ['A'], displayAnswer: 'A' },
            { id: 't2_q5', num: '5', kind: 'choice-pill', prompt: 'Step 5', options: ['A', 'B', 'C', 'D', 'E'], answers: ['E'], displayAnswer: 'E' }
          ]
        }
      ],
      tapescript: [
        { section: 'Context', speaker: 'Narrator', text: "(Jack is staying with his sister Mary in England. He wants to have a shower but he doesn't know how to use it. So he phones Mary.)" },
        { speaker: 'Mary', text: '563721, EBC Company.' },
        { speaker: 'Jack', text: "Good morning. Can I speak to Mary? It's her brother here." },
        { speaker: 'Mary', text: 'Oh, Hi, Jack. This is Mary. When did you come? I thought you were coming this afternoon.' },
        { speaker: 'Jack', text: 'Yes. Well, I planned to. But my friend bought a ticket for this morning instead, so...' },
        { speaker: 'Mary', text: "I see. Well, I'm sorry I'm very busy now so I can't really leave. Well, you can have a rest and take a shower..." },
        { speaker: 'Jack', text: "That's just it. I'm going to take a shower but I don't know how to use your hot water tank." },
        { speaker: 'Mary', text: "Oh, OK... well..., don't plug in the electricity—the hot water tank, until you're absolutely sure you've filled it with water." },
        { speaker: 'Jack', text: "Don't plug in the hot water tank? Sorry?" },
        { speaker: 'Mary', text: "Don't plug it into the mains." },
        { speaker: 'Jack', text: 'Oh.' },
        { speaker: 'Mary', text: 'Yep?' },
        { speaker: 'Jack', text: "I see... before it's full of water... Oh. I'm with you." },
        { speaker: 'Mary', text: "Um... because at the moment, er... it's drained off for the winter, you see." },
        { speaker: 'Jack', text: 'I get you. Yeh.' },
        { speaker: 'Mary', text: "Now the tank... it's got two taps underneath it." },
        { speaker: 'Jack', text: 'Yes.' },
        { speaker: 'Mary', text: "One's red. One's black." },
        { speaker: 'Jack', text: 'Right.' },
        { speaker: 'Mary', text: 'You are all right?' },
        { speaker: 'Jack', text: 'Uhuh.' },
        { speaker: 'Mary', text: "Now here... you've got to... you've got to close the red one first." },
        { speaker: 'Jack', text: 'Close the red first, yes.' },
        { speaker: 'Mary', text: "That's the drainage tap." },
        { speaker: 'Jack', text: 'Yeah.' },
        { speaker: 'Mary', text: "Then you've got to open the black one..." },
        { speaker: 'Jack', text: 'Open the black one.' },
        { speaker: 'Mary', text: '... which is the supply tap...' },
        { speaker: 'Jack', text: 'Yes... um, well, yes... open the black one, right.' },
        { speaker: 'Mary', text: "And it'll take about five minutes probably to fill up." },
        { speaker: 'Jack', text: 'Umhmn...' },
        { speaker: 'Mary', text: 'And then you can plug it into the mains.' },
        { speaker: 'Jack', text: 'Good. And then I get...?' },
        { speaker: 'Mary', text: 'And... about half an hour later you should have some hot water with any luck.' },
        { speaker: 'Jack', text: 'About a half hour?' },
        { speaker: 'Mary', text: 'Um.' },
        { speaker: 'Jack', text: "Fine... so I've got electricity and water." },
        { speaker: 'Mary', text: 'Yes.' },
        { speaker: 'Jack', text: 'Great... well... (laughs) sounds like...' },
        { speaker: 'Mary', text: 'You should be all right.' },
        { speaker: 'Jack', text: 'OK. Thanks. See you soon.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Plug in the ...',
          audioPhrase: "don't plug in the electricity—the hot water tank ... into the mains",
          note: 'Warning comes first as a trap—you only plug it in at Step 4 after the tank fills!',
          category: 'Distractor'
        },
        {
          questionWord: 'drainage tap vs supply tap',
          audioPhrase: 'close the red one first ... open the black one, which is the supply tap',
          note: 'Distinguish red (close / drainage) from black (open / supply).',
          category: 'Expression'
        },
        {
          questionWord: 'the mains',
          audioPhrase: 'plug it into the mains',
          note: 'British English term for the main domestic electrical power supply.',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 3
    // =========================================================================
    {
      id: 'u3-a03',
      unitId: 'unit-3',
      num: '3',
      title: 'Wanted Man — London Burglaries',
      skillTag: 'Person Identification',
      audio: 'audio/unit-3/u3-a03.mp3',
      duration: '00:01:35',
      recommendedMinutes: 4,
      instructions:
        'Look at the four sketches and listen carefully to the news broadcast. Pick out the wanted man in Task 1, then complete the news statements in Task 2.',
      blocks: [
        {
          type: 'instructions',
          heading: 'Task 1',
          text: 'Look at the following pictures and listen carefully to the news. As you listen, pick out the wanted man according to the description.'
        },
        {
          type: 'visual',
          visualType: 'image',
          src: 'assets/images/u3-a03-suspects.png',
          caption: 'Suspect Sketches A–D',
          alt: 'Four portrait sketches labeled A, B, C, and D'
        },
        {
          type: 'questions',
          items: [
            {
              id: 't1_q1',
              num: 'Task 1',
              kind: 'choice-pill',
              prompt: 'Which picture shows the wanted man?',
              options: ['A', 'B', 'C', 'D'],
              answers: ['C'],
              displayAnswer: 'C'
            }
          ]
        },
        {
          type: 'instructions',
          heading: 'Task 2',
          text: 'Listen to the news again and complete the following statements.'
        },
        {
          type: 'cloze',
          heading: 'News Report Details (1–8)',
          lines: [
            '1. Police are looking for the wanted man for {{t2_q1}}.',
            '2. The man escaped with goods valued at around {{t2_q2}}.',
            '3. They included items of jewellery, a stereo, {{t2_q3a}} and {{t2_q3b}}.',
            '4. The description was given by {{t2_q4}}.',
            '5. The man has a {{t2_q5a}} face and a {{t2_q5b}} nose.',
            '6. The man was wearing {{t2_q6}}.',
            '7. The man has a {{t2_q7}} on his left cheek.',
            '8. Please contact the nearest {{t2_q8}} if anyone can offer assistance.'
          ],
          blanks: {
            t2_q1: { num: '1', answers: ['questioning'], displayAnswer: 'questioning', width: 'md' },
            t2_q2: {
              num: '2',
              answers: ['£5000', '£5,000', '5000 pounds', 'five thousand pounds'],
              displayAnswer: '£5000',
              width: 'sm'
            },
            t2_q3a: {
              num: '3a',
              answers: ['a video recorder', 'video recorder'],
              displayAnswer: 'a video recorder',
              width: 'md'
            },
            t2_q3b: {
              num: '3b',
              answers: ['a colour TV set', 'colour TV set', 'a color TV set', 'color TV set', 'a colour TV'],
              displayAnswer: 'a colour TV set',
              width: 'md'
            },
            t2_q4: { num: '4', answers: ['a woman', 'the woman', 'woman'], displayAnswer: 'a woman', width: 'md' },
            t2_q5a: { num: '5a', answers: ['long angular', 'long, angular'], displayAnswer: 'long angular', width: 'md' },
            t2_q5b: { num: '5b', answers: ['pointed'], displayAnswer: 'pointed', width: 'sm' },
            t2_q6: { num: '6', answers: ['glasses'], displayAnswer: 'glasses', width: 'sm' },
            t2_q7: { num: '7', answers: ['faint scar', 'scar'], displayAnswer: 'faint scar', width: 'md' },
            t2_q8: { num: '8', answers: ['police station'], displayAnswer: 'police station', width: 'md' }
          }
        }
      ],
      tapescript: [
        {
          speaker: 'Newsreader',
          text: 'Police are searching for a man who is wanted for questioning about a string of burglaries in the London area. In the incidents, a man tied a woman in her own house in the early hours of the morning and escaped with goods valued at around five thousand pounds. They included items of jewellery, a stereo, a video recorder and a colour TV set. The woman managed to free herself unhurt after the man fled. She described the man as follows.'
        },
        {
          speaker: 'Newsreader',
          text: 'He is about thirty years old and of medium build. He has a long angular face and a pointed nose. He has a small moustache and short black hair. His eyes are small and he wears glasses. He also has a faint scar on his left cheek.'
        },
        {
          speaker: 'Newsreader',
          text: "I'll repeat that description. A man of medium build with a long angular face, a pointed nose and small eyes. He has a small moustache, short black hair and he was wearing glasses. He has a faint scar on his left cheek. As I said, please contact your nearest police station if you think you can offer any assistance."
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'looking for',
          audioPhrase: 'Police are searching for a man who is wanted for questioning',
          note: '"Searching for" paraphrases "looking for".',
          category: 'Synonym'
        },
        {
          questionWord: 'Picture C vs A/B',
          audioPhrase: 'long angular face ... pointed nose ... small moustache ... short black hair ... glasses ... faint scar',
          note: 'Compare A (wider face, no scar) and B (longer hair, no moustache) against C.',
          category: 'Distractor'
        },
        {
          questionWord: 'colour TV set',
          audioPhrase: 'a video recorder and a colour TV set',
          note: 'Both UK ("colour") and US ("color") spellings are accepted in IELTS.',
          category: 'Spelling'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 4
    // =========================================================================
    {
      id: 'u3-a04',
      unitId: 'unit-3',
      num: '4',
      title: 'Wanted Man — Leeds Factory Break-In',
      skillTag: 'Person Identification',
      audio: 'audio/unit-3/u3-a04.mp3',
      duration: '00:01:18',
      recommendedMinutes: 4,
      instructions:
        'Look at the four pictures and listen carefully to the news bulletin. Identify the wanted man in Task 1 and answer the comprehension questions in Task 2.',
      blocks: [
        {
          type: 'instructions',
          heading: 'Task 1',
          text: 'Look at the following pictures and listen carefully to the news. As you listen, pick out the wanted man according to the description.'
        },
        {
          type: 'visual',
          visualType: 'image',
          src: 'assets/images/u3-a04-suspects.png',
          caption: 'Suspect Figures A–D',
          alt: 'Four full-body illustrations of men labeled A, B, C, and D'
        },
        {
          type: 'questions',
          items: [
            {
              id: 't1_q1',
              num: 'Task 1',
              kind: 'choice-pill',
              prompt: 'Which picture shows the wanted man?',
              options: ['A', 'B', 'C', 'D'],
              answers: ['A'],
              displayAnswer: 'A'
            }
          ]
        },
        {
          type: 'instructions',
          heading: 'Task 2',
          text: 'Listen to the news again and answer the following questions.'
        },
        {
          type: 'questions',
          heading: 'Comprehension Questions (1–5)',
          items: [
            {
              id: 't2_q1',
              num: '1',
              kind: 'text',
              prompt: 'Where did the man break into a factory?',
              answers: ['In Leeds area.', 'In Leeds area', 'Leeds area', 'In the Leeds area', 'Leeds'],
              displayAnswer: 'In Leeds area.'
            },
            {
              id: 't2_q2',
              num: '2',
              kind: 'text',
              prompt: 'How much money has been stolen?',
              answers: ['£6000.', '£6000', '£6,000', '6000 pounds', 'six thousand pounds', 'around £6000'],
              displayAnswer: '£6000.'
            },
            {
              id: 't2_q3',
              num: '3',
              kind: 'text',
              prompt: 'How did he get away?',
              answers: [
                'In an old blue Escort car.',
                'In an old blue Escort car',
                'an old blue Escort car',
                'old blue Escort car',
                'driving away in an old blue Escort car'
              ],
              displayAnswer: 'In an old blue Escort car.'
            },
            {
              id: 't2_q4',
              num: '4',
              kind: 'text',
              prompt: 'Why is the man dangerous?',
              answers: ['He could be armed.', 'He could be armed', 'could be armed', 'armed'],
              displayAnswer: 'He could be armed.'
            },
            {
              id: 't2_q5',
              num: '5',
              kind: 'text',
              prompt: 'What should people do if they see him?',
              answers: [
                'Contact the nearest police station.',
                'Contact the nearest police station',
                'Contact your nearest police station',
                'Call the nearest police station'
              ],
              displayAnswer: 'Contact the nearest police station.'
            }
          ]
        }
      ],
      tapescript: [
        {
          speaker: 'Newsreader',
          text: 'Last night, a man broke into a factory in Leeds area and got away with cash of around six thousand pounds. He is about forty years old and very short, about 155 cm. He is almost completely bald and has got a little hair at the sides above each ear. But he does have big brown beard. He was later seen driving away from the scene in an old blue Escort car. Police warn that this man could be armed and therefore dangerous. If anyone has any information as to his whereabouts, please contact your nearest police station.'
        },
        {
          speaker: 'Newsreader',
          text: "I'll repeat that description. A man about forty years old, 155cm tall, almost bald with a little hair above each ear. He has big brown beard. If anyone sees him, please contact your nearest police station."
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'How much money has been stolen?',
          audioPhrase: 'got away with cash of around six thousand pounds',
          note: '"Got away with cash" paraphrases "money has been stolen".',
          category: 'Synonym'
        },
        {
          questionWord: 'Picture A vs B/D',
          audioPhrase: 'very short, about 155 cm ... almost completely bald ... big brown beard',
          note: 'Man B is tall and clean-shaven; Man D has full hair—only Man A is short, almost bald, with a big beard.',
          category: 'Distractor'
        },
        {
          questionWord: 'whereabouts',
          audioPhrase: 'any information as to his whereabouts',
          note: 'Formal noun meaning the location where someone currently is.',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 5
    // =========================================================================
    {
      id: 'u3-a05',
      unitId: 'unit-3',
      num: '5',
      title: "Meeting Kathy's Sister",
      skillTag: 'Person Identification',
      audio: 'audio/unit-3/u3-a05.mp3',
      duration: '00:01:38',
      recommendedMinutes: 4,
      instructions:
        "Listen to a conversation between Jim and Kathy. Pick out Kathy's sister in Task 1, then answer the six questions in Task 2.",
      blocks: [
        {
          type: 'instructions',
          heading: 'Task 1',
          text: "Listen to a conversation between Jim and Kathy. As you listen, pick out Kathy's sister according to the description."
        },
        {
          type: 'visual',
          visualType: 'image',
          src: 'assets/images/u3-a05-sisters.png',
          caption: 'Four Women A–D',
          alt: 'Four full-length illustrations of women labeled A, B, C, and D'
        },
        {
          type: 'questions',
          items: [
            {
              id: 't1_q1',
              num: 'Task 1',
              kind: 'choice-pill',
              prompt: "Which picture shows Kathy's sister, Diana?",
              options: ['A', 'B', 'C', 'D'],
              answers: ['B'],
              displayAnswer: 'B'
            }
          ]
        },
        {
          type: 'instructions',
          heading: 'Task 2',
          text: 'Listen to the conversation again and answer the following questions.'
        },
        {
          type: 'questions',
          heading: 'Comprehension Questions (1–6)',
          items: [
            {
              id: 't2_q1',
              num: '1',
              kind: 'text',
              prompt: 'Where is Kathy going to meet her sister?',
              answers: [
                'At the front of the main building.',
                'At the front of the main building',
                'front of the main building',
                'in front of the main building'
              ],
              displayAnswer: 'At the front of the main building.'
            },
            {
              id: 't2_q2',
              num: '2',
              kind: 'text',
              prompt: 'When will they meet?',
              answers: [
                'At 9 am tomorrow.',
                'At 9 am tomorrow',
                '9 am tomorrow',
                '9:00 am tomorrow',
                'at 9:00 am tomorrow',
                '9 am'
              ],
              displayAnswer: 'At 9 am tomorrow.'
            },
            {
              id: 't2_q3',
              num: '3',
              kind: 'text',
              prompt: "Why can't Kathy meet her sister herself?",
              answers: [
                "She has a doctor's appointment.",
                "She has a doctor's appointment",
                "She's got a doctor's appointment",
                "a doctor's appointment",
                "doctor's appointment"
              ],
              displayAnswer: "She has a doctor's appointment."
            },
            {
              id: 't2_q4',
              num: '4',
              kind: 'text',
              prompt: "Has Jim met Kathy's sister before?",
              answers: ['No.', 'No', "No, he hasn't.", "No, he hasn't"],
              displayAnswer: 'No.'
            },
            {
              id: 't2_q5',
              num: '5',
              kind: 'text',
              prompt: "How old is Kathy's sister?",
              answers: ['21.', '21', '21 years old', 'twenty-one', 'twenty-one years old'],
              displayAnswer: '21.'
            },
            {
              id: 't2_q6',
              num: '6',
              kind: 'text',
              prompt: 'What does Diana usually wear?',
              answers: [
                'A jumper, trousers with flat shoes.',
                'A jumper, trousers with flat shoes',
                'A jumper and trousers with flat shoes',
                'jumper, trousers with flat shoes',
                'jumper and trousers with flat shoes',
                'a jumper and trousers'
              ],
              displayAnswer: 'A jumper, trousers with flat shoes.'
            }
          ]
        }
      ],
      tapescript: [
        { section: 'Transcribed from audio (book p. 164 omitted in PDF scan)', speaker: 'Jim', text: 'Hello, 2345786.' },
        { speaker: 'Kathy', text: 'Hello, could I speak to Jim Shafer, please?' },
        { speaker: 'Jim', text: 'Speaking.' },
        { speaker: 'Kathy', text: "Oh, hi, Jim, this is Kathy. I'm sorry to bother you so late. I just want to ask you a little favour." },
        { speaker: 'Jim', text: "Oh, sure. I'd like to help out, just anything you want." },
        { speaker: 'Kathy', text: "Look, my sister Diana is coming to visit our campus. We're supposed to meet at the front of the main building at 9 am tomorrow." },
        { speaker: 'Jim', text: 'Yes?' },
        { speaker: 'Kathy', text: "Unfortunately, I forgot that I've got a doctor's appointment tomorrow morning, so I can't go and meet her. Could you possibly meet her for me?" },
        { speaker: 'Jim', text: "Yes, I could do, but I've never seen your sister before." },
        { speaker: 'Kathy', text: "Well, she's sort of average height and quite slim. She's 21 years old, with short curly hair, and she has an attractive face and usually looks pretty cheerful. It's easy to recognise her. She usually wears a jumper and trousers with flat shoes." },
        { speaker: 'Jim', text: "OK, let me write that down. Average height and slim, about 21 years old, with short curly hair and an attractive face. She'll probably be wearing a jumper and trousers. Is that right?" },
        { speaker: 'Kathy', text: 'Yes.' },
        { speaker: 'Jim', text: 'OK, I think I should be able to recognise her.' },
        { speaker: 'Kathy', text: 'Thank you very much.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Picture B vs A/C/D',
          audioPhrase: 'average height and quite slim ... short curly hair ... a jumper and trousers with flat shoes',
          note: 'A wears a skirt, C has long straight hair and heels, D wears a jacket and shorts—only B matches all details.',
          category: 'Distractor'
        },
        {
          questionWord: 'jumper',
          audioPhrase: 'usually wears a jumper and trousers with flat shoes',
          note: 'British English word for a knitted sweater/pullover.',
          category: 'Expression'
        },
        {
          questionWord: 'Has Jim met her before?',
          audioPhrase: "I've never seen your sister before",
          note: '"Never seen before" answers the yes/no question negatively ("No").',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 6
    // =========================================================================
    {
      id: 'u3-a06',
      unitId: 'unit-3',
      num: '6',
      title: 'Reporting a Stolen Purse',
      skillTag: 'Person Identification & Fact Checking',
      audio: 'audio/unit-3/u3-a06.mp3',
      duration: '00:01:16',
      recommendedMinutes: 4,
      instructions:
        'Listen to a conversation between a customer and a policeman. Pick out the man described in Task 1, then tick (✓) correct statements or write corrections in Task 2.',
      blocks: [
        {
          type: 'instructions',
          heading: 'Task 1',
          text: 'Listen to a conversation between a customer and a policeman. As you listen, pick out the man the lady described.'
        },
        {
          type: 'visual',
          visualType: 'image',
          src: 'assets/images/u3-a06-suspects.png',
          caption: 'Four Men A–D',
          alt: 'Four full-length illustrations of men labeled A, B, C, and D'
        },
        {
          type: 'questions',
          items: [
            {
              id: 't1_q1',
              num: 'Task 1',
              kind: 'choice-pill',
              prompt: 'Which picture shows the man the lady described?',
              options: ['A', 'B', 'C', 'D'],
              answers: ['B'],
              displayAnswer: 'B'
            }
          ]
        },
        {
          type: 'instructions',
          heading: 'Task 2',
          text: 'Look at the following statements. Tick (✓) if the information is correct, or write in the necessary changes.'
        },
        {
          type: 'questions',
          heading: 'Statement Verification (1–7)',
          items: [
            {
              id: 't2_q1',
              num: '1',
              kind: 'tick-or-change',
              prompt: "A man just stole a lady's purse.",
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 't2_q2',
              num: '2',
              kind: 'tick-or-change',
              prompt: 'He was tall and thin.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 't2_q3',
              num: '3',
              kind: 'tick-or-change',
              prompt: 'He was in his twenties.',
              answers: ['in his teens', 'teens', '17 or 18', 'seventeen or eighteen'],
              displayAnswer: 'in his teens'
            },
            {
              id: 't2_q4',
              num: '4',
              kind: 'tick-or-change',
              prompt: 'His hair is black.',
              answers: ['blond', 'blonde', 'long and frizzy blond'],
              displayAnswer: 'blond'
            },
            {
              id: 't2_q5',
              num: '5',
              kind: 'tick-or-change',
              prompt: 'He was wearing jeans and a jacket.',
              answers: [
                'jeans, T-shirt and boots, glasses',
                'jeans, T-shirt, boots, glasses',
                'old jeans, a T-shirt, boots and glasses',
                'old jeans and a T-shirt, boots and glasses',
                'T-shirt and boots, glasses',
                'a T-shirt, boots and glasses',
                'T-shirt, boots, glasses'
              ],
              displayAnswer: 'jeans, T-shirt and boots, glasses'
            },
            {
              id: 't2_q6',
              num: '6',
              kind: 'tick-or-change',
              prompt: 'The purse was brown.',
              answers: ['red'],
              displayAnswer: 'red'
            },
            {
              id: 't2_q7',
              num: '7',
              kind: 'tick-or-change',
              prompt: 'And it was made of leather.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            }
          ]
        }
      ],
      tapescript: [
        { section: 'Opening transcribed from audio (book p. 164 omitted in PDF scan)', speaker: 'Woman', text: 'Officer, officer!' },
        { speaker: 'Officer', text: "Yes, ma'am?" },
        { speaker: 'Woman', text: "Somebody just took my purse. My money, my credit cards and everything's gone." },
        { speaker: 'Officer', text: 'All right, just calm down a minute. OK. Now what did the person look like?' },
        { speaker: 'Woman', text: 'He was kind of tall and thin.' },
        { speaker: 'Officer', text: 'About how tall?' },
        { speaker: 'Woman', text: 'Around 170, something like that.' },
        { speaker: 'Officer', text: 'Around 170. And how old was he?' },
        { speaker: 'Woman', text: "I'm not sure. Oh, he was fairly young, in his teens I think, 17 or 18." },
        { speaker: 'Officer', text: 'And what colour was his hair?' },
        { speaker: 'Woman', text: 'Blond, and it was long and frizzy.' },
        { speaker: 'Officer', text: 'Eyes?' },
        { speaker: 'Woman', text: "I don't know. It all happened so fast." },
        { speaker: 'Officer', text: 'Yes, of course. What was he wearing?' },
        { speaker: 'Woman', text: 'He was wearing old jeans and a T-shirt, and boots. Oh yes, he was wearing glasses.' },
        { speaker: 'Officer', text: 'Fine, and now tell me about your purse. What did it look like?' },
        { speaker: 'Woman', text: 'Well, it was red and it had a shoulder strap.' },
        { speaker: 'Officer', text: 'What was it made of?' },
        { speaker: 'Woman', text: 'Leather.' },
        { speaker: 'Officer', text: "OK. Now I'll need your name and address." }
      ],
      keyVocabulary: [
        {
          questionWord: 'in his twenties (statement 3)',
          audioPhrase: 'fairly young, in his teens I think, 17 or 18',
          note: 'Age trap: replace "in his twenties" with "in his teens".',
          category: 'Distractor'
        },
        {
          questionWord: 'long and frizzy',
          audioPhrase: 'Blond, and it was long and frizzy ... wearing glasses',
          note: 'Frizzy hair plus glasses immediately distinguishes Man B from A, C, and D.',
          category: 'Expression'
        },
        {
          questionWord: 'jeans and a jacket (statement 5)',
          audioPhrase: 'old jeans and a T-shirt, and boots. Oh yes, he was wearing glasses.',
          note: 'Listen right to the end of the turn—glasses are added as an afterthought!',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 7
    // =========================================================================
    {
      id: 'u3-a07',
      unitId: 'unit-3',
      num: '7',
      title: 'Clifton Police Station — Missing Student',
      skillTag: 'Person Identification & Fact Checking',
      audio: 'audio/unit-3/u3-a07.mp3',
      duration: '00:01:52',
      recommendedMinutes: 4,
      instructions:
        "You will hear a dialogue between a policeman and a lady who has lost her daughter. Work out who the lady's daughter is in Task 1, then tick (✓) correct statements or write necessary changes in Task 2.",
      blocks: [
        {
          type: 'instructions',
          heading: 'Task 1',
          text: "You will hear a dialogue between a policeman and a lady who has lost her daughter. As you listen, work out who is the lady's daughter."
        },
        {
          type: 'visual',
          visualType: 'image',
          src: 'assets/images/u3-a07-girls.png',
          caption: 'Textbook Illustrations A–D',
          alt: 'Four textbook line drawings labeled A, B, C, and D'
        },
        {
          type: 'questions',
          items: [
            {
              id: 't1_q1',
              num: 'Task 1',
              kind: 'choice-pill',
              prompt: "Which picture shows the lady's daughter, Mary?",
              options: ['A', 'B', 'C', 'D'],
              answers: ['A'],
              displayAnswer: 'A'
            }
          ]
        },
        {
          type: 'instructions',
          heading: 'Task 2',
          text: 'Look at the following statements. Tick (✓) if the information is correct, or write in the necessary changes.'
        },
        {
          type: 'questions',
          heading: 'Statement Verification (1–8)',
          items: [
            {
              id: 't2_q1',
              num: '1',
              kind: 'tick-or-change',
              prompt: 'Mary went to school this morning.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 't2_q2',
              num: '2',
              kind: 'tick-or-change',
              prompt: 'She lives at 31st Bath Road.',
              answers: ['34 Bath Road', '34'],
              displayAnswer: '34 Bath Road'
            },
            {
              id: 't2_q3',
              num: '3',
              kind: 'tick-or-change',
              prompt: 'Mary is ill.',
              answers: ['lost / missing', 'lost', 'missing', 'she is lost', 'she is missing', 'not ill', 'missing/lost'],
              displayAnswer: 'lost / missing'
            },
            {
              id: 't2_q4',
              num: '4',
              kind: 'tick-or-change',
              prompt: 'Mary is 9 years old.',
              answers: ['6', 'six', '6 years old', 'six years old'],
              displayAnswer: '6'
            },
            {
              id: 't2_q5',
              num: '5',
              kind: 'tick-or-change',
              prompt: 'She has long black hair.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 't2_q6',
              num: '6',
              kind: 'tick-or-change',
              prompt: 'She is wearing: a white long-sleeved blouse.',
              answers: ['short-sleeved', 'short sleeved', 'a white short-sleeved blouse', 'white short-sleeved blouse'],
              displayAnswer: 'short-sleeved'
            },
            {
              id: 't2_q7',
              num: '7',
              kind: 'tick-or-change',
              prompt: 'She is wearing: a pink and white striped skirt.',
              answers: ['✓', 'correct'],
              displayAnswer: '✓'
            },
            {
              id: 't2_q8',
              num: '8',
              kind: 'tick-or-change',
              prompt: 'She is wearing: long stockings and brown shoes.',
              answers: ['black shoes', 'black', 'long stockings and black shoes', 'long socks and black shoes'],
              displayAnswer: 'black shoes'
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'A', text: 'Clifton Police Station. Can I help you?' },
        { speaker: 'B', text: "Yes. It's about my daughter, Mary. She went to school this morning and she hasn't arrived yet, and it's 11 o'clock." },
        { speaker: 'A', text: 'Just a moment, Mrs. ...?' },
        { speaker: 'B', text: 'Mrs. Joe Smith, 34 Bath Road.' },
        { speaker: 'A', text: 'Thank you. Now Mrs. Smith, what exactly is the matter?' },
        { speaker: 'B', text: 'Well, Mary left home this morning at about 9:00, then her teacher telephoned me about an hour ago and asked if Mary was ill. I said: "No. Why?" and then she said...' },
        { speaker: 'A', text: "I see. Now, let's have a few details. How old is Mary?" },
        { speaker: 'B', text: 'She is six.' },
        { speaker: 'A', text: 'And what does she look like?' },
        { speaker: 'B', text: 'Well, she is slim and has long dark hair tied in a pigtail with a ribbon in it.' },
        { speaker: 'A', text: 'Yes, slim, long dark hair tied in a pigtail with a ribbon in it. And what colour is the ribbon?' },
        { speaker: 'B', text: "It's pink." },
        { speaker: 'A', text: 'Pink, OK. What does she wear?' },
        { speaker: 'B', text: 'She is wearing a white short-sleeved blouse and a pink and white striped skirt, long stockings and black shoes.' },
        { speaker: 'A', text: 'Just a minute, let me write them down. A white short-sleeved blouse and a pink and white striped skirt, with long socks and black shoes. Is that right?' },
        { speaker: 'B', text: 'Yes, exactly.' },
        { speaker: 'A', text: "All right, Mrs. Smith, we'll help you find out your daughter. We'll give you a call as soon as we get the information about your daughter." },
        { speaker: 'B', text: 'Thank you very much.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Mary is ill (statement 3)',
          audioPhrase: 'her teacher telephoned me ... and asked if Mary was ill. I said: "No."',
          note: 'Classic IELTS distractor—the word "ill" appears in the audio, but the mother says No.',
          category: 'Distractor'
        },
        {
          questionWord: 'Picture A vs B/C/D',
          audioPhrase: 'white short-sleeved blouse and a pink and white striped skirt ... pigtail with a ribbon',
          note: 'Only Picture A combines the striped skirt, short sleeves, and a single tied hairstyle.',
          category: 'Expression'
        },
        {
          questionWord: 'long black hair (statement 5)',
          audioPhrase: 'has long dark hair',
          note: 'Notice the answer key treats "dark hair" as matching "black hair" (✓).',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 8
    // =========================================================================
    {
      id: 'u3-a08',
      unitId: 'unit-3',
      num: '8',
      title: 'Finding the Bank on Beach Road',
      skillTag: 'Map & Directions',
      audio: 'audio/unit-3/u3-a08.mp3',
      duration: '00:00:54',
      recommendedMinutes: 3,
      instructions:
        'You are going to listen to a conversation. As you listen, tick the right letter (A, B, C, or D) according to the directions.',
      blocks: [
        {
          type: 'visual',
          visualType: 'svg',
          svgId: 'u3-a08-maps',
          caption: 'Street Maps A–D (Broadway & Beach Road)',
          alt: 'Four street grid maps labeled A, B, C, and D showing Broadway, Beach Road, direction arrows, and target X'
        },
        {
          type: 'questions',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'choice-pill',
              prompt: 'Which map (A, B, C, or D) shows the correct location of the bank (X)?',
              options: ['A', 'B', 'C', 'D'],
              answers: ['A'],
              displayAnswer: 'A'
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'A', text: "Uh, excuse me. I'm looking for a bank. Is there one around here?" },
        { speaker: 'B', text: "A bank? Let's see now. Oh, OK, the road we're in now is the Broadway, so you need to go down this street to the intersection, turn left and go one block until you come to Beach Road, turn right onto Beach Road and then it's on the right side of the street, just past the Chemist's. You can't miss it." },
        { speaker: 'A', text: 'I see. Down to the intersection, turn left, go to the end of the block, and then turn right.' },
        { speaker: 'B', text: "That's it." },
        { speaker: 'A', text: 'Thanks a lot.' },
        { speaker: 'B', text: "You're welcome." }
      ],
      keyVocabulary: [
        {
          questionWord: 'Map A vs B',
          audioPhrase: "turn right onto Beach Road and then it's on the right side of the street",
          note: 'Both A and B go up Beach Road, but X is on the right side in A and on the left side in B.',
          category: 'Distractor'
        },
        {
          questionWord: 'intersection',
          audioPhrase: 'go down this street to the intersection, turn left and go one block',
          note: 'Point where two roads cross; here the arrow shows your walking direction along Broadway.',
          category: 'Expression'
        },
        {
          questionWord: "Chemist's",
          audioPhrase: "just past the Chemist's. You can't miss it.",
          note: 'British English term for a pharmacy / drugstore.',
          category: 'Synonym'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 9
    // =========================================================================
    {
      id: 'u3-a09',
      unitId: 'unit-3',
      num: '9',
      title: 'Town Map — Directions from the Bus Station',
      skillTag: 'Map Matching',
      audio: 'audio/unit-3/u3-a09.mp3',
      duration: '00:02:40',
      recommendedMinutes: 5,
      instructions:
        'Look at the diagram below and listen to the directions. As you listen, follow the directions and then select the appropriate number (1–8) beside the name of each place.',
      blocks: [
        {
          type: 'visual',
          visualType: 'svg',
          svgId: 'u3-a09-town',
          caption: 'Town Map — Locations 1–8',
          alt: 'Street map showing First Avenue, Second Avenue, Smith Road, Hill Road, Bus Station, Post Office, Pub, Hair Dresser, Office Building, and numbered lots 1 to 8'
        },
        {
          type: 'questions',
          heading: 'Match Each Place to Its Location Number (1–8)',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'choice-pill',
              prompt: 'the university library',
              options: ['1', '2', '3', '4', '5', '6', '7', '8'],
              answers: ['5'],
              displayAnswer: '5'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'choice-pill',
              prompt: 'the supermarket',
              options: ['1', '2', '3', '4', '5', '6', '7', '8'],
              answers: ['4'],
              displayAnswer: '4'
            },
            {
              id: 'q3',
              num: '3',
              kind: 'choice-pill',
              prompt: 'the hotel',
              options: ['1', '2', '3', '4', '5', '6', '7', '8'],
              answers: ['6'],
              displayAnswer: '6'
            },
            {
              id: 'q4',
              num: '4',
              kind: 'choice-pill',
              prompt: 'the best bookshop',
              options: ['1', '2', '3', '4', '5', '6', '7', '8'],
              answers: ['8'],
              displayAnswer: '8'
            },
            {
              id: 'q5',
              num: '5',
              kind: 'choice-pill',
              prompt: 'the Lloyds Bank',
              options: ['1', '2', '3', '4', '5', '6', '7', '8'],
              answers: ['1'],
              displayAnswer: '1'
            }
          ]
        }
      ],
      tapescript: [
        { speaker: 'A', text: 'Excuse me. Could you tell me where the university library is, please?' },
        { speaker: 'B', text: "The university library? Oh, yes. Well, when you leave the bus station, you should turn right. And if you walk a little way down the road, you'll come to a crossroads. Turn right here, and about..." },
        { speaker: 'A', text: "Er... what's the name of the street?" },
        { speaker: 'B', text: "Oh, it's First Avenue. So you walk along this street, and about two hundred yards further down, there's another crossroads, and this time you turn left into Hill Road." },
        { speaker: 'A', text: "So that's right at the first crossroads and left at the second?" },
        { speaker: 'B', text: "Uhuh... then as you walk up Hill Road, you'll see the post office on your left, and next to it a large supermarket. The library's just across the road from it, on your right." },
        { speaker: 'A', text: 'OK, Hill Road, opposite the supermarket.' },
        { speaker: 'B', text: "It's a fairly distinctive building, easy to spot, next to a big hotel." },
        { speaker: 'A', text: "That's great. Opposite the supermarket and next to the big hotel. Actually, I could do with finding a good bookshop. Are there any nearby?" },
        { speaker: 'B', text: 'Hmm... there are a couple, one on Second Avenue and another on First. I think the one on First Avenue is probably the best.' },
        { speaker: 'A', text: 'How do I get there?' },
        { speaker: 'B', text: "Well, instead of turning left up Hill Road at the second crossroads, just carry straight on. You'll see a pub on the corner. Then it's not the next building, but the one after that." },
        { speaker: 'A', text: "So it's pretty near the library, then?" },
        { speaker: 'B', text: "Yeah. The one on Second Avenue is nearer actually, but, as I said, this one's bigger." },
        { speaker: 'A', text: 'Wonderful. Oh, hang on. Before I go to the bookshop, I should get some money first. Is there a Lloyds Bank in town?' },
        { speaker: 'B', text: "Er... Lloyds Bank? Yes... now... it's... well, if you go straight across the first crossroads when coming out of the bus station, you'll eventually get to a junction with Second Avenue. And I think Lloyds is on the corner there, opposite a small hairdresser's." },
        { speaker: 'A', text: "OK. I think I can remember all those directions. Thank you ever so much. You've been very kind." },
        { speaker: 'B', text: 'Not at all. I hope you find all the places OK.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'the best bookshop (8 vs 7)',
          audioPhrase: "You'll see a pub on the corner. Then it's not the next building, but the one after that.",
          note: 'Lot 7 is the decoy ("not the next building"); Lot 8 is "the one after that".',
          category: 'Distractor'
        },
        {
          questionWord: 'the university library (5)',
          audioPhrase: "across the road from it, on your right ... opposite the supermarket",
          note: 'Post Office -> Supermarket (4) on left -> University Library (5) directly opposite on Hill Road.',
          category: 'Expression'
        },
        {
          questionWord: 'the Lloyds Bank (1)',
          audioPhrase: "junction with Second Avenue ... on the corner there, opposite a small hairdresser's",
          note: "Use the fixed label Hair Dresser's to pinpoint Lot 1 immediately across Second Avenue.",
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 10
    // =========================================================================
    {
      id: 'u3-a10',
      unitId: 'unit-3',
      num: '10',
      title: 'Street Plan — Hanover Road & Street Lane',
      skillTag: 'Following Directions',
      audio: 'audio/unit-3/u3-a10.mp3',
      duration: '00:01:35',
      recommendedMinutes: 4,
      instructions:
        'Look carefully at the street plan below, follow the three sets of directions starting from the Bus Station, and answer the question at the end of each set.',
      blocks: [
        {
          type: 'visual',
          visualType: 'svg',
          svgId: 'u3-a10-street',
          caption: 'Street Plan — Elm Avenue, Woodlawn Lane, Hanover Road & Street Lane',
          alt: 'Street map showing Bus Station, Bank of Asia, Park, Woodlawn Lane, K Mart, ABC Cinema, King Hotel, Hanover Road, zebra crossing, Street Lane, Church, Bank, and Post Office'
        },
        {
          type: 'questions',
          heading: 'Identify Each Building (1–3)',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'text',
              prompt: "What's the building on your left?",
              answers: ['K Mart', 'K-Mart', 'Kmart', 'the K Mart'],
              displayAnswer: 'K Mart'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'text',
              prompt: "What's the building on your right?",
              answers: ['Post Office', 'the Post Office'],
              displayAnswer: 'Post Office'
            },
            {
              id: 'q3',
              num: '3',
              kind: 'text',
              prompt: "What's the building on your right?",
              answers: ['Church', 'the Church'],
              displayAnswer: 'Church'
            }
          ]
        }
      ],
      tapescript: [
        {
          section: 'Direction 1',
          speaker: 'Speaker',
          text: "You've just come out of the bus station. Turn right and walk to the junction of Elm Avenue and Hanover Road. Turn left and walk up Hanover Road. Cross Woodlawn Lane, and continue up Hanover Road, you will see a big building on your right. What is the building on your left?"
        },
        {
          section: 'Direction 2',
          speaker: 'Speaker',
          text: "You've just come out of the bus station. Turn right and walk to the junction of Elm Avenue and Hanover Road. Turn left and walk up Hanover Road. Pass the Bank of Asia on your left and a small park just opposite. Cross Woodlawn Lane. Keep straight on until you see the zebra crossing, turn right, walk along Street Lane till the end of this road. What is the building on your right?"
        },
        {
          section: 'Direction 3',
          speaker: 'Speaker',
          text: "You've just come out of the bus station. Turn left. Walk straight on. Take the first turning on the right. Go along the Street Lane. Take the second turning on the left. What is the building on your right?"
        }
      ],
      keyVocabulary: [
        {
          questionWord: 'on your left (Q1)',
          audioPhrase: 'you will see a big building on your right. What is the building on your left?',
          note: 'ABC Cinema is on your right (decoy), while K Mart is the building on your left.',
          category: 'Distractor'
        },
        {
          questionWord: 'zebra crossing',
          audioPhrase: 'Keep straight on until you see the zebra crossing, turn right',
          note: 'British English term for a striped pedestrian crosswalk drawn on Hanover Road.',
          category: 'Expression'
        },
        {
          questionWord: 'first/second turning',
          audioPhrase: 'Take the first turning on the right ... Take the second turning on the left',
          note: 'Count intersections carefully from your facing direction rather than map north.',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 11
    // =========================================================================
    {
      id: 'u3-a11',
      unitId: 'unit-3',
      num: '11',
      title: 'Map of Maple Town',
      skillTag: 'Map Matching',
      audio: 'audio/unit-3/u3-a11.mp3',
      duration: '00:02:35',
      recommendedMinutes: 5,
      instructions:
        'Look at the map of Maple Town. You will hear five separate sets of directions to particular places on the map. Find the Train Station at the bottom left first, follow the directions, and select the letter (A–I) beside each place.',
      blocks: [
        {
          type: 'visual',
          visualType: 'svg',
          svgId: 'u3-a11-maple',
          caption: 'Map of Maple Town (Locations A–I)',
          alt: 'Map of Maple Town showing Train Station, Station Road, North Street, West Street, High Street, South Street, Market Street, Bank, and labeled lots A through I'
        },
        {
          type: 'questions',
          heading: 'Match Each Place to Its Letter (A–I)',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'choice-pill',
              prompt: 'the bookshop',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
              answers: ['D'],
              displayAnswer: 'D'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'choice-pill',
              prompt: 'the coffee bar',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
              answers: ['I'],
              displayAnswer: 'I'
            },
            {
              id: 'q3',
              num: '3',
              kind: 'choice-pill',
              prompt: "the chemist's",
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
              answers: ['C'],
              displayAnswer: 'C'
            },
            {
              id: 'q4',
              num: '4',
              kind: 'choice-pill',
              prompt: 'the hotel',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
              answers: ['E'],
              displayAnswer: 'E'
            },
            {
              id: 'q5',
              num: '5',
              kind: 'choice-pill',
              prompt: 'the art museum',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
              answers: ['F'],
              displayAnswer: 'F'
            }
          ]
        }
      ],
      tapescript: [
        { section: '1. The bookshop', speaker: 'Narrator', text: '(Mr. Smith has just come out of the station and is asking the driver the way.)' },
        { speaker: 'Smith', text: 'Excuse me. Could you tell me where the bookshop is?' },
        { speaker: 'Driver', text: 'When you leave the station, turn left, then cross Station Road at the junction, and walk up North Street. Take the first turning on the right, and the bookshop is the first building on the right.' },
        { speaker: 'Smith', text: 'Thank you.' },
        { section: '2. The coffee bar', speaker: 'Narrator', text: '(Miss Actin has just come out of the station and is asking the driver where a coffee bar is.)' },
        { speaker: 'Actin', text: 'Excuse me. Could you tell me where the coffee bar is?' },
        { speaker: 'Driver', text: 'Go straight along Station Road, pass the zebra crossing until you reach a crossroads with Market Street. The coffee bar is facing you on the right corner.' },
        { speaker: 'Actin', text: 'Thank you very much.' },
        { section: "3. The chemist's", speaker: 'Narrator', text: '(Miss Abby has just come out of the station and wants to do some shopping.)' },
        { speaker: 'Abby', text: "Excuse me. Can you tell me where the nearest chemist's is?" },
        { speaker: 'Driver', text: "A chemist's? Oh, yes. There's one on West Street. When you leave the station, turn left, and go along North Street until you get to some traffic lights. Take the right turning there, and walk straight on until just before a left hand turning called South Street. The chemist's is on the left, on the corner of these two streets." },
        { speaker: 'Abby', text: 'Thank you very much.' },
        { section: '4. The hotel', speaker: 'Narrator', text: '(Mr. Robert Smith wants to find a hotel.)' },
        { speaker: 'Robert', text: 'Excuse me. Could you tell me where I can find a hotel?' },
        { speaker: 'Driver', text: 'A hotel? Yes, there is one on the corner of West Street and Market Street next to the bookshop.' },
        { speaker: 'Robert', text: 'The corner of West Street and Market Street, next to the bookshop. Is that right?' },
        { speaker: 'Driver', text: "Yes, that's right." },
        { speaker: 'Robert', text: 'Thank you very much. Goodbye.' },
        { speaker: 'Driver', text: 'Goodbye and have a nice day.' },
        { section: '5. The art museum', speaker: 'Narrator', text: '(Mary and Jack want to visit the art museum. They don\'t know where it is.)' },
        { speaker: 'Mary', text: 'Excuse me. Could you tell us where the art museum is?' },
        { speaker: 'Driver', text: "Yes. It's on Market Street, opposite the hotel." },
        { speaker: 'Mary', text: 'Thank you very much.' },
        { speaker: 'Driver', text: "That's OK." }
      ],
      keyVocabulary: [
        {
          questionWord: 'facing you on the right corner (I)',
          audioPhrase: 'pass the zebra crossing until you reach a crossroads with Market Street. The coffee bar is facing you on the right corner.',
          note: 'Walking east along Station Road, crossing Market Street puts I on the far-right corner.',
          category: 'Expression'
        },
        {
          questionWord: 'Chain references (D -> E -> F)',
          audioPhrase: 'next to the bookshop ... on Market Street, opposite the hotel',
          note: 'Q4 depends on Q1 (bookshop = D) and Q5 depends on Q4 (hotel = E)—label each answer on the map as you go.',
          category: 'Distractor'
        },
        {
          questionWord: 'just before a left hand turning (C)',
          audioPhrase: 'just before a left hand turning called South Street ... on the corner of these two streets',
          note: 'On the north (left) side of West Street immediately before South Street = Lot C.',
          category: 'Expression'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 12
    // =========================================================================
    {
      id: 'u3-a12',
      unitId: 'unit-3',
      num: '12',
      title: 'Town Street Plan — Six Directions',
      skillTag: 'Map Matching',
      audio: 'audio/unit-3/u3-a12.mp3',
      duration: '00:03:22',
      recommendedMinutes: 6,
      instructions:
        'Look at the map below. You will hear six separate sets of directions to a certain place on the street plan. The first one starts at the Car Park. Select the appropriate letter (A–L) beside each place.',
      blocks: [
        {
          type: 'visual',
          visualType: 'svg',
          svgId: 'u3-a12-town',
          caption: 'Town Street Plan (Locations A–L)',
          alt: 'Street plan showing Car Park, Park, High Street, Oxford Road, Victoria Road, Lake Street, Church Road, Coffee Shop, Lake, Church, and labeled lots A through L'
        },
        {
          type: 'questions',
          heading: 'Match Each Place to Its Letter (A–L)',
          layout: 'list',
          items: [
            {
              id: 'q1',
              num: '1',
              kind: 'choice-pill',
              prompt: 'the post office',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'],
              answers: ['J'],
              displayAnswer: 'J'
            },
            {
              id: 'q2',
              num: '2',
              kind: 'choice-pill',
              prompt: 'the bank',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'],
              answers: ['L'],
              displayAnswer: 'L'
            },
            {
              id: 'q3',
              num: '3',
              kind: 'choice-pill',
              prompt: 'the Windsor Hotel',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'],
              answers: ['H'],
              displayAnswer: 'H'
            },
            {
              id: 'q4',
              num: '4',
              kind: 'choice-pill',
              prompt: 'the Chinese restaurant',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'],
              answers: ['A'],
              displayAnswer: 'A'
            },
            {
              id: 'q5',
              num: '5',
              kind: 'choice-pill',
              prompt: "the newsagent's",
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'],
              answers: ['C'],
              displayAnswer: 'C'
            },
            {
              id: 'q6',
              num: '6',
              kind: 'choice-pill',
              prompt: "the grocer's",
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'],
              answers: ['E'],
              displayAnswer: 'E'
            }
          ]
        }
      ],
      tapescript: [
        { section: 'Conversation 1', speaker: 'A', text: 'Excuse me. Could you tell me how to get to the post office from here?' },
        { speaker: 'B', text: "The post office? Let me think for a minute. The post office, ah, yes. It's on Victoria Road. Go straight along High Street until you get to the park, turn right at this junction into Church Road and then take the second turning on your left. That's Victoria Road. The post office is in the middle of the block on your left, opposite the church." },
        { section: 'Conversation 2', speaker: 'A', text: "Excuse me. I'm trying to find the bank. Do you know where it is?" },
        { speaker: 'B', text: "The bank? Let me see now. We are on Lake Street so you go down this road until you come to Victoria Road. Turn left, and the bank is on your right. It takes up the whole block between Lake Street and Church Road. You can't miss it." },
        { section: 'Conversation 3', speaker: 'A', text: 'Excuse me please. Could you tell me how to get to the Windsor Hotel?' },
        { speaker: 'B', text: "Yes. I think it's on Oxford Road. When you come out of the church, turn left and walk to the junction with Church Road, where you turn right. Go up Church Road, pass the coffee shop on your left and the Windsor Hotel is on your right, just past the coffee shop." },
        { section: 'Conversation 4', speaker: 'A', text: "Excuse me. I'm trying to find a Chinese restaurant. Do you know where it is?" },
        { speaker: 'B', text: "A Chinese restaurant? Yes, there is one on High Street. When you come out of the church, go straight up Church Road until you reach High Street, turn left, and it's the second building on your right." },
        { speaker: 'A', text: 'I see. Thank you very much.' },
        { speaker: 'B', text: "You're welcome." },
        { section: 'Conversation 5', speaker: 'A', text: "Excuse me. Could you tell me if there's a newsagent's somewhere around here?" },
        { speaker: 'B', text: "Er... yeah. Now then, if when you come out of the park, you go straight on Church Road, you'll come to a crossroads. Turn right here and there's a newsagent's on your right, at the end of that road, on the corner of Lake Street." },
        { speaker: 'A', text: 'Thanks a lot.' },
        { section: 'Conversation 6', speaker: 'A', text: "Excuse me. I'm looking for a grocer's shop. Is there one nearby?" },
        { speaker: 'B', text: "Yeah. So, just walk along Victoria Road, you will see a coffee shop on your left and turn left at the junction into Church Road. Carry on down this road, past another crossroads, you will see a building on the right, pass the building on your right, the grocer's shop is standing at the corner of Church Road and High Street, opposite the park." },
        { speaker: 'A', text: "At the corner of Church Road and High Street, opposite the park. That's great. Thanks a lot." }
      ],
      keyVocabulary: [
        {
          questionWord: 'Changing starting points',
          audioPhrase: 'from here (Car Park) / on Lake Street / come out of the church / come out of the park',
          note: 'Each conversation starts from a DIFFERENT landmark—listen closely to the first sentence to locate your starting point!',
          category: 'Distractor'
        },
        {
          questionWord: 'middle of the block (J)',
          audioPhrase: 'in the middle of the block on your left, opposite the church',
          note: 'Between I and K on Victoria Road, directly facing the Church = Lot J.',
          category: 'Expression'
        },
        {
          questionWord: 'second building on your right (A)',
          audioPhrase: "reach High Street, turn left, and it's the second building on your right",
          note: 'Walking west on High Street, B is the first building on your right and A is the second.',
          category: 'Distractor'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 13
    // =========================================================================
    {
      id: 'u3-a13',
      unitId: 'unit-3',
      num: '13',
      title: "Janet's Holiday Itinerary",
      skillTag: 'Schedule & Note Completion',
      audio: 'audio/unit-3/u3-a13.mp3',
      duration: '00:04:15',
      recommendedMinutes: 6,
      instructions:
        'You are going to listen to a conversation between Janet and her friend. Janet is telling her friend about her holidays. As you listen, write down brief notes in the boxes below about her holiday.',
      blocks: [
        {
          type: 'table',
          tableTitle: "Janet's Holiday Diary",
          headers: ['Day', 'What she did'],
          rows: [
            [
              'Saturday',
              {
                id: 'q1',
                num: '1',
                kind: 'text',
                answers: [
                  'Arrived at hotel at 5 pm.',
                  'Arrived at hotel at 5 pm',
                  'Arrived at the hotel at 5 pm',
                  "Arrived at hotel at five o'clock",
                  'Arrived at 5 pm'
                ],
                displayAnswer: 'Arrived at hotel at 5 pm.'
              }
            ],
            [
              'Sunday',
              {
                id: 'q2',
                num: '2',
                kind: 'text',
                answers: [
                  'Hired a small car. Went to Safari Park and saw monkeys and lions.',
                  'Hired a small car. Went to Safari Park and saw monkeys and lions',
                  'Went to Safari Park and saw monkeys and lions',
                  'Hired a small car and went to Safari Park',
                  'Went to Safari Park',
                  'Safari Park'
                ],
                displayAnswer: 'Hired a small car. Went to Safari Park and saw monkeys and lions.'
              }
            ],
            [
              'Monday',
              {
                id: 'q3',
                num: '3',
                kind: 'text',
                answers: [
                  'Went to Oxford and Stonehenge. Took photographs.',
                  'Went to Oxford and Stonehenge. Took photographs',
                  'Went to Oxford and Stonehenge',
                  'Oxford and Stonehenge',
                  'Went to Oxford, stopped at Stonehenge'
                ],
                displayAnswer: 'Went to Oxford and Stonehenge. Took photographs.'
              }
            ],
            [
              'Tuesday',
              {
                id: 'q4',
                num: '4',
                kind: 'text',
                answers: [
                  'Joined a sightseeing tour. Visited Trafalgar Square, Westminster Abbey, the Houses of Parliament and saw the changing of the guard. Also went to Tower Bridge and the Tower of London.',
                  'Joined a sightseeing tour in London',
                  'Sightseeing tour in London',
                  'Joined a sightseeing tour',
                  'Visited Trafalgar Square, Westminster Abbey, Houses of Parliament, Buckingham Palace, Tower Bridge, Tower of London'
                ],
                displayAnswer:
                  'Joined a sightseeing tour. Visited Trafalgar Square, Westminster Abbey, the Houses of Parliament and saw the changing of the guard. Also went to Tower Bridge and the Tower of London.'
              }
            ],
            [
              'Wednesday',
              {
                id: 'q5',
                num: '5',
                kind: 'text',
                answers: [
                  'Went to Greenwich by boat.',
                  'Went to Greenwich by boat',
                  'Greenwich by boat',
                  'Boat trip to Greenwich',
                  'Went to Greenwich'
                ],
                displayAnswer: 'Went to Greenwich by boat.'
              }
            ],
            [
              'Thursday',
              {
                id: 'q6',
                num: '6',
                kind: 'text',
                answers: [
                  'Went shopping for presents and souvenirs. Went to see a film called Star Wars in the evening.',
                  'Went shopping for presents and souvenirs. Saw Star Wars in the evening.',
                  'Went shopping and saw Star Wars',
                  'Went shopping for presents and souvenirs and went to the cinema',
                  'Shopping and cinema (Star Wars)'
                ],
                displayAnswer: 'Went shopping for presents and souvenirs. Went to see a film called Star Wars in the evening.'
              }
            ],
            [
              'Friday',
              {
                id: 'q7',
                num: '7',
                kind: 'text',
                answers: [
                  'Rained all day. Stayed in hotel. Played table tennis.',
                  'Rained all day. Stayed in hotel. Played table tennis',
                  'Stayed in hotel and played table tennis',
                  'Stayed in the hotel and played table tennis',
                  'Played table tennis in hotel',
                  'Played table tennis'
                ],
                displayAnswer: 'Rained all day. Stayed in hotel. Played table tennis.'
              }
            ],
            [
              'Saturday',
              {
                id: 'q8',
                num: '8',
                kind: 'text',
                answers: [
                  'Left hotel at 10 am.',
                  'Left hotel at 10 am',
                  'Left the hotel at 10 am',
                  'Left hotel at 10',
                  'Left at 10 am'
                ],
                displayAnswer: 'Left hotel at 10 am.'
              }
            ]
          ]
        }
      ],
      tapescript: [
        { speaker: 'Allan', text: "Hello, Janet. I'm glad to see you back. Did you have a nice holiday?" },
        { speaker: 'Janet', text: "Yes, it wasn't bad." },
        { speaker: 'Allan', text: 'What did you do? Tell me all about it.' },
        {
          speaker: 'Janet',
          text: "All right, if you're really that interested. We arrived at our hotel at five o'clock on Saturday afternoon and didn't really do anything much until the next morning, when my father hired a small family car and we all went to Safari Park, which is not far from London. It was a very interesting park full of lovely wild animals. We motored through the monkeys' compound first and that was an experience. They climbed all over our car and we had a wonderful view of the monkeys. Then we continued into the lions' compartment and we had to lock ourselves in, because the lions could come very close."
        },
        { speaker: 'Allan', text: 'Yeah, it must have been terrifying. Did they come to you?' },
        { speaker: 'Janet', text: "Oh, no. We saw them sleeping under trees, quite far away from us. We were unlucky and didn't see them clearly. Anyway, we had a good time there." },
        { speaker: 'Allan', text: 'Oh, it sounds interesting—it is the kind of park I like.' },
        { speaker: 'Janet', text: 'On Monday we all went off to Oxford and spent a whole day there. On the way to Oxford we stopped at Stonehenge.' },
        { speaker: 'Allan', text: 'Stonehenge. It reminds me of my own experience when I was a student at Oxford.' },
        { speaker: 'Janet', text: 'Oh, yeah.' },
        { speaker: 'Allan', text: 'I thought it would be rather a romantic thing to do to drive off in the early hours of the morning and watch the sun rise behind the stone. So...' },
        { speaker: 'Janet', text: 'That was a good idea. Did you do it?' },
        { speaker: 'Allan', text: 'Yes. I went there with some of my classmates. When we got there it was still dark. It was very cold and wet. We stayed in the car and waited for the sun to come up.' },
        { speaker: 'Janet', text: 'Well, did you see it?' },
        { speaker: 'Allan', text: "No. When it began to get a little bit light we couldn't see anything at all because there was so much fog around." },
        { speaker: 'Janet', text: "Oh, no, I'm sorry to hear that. But it was a beautiful day when we got there. We took lots of photographs there." },
        { speaker: 'Allan', text: 'You were lucky. Well, did you do any sightseeing in London?' },
        {
          speaker: 'Janet',
          text: "Yes. The next two days we stayed in London. On Tuesday we joined a sightseeing tour run by London Regional Transport, an excellent introduction to all London's principal sights. We visited Trafalgar Square, Westminster Abbey, the Houses of Parliament and about 11:30 we were at Buckingham Palace and saw the changing of the guard there."
        },
        { speaker: 'Allan', text: 'Yes. The changing of the guard always takes places at 11:30 at Buckingham Palace from May to July every day. During winter it is on alternate days.' },
        { speaker: 'Janet', text: 'We also went to Tower Bridge and the Tower of London. Anyway, we were pretty tired so we went to bed very early. The next day we went to Greenwich by boat from Westminster Pier.' },
        { speaker: 'Allan', text: "Oh, it sounds wonderful. A unique way of seeing some of London's most famous landmarks is to take a trip on one of the passenger boats which follows the river Thames through the heart of London." },
        { speaker: 'Janet', text: "Yes, that is my favourite part of a holiday, just relaxing. And the day after that we went shopping for presents and souvenirs. I've brought some really lovely things back. You should see some of them. And then in the evening we went to the cinema and saw a really great film." },
        { speaker: 'Allan', text: 'What was it?' },
        { speaker: 'Janet', text: "It was called Star Wars. It was really exciting. You'll have to go and see it." },
        { speaker: 'Allan', text: "Oh, yes. I've heard it's good. I should go. Well, I'm thinking of going to London for my next holiday actually." },
        { speaker: 'Janet', text: 'Oh, you should. And then the last day, Friday, unfortunately it rained all day, so we stayed in the hotel. But we had quite a good time playing table tennis. Then the next morning we got up pretty early and left the hotel at ten, to give us plenty of time to get back.' },
        { speaker: 'Allan', text: "Yeah, it's a long journey. You must have been tired." },
        { speaker: 'Janet', text: 'Yes, we were, but then we had Sunday to recover before I started work again.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Day sequencing cues',
          audioPhrase: 'the next morning / On Monday / The next day / the day after that / the last day, Friday / the next morning',
          note: 'Wednesday, Thursday, and the final Saturday are signalled indirectly by relative time phrases—track each day carefully.',
          category: 'Expression'
        },
        {
          questionWord: 'Allan’s Stonehenge story',
          audioPhrase: 'When we got there it was still dark ... so much fog around',
          note: "Long digression by Allan—do not mix Allan's foggy student memory with Janet's sunny holiday.",
          category: 'Distractor'
        },
        {
          questionWord: 'souvenirs',
          audioPhrase: 'went shopping for presents and souvenirs',
          note: 'Watch spelling: s-o-u-v-e-n-i-r-s.',
          category: 'Spelling'
        }
      ]
    },

    // =========================================================================
    // ACTIVITY 14
    // =========================================================================
    {
      id: 'u3-a14',
      unitId: 'unit-3',
      num: '14',
      title: 'University Campus Registration Route',
      skillTag: 'Campus Map & Reasons',
      audio: 'audio/unit-3/u3-a14.mp3',
      duration: '00:01:26',
      recommendedMinutes: 4,
      instructions:
        'You will hear a dialogue between two students about a campus route during registration. Select the buildings the student actually went inside in Task 1, then complete the Place & Reason table in Task 2.',
      blocks: [
        {
          type: 'instructions',
          heading: 'Task 1',
          text: 'You will hear a dialogue between two students. One of them is describing a route on the map. Follow the route taken and select every building the student actually went inside (marked with × on the map).'
        },
        {
          type: 'visual',
          visualType: 'svg',
          svgId: 'u3-a14-campus',
          caption: 'University Campus Map',
          alt: 'Campus map showing Main Entrance, West Building, South Building, Library (East Building), Computer (Central Building), Student Union (North Building), Coffee Bar, and YMCA Residential Centre'
        },
        {
          type: 'questions',
          items: [
            {
              id: 't1_q1',
              num: 'Task 1',
              kind: 'mcq-multi',
              prompt: 'Select ALL FIVE buildings on the campus map that the student went inside (including the West Building):',
              options: [
                { value: 'A', label: 'A. West Building' },
                { value: 'B', label: 'B. South Building' },
                { value: 'C', label: 'C. Library (East Building)' },
                { value: 'D', label: 'D. Student Union (North Building)' },
                { value: 'E', label: 'E. Coffee Bar' },
                { value: 'F', label: 'F. Computer (Central Building)' },
                { value: 'G', label: 'G. YMCA Residential Centre' }
              ],
              answers: ['A', 'B', 'C', 'D', 'E'],
              displayAnswer: 'A, B, C, D, E'
            }
          ]
        },
        {
          type: 'instructions',
          heading: 'Task 2',
          text: 'Listen to the conversation again and list the places the student went to, and then write the reasons the student went to these places.',
          example: { prompt: 'Example: West Building', answer: 'to register' }
        },
        {
          type: 'table',
          tableTitle: 'Places Visited & Reasons',
          headers: ['', 'Place', 'Reason'],
          rows: [
            ['Example:', 'West Building', 'to register'],
            [
              '1.',
              {
                id: 't2_q1p',
                num: '1 (Place)',
                kind: 'text',
                answers: ['South Building', 'the South Building'],
                displayAnswer: 'South Building'
              },
              {
                id: 't2_q1r',
                num: '1 (Reason)',
                kind: 'text',
                answers: ['to see the tutor', 'to see her tutor', 'to see my tutor', 'see the tutor', 'see her tutor'],
                displayAnswer: 'to see the tutor'
              }
            ],
            [
              '2.',
              {
                id: 't2_q2p',
                num: '2 (Place)',
                kind: 'text',
                answers: ['the library', 'library', 'Library (East Building)', 'East Building'],
                displayAnswer: 'the library'
              },
              {
                id: 't2_q2r',
                num: '2 (Reason)',
                kind: 'text',
                answers: [
                  'to apply for the library card',
                  'to apply for a library card',
                  'to apply for her library card',
                  'to apply for my library card',
                  'apply for the library card',
                  'apply for a library card'
                ],
                displayAnswer: 'to apply for the library card'
              }
            ],
            [
              '3.',
              {
                id: 't2_q3p',
                num: '3 (Place)',
                kind: 'text',
                answers: [
                  "the Student Union's Office",
                  "Student Union's Office",
                  'Student Union',
                  'the Student Union',
                  'Students Union',
                  'North Building'
                ],
                displayAnswer: "the Student Union's Office"
              },
              {
                id: 't2_q3r',
                num: '3 (Reason)',
                kind: 'text',
                answers: [
                  'to book a ticket for the Oxford trip',
                  'book a ticket for the Oxford trip',
                  'to book a ticket for Oxford trip',
                  'book Oxford trip ticket',
                  'to book a ticket for the Oxford trip next week'
                ],
                displayAnswer: 'to book a ticket for the Oxford trip'
              }
            ],
            [
              '4.',
              {
                id: 't2_q4p',
                num: '4 (Place)',
                kind: 'text',
                answers: ['the bar', 'bar', 'Coffee Bar', 'the coffee bar'],
                displayAnswer: 'the bar'
              },
              {
                id: 't2_q4r',
                num: '4 (Reason)',
                kind: 'text',
                answers: ['for lunch', 'to have lunch', 'lunch', 'for lunch and met Kathy'],
                displayAnswer: 'for lunch'
              }
            ]
          ]
        }
      ],
      tapescript: [
        { speaker: 'A', text: 'Hello, Mary. Did you go to the university for registration yesterday?' },
        { speaker: 'B', text: 'Yes. That day was a bit hectic. I was really tired.' },
        { speaker: 'A', text: 'Why, what happened?' },
        {
          speaker: 'B',
          text: "Oh, I went to the West Building to register first, then on the way to the library to apply for my library card, I had to go to the South Building to see my tutor there. After the library, I had to go to the Student Union's Office to book a ticket for the Oxford trip next week."
        },
        { speaker: 'A', text: 'Yes, you did a lot of things.' },
        { speaker: 'B', text: "Yes, but that wasn't the end of it. I was pretty tired after all that. Anyway I went to the bar for lunch and I met Kathy there." },
        { speaker: 'A', text: 'Kathy? Is it the girl you were talking about before?' },
        {
          speaker: 'B',
          text: 'Yes, she is my old schoolmate. She studies computing at my university. She now lives in the YMCA very close to the bar. She wanted to show me the computer centre, but it was closed. So she took me to the shopping centre in Ealing Broadway instead. We came back at 6:00 pm.'
        },
        { speaker: 'A', text: 'No wonder you were looking so tired.' }
      ],
      keyVocabulary: [
        {
          questionWord: 'Order trap (South Building before Library)',
          audioPhrase: 'on the way to the library to apply for my library card, I had to go to the South Building to see my tutor there',
          note: 'She mentions the library first, but actually enters the South Building BEFORE going to the library!',
          category: 'Distractor'
        },
        {
          questionWord: 'Computer Centre & YMCA (excluded)',
          audioPhrase: 'She now lives in the YMCA ... wanted to show me the computer centre, but it was closed',
          note: 'Both buildings are mentioned in the audio as distractors—neither was entered by Mary.',
          category: 'Distractor'
        },
        {
          questionWord: 'hectic',
          audioPhrase: 'That day was a bit hectic.',
          note: 'Very busy and full of rushed activity.',
          category: 'Expression'
        }
      ]
    },
    {
      id: 'u3-a15',
      unitId: 'unit-3',
      num: '15',
      title: 'Keeping Young Children Safe at Home',
      skillTag: 'Lecture Notes & Safety Advice',
      audio: 'audio/unit-3/u3-a15.mp3',
      duration: '00:03:49',
      recommendedMinutes: 6,
      instructions: 'Listen to the talk about accidents at home. Complete the notes about risks and prevention.',
      blocks: [
        {
          type: 'questions',
          heading: 'Questions 1–10',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'How many children under five go to hospital after a home accident each year?', answers: ['Over half a million', 'More than 500,000', '500,000'], displayAnswer: 'Over half a million' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'About how many children die in these accidents?', answers: ['200', 'Two hundred'], displayAnswer: 'About 200' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'What can a child be burned or scalded by grabbing?', answers: ['Something hot', 'A hot object', 'A hot drink', 'A pan handle'], displayAnswer: 'Something hot' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'Name one trip hazard mentioned in the talk.', answers: ['Toys', 'Spills', 'Things left on the floor', 'Open cupboard doors'], displayAnswer: 'Toys / spills / objects left on the floor' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'Which hidden household items can harm children?', answers: ['Medicines and household cleaners', 'Medicines', 'Household cleaners'], displayAnswer: 'Medicines and household cleaners' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'What should adults do with saucepan handles?', answers: ['Turn them away from the front of the cooker', 'Turn them away'], displayAnswer: 'Turn them away from the front of the cooker' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'What kind of kettle lead is recommended?', answers: ['A short or curly lead', 'Short', 'Curly'], displayAnswer: 'A short or curly lead' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'What should be fitted at low level?', answers: ['Safety glass'], displayAnswer: 'Safety glass' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'What should be used on stairs and in doorways?', answers: ['Barriers'], displayAnswer: 'Barriers' },
            { id: 'q10', num: '10', kind: 'text', prompt: 'What should adults teach children to do safely?', answers: ['Use the stairs', 'Go up and down the stairs', 'How to move around safely'], displayAnswer: 'Go up and down the stairs safely' }
          ]
        }
      ],
      tapescript: [
        {
          section: 'Accidents and Risks',
          speaker: 'Speaker',
          text: 'Over half a million children under five are taken to hospital each year after an accident at home. Tragically, about two hundred die. Most of these accidents need never have happened. Think how your adult-size home looks through a young child’s eyes and how quickly your child is growing. Children can grab pan handles, kettle leads, hot drinks or an iron. They may not see glass in doors, toys on the floor, spills, or drawers and cupboard doors left open. They can fall, trip or bump into objects. Children explore cupboards and places under the stairs, where they may find medicines, household cleaners, matches, lighters, knives, plastic bags and choking hazards. They do not know which things are dangerous.'
        },
        {
          section: 'Prevention',
          speaker: 'Speaker',
          text: 'Keep medicines and household chemicals out of children’s reach and do not leave them lying around. Turn pan handles away from the front of the cooker and use a short or curly lead on an electric kettle. Guard fires and heaters, use barriers on stairs and in doorways, fit safety glass at low level, and keep objects off floors and stairs. Teach children about safety, show them how to use the stairs safely and tell them how hot things can hurt them.'
        }
      ],
      keyVocabulary: [
        { questionWord: 'out of reach', audioPhrase: 'store all medicines and household chemicals out of reach of children', note: 'A practical way to prevent children accessing dangerous items.', category: 'Expression' },
        { questionWord: 'scald', audioPhrase: 'burn or scald them', note: 'A scald is a burn caused by hot liquid or steam.', category: 'Synonym' }
      ]
    },
    {
      id: 'u3-a16',
      unitId: 'unit-3',
      num: '16',
      title: "Kevin's Bed-Sitting Room",
      skillTag: 'Room Layout & Relative Position',
      audio: 'audio/unit-3/u3-a16.mp3',
      duration: '00:01:32',
      recommendedMinutes: 4,
      instructions: 'Listen to Kevin describe his room. Use the floor plan and complete the location details.',
      blocks: [
        { type: 'visual', visualType: 'svg', svgId: 'u3-a16-room', caption: "Kevin's Bed-Sitting Room", alt: 'L-shaped bed-sitting room with a kitchen door, windows, fireplace, furniture and floor coverings' },
        {
          type: 'questions',
          heading: 'Questions 1–9',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'What shape is the room?', answers: ['L-shaped', 'L shaped'], displayAnswer: 'L-shaped' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'What kind of table is opposite the kitchen door?', answers: ['A round dining table', 'Round dining table'], displayAnswer: 'A round dining table' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'Where is the record-player?', answers: ['Between the kitchen door and the small window', 'In the corner between the kitchen door and the small window'], displayAnswer: 'Between the kitchen door and the small window' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'Where are the bookcases?', answers: ['On both sides of the fireplace', 'Both sides of the fireplace'], displayAnswer: 'On both sides of the fireplace' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'What is in front of the fireplace?', answers: ['A rectangular coffee table', 'Rectangular coffee table'], displayAnswer: 'A rectangular coffee table' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'Where is the bed?', answers: ['Against the long wall, under the large window', 'Under the large window'], displayAnswer: 'Against the long wall, under the large window' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'Where is the desk?', answers: ['Against the kitchen wall', 'Opposite the bed'], displayAnswer: 'Opposite the bed, against the kitchen wall' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'What shape is the carpet in front of the door?', answers: ['Oval'], displayAnswer: 'Oval' },
            { id: 'q9', num: '9', kind: 'text', prompt: 'Where is the piano?', answers: ['Against the wall between the door and the bed', 'Between the door and the bed'], displayAnswer: 'Between the door and the bed' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Kevin', text: 'My room is L-shaped. There’s a round dining table and four chairs opposite the kitchen door, so I can look out onto the garden when I eat. My record-player is in the corner between the kitchen door and the small window. There are bookcases on both sides of the fireplace and a rectangular coffee table in front of it. My bed is against the long wall, under the large window. Opposite the bed, against the kitchen wall, there’s a desk; between the bed and the desk there’s a large armchair. In the empty space in front of the door there’s an oval carpet. The piano is against the wall between the door and my bed.' }
      ],
      keyVocabulary: [
        { questionWord: 'opposite', audioPhrase: 'Opposite the bed, against the kitchen wall', note: 'Use the fixed room features to distinguish positions on the floor plan.', category: 'Expression' },
        { questionWord: 'between', audioPhrase: 'between the door and my bed', note: 'Listen for both endpoints when locating an object.', category: 'Expression' }
      ]
    },
    {
      id: 'u3-a17',
      unitId: 'unit-3',
      num: '17',
      title: "Sally's Village Directions",
      skillTag: 'Following a Route & Landmarks',
      audio: 'audio/unit-3/u3-a17.mp3',
      duration: '00:04:15',
      recommendedMinutes: 7,
      instructions: 'Listen to Sally give Richard directions to her new house. Follow the route on the map and answer the questions.',
      blocks: [
        { type: 'visual', visualType: 'svg', svgId: 'u3-a17-village', caption: "Sally's Village Map", alt: 'Village route from Grand Town through the square, past the town hall and bridge, to Sally’s house' },
        {
          type: 'questions',
          heading: 'Questions 1–8',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'From which direction does Richard approach the village?', answers: ['From the north', 'North'], displayAnswer: 'From the north' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'Which landmark is on the far side of the main square?', answers: ['The Town Hall', 'Town Hall'], displayAnswer: 'The Town Hall' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'After passing the Town Hall and crossing the river, which way should he turn?', answers: ['Right', 'Turn right'], displayAnswer: 'Right' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'How far beyond the junction is the château?', answers: ['About half a mile', 'Half a mile'], displayAnswer: 'About half a mile' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'What should he do with the road opposite the château?', answers: ['Ignore it', 'Keep straight on', 'Ignore the road and keep straight on'], displayAnswer: 'Ignore it and keep straight on' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'What is the name of the place with the farm?', answers: ['Villac', 'V-I-L-L-A-C'], displayAnswer: 'Villac' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'What landmark is opposite Sally’s house?', answers: ['A mill', 'The mill'], displayAnswer: 'A mill' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'Which of the three houses opposite the mill is Sally’s?', answers: ['The middle one', 'The middle house'], displayAnswer: 'The middle one' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Richard', text: 'Good morning, 5723490. Hello, Sally. How are you? I’m free this weekend. Where is your new house, and how do I get there?' },
        { speaker: 'Sally', text: 'It’s in Greenwich. Come from Andover by car and take the road to Grand Town. You’ll approach the village from the north. The house is about two miles outside the village. Come into the centre and you’ll arrive at the main square. On the far side you’ll see the Town Hall. Go past it, leaving it on your left, and cross the bridge over the river.' },
        { speaker: 'Richard', text: 'There’s a junction immediately after the bridge. Do I turn right there?' },
        { speaker: 'Sally', text: 'Yes, turn right immediately after the bridge and keep on that road as it bears round to the left. After about half a mile there’s a château on your right. Ignore the road opposite it and keep straight on. The next thing you come to is a farm at a place called Villac. After that the valley narrows and the road comes closer to the river. Follow the river for a few hundred metres. There’s a mill opposite the house, on your right. There are three houses on the left opposite the mill; ours is the middle one.' },
        { speaker: 'Richard', text: 'That sounds clear. Dinner will start at six. I’ll be there by six.' }
      ],
      keyVocabulary: [
        { questionWord: 'immediately after the bridge', audioPhrase: 'You turn right immediately after the bridge.', note: 'The turn occurs just after crossing, not at the château.', category: 'Expression' },
        { questionWord: 'ignore that road', audioPhrase: 'There’s a road going off opposite that—but ignore that road.', note: 'A mentioned side road is a distractor; continue straight.', category: 'Distractor' }
      ]
    },
    {
      id: 'u3-a18',
      unitId: 'unit-3',
      num: '18',
      title: 'Trains to Nottingham',
      skillTag: 'Timetable & Fare Details',
      audio: 'audio/unit-3/u3-a18.mp3',
      duration: '00:03:27',
      recommendedMinutes: 6,
      instructions: 'Listen to five conversations at a railway station. Use the timetable and answer each question.',
      blocks: [
        { type: 'visual', visualType: 'svg', svgId: 'u3-a18-timetable', caption: 'InterCity London to Nottingham Timetable', alt: 'Train timetable for services between London and Nottingham' },
        {
          type: 'questions',
          heading: 'Questions 1–8',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'Which train will get a passenger to Nottingham by 10:00?', answers: ['7:30', '07:30'], displayAnswer: '7:30' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'Which Saturday train arrives in time for a 6:30 meeting?', answers: ['16:30', '4:30 pm'], displayAnswer: '16:30' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'What time does the 16:30 train arrive?', answers: ['18:24', '6:24 pm'], displayAnswer: '18:24' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'Which morning trains cannot be used with a saver ticket?', answers: ['7:30 and 8:30', '7:30, 8:30', 'The 7:30 and 8:30 trains'], displayAnswer: '7:30 and 8:30' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'After what time are trains excluded from saver tickets?', answers: ['17:30', '5:30 pm'], displayAnswer: 'After 17:30' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'Which train reaches Nottingham by 10:30 on Saturday?', answers: ['8:30', '08:30'], displayAnswer: '8:30' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'Which platform does the 8:30 train leave from?', answers: ['Platform 4', '4'], displayAnswer: 'Platform 4' },
            { id: 'q8', num: '8', kind: 'text', prompt: 'What is the standard fare when the £20 saver ticket cannot be used?', answers: ['£41', '41 pounds', '41'], displayAnswer: '£41' }
          ]
        }
      ],
      tapescript: [
        { section: 'Conversation 1', speaker: 'Customer and clerk', text: 'A customer asks for a second-class return ticket to Nottingham, arriving by ten. The fare is forty-one pounds. At seven o’clock on Friday, the clerk says the 7:30 train will get there in time.' },
        { section: 'Conversation 2', speaker: 'Customer and clerk', text: 'A woman wants to visit her daughter, who will meet her at Nottingham station at 6:30 on Saturday. She is told to take the 16:30 train, which arrives at 18:24. A weekend return ticket to London costs forty-one pounds.' },
        { section: 'Conversation 3', speaker: 'Customer and clerk', text: 'A saver ticket can be used on most trains except the 7:30 and 8:30 morning trains and any train after 17:30.' },
        { section: 'Conversation 4', speaker: 'Customer and clerk', text: 'A passenger who must reach Nottingham by 10:30 on Saturday should take the 8:30 train. It leaves from Platform 4.' },
        { section: 'Conversation 5', speaker: 'Customer and clerk', text: 'A customer travelling to Nottingham on Friday by seven o’clock is advised to take the 17:05 train. A return saver ticket would cost twenty pounds, but cannot be used on that train. The standard fare is forty-one pounds.' }
      ],
      keyVocabulary: [
        { questionWord: 'saver ticket', audioPhrase: 'can be used on most trains except ... peak-hour trains', note: 'Check the exceptions before selecting a train for a discounted fare.', category: 'Distractor' },
        { questionWord: 'standard fare', audioPhrase: 'How much is standard fare? — Forty-one pounds.', note: 'The £20 saver fare is unavailable for the 17:05 train.', category: 'Number' }
      ]
    },
    {
      id: 'u3-a19',
      unitId: 'unit-3',
      num: '19',
      title: 'London Zoo, Kew Gardens & Regent’s Park',
      skillTag: 'Line Graphs & Changing Trends',
      audio: 'audio/unit-3/u3-a19.mp3',
      duration: '00:02:13',
      recommendedMinutes: 5,
      instructions: 'Study the graph and listen to the description of visitor numbers from 1978 to 1987.',
      blocks: [
        { type: 'visual', visualType: 'svg', svgId: 'u3-a19-graph', caption: 'Visitors to Three London Attractions (1978–1987)', alt: 'Line graph comparing annual visitor numbers at London Zoo, Kew Gardens and Regent’s Park' },
        {
          type: 'questions',
          heading: 'Questions 1–7',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'How many people visited London Zoo in 1978?', answers: ['60,000', '60000'], displayAnswer: 'About 60,000' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'What caused the sharp increase in London Zoo visitors in 1985?', answers: ['A children’s zoo opened', 'Opening of a children’s zoo'], displayAnswer: 'A children’s zoo opened' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'From what number to what number did London Zoo visitors rise in one year?', answers: ['70,000 to 95,000', '70000 to 95000'], displayAnswer: '70,000 to 95,000' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'Kew Gardens visitors rose from 48,000 to what number after a restaurant opened?', answers: ['64,000', '64000'], displayAnswer: '64,000' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'Approximately how many people visited Kew Gardens in 1986?', answers: ['45,000', '45000'], displayAnswer: 'Approximately 45,000' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'What was introduced at Regent’s Park in 1983?', answers: ['Boating on the lake', 'Boating'], displayAnswer: 'Boating on the lake' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'To approximately how many visitors did Regent’s Park rise in 1983?', answers: ['40,000', '40000'], displayAnswer: 'About 40,000' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Speaker', text: 'The graph shows visitors to London Zoo, Kew Gardens and Regent’s Park from 1978 to 1987. Apart from 1980 to 1983, London Zoo was the most popular attraction. It had almost 60,000 visitors in 1978; the number declined slowly over the next three years, then rose gradually until 1985. A children’s zoo opened that year, producing a sharp rise from 70,000 to 95,000 within one year. Kew Gardens increased from 48,000 to 64,000 between 1979 and 1981 after a restaurant opened, then fell steadily to about 45,000 in 1986. Regent’s Park was the least popular, with about 26,000 visitors in 1978. After boating was introduced on the lake in 1983, visitors rose from almost 30,000 to 40,000 in one year. The number levelled off in 1984 and stayed steady.' }
      ],
      keyVocabulary: [
        { questionWord: 'sharp rise', audioPhrase: 'from 70,000 to 95,000 within one year', note: 'A sharp rise is a rapid increase over a short period.', category: 'Expression' },
        { questionWord: 'levelled off', audioPhrase: 'has remained steady since then', note: 'The value stops changing significantly and stays around the same level.', category: 'Synonym' }
      ]
    },
    {
      id: 'u3-a20',
      unitId: 'unit-3',
      num: '20',
      title: 'Exhibition Centre, Museum & Art Gallery',
      skillTag: 'Line Graphs & Visitor Numbers',
      audio: 'audio/unit-3/u3-a20.mp3',
      duration: '00:01:52',
      recommendedMinutes: 5,
      instructions: 'Study the graph and listen to the report about visitor numbers from 1978 onward.',
      blocks: [
        { type: 'visual', visualType: 'svg', svgId: 'u3-a20-graph', caption: 'Visitors to the Exhibition Centre, Museum and Art Gallery', alt: 'Line graph comparing visitor numbers at three attractions' },
        {
          type: 'questions',
          heading: 'Questions 1–7',
          layout: 'list',
          items: [
            { id: 'q1', num: '1', kind: 'text', prompt: 'Which attraction was most popular in 1978?', answers: ['Exhibition Centre', 'The Exhibition Centre'], displayAnswer: 'The Exhibition Centre' },
            { id: 'q2', num: '2', kind: 'text', prompt: 'About how many people visited the Exhibition Centre in 1978?', answers: ['40,000', '40000'], displayAnswer: 'Almost 40,000' },
            { id: 'q3', num: '3', kind: 'text', prompt: 'What caused the Exhibition Centre’s visitor numbers to rise sharply?', answers: ['A restaurant opened', 'Opening of a restaurant'], displayAnswer: 'A restaurant opened' },
            { id: 'q4', num: '4', kind: 'text', prompt: 'How many visitors did the Art Gallery have in 1978?', answers: ['15,000', '15000'], displayAnswer: '15,000' },
            { id: 'q5', num: '5', kind: 'text', prompt: 'In which year did free admission increase Art Gallery visitors?', answers: ['1980'], displayAnswer: '1980' },
            { id: 'q6', num: '6', kind: 'text', prompt: 'To approximately how many visitors did the Museum settle after the extension?', answers: ['17,000', '17000'], displayAnswer: '17,000 per year' },
            { id: 'q7', num: '7', kind: 'text', prompt: 'How many visitors did the Art Gallery have after free admission began?', answers: ['25,000', '25000'], displayAnswer: 'About 25,000' }
          ]
        }
      ],
      tapescript: [
        { speaker: 'Speaker', text: 'The Exhibition Centre was the most popular attraction. Almost 40,000 people visited in 1978; numbers fell gradually over the next five years to a little over 35,000 in 1983. They then rose sharply after a restaurant opened, from 37,000 to almost 50,000 within two years. The Museum had about 25,000 visitors in 1978, compared with 15,000 at the Art Gallery. Museum numbers fell steadily until 1982, when they matched the gallery at about 18,000. A building extension opened in 1983 and Museum visitors levelled off at about 17,000 a year. The Art Gallery was the least popular. Its visitors fell from 15,000 to under 12,000 in 1979. Free admission in 1980 increased the number from 12,000 to 25,000; it then levelled off with a slight rise each year.' }
      ],
      keyVocabulary: [
        { questionWord: 'a little over', audioPhrase: 'a little over 35,000', note: 'This means slightly more than the stated number.', category: 'Number' },
        { questionWord: 'levelled off', audioPhrase: 'level off at 17,000 visitors each year', note: 'Do not mistake a stable trend for a continued fall.', category: 'Synonym' }
      ]
    }
  ],
};
