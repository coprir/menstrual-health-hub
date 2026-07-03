"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { localAnswer } from "@/lib/ai-engine";

interface Msg {
  from: "bot" | "user";
  text: string;
}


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

  const send = async (text: string) => {
    const q = text.trim();
    if (!q) return;
    setMsgs((m) => [...m, { from: "user", text: q }]);
    setInput("");
    setTyping(true);
    try {
      const res = await fetch("/api/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      setMsgs((m) => [...m, { from: "bot", text: data.answer || localAnswer(q) }]);
    } catch {
      // Offline / network failure — the local knowledge engine still answers
      setMsgs((m) => [...m, { from: "bot", text: localAnswer(q) }]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-plum-950 dark:text-cream-50">🤖 Dada AI — Education Chatbot</h1>
      <p className="mt-2 text-sm text-plum-700 dark:text-plum-300">
        Educational answers only — for diagnosis or emergencies, see <Link href="/emergency" className="font-bold text-coral-600">Emergency Help</Link>. Powered by Claude AI with medical guardrails when connected; a built-in knowledge engine answers even offline.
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
