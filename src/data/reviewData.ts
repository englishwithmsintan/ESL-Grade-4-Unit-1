import { Flashcard, MatchPair, SATQuestion } from '../types';

export const FLASHCARDS: Flashcard[] = [
  // --- UNIT 1.1: FAMILY MEMBERS ---
  {
    id: 'u1-f1',
    word: 'Cousin',
    translation: 'Sepupu',
    category: 'family',
    example: 'My aunt\'s son is my cousin.',
    unit: 1
  },
  {
    id: 'u1-f2',
    word: 'Grandma / Grandmother',
    translation: 'Nenek',
    category: 'family',
    example: 'My dad\'s mum is my grandma.',
    unit: 1
  },
  {
    id: 'u1-f3',
    word: 'Grandpa / Grandfather',
    translation: 'Kakek',
    category: 'family',
    example: 'My grandpa loves telling stories about the past.',
    unit: 1
  },
  {
    id: 'u1-f4',
    word: 'Aunt',
    translation: 'Bibi / Tante',
    category: 'family',
    example: 'My aunt is my mother\'s sister.',
    unit: 1
  },
  {
    id: 'u1-f5',
    word: 'Uncle',
    translation: 'Paman / Om',
    category: 'family',
    example: 'My uncle taught me how to play football.',
    unit: 1
  },
  {
    id: 'u1-f6',
    word: 'Brother',
    translation: 'Saudara Laki-Laki',
    category: 'family',
    example: 'My older brother helps me with my English homework.',
    unit: 1
  },
  {
    id: 'u1-f7',
    word: 'Sister',
    translation: 'Saudara Perempuan',
    category: 'family',
    example: 'My sister and I both enjoy reading comics.',
    unit: 1
  },
  {
    id: 'u1-f8',
    word: 'Mum / Mother',
    translation: 'Ibu / Ibu Kandung',
    category: 'family',
    example: 'My mum cooks delicious food for our family every day.',
    unit: 1
  },
  {
    id: 'u1-f9',
    word: 'Dad / Father',
    translation: 'Ayah / Bapak',
    category: 'family',
    example: 'My dad takes us to the park on weekends.',
    unit: 1
  },
  {
    id: 'u1-f10',
    word: 'Son',
    translation: 'Anak Laki-Laki',
    category: 'family',
    example: 'He is the proud son of a school caretaker.',
    unit: 1
  },
  {
    id: 'u1-f11',
    word: 'Daughter',
    translation: 'Anak Perempuan',
    category: 'family',
    example: 'My grandma is very proud of her daughter.',
    unit: 1
  },
  {
    id: 'u1-f12',
    word: 'Grandson',
    translation: 'Cucu Laki-Laki',
    category: 'family',
    example: 'Grandpa spent all afternoon playing football with his grandson.',
    unit: 1
  },
  {
    id: 'u1-f13',
    word: 'Granddaughter',
    translation: 'Cucu Perempuan',
    category: 'family',
    example: 'Her granddaughter drew a beautiful family picture.',
    unit: 1
  },

  // --- UNIT 1.2: SPORTS & HOBBIES ---
  {
    id: 'u1-s1',
    word: 'Basketball',
    translation: 'Bola Basket',
    category: 'sport',
    example: 'Ezra plays basketball every day because it makes him feel good.',
    unit: 1
  },
  {
    id: 'u1-s2',
    word: 'Football',
    translation: 'Sepak Bola',
    category: 'sport',
    example: 'My little brother is usually busy playing football at break time.',
    unit: 1
  },
  {
    id: 'u1-s3',
    word: 'Rugby',
    translation: 'Rugbi',
    category: 'sport',
    example: 'Rugby is a fast and energetic team sport played with an oval ball.',
    unit: 1
  },
  {
    id: 'u1-s4',
    word: 'Long jump',
    translation: 'Lompat Jauh',
    category: 'sport',
    example: 'Ezra Frech broke the record in the long jump at the Paralympic games.',
    unit: 1
  },
  {
    id: 'u1-s5',
    word: 'Skateboarding',
    translation: 'Bermain Papan Luncur',
    category: 'sport',
    example: 'Ezra enjoys skateboarding in his free time.',
    unit: 1
  },
  {
    id: 'u1-s6',
    word: 'Snowboarding',
    translation: 'Berseluncur Salju',
    category: 'sport',
    example: 'Snowboarding down snowy mountains takes balance and practice.',
    unit: 1
  },
  {
    id: 'u1-s7',
    word: 'Karate',
    translation: 'Karate',
    category: 'sport',
    example: 'We learn discipline and martial arts moves in karate class.',
    unit: 1
  },
  {
    id: 'u1-s8',
    word: 'Running',
    translation: 'Berlari / Lari',
    category: 'sport',
    example: 'Running every morning builds great stamina and energy.',
    unit: 1
  },
  {
    id: 'u1-s9',
    word: 'Surfing',
    translation: 'Berselancar',
    category: 'sport',
    example: 'Ollie loves riding the waves at the beach. His favourite sport is surfing.',
    unit: 1
  },
  {
    id: 'u1-s10',
    word: 'Warm up',
    translation: 'Pemanasan',
    category: 'sport',
    example: 'You must warm up your body before doing sports.',
    unit: 1
  },

  // --- UNIT 1.3: SCHOOL JOBS ---
  {
    id: 'u1-j1',
    word: 'Cook',
    translation: 'Koki / Juru Masak',
    category: 'community-helper',
    example: 'Our school cook prepares delicious lunches for everyone.',
    unit: 1
  },
  {
    id: 'u1-j2',
    word: 'Headteacher',
    translation: 'Kepala Sekolah',
    category: 'community-helper',
    example: 'The headteacher leads our school and speaks at morning assembly.',
    unit: 1
  },
  {
    id: 'u1-j3',
    word: 'Class teacher',
    translation: 'Guru Kelas / Wali Kelas',
    category: 'community-helper',
    example: 'Our class teacher teaches us English, science, and math.',
    unit: 1
  },
  {
    id: 'u1-j4',
    word: 'Caretaker',
    translation: 'Penjaga Sekolah / Petugas Kebersihan',
    category: 'community-helper',
    example: 'The caretaker fixes things and keeps our school building clean.',
    unit: 1
  },
  {
    id: 'u1-j5',
    word: 'School Nurse',
    translation: 'Perawat Sekolah',
    category: 'community-helper',
    example: 'The school nurse looks after me if I am ill or hurt.',
    unit: 1
  },
  {
    id: 'u1-j6',
    word: 'Librarian',
    translation: 'Pustakawan',
    category: 'community-helper',
    example: 'If you want to borrow a book, ask the librarian in the library.',
    unit: 1
  },
  {
    id: 'u1-j7',
    word: 'P.E. Teacher',
    translation: 'Guru Olahraga',
    category: 'community-helper',
    example: 'Our P.E. teacher keeps us fit and teaches fun sports games.',
    unit: 1
  },

  // --- UNIT 1.3: ADVERBS OF FREQUENCY ---
  {
    id: 'u1-[#1]',
    word: 'Always',
    translation: 'Selalu (100%)',
    category: 'adverb-frequency',
    example: 'Mr. Aziz is always smiling when he works at school.',
    unit: 1
  },
  {
    id: 'u1-[#2]',
    word: 'Usually',
    translation: 'Biasanya (~80%)',
    category: 'adverb-frequency',
    example: 'I usually eat my lunch in the dining hall with my friends.',
    unit: 1
  },
  {
    id: 'u1-[#3]',
    word: 'Sometimes',
    translation: 'Kadang-kadang (~50%)',
    category: 'adverb-frequency',
    example: 'We sometimes help the caretaker water the school garden plants.',
    unit: 1
  },
  {
    id: 'u1-[#4]',
    word: 'Hardly ever',
    translation: 'Hampir Tidak Pernah (~10%)',
    category: 'adverb-frequency',
    example: 'The school library is hardly ever noisy during study time.',
    unit: 1
  },
  {
    id: 'u1-[#5]',
    word: 'Never',
    translation: 'Tidak Pernah (0%)',
    category: 'adverb-frequency',
    example: 'You must never run inside the school corridors.',
    unit: 1
  },

  // --- UNIT 1.3: SCHOOL PLACES ---
  {
    id: 'u1-p1',
    word: 'Playground',
    translation: 'Lapangan Bermain / Area Bermain',
    category: 'school-places',
    example: 'Students play tag and skip ropes on the playground at break time.',
    unit: 1
  },
  {
    id: 'u1-p2',
    word: 'Library',
    translation: 'Perpustakaan',
    category: 'school-places',
    example: 'We borrow storybooks and comics quietly from the library.',
    unit: 1
  },
  {
    id: 'u1-p3',
    word: 'Sports hall',
    translation: 'Aula Olahraga / Gimnasium',
    category: 'school-places',
    example: 'During rainy days, P.E. class takes place inside the sports hall.',
    unit: 1
  },
  {
    id: 'u1-p4',
    word: 'Classroom',
    translation: 'Ruang Kelas',
    category: 'school-places',
    example: 'Our class teacher decorates our classroom with colourful work posters.',
    unit: 1
  },
  {
    id: 'u1-p5',
    word: 'Dining hall',
    translation: 'Kantin / Ruang Makan',
    category: 'school-places',
    example: 'We eat hot meals prepared by the school cook in the dining hall.',
    unit: 1
  },
  {
    id: 'u1-p6',
    word: 'Music room',
    translation: 'Ruang Musik',
    category: 'school-places',
    example: 'We practise singing and playing instruments in the music room.',
    unit: 1
  },
  {
    id: 'u1-p7',
    word: 'Headteacher\'s office',
    translation: 'Ruang Kepala Sekolah',
    category: 'school-places',
    example: 'Special student awards are presented in the headteacher\'s office.',
    unit: 1
  },
  {
    id: 'u1-p8',
    word: 'Kitchen',
    translation: 'Dapur Sekolah',
    category: 'school-places',
    example: 'The cook prepares healthy meals inside the school kitchen.',
    unit: 1
  },
  {
    id: 'u1-p9',
    word: 'Cleaning cupboard',
    translation: 'Lemari / Ruang Alat Kebersihan',
    category: 'school-places',
    example: 'The caretaker keeps mops, buckets, and tools in the cleaning cupboard.',
    unit: 1
  },
  {
    id: 'u1-p10',
    word: 'First-aid room',
    translation: 'Ruang UKS / Pertolongan Pertama',
    category: 'school-places',
    example: 'If you scrape your knee, go to the first-aid room to see the nurse.',
    unit: 1
  },

  // --- UNIT 1 GRAMMAR PATTERNS ---
  {
    id: 'u1-g1',
    word: 'love / enjoy + -ing',
    translation: 'Suka / Menikmati (pola verb)',
    category: 'grammar-verb',
    example: 'Everyone loves taking part in the Community Sports Day.',
    unit: 1
  },
  {
    id: 'u1-g2',
    word: 'hope / want / learn + to...',
    translation: 'Berharap / Ingin / Belajar untuk...',
    category: 'grammar-verb',
    example: 'My little sister wants to try the sack race.',
    unit: 1
  },
  {
    id: 'u1-g4',
    word: 'both / too / but',
    translation: 'Keduanya / Juga / Tetapi',
    category: 'grammar-verb',
    example: 'We both enjoy going to the library at lunchtime.',
    unit: 1
  }
];

export const INFINITIVE_PAIRS: MatchPair[] = [
  { id: 'ip1', sentence: 'Ask the librarian', verb: 'to borrow', purpose: 'a new storybook' },
  { id: 'ip2', sentence: 'The school caretaker comes', verb: 'to fix', purpose: 'broken things' },
  { id: 'ip3', sentence: 'My little sister wants', verb: 'to try', purpose: 'the sack race' },
  { id: 'ip4', sentence: 'I hope', verb: 'to win', purpose: 'a prize this year' },
  { id: 'ip5', sentence: 'We warm up our bodies', verb: 'to prepare', purpose: 'for the sports game' }
];

export const STORIES = {
  listeningMia: {
    title: 'Part 1: Summative Assessment Audio Track',
    text: `Hi! Let me tell you about my family and our school community.

My grandma lives in a small flat near the park. She's wonderful! My mum taught me how to bake bread, and we love making snacks together.

At school, I really enjoy skateboarding with my friends at break time.

Our school librarian is very helpful. Every Friday, she reads stories to the younger children in the library.

My best friend and I both play football, so we join matches together every weekend.

Also, don't forget our community clean-up day this Saturday! It starts at nine o'clock at the main park gate.`
  },
  communityProfiles: {
    title: 'Special People in Our Community',
    text: `Zara:
"I love our school caretaker, Mr Aziz. He's always smiling, and he fixes anything that's broken! Sometimes I help him water the plants outside the classroom. My little brother is keen on helping too, but he's usually too busy playing football at break time."

Milo:
"My grandma is the most important person in my community. She's both kind and very funny! She taught me how to cook her famous soup, and I hope to learn her secret recipe for cakes one day too. I visit her every weekend."

Priya:
"Our school librarian, Mrs Chen, is wonderful. She helps me choose new books every week, and she's into comics just like me! My best friend prefers adventure stories, but we both enjoy going to the library at lunchtime."`
  },
  communitySportsDay: {
    title: 'Our Community Sports Day',
    text: `Last Saturday, our whole street organised a Community Sports Day. Everyone loves (16) _________ (take) part, even the grown-ups! My little sister wants (17) _______________ (try) the sack race, and she practised for weeks. My dad enjoys (18) _______________ (coach) the children's football team, so he helped organise the games. I hope (19) _______________ (win) a prize this year, but most of all I just like (20) _______________ (spend) time with my neighbours and good memories.`
  }
};

export const MOCK_SAT_QUESTIONS: SATQuestion[] = [
  // --- PART 1: LISTENING (Questions 1 - 5) ---
  {
    id: 1,
    number: 1,
    category: 'listening',
    question: '1. Who taught the girl how to bake bread?',
    options: ['her uncle', 'her grandma', 'her mum'],
    correctAnswer: 'her mum',
    explanation: 'In the audio track, the girl says: "My mum taught me how to bake bread, and we love making snacks together."',
    hint: 'Lesson 1.1 — family vocabulary: Listen for who taught girl to bake bread.'
  },
  {
    id: 2,
    number: 2,
    category: 'listening',
    question: '2. What does the girl enjoy doing?',
    options: ['surfing', 'swimming in the sea', 'skateboarding'],
    correctAnswer: 'skateboarding',
    explanation: 'In the audio track, the girl says: "At school, I really enjoy skateboarding with my friends at break time."',
    hint: 'Lesson 1.2 — verb + -ing: Listen for what the girl enjoys doing.'
  },
  {
    id: 3,
    number: 3,
    category: 'listening',
    question: '3. Who reads stories to the younger children?',
    options: ['the caretaker', 'the librarian', 'the teacher'],
    correctAnswer: 'the librarian',
    explanation: 'In the audio track, the girl says: "Our school librarian is very helpful. Every Friday, she reads stories to the younger children in the library."',
    hint: 'Lesson 1.3 — community helpers: Listen for who reads stories on Fridays.'
  },
  {
    id: 4,
    number: 4,
    category: 'listening',
    question: '4. What do the girl and her best friend both do?',
    options: ['play the guitar', 'play football', 'sing songs'],
    correctAnswer: 'play football',
    explanation: 'In the audio track, the girl says: "My best friend and I both play football, so we join matches together every weekend."',
    hint: 'Grammar 2 — both: Listen for what the girl and her best friend both do.'
  },
  {
    id: 5,
    number: 5,
    category: 'listening',
    question: '5. What time does the clean-up day start?',
    options: ['eight o\'clock', 'nine o\'clock', 'ten o\'clock'],
    correctAnswer: 'nine o\'clock',
    explanation: 'In the audio track, the girl says: "It starts at nine o’clock at the main park gate."',
    hint: 'Lesson 1.4 — community events: Listen for what time the clean-up day starts.'
  },

  // --- PART 2: VOCABULARY UNSCRAMBLE (Questions 6 - 10) ---
  {
    id: 6,
    number: 6,
    category: 'vocabulary',
    question: '6. The person who clears and fixes things in our school is the school _______________. (Letters: a | r | c | r | a | e | k | t | e)',
    options: ['caretaker', 'librarian', 'cook', 'teacher'],
    correctAnswer: 'caretaker',
    explanation: 'Unscrambling "a r c r a e k t e" gives caretaker.',
    hint: 'Part 2 Question 6: Clears and fixes things in school.'
  },
  {
    id: 7,
    number: 7,
    category: 'vocabulary',
    question: '7. If you want to borrow a book, ask the _______________ in the library. (Letters: b | l | r | i | i | a | r | n | a)',
    options: ['librarian', 'caretaker', 'cook', 'teacher'],
    correctAnswer: 'librarian',
    explanation: 'Unscrambling "b l r i i a r n a" gives librarian.',
    hint: 'Part 2 Question 7: Borrow a book in the library.'
  },
  {
    id: 8,
    number: 8,
    category: 'vocabulary',
    question: '8. My aunt\'s son is my _______________. (Letters: o | c | s | i | u | n)',
    options: ['cousin', 'brother', 'uncle', 'grandma'],
    correctAnswer: 'cousin',
    explanation: 'Unscrambling "o c s i u n" gives cousin.',
    hint: 'Part 2 Question 8: Aunt\'s son relation.'
  },
  {
    id: 9,
    number: 9,
    category: 'vocabulary',
    question: '9. My dad\'s mum is my _______________. (Letters: m | a | r | d | n | g | a)',
    options: ['grandma', 'aunt', 'sister', 'mother'],
    correctAnswer: 'grandma',
    explanation: 'Unscrambling "m a r d n g a" gives grandma.',
    hint: 'Part 2 Question 9: Dad\'s mum relation.'
  },
  {
    id: 10,
    number: 10,
    category: 'vocabulary',
    question: '10. Ollie loves riding the waves at the beach. His favourite sport is _______________. (Letters: u | s | n | i | f | r | g)',
    options: ['surfing', 'skateboarding', 'basketball', 'swimming'],
    correctAnswer: 'surfing',
    explanation: 'Unscrambling "u s n i f r g" gives surfing.',
    hint: 'Part 2 Question 10: Riding waves at beach.'
  },

  // --- PART 3: READING (Questions 11 - 15) ---
  {
    id: 11,
    number: 11,
    category: 'reading',
    question: '11. Who talks about a family member?',
    options: ['Zara', 'Milo', 'Priya'],
    correctAnswer: 'Milo',
    explanation: 'Milo talks about his grandma ("My grandma is the most important person in my community").',
    hint: 'Part 3 Question 11: Read Milo\'s paragraph.'
  },
  {
    id: 12,
    number: 12,
    category: 'reading',
    question: '12. Who mentions someone who fixes things?',
    options: ['Zara', 'Milo', 'Priya'],
    correctAnswer: 'Zara',
    explanation: 'Zara mentions Mr Aziz the caretaker who "fixes anything that\'s broken!".',
    hint: 'Part 3 Question 12: Read Zara\'s paragraph.'
  },
  {
    id: 13,
    number: 13,
    category: 'reading',
    question: '13. Who wants to learn a recipe?',
    options: ['Zara', 'Milo', 'Priya'],
    correctAnswer: 'Milo',
    explanation: 'Milo states: "I hope to learn her secret recipe for cakes one day too."',
    hint: 'Part 3 Question 13: Read Milo\'s paragraph.'
  },
  {
    id: 14,
    number: 14,
    category: 'reading',
    question: '14. Who has a friend with different reading tastes?',
    options: ['Zara', 'Milo', 'Priya'],
    correctAnswer: 'Priya',
    explanation: 'Priya mentions: "My best friend prefers adventure stories, but we both enjoy going to the library."',
    hint: 'Part 3 Question 14: Read Priya\'s paragraph.'
  },
  {
    id: 15,
    number: 15,
    category: 'reading',
    question: '15. Who has a younger relative who is often busy playing sports?',
    options: ['Zara', 'Milo', 'Priya'],
    correctAnswer: 'Zara',
    explanation: 'Zara mentions her little brother is usually busy playing football at break time.',
    hint: 'Part 3 Question 15: Read Zara\'s paragraph.'
  },

  // --- PART 4: GRAMMAR (-ing vs to + infinitive) (Questions 16 - 20) ---
  {
    id: 16,
    number: 16,
    category: 'grammar-verbs',
    question: '16. Everyone loves ________ (take) part, even the grown-ups!',
    options: ['taking', 'to take', 'took', 'takes'],
    correctAnswer: 'taking',
    explanation: 'love + -ing form: "loves taking part".',
    hint: 'Part 4 Question 16: love + -ing.'
  },
  {
    id: 17,
    number: 17,
    category: 'grammar-verbs',
    question: '17. My little sister wants ________ (try) karate, and she practised for weeks.',
    options: ['to try', 'trying', 'tried', 'tries'],
    correctAnswer: 'to try',
    explanation: 'want + to + infinitive: "wants to try".',
    hint: 'Part 4 Question 17: want + to + verb.'
  },
  {
    id: 18,
    number: 18,
    category: 'grammar-verbs',
    question: '18. My dad enjoys ________ (coach) the children\'s football team...',
    options: ['coaching', 'to coach', 'coached', 'coaches'],
    correctAnswer: 'coaching',
    explanation: 'enjoy + -ing form: "enjoys coaching".',
    hint: 'Part 4 Question 18: enjoy + -ing.'
  },
  {
    id: 19,
    number: 19,
    category: 'grammar-verbs',
    question: '19. I hope ________ (win) a prize this year...',
    options: ['to win', 'winning', 'won', 'wins'],
    correctAnswer: 'to win',
    explanation: 'hope + to + infinitive: "hope to win".',
    hint: 'Part 4 Question 19: hope + to + verb.'
  },
  {
    id: 20,
    number: 20,
    category: 'grammar-verbs',
    question: '20. ...most of all I just like ________ (spend) time with my neighbours.',
    options: ['spending', 'to spend', 'spent', 'spends'],
    correctAnswer: 'spending',
    explanation: 'like + -ing form: "like spending time".',
    hint: 'Part 4 Question 20: like + -ing.'
  },

  // --- PART 5: WRITING PROMPT (Question 21) ---
  {
    id: 21,
    number: 21,
    category: 'writing',
    question: `PART 5 — Writing Task:
Choose ONE idea below. Write about it. Try to use some words and phrases from this unit:
• both, too, but
• adverbs of frequency (never, hardly ever, sometimes, often, usually, always)
• love/enjoy + -ing
• hope/want/learn + to...`,
    options: [
      'Idea A: A special person in my community (e.g. My Aunt, The Caretaker)',
      'Idea B: A hobby or sport we both enjoy (e.g. Playing Basketball together)'
    ],
    correctAnswer: 'Idea A: A special person in my community (e.g. My Aunt, The Caretaker)',
    explanation: 'Part 5 Writing prompt: Choose ONE idea and write using unit target structures (both, too, but; adverbs of frequency; love/enjoy + -ing; hope/want/learn + to...).',
    hint: 'Part 5: Choose ONE idea and use both/too/but, adverbs of frequency, love/enjoy + -ing, hope/want/learn + to...'
  }
];
