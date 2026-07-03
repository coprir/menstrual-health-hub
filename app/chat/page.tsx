"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface Msg {
  from: "bot" | "user";
  text: string;
}

// Demo rule-based knowledge base. In production this is backed by an LLM with
// medical guardrails and human escalation — the tone and safety rules stay the same.
const kb: { keys: string[]; reply: string }[] = [
  {
    keys: ["first period", "started my period", "hedhi ya kwanza", "menarche"],
    reply: "A first period is a healthy milestone 🌸 It's usually light and often brownish — both normal. Keep 2 pads + spare underwear in your bag, and expect irregular cycles for up to 2 years at first. Read our full First Period Guide in the Learn section. Anything specific worrying you?",
  },
  {
    keys: ["cramp", "pain", "maumivu", "hurts"],
    reply: "For cramps: heat (hot water bottle/warm cloth) + gentle movement + ibuprofen or paracetamol from a chemist (taken as directed, with food) is the best-proven combo. 🚩 BUT if pain makes you miss school or work every month, that's a red flag worth a clinic visit — it could be endometriosis, which is treatable. Want me to explain the red flags?",
  },
  {
    keys: ["heavy", "clots", "soaking", "damu nyingi"],
    reply: "Heavy bleeding = soaking a pad every 1–2 hours, clots bigger than a bottle top, or bleeding over 8 days. If that's you, please book a clinic visit — it's common and very treatable, and heavy loss drains your iron (eat beans, greens, omena). If you're soaking a pad EVERY HOUR for 2+ hours right now, seek care today. 🏥",
  },
  {
    keys: ["late", "missed", "no period", "skipped", "imepotea"],
    reply: "Missed periods are often caused by stress, exams, weight change, heavy exercise or breastfeeding — and in the first 2 years after your first period, gaps are normal. If you've had sex, a pregnancy test gives a clear answer. No period for 3+ months (not pregnant) → book a check-up. 💜",
  },
  {
    keys: ["cup", "kikombe"],
    reply: "Menstrual cups are safe, last up to 10 years, and cost ~KES 10/month over their life — the cheapest option long-term. Boil 3–5 min before/after each cycle, and give yourself 2–3 cycles to learn insertion (totally normal!). Our Products page has a step-by-step guide with folds. 🏆",
  },
  {
    keys: ["pad", "pedi", "tampon"],
    reply: "Pads: change every 4–6 hours, choose unscented, wrap and bin (never flush). Tampons: change every 4–8 hours, never longer than 8. Reusable pads: rinse cold, wash with soap, dry FULLY in the sun. Compare all options with real KES prices on our Products page. 🧺",
  },
  {
    keys: ["myth", "unclean", "dirty", "cook", "curse", "mwiko"],
    reply: "Let's bust it 💪 Menstruation cannot spoil food, milk, crops or anything else — those beliefs predate modern biology. Period blood is the normal uterine lining, not 'dirty blood'. A menstruating person is clean, capable and can do everything as usual. See 'Myths and Misconceptions' in our Learn library for respectful ways to discuss this at home.",
  },
  {
    keys: ["pcos", "endometriosis", "endo"],
    reply: "Endometriosis (~1 in 10 women): severe period pain, pain with sex, heavy bleeding. PCOS (~1 in 10): irregular periods, acne, extra hair growth. Both are REAL medical conditions, both are manageable, and neither is your fault. Track symptoms for 2–3 cycles, then ask a clinician directly about them. Our Learn library has a full article. 🎗️",
  },
  {
    keys: ["sad", "cry", "mood", "depressed", "anxious", "huzuni"],
    reply: "Premenstrual mood changes are biological — hormones genuinely affect brain chemistry, and it lifts when your period starts. Track it so it doesn't ambush you. If it seriously disrupts life monthly, ask about PMDD (treatable!). And if you ever have thoughts of self-harm: Kenya Red Cross 1199 (free) or Childline 116 — you matter. 💜",
  },
  {
    keys: ["pregnant", "mimba", "sex", "contracept"],
    reply: "Quick facts: pregnancy is possible around ovulation (~6 fertile days/cycle), cycle-tracking alone is NOT reliable contraception, and emergency contraception works within 5 days (sooner = better) from any chemist. Youth-friendly clinics answer questions confidentially and free — find one in our Directory. For pressure or abuse: 1195 (free, 24/7). 🌺",
  },
  {
    keys: ["school", "teacher", "leak", "shule"],
    reply: "School survival kit: 2 pads + spare underwear + small bag + dark wrap 🎒 If a leak happens, it feels huge but fades fast — tie a sweater around your waist and ask the matron for help (public schools should stock emergency pads under the 2017 law). Teasing is an education problem, not YOUR problem — our Schools portal has boy-inclusive lessons that actually stop it.",
  },
  {
    keys: ["donate", "volunteer", "help girls"],
    reply: "Asante for wanting to help! 🙏 You can donate sealed products at collection points (see Directory), fund a girl's full school-year of products (about KES 1,200–3,600), or volunteer for community education. Head to Get Involved to start.",
  },
];

const fallback =
  "That's a good question 💜 I'm a demo education guide, so for this one I'd point you to: (1) our Learn library for medically-reviewed articles, (2) the anonymous Community where a verified nurse can answer, or (3) a youth-friendly clinic from our Directory. For anything urgent, see Emergency Help. What else can I explain?";

const chips = ["My cramps are bad", "First period help", "Is my period too heavy?", "Menstrual cup tips", "Bust a myth for me", "I feel low before my period"];

export default function ChatPage() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Habari! 👋 I'm Dada AI, your menstrual health education guide — private, judgement-free, and available in English na Kiswahili kidogo. Ask me anything about periods, products, pain or myths. Nothing you ask is stored or shared. 🌸" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, typing]);

  const send = (text: string) => {
    const q = text.trim();
    if (!q) return;
    setMsgs((m) => [...m, { from: "user", text: q }]);
    setInput("");
    setTyping(true);
    const lower = q.toLowerCase();
    const hit = kb.find((e) => e.keys.some((k) => lower.includes(k)));
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text: hit ? hit.reply : fallback }]);
    }, 700);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-plum-950 dark:text-cream-50">🤖 Dada AI — Education Chatbot</h1>
      <p className="mt-2 text-sm text-plum-700 dark:text-plum-300">
        Educational answers only — for diagnosis or emergencies, see <Link href="/emergency" className="font-bold text-coral-600">Emergency Help</Link>. This demo runs fully offline; the production version adds AI translation for Kenyan languages.
      </p>

      <div className="mt-6 flex h-[520px] flex-col rounded-[2rem] bg-white shadow-xl dark:bg-plum-950/60">
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-3xl px-5 py-3 text-sm leading-relaxed ${
                m.from === "user"
                  ? "rounded-br-lg bg-gradient-to-r from-plum-600 to-plum-700 text-white"
                  : "rounded-bl-lg bg-cream-100 text-plum-900 dark:bg-plum-900/60 dark:text-plum-100"
              }`}>
                {m.from === "bot" && <span className="mb-1 block text-xs font-extrabold text-coral-600">Dada AI 🌸</span>}
                {m.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="rounded-3xl rounded-bl-lg bg-cream-100 px-5 py-3 text-sm dark:bg-plum-900/60">
                <span className="pulse-soft">Dada AI is typing…</span>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="border-t border-plum-100 p-4 dark:border-plum-900">
          <div className="mb-3 flex flex-wrap gap-2">
            {chips.map((c) => (
              <button key={c} onClick={() => send(c)} className="rounded-full bg-plum-50 px-3.5 py-1.5 text-xs font-bold text-plum-700 transition hover:bg-plum-100 dark:bg-plum-900/50 dark:text-plum-300">
                {c}
              </button>
            ))}
          </div>
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); send(input); }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about periods, pain, products, myths…"
              className="flex-1 rounded-2xl border border-plum-200 px-4 py-3 text-sm dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50"
              aria-label="Message Dada AI"
            />
            <button type="submit" className="rounded-2xl bg-gradient-to-r from-coral-500 to-coral-600 px-6 font-bold text-white transition hover:scale-[1.03]">
              ➤
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
