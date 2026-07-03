"use client";

import { useMemo, useState } from "react";
import { questions as seed, topics, type Question } from "@/lib/data/community";
import { useApp } from "@/lib/app-context";

const roleBadge = {
  nurse: { label: "Verified Nurse", cls: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300", icon: "🩺" },
  moderator: { label: "Moderator", cls: "bg-plum-100 text-plum-800 dark:bg-plum-900/60 dark:text-plum-300", icon: "🛡️" },
  community: { label: "Community", cls: "bg-cream-200 text-plum-800 dark:bg-plum-900/40 dark:text-plum-300", icon: "💬" },
  ai: { label: "Dada AI · pending nurse review", cls: "bg-gradient-to-r from-coral-100 to-plum-100 text-plum-800 dark:from-coral-900/40 dark:to-plum-900/40 dark:text-plum-200", icon: "🤖" },
};

const anonNames = ["Jasiri_", "Amani_", "Zuri_", "Nia_", "Imara_", "Tumaini_"];

export default function CommunityPage() {
  const { t } = useApp();
  const [items, setItems] = useState<Question[]>(seed);
  const [topic, setTopic] = useState("All");
  const [voted, setVoted] = useState<Set<number>>(new Set());
  const [showAsk, setShowAsk] = useState(false);
  const [askTitle, setAskTitle] = useState("");
  const [askBody, setAskBody] = useState("");
  const [askTopic, setAskTopic] = useState(topics[0]);
  const [notice, setNotice] = useState("");
  const [reported, setReported] = useState<Set<number>>(new Set());
  const [answering, setAnswering] = useState<number | null>(null);

  const filtered = useMemo(
    () => (topic === "All" ? items : items.filter((q) => q.topic === topic)),
    [items, topic]
  );

  const upvote = (id: number) => {
    if (voted.has(id)) return;
    setVoted(new Set(voted).add(id));
    setItems(items.map((q) => (q.id === id ? { ...q, votes: q.votes + 1 } : q)));
  };

  const submit = async () => {
    if (!askTitle.trim()) return;
    // AI moderation gate: block obvious bullying/harmful words client-side first
    const blocked = ["stupid", "ugly", "hate you", "kill"];
    if (blocked.some((w) => (askTitle + askBody).toLowerCase().includes(w))) {
      setNotice("⚠️ Our AI moderator flagged this post as potentially harmful. Please rephrase kindly — this is a safe space.");
      return;
    }
    const name = anonNames[Math.floor(Math.random() * anonNames.length)] + Math.floor(100 + Math.random() * 900);
    const id = Date.now();
    const title = askTitle.trim();
    const body = askBody.trim();
    setItems((prev) => [{ id, author: name, topic: askTopic, title, body, votes: 0, answers: [] }, ...prev]);
    setAskTitle(""); setAskBody(""); setShowAsk(false);
    setAnswering(id);
    setNotice(`✅ Posted anonymously as ${name}. Dada AI is answering now — a verified nurse reviews AI answers within 24h.`);
    try {
      const res = await fetch("/api/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: body ? `${title}\n${body}` : title, topic: askTopic }),
      });
      const data = await res.json();
      if (data.answer) {
        setItems((prev) =>
          prev.map((q) =>
            q.id === id
              ? { ...q, answers: [{ author: "Dada AI", role: "ai" as const, body: data.answer, votes: 0 }] }
              : q
          )
        );
      }
    } catch {
      setItems((prev) =>
        prev.map((q) =>
          q.id === id
            ? { ...q, answers: [{ author: "Dada AI", role: "ai" as const, body: "I couldn't reach the answer service just now — please check your connection and ask again, or browse the Learn library while you wait. A nurse will still see your question.", votes: 0 }] }
            : q
        )
      );
    } finally {
      setAnswering(null);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="rise text-3xl font-extrabold text-plum-950 dark:text-cream-50 sm:text-4xl">💬 Anonymous Q&A Community</h1>
      <p className="rise rise-1 mt-3 max-w-2xl text-plum-700 dark:text-plum-300">
        Ask anything — no names, no shame. Answers come from verified health professionals and trained moderators. AI moderation keeps this a bully-free, misinformation-free space.
      </p>

      <div className="rise rise-2 mt-5 flex flex-wrap gap-3">
        <button onClick={() => setShowAsk(!showAsk)} className="rounded-2xl bg-gradient-to-r from-coral-500 to-coral-600 px-6 py-3 font-bold text-white shadow-lg transition hover:scale-[1.02]">
          ✍️ {t("askQuestion")}
        </button>
        <a href="#nurse" className="glass rounded-2xl px-6 py-3 font-bold text-plum-900 dark:text-plum-100">
          🩺 Private "Ask a Nurse"
        </a>
      </div>

      {/* Safety strip */}
      <div className="mt-5 grid gap-3 rounded-3xl border-2 border-plum-200 bg-plum-50 p-5 text-xs font-semibold text-plum-800 dark:border-plum-800 dark:bg-plum-950/40 dark:text-plum-200 sm:grid-cols-4">
        <span>🕵️ 100% anonymous usernames</span>
        <span>🤖 AI screening for bullying & misinformation</span>
        <span>🧒 Teen-safe moderation, 24/7</span>
        <span>🚩 One-tap reporting of harmful posts</span>
      </div>

      {notice && <p className="mt-4 rounded-2xl bg-cream-100 p-4 text-sm font-semibold text-plum-800 dark:bg-plum-900/50 dark:text-plum-200">{notice}</p>}

      {showAsk && (
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-lg dark:bg-plum-950/70">
          <label className="text-sm font-bold text-plum-900 dark:text-plum-100" htmlFor="qt">Your question</label>
          <input id="qt" value={askTitle} onChange={(e) => setAskTitle(e.target.value)} placeholder="e.g. Is it normal to..." className="mt-1.5 w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" />
          <label className="mt-4 block text-sm font-bold text-plum-900 dark:text-plum-100" htmlFor="qb">Details (optional)</label>
          <textarea id="qb" value={askBody} onChange={(e) => setAskBody(e.target.value)} rows={3} className="mt-1.5 w-full rounded-xl border border-plum-200 px-4 py-2.5 dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <select value={askTopic} onChange={(e) => setAskTopic(e.target.value)} className="rounded-xl border border-plum-200 px-3 py-2 text-sm font-semibold dark:border-plum-800 dark:bg-plum-900/50 dark:text-cream-50" aria-label="Topic">
              {topics.map((tp) => <option key={tp}>{tp}</option>)}
            </select>
            <button onClick={submit} className="rounded-xl bg-plum-600 px-6 py-2.5 font-bold text-white hover:bg-plum-700">Post anonymously</button>
            <p className="text-xs text-plum-500 dark:text-plum-400">A random anonymous name is generated for you. Never share your real name, school or phone number.</p>
          </div>
        </div>
      )}

      {/* Trending carousel */}
      <h2 className="mt-8 flex items-center gap-2 text-lg font-extrabold text-plum-950 dark:text-cream-50">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-magenta-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M13 3s.8 2.6-.6 5C11 10.5 8 11.5 8 15a4.5 4.5 0 0 0 9 0c0-1.2-.4-2.2-1-3 0 0-.4 1.5-1.8 2 .5-1.4 1-4.2-1.2-6.5C11.6 6 13 3 13 3Z" />
        </svg>
        Trending now
      </h2>
      <div className="snap-row mt-3" role="list" aria-label="Trending questions">
        {items.filter((q) => q.trending).map((q) => (
          <a
            key={q.id}
            href={`#q-${q.id}`}
            role="listitem"
            className="glass hover-glow w-64 cursor-pointer rounded-3xl p-5"
          >
            <span className="rounded-full bg-magenta-500/15 px-3 py-1 text-xs font-extrabold text-magenta-600 dark:text-magenta-400">{q.topic}</span>
            <p className="mt-3 line-clamp-3 text-sm font-bold text-plum-900 dark:text-plum-100">{q.title}</p>
            <p className="mt-2 text-xs font-bold text-plum-400">▲ {q.votes} found this helpful</p>
          </a>
        ))}
      </div>

      {/* Topic filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        {["All", ...topics].map((tp) => (
          <button key={tp} onClick={() => setTopic(tp)} className={`cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition-colors duration-200 ${topic === tp ? "glow-plum bg-plum-600 text-white" : "glass text-plum-800 hover:bg-plum-100/60 dark:text-plum-200"}`}>
            {tp}
          </button>
        ))}
      </div>

      {/* Questions */}
      <div className="mt-6 space-y-5">
        {filtered.map((q) => (
          <div key={q.id} id={`q-${q.id}`} className="glass rounded-3xl p-6 shadow-md">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
              <span className="ring-grad inline-block" aria-hidden>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-cream-50 text-[11px] font-extrabold text-plum-700 dark:bg-plum-950 dark:text-plum-200">
                  {q.author.slice(0, 2).toUpperCase()}
                </span>
              </span>
              <span className="text-plum-500 dark:text-plum-400">{q.author}</span>
              <span className="rounded-full bg-plum-100 px-3 py-1 text-plum-700 dark:bg-plum-900/60 dark:text-plum-300">{q.topic}</span>
              {q.trending && <span className="rounded-full bg-coral-100 px-3 py-1 text-coral-700 dark:bg-coral-900/40 dark:text-coral-300">Trending</span>}
            </div>
            <h2 className="mt-3 text-lg font-extrabold text-plum-950 dark:text-cream-50">{q.title}</h2>
            {q.body && <p className="mt-1.5 text-sm text-plum-700 dark:text-plum-300">{q.body}</p>}

            <div className="mt-3 flex items-center gap-3">
              <button
                onClick={() => upvote(q.id)}
                className={`rounded-full px-4 py-1.5 text-sm font-bold transition ${voted.has(q.id) ? "bg-plum-600 text-white" : "bg-plum-50 text-plum-700 hover:bg-plum-100 dark:bg-plum-900/50 dark:text-plum-300"}`}
                aria-pressed={voted.has(q.id)}
              >
                👍 {t("upvote")} · {q.votes}
              </button>
              <button
                onClick={() => setReported(new Set(reported).add(q.id))}
                className="text-xs font-bold text-plum-400 hover:text-coral-600"
              >
                {reported.has(q.id) ? "🚩 Reported — under review" : "🚩 Report"}
              </button>
            </div>

            {answering === q.id && (
              <div className="mt-4 border-t border-plum-100 pt-4 dark:border-plum-900">
                <p className="pulse-soft rounded-2xl bg-cream-50 p-4 text-sm font-semibold text-plum-600 dark:bg-plum-900/30 dark:text-plum-300">
                  🤖 Dada AI is thinking about your question…
                </p>
              </div>
            )}
            {q.answers.length > 0 && (
              <div className="mt-4 space-y-3 border-t border-plum-100 pt-4 dark:border-plum-900">
                {q.answers.map((a, i) => {
                  const b = roleBadge[a.role];
                  return (
                    <div key={i} className={`rounded-2xl p-4 ${a.role === "nurse" ? "border-2 border-green-200 bg-green-50/60 dark:border-green-800 dark:bg-green-900/15" : "bg-cream-50 dark:bg-plum-900/30"}`}>
                      <p className="flex flex-wrap items-center gap-2 text-xs font-bold">
                        <span className="text-plum-900 dark:text-plum-100">{a.author}</span>
                        <span className={`rounded-full px-2.5 py-0.5 ${b.cls}`}>{b.icon} {b.label}</span>
                        <span className="text-plum-400">👍 {a.votes}</span>
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-plum-800 dark:text-plum-200">{a.body}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Ask a nurse */}
      <div id="nurse" className="mt-12 rounded-[2rem] bg-gradient-to-br from-green-600 to-plum-700 p-8 text-white">
        <h2 className="text-2xl font-extrabold">🩺 Private "Ask a Nurse"</h2>
        <p className="mt-2 max-w-2xl text-sm text-green-50">
          Some questions feel too private even for anonymous posting. Write directly to a registered nurse — only she sees it, and the reply comes to a one-time private inbox. Nothing is ever published.
        </p>
        <div className="mt-5 max-w-xl">
          <textarea rows={3} placeholder="Type your private question…" className="w-full rounded-2xl border-0 bg-white/95 px-4 py-3 text-plum-900" aria-label="Private question for a nurse" />
          <button onClick={() => setNotice("✅ Sent privately (demo). In production a registered nurse replies within 48h to your one-time inbox.")} className="mt-3 rounded-2xl bg-white px-6 py-2.5 font-bold text-plum-800 transition hover:scale-[1.02]">
            Send privately
          </button>
        </div>
      </div>

      <p className="mt-8 rounded-2xl bg-cream-100 p-4 text-xs text-plum-600 dark:bg-plum-900/40 dark:text-plum-300">
        📜 Community guidelines: kindness is mandatory · no real names or contact details · no shaming, ever · answers from professionals are marked ✅ · medical emergencies belong at a clinic, not a forum — see <a href="/emergency" className="font-bold text-coral-600">Emergency Help</a>. {t("demoNote")}
      </p>
    </div>
  );
}
