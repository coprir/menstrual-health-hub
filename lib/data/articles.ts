export interface Article {
  slug: string;
  emoji: string;
  title: string;
  titleSw: string;
  summary: string;
  summarySw: string;
  category: "basics" | "wellbeing" | "conditions" | "community";
  readMins: number;
  reviewed: string;
  sections: { heading: string; body: string[] }[];
  keyFacts: string[];
  sources: string[];
}

export const articles: Article[] = [
  {
    slug: "cycle-basics",
    emoji: "🌸",
    title: "Menstrual Cycle Basics",
    titleSw: "Misingi ya Mzunguko wa Hedhi",
    summary: "What a period is, the four phases of the cycle, and what is normal.",
    summarySw: "Hedhi ni nini, awamu nne za mzunguko, na kinachokuwa cha kawaida.",
    category: "basics",
    readMins: 6,
    reviewed: "Reviewed by a registered community health nurse, May 2026",
    sections: [
      {
        heading: "What is menstruation?",
        body: [
          "Menstruation (a period) is the monthly shedding of the lining of the uterus. It is a normal, healthy sign that the reproductive system is working. Blood and tissue leave the body through the vagina, usually for 3–7 days.",
          "Most girls in Kenya get their first period between ages 9 and 15. A typical cycle is 21–35 days counted from the first day of one period to the first day of the next — 28 days is an average, not a rule.",
        ],
      },
      {
        heading: "The four phases",
        body: [
          "1) Menstrual phase (days 1–5): the uterine lining sheds. Energy may be lower; iron-rich foods help.",
          "2) Follicular phase (days 1–13): hormones (FSH, oestrogen) help an egg mature. Many people feel more energetic.",
          "3) Ovulation (around day 14 in a 28-day cycle): an egg is released. Some feel a mild one-sided twinge; clear stretchy discharge is common and normal.",
          "4) Luteal phase (days 15–28): progesterone rises. PMS symptoms like bloating, tender breasts or mood changes can appear. If the egg is not fertilised, hormone levels fall and a new period begins.",
        ],
      },
      {
        heading: "What is normal — and what is not",
        body: [
          "Normal: cycles 21–35 days, bleeding 3–7 days, mild-to-moderate cramps, small clots, mood changes before a period.",
          "See a health worker if: bleeding soaks a pad every 1–2 hours, periods last longer than 8 days, cycles are shorter than 21 days or longer than 45, pain stops you from school or work, or you have not had a first period by age 16.",
        ],
      },
    ],
    keyFacts: [
      "A period is healthy and normal — never something to be ashamed of.",
      "Cycles between 21 and 35 days are normal.",
      "Teens often have irregular cycles for the first 2 years — this usually settles.",
    ],
    sources: ["WHO adolescent health guidance", "Kenya Ministry of Health MHM Policy 2019–2030", "FIGO menstrual cycle standards"],
  },
  {
    slug: "pms-and-cramps",
    emoji: "🤕",
    title: "PMS and Cramps",
    titleSw: "PMS na Maumivu ya Tumbo",
    summary: "Why cramps happen and safe ways to manage them at home and school.",
    summarySw: "Kwa nini maumivu hutokea na njia salama za kuyapunguza nyumbani na shuleni.",
    category: "basics",
    readMins: 5,
    reviewed: "Reviewed by a registered community health nurse, May 2026",
    sections: [
      {
        heading: "Why cramps happen",
        body: [
          "During a period the uterus contracts to shed its lining, guided by chemicals called prostaglandins. Higher prostaglandin levels mean stronger cramps. Pain is usually in the lower belly, back or thighs and is strongest on the first 1–2 days.",
        ],
      },
      {
        heading: "Safe relief that works",
        body: [
          "Heat: a hot water bottle, warm cloth or warm bath relaxes the muscle. This is one of the best-proven remedies and costs almost nothing.",
          "Movement: gentle walking, stretching or light exercise increases blood flow and releases natural pain-relieving endorphins.",
          "Medicine: ibuprofen or paracetamol from a licensed chemist, taken as directed on the package, is safe for most people. Ibuprofen works best when started early. If you have asthma, ulcers or kidney problems, ask a pharmacist first.",
          "Hydration and food: drink water, reduce very salty foods, and eat fruits, vegetables and iron-rich foods like beans, ndengu and leafy greens.",
        ],
      },
      {
        heading: "PMS — premenstrual syndrome",
        body: [
          "In the week before a period, falling hormone levels can cause bloating, tiredness, tender breasts, food cravings, and feeling irritable or tearful. This is real, common and temporary. Sleep, gentle exercise and reducing caffeine help many people.",
          "If mood symptoms are severe enough to disrupt life every month, talk to a health worker — severe PMS (PMDD) is treatable.",
        ],
      },
    ],
    keyFacts: [
      "Cramps are caused by real chemicals (prostaglandins), not weakness.",
      "Heat + gentle movement + early pain relief is an evidence-backed combination.",
      "Pain that stops school or work every month deserves medical attention.",
    ],
    sources: ["WHO", "Royal College of Obstetricians & Gynaecologists patient guidance"],
  },
  {
    slug: "irregular-periods",
    emoji: "📅",
    title: "Irregular Periods",
    titleSw: "Hedhi Isiyo ya Kawaida",
    summary: "When irregular cycles are normal, common causes, and when to get checked.",
    summarySw: "Wakati mzunguko usio wa kawaida ni jambo la kawaida, sababu, na wakati wa kupimwa.",
    category: "basics",
    readMins: 5,
    reviewed: "Reviewed by a registered community health nurse, May 2026",
    sections: [
      {
        heading: "Irregular is often normal",
        body: [
          "In the first 1–2 years after a first period, cycles are often irregular because the hormone system is still maturing. Skipped months, short cycles and long cycles are common for teenagers and usually settle on their own.",
        ],
      },
      {
        heading: "Common causes at any age",
        body: [
          "Stress (including exam periods), significant weight loss or gain, heavy exercise, poor nutrition, breastfeeding, some contraceptives, thyroid problems, and conditions like PCOS can all change cycle timing.",
          "A missed period can also mean pregnancy if you have had sex — a pharmacy pregnancy test or a visit to a youth-friendly clinic gives a clear answer.",
        ],
      },
      {
        heading: "When to see a health worker",
        body: [
          "No period by age 16. Periods that stop for more than 3 months (and pregnancy is ruled out). Cycles consistently shorter than 21 days or longer than 45. Bleeding between periods or after sex. These deserve a check-up — most causes are treatable.",
        ],
      },
    ],
    keyFacts: [
      "Teen cycles can take 2 years to become regular.",
      "Stress, nutrition and exercise all influence the cycle.",
      "Three months without a period warrants a clinic visit.",
    ],
    sources: ["WHO adolescent health", "ACOG committee opinion: menstruation as a vital sign"],
  },
  {
    slug: "period-tracking",
    emoji: "🗓️",
    title: "Period Tracking",
    titleSw: "Kufuatilia Hedhi",
    summary: "How to track your cycle with an app, a notebook, or SMS — and why it helps.",
    summarySw: "Jinsi ya kufuatilia mzunguko wako kwa programu, daftari, au SMS — na kwa nini inasaidia.",
    category: "basics",
    readMins: 4,
    reviewed: "Reviewed by a registered community health nurse, May 2026",
    sections: [
      {
        heading: "Why track?",
        body: [
          "Tracking helps you predict your next period so you can carry products and avoid surprises at school; notice patterns in pain or mood; and give a doctor accurate information if something changes. Your cycle is a vital sign — like a pulse.",
        ],
      },
      {
        heading: "Three ways to track",
        body: [
          "Notebook or calendar: mark day 1 (first day of bleeding) each month and count the days between. Free and private.",
          "This site's tracker: use our secure tracker — data stays on your own phone, is never uploaded, and works offline.",
          "SMS: if you don't have a smartphone, our demo SMS reminder concept shows how a simple text on your expected date can help. Only you see it.",
        ],
      },
      {
        heading: "What to note each cycle",
        body: [
          "Start and end dates, flow (light/medium/heavy), pain level, and anything unusual. After 3 months you will know your own normal — that makes changes much easier to spot.",
        ],
      },
    ],
    keyFacts: [
      "Day 1 of your cycle = first day of bleeding.",
      "Your data belongs to you — our tracker stores it only on your device.",
      "Three tracked cycles reveal your personal pattern.",
    ],
    sources: ["ACOG", "Kenya MoH adolescent health guidelines"],
  },
  {
    slug: "hygiene-sanitation",
    emoji: "🧼",
    title: "Hygiene and Sanitation",
    titleSw: "Usafi wa Hedhi",
    summary: "Safe product use, washing, and managing periods with limited water or privacy.",
    summarySw: "Matumizi salama ya bidhaa, kuosha, na kudhibiti hedhi ukiwa na maji au faragha kidogo.",
    category: "basics",
    readMins: 5,
    reviewed: "Reviewed by a registered community health nurse, May 2026",
    sections: [
      {
        heading: "The essentials",
        body: [
          "Change pads every 4–6 hours (more often on heavy days), tampons every 4–8 hours, and empty a menstrual cup every 8–12 hours. Wash hands with soap before and after changing any product.",
          "Wash the genital area with clean water only — from front to back. Avoid soaps, salt, or herbs inside the vagina; the vagina cleans itself, and washing inside causes infections rather than preventing them.",
        ],
      },
      {
        heading: "Reusable products",
        body: [
          "Reusable pads: rinse in cold water first, wash with soap, and dry fully in the sun — sunlight helps kill germs. Store dry in a clean bag.",
          "Menstrual cups: rinse between uses; boil in clean water for 3–5 minutes before and after each cycle.",
        ],
      },
      {
        heading: "With limited water or privacy",
        body: [
          "Keep a small kit: a bottle of clean water, soap, a plastic bag for used items, and spare underwear. Never dispose of pads in a pit latrine used for water collection or in open spaces — wrap and use a bin or burn where waste burning is practiced safely.",
          "Schools: Kenya's Basic Education Act (2017 amendment) commits to sanitary towels plus a safe place for disposal in public schools — girls can ask a matron or teacher about the school's supply.",
        ],
      },
    ],
    keyFacts: [
      "Never wash inside the vagina — it self-cleans.",
      "Sun-drying reusable pads is a real hygiene step, not a superstition.",
      "Change pads every 4–6 hours to prevent infection and odour.",
    ],
    sources: ["UNICEF/WHO MHM in schools guidance", "Kenya MoH MHM Policy 2019–2030"],
  },
  {
    slug: "nutrition",
    emoji: "🥬",
    title: "Nutrition During Menstruation",
    titleSw: "Lishe Wakati wa Hedhi",
    summary: "Foods that fight fatigue, cramps and iron loss — using everyday Kenyan foods.",
    summarySw: "Vyakula vinavyopunguza uchovu na maumivu — kwa kutumia vyakula vya kila siku vya Kenya.",
    category: "wellbeing",
    readMins: 4,
    reviewed: "Reviewed by a registered community health nurse, May 2026",
    sections: [
      {
        heading: "Replace lost iron",
        body: [
          "Monthly bleeding loses iron, and low iron causes tiredness, dizziness and poor concentration in class. Affordable iron-rich Kenyan foods: beans, ndengu (green grams), lentils, sukuma wiki, managu and other leafy greens, liver, small fish (omena), and eggs.",
          "Vitamin C helps the body absorb plant iron — add tomatoes, oranges, mangoes or lemon to iron-rich meals. Tea and coffee taken with meals block iron absorption; drink them between meals instead.",
        ],
      },
      {
        heading: "Ease cramps and bloating",
        body: [
          "Drink plenty of water — it reduces bloating rather than causing it. Bananas and avocados (potassium and magnesium) may ease muscle cramps. Reduce very salty snacks and excess sugar, which worsen bloating and energy crashes.",
        ],
      },
    ],
    keyFacts: [
      "Beans + a squeeze of lemon = better iron absorption for a few shillings.",
      "Tea with meals blocks iron — time it between meals.",
      "Water reduces bloating; dehydration worsens it.",
    ],
    sources: ["WHO nutrition guidance", "Kenya MoH nutrition guidelines"],
  },
  {
    slug: "mental-health-hormones",
    emoji: "🧠",
    title: "Mental Health and Hormones",
    titleSw: "Afya ya Akili na Homoni",
    summary: "How the cycle affects mood, and when feelings need more than patience.",
    summarySw: "Jinsi mzunguko unavyoathiri hisia, na wakati hisia zinahitaji msaada zaidi.",
    category: "wellbeing",
    readMins: 5,
    reviewed: "Reviewed by a registered community health nurse, May 2026",
    sections: [
      {
        heading: "Hormones and mood are connected",
        body: [
          "Oestrogen and progesterone influence brain chemicals that regulate mood. Many people feel confident mid-cycle and lower, more irritable or anxious in the days before a period. This is biology, not weakness or 'bad character'.",
        ],
      },
      {
        heading: "What helps",
        body: [
          "Sleep 8+ hours, move your body, talk to someone you trust, and track your cycle so low days don't take you by surprise. Knowing 'this is day 26, this feeling will pass' is genuinely powerful.",
        ],
      },
      {
        heading: "When to seek help",
        body: [
          "If sadness, anxiety or anger before periods regularly disrupts school, work or relationships, it could be PMDD (premenstrual dysphoric disorder) — a real, treatable condition. Talk to a health worker.",
          "If you ever have thoughts of harming yourself, contact Kenya Red Cross toll-free counselling on 1199, or Befrienders Kenya +254 722 178 177. You matter, and help works.",
        ],
      },
    ],
    keyFacts: [
      "Premenstrual mood changes are biological and common.",
      "PMDD is a medical condition, not a character flaw — and it is treatable.",
      "Free counselling exists in Kenya: 1199 (Red Cross), Childline 116.",
    ],
    sources: ["WHO mental health", "IAPMD PMDD guidance"],
  },
  {
    slug: "myths-misconceptions",
    emoji: "💬",
    title: "Myths and Misconceptions",
    titleSw: "Imani Potofu Kuhusu Hedhi",
    summary: "Common myths in our communities — and the respectful truth.",
    summarySw: "Imani potofu za kawaida katika jamii zetu — na ukweli wenye heshima.",
    category: "community",
    readMins: 6,
    reviewed: "Reviewed by a registered community health nurse, May 2026",
    sections: [
      {
        heading: "Myth vs truth",
        body: [
          "Myth: 'A girl on her period is unclean and shouldn't cook, farm, or touch food.' Truth: Menstruation is a normal body process. Food, crops and animals are completely unaffected by a menstruating person.",
          "Myth: 'Periods mean a girl is now ready for marriage.' Truth: A first period means the body is maturing — it says nothing about readiness for marriage or sex. Kenyan law protects all children under 18.",
          "Myth: 'You shouldn't bathe or wash your hair during your period.' Truth: Bathing is safe, healthy and recommended. Warm water actually eases cramps.",
          "Myth: 'Pads/tampons/cups take away virginity.' Truth: Virginity is not a physical object a product can remove. Tampons and cups may stretch the hymen slightly, which also happens through sport and daily life — it has no moral meaning.",
          "Myth: 'Talking about periods encourages promiscuity.' Truth: Research worldwide shows the opposite — educated girls make safer, later, more informed choices.",
          "Myth: 'Period blood is dirty blood the body rejects.' Truth: It is the normal lining of the uterus plus healthy blood — the same blood in the rest of the body.",
        ],
      },
      {
        heading: "Why this matters in Kenya",
        body: [
          "Stigma keeps girls out of class, silences questions, and pushes some into risky ways of obtaining products. Every myth we retire together keeps more girls in school and more women confident in their own bodies.",
        ],
      },
    ],
    keyFacts: [
      "No food, crop or person is harmed by a menstruating person.",
      "A first period is not readiness for marriage. The law protects under-18s.",
      "Open talk about periods keeps girls in school.",
    ],
    sources: ["UNESCO puberty education", "Kenya MoH MHM Policy", "UNFPA"],
  },
  {
    slug: "reproductive-health",
    emoji: "🌺",
    title: "Reproductive Health Awareness",
    titleSw: "Uelewa wa Afya ya Uzazi",
    summary: "The cycle's role in fertility, and age-appropriate reproductive health basics.",
    summarySw: "Nafasi ya mzunguko katika uzazi, na misingi ya afya ya uzazi.",
    category: "wellbeing",
    readMins: 5,
    reviewed: "Reviewed by a registered community health nurse, May 2026",
    sections: [
      {
        heading: "The cycle and fertility",
        body: [
          "Ovulation — the release of an egg roughly mid-cycle — is when pregnancy is possible. Sperm can survive up to 5 days, so the 'fertile window' is about 6 days per cycle. Cycle tracking alone is NOT a reliable way to prevent pregnancy, especially with irregular cycles.",
        ],
      },
      {
        heading: "Youth-friendly services",
        body: [
          "Kenya's public health system offers youth-friendly centres where young people can ask about periods, contraception, and STIs confidentially and without judgement. Our Support Directory lists examples by county.",
          "Anyone who is sexually active should know: contraception options are free at public facilities; STI testing is confidential; and emergency contraception is available at chemists within 5 days (sooner is better).",
        ],
      },
      {
        heading: "Consent and safety",
        body: [
          "Your body belongs to you. No one — including a partner, relative or teacher — has a right to touch you without consent. If anyone pressures or harms you, the national GBV hotline 1195 is free and confidential, and Childline 116 supports anyone under 18.",
        ],
      },
    ],
    keyFacts: [
      "The fertile window is ~6 days per cycle; tracking alone is not reliable contraception.",
      "Youth-friendly clinics answer questions confidentially.",
      "GBV hotline 1195 and Childline 116 are free from any network.",
    ],
    sources: ["WHO adolescent sexual & reproductive health", "Kenya MoH"],
  },
  {
    slug: "pain-red-flags",
    emoji: "🚩",
    title: "Menstrual Pain Red Flags",
    titleSw: "Dalili Hatari za Maumivu ya Hedhi",
    summary: "How to tell normal cramps from pain that needs a doctor.",
    summarySw: "Jinsi ya kutofautisha maumivu ya kawaida na yale yanayohitaji daktari.",
    category: "conditions",
    readMins: 4,
    reviewed: "Reviewed by a registered community health nurse, May 2026",
    sections: [
      {
        heading: "Normal cramps",
        body: [
          "Mild-to-moderate lower belly or back pain, worst on days 1–2, that improves with heat or over-the-counter pain relief and does not stop you from your daily life.",
        ],
      },
      {
        heading: "Red flags — see a health worker",
        body: [
          "Pain so severe you miss school or work every month, or that painkillers barely touch.",
          "Pain that started getting worse year after year.",
          "Pain during or after sex, or pain when passing urine or stool during periods.",
          "Bleeding through a pad or tampon every 1–2 hours, clots larger than a bottle top, or periods over 8 days.",
          "Fever with pelvic pain, fainting, or severe pain with a positive pregnancy test — these need urgent care the same day.",
        ],
      },
      {
        heading: "Say it clearly at the clinic",
        body: [
          "Use direct language: 'My period pain makes me miss school 2 days a month. Painkillers don't help. I want it investigated.' Period pain that destroys your month is not something to 'just bear' — it can signal endometriosis, fibroids or infection, all of which have treatments.",
        ],
      },
    ],
    keyFacts: [
      "Missing school or work monthly from pain is a red flag, not normal.",
      "Soaking a pad every 1–2 hours is heavy bleeding — get checked.",
      "Severe pelvic pain + fever or fainting = urgent care today.",
    ],
    sources: ["RCOG", "WHO", "ACOG heavy menstrual bleeding guidance"],
  },
  {
    slug: "endo-pcos",
    emoji: "🎗️",
    title: "Endometriosis and PCOS Awareness",
    titleSw: "Uelewa wa Endometriosis na PCOS",
    summary: "Two common, under-diagnosed conditions every Kenyan woman should know.",
    summarySw: "Hali mbili za kawaida zisizogunduliwa mapema ambazo kila mwanamke anafaa kuzijua.",
    category: "conditions",
    readMins: 6,
    reviewed: "Reviewed by a registered community health nurse, May 2026",
    sections: [
      {
        heading: "Endometriosis",
        body: [
          "Tissue similar to the uterus lining grows outside the uterus, causing severe period pain, pain during sex, heavy bleeding, fatigue and sometimes fertility difficulty. It affects roughly 1 in 10 women worldwide, and diagnosis is often delayed for years because pain is dismissed as 'normal'.",
          "If severe pain has a pattern with your periods, ask a gynaecologist directly about endometriosis. Treatments range from hormonal options to surgery, and earlier care preserves quality of life.",
        ],
      },
      {
        heading: "PCOS — polycystic ovary syndrome",
        body: [
          "A hormonal condition affecting up to 1 in 10 women. Signs: irregular or missed periods, acne, extra facial/body hair, weight gain that is hard to shift, and sometimes difficulty conceiving. It also raises long-term diabetes risk.",
          "PCOS is diagnosed with a history, exam and simple tests. Management — healthy diet, activity, and medicines where needed — dramatically improves symptoms and long-term health.",
        ],
      },
      {
        heading: "Advocating for yourself",
        body: [
          "Track symptoms for 2–3 cycles and bring the record. If a clinician dismisses severe symptoms, it is okay to seek a second opinion. Support communities for endo and PCOS exist in Kenya — you are not alone and it is not in your head.",
        ],
      },
    ],
    keyFacts: [
      "Endometriosis affects ~1 in 10 women; average diagnosis delay is years.",
      "Irregular periods + acne + excess hair growth are classic PCOS signs.",
      "Both conditions are manageable — the first step is being taken seriously.",
    ],
    sources: ["WHO endometriosis fact sheet", "International PCOS guideline 2023"],
  },
  {
    slug: "first-period-guide",
    emoji: "🌟",
    title: "First Period Guide for Teenagers",
    titleSw: "Mwongozo wa Hedhi ya Kwanza kwa Vijana",
    summary: "Everything a girl needs to feel calm and prepared for her first period.",
    summarySw: "Kila kitu msichana anahitaji ili kujiandaa kwa hedhi yake ya kwanza kwa utulivu.",
    category: "basics",
    readMins: 6,
    reviewed: "Reviewed by a registered community health nurse, May 2026",
    sections: [
      {
        heading: "Before it comes",
        body: [
          "Signs it may be near: breast development started 1.5–3 years ago, white discharge in underwear for some months, a growth spurt. Most first periods arrive between 9 and 15 years.",
          "Prepare a small kit for your school bag: 2 pads, spare underwear, a small plastic bag, and tissue. Knowing it's there removes most of the fear.",
        ],
      },
      {
        heading: "When it happens",
        body: [
          "Stay calm — a first period is usually light, often brownish rather than red (both are normal). Fold tissue into your underwear if you have no pad, then get one from a friend, teacher, school matron or chemist.",
          "Tell an adult you trust. In Kenyan public schools you can ask the school matron or a female teacher — the government's school programme means many schools keep emergency pads.",
        ],
      },
      {
        heading: "The first years",
        body: [
          "Early cycles are often irregular — a gap of 2–3 months is common at first. Use our tracker or a notebook to learn your pattern. Cramps can be eased with heat and, if needed, paracetamol or ibuprofen from a chemist.",
          "Your period is not a burden or a shame — it is a healthy milestone that half the world shares. Any question you have, ask it anonymously on our community page.",
        ],
      },
    ],
    keyFacts: [
      "A small kit in the school bag removes most first-period fear.",
      "First periods are often light and brownish — normal.",
      "Irregular early cycles are expected for up to 2 years.",
    ],
    sources: ["UNESCO puberty education booklet", "Kenya MoH school health policy"],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
