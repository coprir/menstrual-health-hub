// Dada AI knowledge engine — the offline/fallback brain.
// Used directly by the chat UI when the network is down, and by the
// /api/answer route when no ANTHROPIC_API_KEY is configured.
// Scoring: each entry lists weighted keywords; best cumulative score wins.

interface KbEntry {
  keys: string[]; // lowercase keywords/phrases; phrases score double
  reply: string;
}

export const knowledgeBase: KbEntry[] = [
  {
    keys: ["first period", "started my period", "hedhi ya kwanza", "menarche", "first time", "kwanza"],
    reply:
      "A first period is a healthy milestone 🌸 It's usually light and often brownish rather than red — both completely normal. Keep a small kit in your bag (2 pads + spare underwear + a small plastic bag), and expect irregular cycles for up to 2 years while your hormones mature. Our First Period Guide in the Learn section walks through everything step by step. Is there something specific worrying you?",
  },
  {
    keys: ["cramp", "pain", "maumivu", "hurts", "painful", "dysmenorrhea", "stomach ache"],
    reply:
      "For cramps, the best-proven combination is: heat (hot water bottle or warm cloth on your lower belly), gentle movement (walking, stretching), and ibuprofen or paracetamol from a licensed chemist taken as directed with food — ibuprofen works best started at the very first sign of bleeding. 🚩 Red flag: if pain makes you miss school or work every month, that is NOT something you must endure — it can signal endometriosis or fibroids, both treatable. Please see a clinic and say exactly that.",
  },
  {
    keys: ["heavy", "clots", "soaking", "damu nyingi", "bleeding a lot", "too much blood", "flooding"],
    reply:
      "Heavy bleeding means: soaking through a pad every 1–2 hours, clots bigger than a bottle top, or bleeding for more than 8 days. If that describes you, book a clinic visit — it's common, very treatable, and 'it runs in the family' doesn't make it something to ignore. Heavy loss also drains iron, causing tiredness — eat beans, leafy greens (sukuma, managu) and omena, and add lemon or tomatoes to help absorption. ⚠️ Soaking a pad EVERY HOUR for 2+ hours right now = seek care today.",
  },
  {
    keys: ["late", "missed", "miss my period", "no period", "skip", "imepotea", "delayed", "amenorrhea", "not come", "exam", "stress", "disappeared"],
    reply:
      "Missed periods have many innocent causes: stress (exams!), weight changes, heavy exercise, poor nutrition, and breastfeeding. In the first 2 years after a first period, gaps of 2–3 months are normal while hormones mature. If you've had sex, a pharmacy pregnancy test gives a clear answer. No period for 3+ months (with pregnancy ruled out) deserves a check-up — thyroid issues and PCOS are common, treatable causes. 💜",
  },
  {
    keys: ["cup", "kikombe", "menstrual cup"],
    reply:
      "Menstrual cups are safe, last up to 10 years, and work out around KES 10/month over their life — by far the cheapest option long-term, and you can wear one for a full 12-hour school day. Boil it 3–5 minutes before and after each cycle, wash hands before touching it, and give yourself 2–3 cycles to learn insertion — the learning curve is completely normal. Our Products page has a step-by-step guide with folding techniques. 🏆",
  },
  {
    keys: ["pad", "pedi", "tampon", "sanitary towel", "always", "which product", "reusable"],
    reply:
      "Quick product guide: Disposable pads — change every 4–6 hours, choose unscented, wrap and bin (never flush). Reusable pads — rinse cold, wash with soap, dry FULLY in direct sun (sunlight kills germs), save thousands of shillings a year. Tampons — change every 4–8 hours, never longer than 8. Cups — cheapest over time, 12-hour wear. Period underwear — easiest for beginners. Take the 1-minute quiz on our Products page for a personal recommendation with real KES prices. 🧺",
  },
  {
    keys: ["myth", "unclean", "dirty", "cook", "curse", "mwiko", "taboo", "milk", "spoil", "witchcraft"],
    reply:
      "Let's bust it together 💪 Menstruation cannot spoil food, milk, crops or anything else — those beliefs come from times before biology was understood. Period blood is simply the normal lining of the uterus plus healthy blood, not 'dirty blood'. A menstruating person is clean, capable, and can cook, farm, milk cows, pray and do everything as usual. Our 'Myths and Misconceptions' article has respectful ways to discuss this with elders at home.",
  },
  {
    keys: ["pcos", "endometriosis", "endo", "fibroid", "cyst"],
    reply:
      "Two conditions every woman should know: Endometriosis (~1 in 10 women) — severe period pain, pain during sex, heavy bleeding; often dismissed for years as 'normal pain'. PCOS (~1 in 10) — irregular or missing periods, acne, extra facial/body hair, weight that's hard to shift. Both are REAL medical conditions, both are manageable, and neither is your fault. Track your symptoms for 2–3 cycles, bring the record to a clinic, and ask about these conditions BY NAME. If you're dismissed, a second opinion is always okay. 🎗️",
  },
  {
    keys: ["sad", "cry", "mood", "depressed", "anxious", "huzuni", "angry", "irritable", "pms", "emotions"],
    reply:
      "Premenstrual mood changes are biological — falling hormone levels genuinely affect brain chemistry in the days before a period, then it lifts. You are not weak and not 'dramatic'. Tracking helps enormously ('it's day 25, this passes by Friday'). Prioritise sleep and gentle movement that week. If mood symptoms seriously disrupt life every month, ask a clinician about PMDD — a recognised, treatable condition. If you ever have thoughts of self-harm: Kenya Red Cross 1199 (free) or Childline 116. You matter. 💜",
  },
  {
    keys: ["pregnant", "mimba", "sex", "contracept", "fertile", "ovulation", "condom"],
    reply:
      "Key facts: pregnancy is possible around ovulation (~6 fertile days per cycle), and cycle-tracking alone is NOT reliable contraception — especially with irregular cycles. Contraception is free at public facilities, STI testing is confidential, and emergency contraception works within 5 days (sooner is better) from any chemist. Youth-friendly clinics answer questions confidentially and without judgement — find one in our Directory. If anyone is pressuring you: 1195 is free, confidential, 24/7. 🌺",
  },
  {
    keys: ["school", "teacher", "leak", "shule", "class", "embarrassed", "teased", "boys laugh"],
    reply:
      "School survival kit: 2 pads + spare underwear + small bag + a dark wrap or sweater 🎒 If a leak happens — it feels enormous but fades fast. Tie a sweater around your waist and ask the matron; public schools should stock emergency pads under the 2017 free pads law. Teasing is an ignorance problem, not YOUR problem — schools that run our boy-inclusive lessons see it stop. You belong in that classroom, period.",
  },
  {
    keys: ["donate", "volunteer", "help girls", "give", "support girls", "charity"],
    reply:
      "Asante for wanting to help! 🙏 Three ways: donate sealed products at collection points (see the Directory), fund a girl's school-year of dignity (about KES 1,400 covers a full year), or volunteer for community education and moderation. Head to the Get Involved page to start — every shilling is tracked to real impact.",
  },
  {
    keys: ["track", "tracker", "calendar", "cycle length", "when is my next", "predict"],
    reply:
      "Tracking your cycle is powerful: mark day 1 (first day of bleeding) each month and count the days between. Our private tracker does this for you — data stays only on YOUR phone, is never uploaded, and works offline. After 3 tracked cycles you'll know your personal pattern, which makes changes much easier to spot and describe at a clinic. Normal cycles are 21–35 days. 🗓️",
  },
  {
    keys: ["discharge", "smell", "odour", "itch", "infection", "uti", "burning"],
    reply:
      "Normal discharge changes through the cycle — clear and stretchy near ovulation, thicker other times, and mild in smell. See a clinic if you notice: strong fishy odour, grey/green/frothy discharge, thick white clumps with itching, burning when urinating, or sores. These are common infections with quick treatments. Important: never wash INSIDE the vagina with soap, salt or herbs — it self-cleans, and internal washing causes the very infections it tries to prevent. 🧼",
  },
  {
    keys: ["hygiene", "wash", "clean", "usafi", "bath", "shower"],
    reply:
      "Hygiene basics: wash hands before and after changing products; change pads every 4–6 hours; wash the genital area with clean water only, front to back; bathing and hair-washing during periods are completely safe (warm water even eases cramps!). For reusable pads: rinse cold first, wash with soap, dry FULLY in direct sunlight. Store products somewhere clean and dry. 🚿",
  },
];

export function localAnswer(question: string): string {
  const q = question.toLowerCase();
  let best: KbEntry | null = null;
  let bestScore = 0;
  for (const entry of knowledgeBase) {
    let score = 0;
    for (const key of entry.keys) {
      if (q.includes(key)) score += key.includes(" ") ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  if (best) return best.reply;
  return (
    "That's a good question, and I want you to get a reliable answer 💜 Here's where to find it: (1) our Learn library has medically-reviewed articles on cycles, pain, products, myths and conditions; (2) post it anonymously in the Community and a verified nurse will answer; (3) for anything urgent, see Emergency Help or call the free One2One youth line 1190. Could you also try rephrasing with a keyword like 'cramps', 'heavy', 'late period', 'myths' or 'products'?"
  );
}

// Shared safety footer appended to AI answers in the community feed
export const aiDisclaimer =
  "— Dada AI · educational answer, not a diagnosis. A verified nurse reviews AI answers on trending questions. Emergency? See /emergency or call 999/112.";
