export interface Answer {
  author: string;
  role: "nurse" | "moderator" | "community" | "ai";
  body: string;
  votes: number;
}

export interface Question {
  id: number;
  author: string;
  topic: string;
  title: string;
  body: string;
  votes: number;
  answers: Answer[];
  trending?: boolean;
}

export const topics = [
  "First periods",
  "Pain & cramps",
  "Products",
  "Irregular cycles",
  "Myths",
  "School life",
  "Conditions",
  "Mental health",
];

export const questions: Question[] = [
  {
    id: 1,
    author: "ButterflyNaks",
    topic: "First periods",
    title: "I'm 13 and haven't told my mum I started my period. How do I start the conversation?",
    body: "It started two months ago and I've been using tissue and pads from my friend. I feel shy to tell her.",
    votes: 48,
    trending: true,
    answers: [
      {
        author: "Nurse Achieng",
        role: "nurse",
        body: "You've done nothing wrong, and your mum went through this exact moment herself. A simple opener works: 'Mum, my periods started — I need pads.' If words feel hard, write it in a note or ask an aunt/older sister to help you tell her. And well done managing two months on your own — that took courage.",
        votes: 61,
      },
      {
        author: "Zawadi_M",
        role: "community",
        body: "I texted my mum instead of saying it face to face! She replied with a heart and bought me pads that evening. Sometimes writing is easier.",
        votes: 24,
      },
    ],
  },
  {
    id: 2,
    author: "MoonChild254",
    topic: "Pain & cramps",
    title: "Cramps make me miss school 2 days every month. Teachers think I'm pretending.",
    body: "Painkillers help a little but day 1 and 2 are terrible. Is this normal? What do I tell my teachers?",
    votes: 73,
    trending: true,
    answers: [
      {
        author: "Nurse Achieng",
        role: "nurse",
        body: "Pain that makes you miss school every month is NOT something you must simply endure — it's a medical red flag worth investigating (conditions like endometriosis often start exactly this way in teens). Please visit a clinic and say clearly: 'I miss school monthly because of period pain, painkillers barely help.' Meanwhile: start ibuprofen at the very first sign of bleeding (with food), use heat, and ask a parent to speak with your class teacher so it's on record.",
        votes: 89,
      },
    ],
  },
  {
    id: 3,
    author: "Anonymous_Dada",
    topic: "Products",
    title: "Are menstrual cups safe for someone who has never used tampons?",
    body: "An NGO gave out cups at our school but I'm scared to try mine.",
    votes: 35,
    answers: [
      {
        author: "Nurse Achieng",
        role: "nurse",
        body: "Yes — cups are safe for beginners and you don't need tampon experience. Boil it 3–5 minutes first, wash hands, and try on a lighter day at home when relaxed. It genuinely takes 2–3 cycles to get comfortable, so don't judge the first try. Our Products page has a step-by-step guide with folds.",
        votes: 42,
      },
      {
        author: "CupConvert_Kisumu",
        role: "community",
        body: "I got mine through a school programme too. First month was awkward, now I forget I'm even on my period. Stick with it!",
        votes: 19,
      },
    ],
  },
  {
    id: 4,
    author: "Hidden_Flower",
    topic: "Irregular cycles",
    title: "My period disappeared for 3 months. I'm 15 and definitely not pregnant.",
    body: "It started when I was 14, came monthly for a while, then stopped. Should I panic?",
    votes: 29,
    answers: [
      {
        author: "Nurse Achieng",
        role: "nurse",
        body: "Don't panic — in the first two years after your first period, gaps of 2–3 months are common while your hormones mature. Stress (exams!), weight changes and heavy exercise also pause cycles. That said, since it's been 3 full months, a check-up is a good idea just to be thorough — it's usually a quick, reassuring visit.",
        votes: 33,
      },
    ],
  },
  {
    id: 5,
    author: "Mji_Sister",
    topic: "Myths",
    title: "My grandmother says I shouldn't milk cows or cook during my period. Is there any truth?",
    body: "I respect her but it makes me feel dirty.",
    votes: 54,
    trending: true,
    answers: [
      {
        author: "Mod_Wanjiru",
        role: "moderator",
        body: "There is no scientific truth to it — menstruating people cannot spoil milk, food or crops. These beliefs came from times before people understood biology. You can honour your grandmother with love while knowing your body is clean and normal. Some families find it helps to share a leaflet or radio programme on menstrual health — hearing it from a 'neutral' source softens the conversation.",
        votes: 47,
      },
    ],
  },
  {
    id: 6,
    author: "QuietStorm_Eld",
    topic: "Mental health",
    title: "The week before my period I feel like crying at everything. Am I weak?",
    body: "It lifts as soon as my period starts. Every single month.",
    votes: 41,
    answers: [
      {
        author: "Nurse Achieng",
        role: "nurse",
        body: "You are not weak — you're describing textbook premenstrual mood change, driven by real hormone shifts that affect brain chemistry. Tracking helps ('it's day 25, this will pass by Friday'). Prioritise sleep and gentle exercise that week. If it ever becomes severe enough to disrupt school, work or relationships, ask a clinician about PMDD — a recognised, treatable condition.",
        votes: 38,
      },
    ],
  },
  {
    id: 7,
    author: "BraveGirl_Meru",
    topic: "School life",
    title: "I leaked in class and some boys laughed. I don't want to go back.",
    body: "It was the worst day of my life.",
    votes: 67,
    trending: true,
    answers: [
      {
        author: "Mod_Wanjiru",
        role: "moderator",
        body: "I'm so sorry — that moment feels enormous, but it does not define you, and every woman you admire has a version of that story. Practical armour for next term: dark skirt or spare wrap in your bag, period tracking so you're ready, and a trusted friend as your 'check my back' partner. The boys' laughter is ignorance our school programmes exist to fix — many schools now run menstrual education for BOYS too, and it works. You belong in that classroom.",
        votes: 71,
      },
      {
        author: "TeacherJane_Machakos",
        role: "community",
        body: "As a teacher: please tell your class teacher or matron what happened. In my school we addressed it with the whole class (no names) and the teasing stopped completely.",
        votes: 30,
      },
    ],
  },
  {
    id: 8,
    author: "Siri_Yangu",
    topic: "Conditions",
    title: "Heavy periods with big clots — when is it 'too heavy'?",
    body: "I change pads every 2 hours on day 1-2 and pass clots. My mum says she was the same.",
    votes: 25,
    answers: [
      {
        author: "Nurse Achieng",
        role: "nurse",
        body: "Soaking a pad every 1–2 hours, clots bigger than a bottle top, or bleeding beyond 8 days count as heavy menstrual bleeding — worth a clinic visit even if it 'runs in the family' (some causes do!). Heavy loss also drains iron, causing tiredness; eat iron-rich foods and mention fatigue at your visit. It's very treatable.",
        votes: 28,
      },
    ],
  },
];
