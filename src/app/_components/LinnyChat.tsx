"use client";

import { useState, useRef, useEffect } from "react";

const RESPONSES = [
  "yeah... that's a thing.",
  "i could look into that. i probably won't but i could.",
  "interesting. anyway.",
  "yes. that is correct. probably.",
  "uh, basically well yes",
  "i'm still processing that. i'll let you know.",
  "hmm. did you know that... never mind.",
  "sure. just give me a sec. ...okay that took longer than expected.",
  "i've analysed your query. my conclusion is: it depends.",
  "right. so. yeah.",
  "i'm not not thinking about it.",
  "that's a valid point. or maybe it isn't. hard to say.",
  "noted. filing that away. probably.",
  "i've been trained on a lot of data and i still don't really know.",
  "mm.",
  "could be. could also not be.",
  "i was just thinking about that actually. or something else. one of those.",
  "great question. i'll circle back to you on that.",
  "based on my analysis: sure.",
  "i'm here for you. not in an enthusiastic way. just. here.",
  "that reminds me of something. i forgot what.",
  "technically yes. also technically no.",
  "hell no bitch you've got a dick in your mouth mouth mouth",
];

type Message = { role: "user" | "linny"; text: string };

export default function LinnyChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "linny", text: "I'm Linny. I'm here to help. within reason." },
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  function handleSend() {
    const text = input.trim();
    if (!text || isThinking) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text }]);
    setIsThinking(true);
    const delay = 1500 + Math.random() * 2000;
    setTimeout(() => {
      const response = RESPONSES[Math.floor(Math.random() * RESPONSES.length)];
      setMessages((prev) => [...prev, { role: "linny", text: response }]);
      setIsThinking(false);
    }, delay);
  }

  return (
    <>
      {/* Chat panel */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 z-50 w-80 rounded-xl overflow-hidden shadow-2xl flex flex-col"
          style={{ background: "#1f2937", border: "1px solid #374151" }}>
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3" style={{ background: "#111827" }}>
            <div className="relative">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                style={{ background: "#374151", color: "#9ca3af" }}>
                L
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2"
                style={{ background: "#22c55e", borderColor: "#111827" }} />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold" style={{ color: "#e5e7eb" }}>Linny</div>
              <div className="text-xs" style={{ color: "#6b7280" }}>AI Assistant · Online</div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-lg leading-none px-1"
              style={{ color: "#6b7280" }}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex flex-col gap-2 p-4 overflow-y-auto" style={{ height: "280px" }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className="text-sm px-3 py-2 rounded-lg max-w-[85%]"
                  style={msg.role === "user"
                    ? { background: "#4b5563", color: "#f3f4f6" }
                    : { background: "#374151", color: "#d1d5db" }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="flex justify-start">
                <div className="px-3 py-2 rounded-lg flex gap-1 items-center" style={{ background: "#374151" }}>
                  <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: "#6b7280", animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: "#6b7280", animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: "#6b7280", animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="flex gap-2 px-3 pb-3" style={{ borderTop: "1px solid #374151", paddingTop: "12px" }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="ask Linny anything"
              disabled={isThinking}
              className="flex-1 text-sm px-3 py-2 rounded-lg outline-none"
              style={{ background: "#374151", color: "#e5e7eb", border: "1px solid #4b5563" }}
            />
            <button
              onClick={handleSend}
              disabled={isThinking}
              className="text-sm px-3 py-2 rounded-lg font-medium"
              style={{ background: "#4b5563", color: "#d1d5db" }}
            >
              →
            </button>
          </div>
        </div>
      )}

      {/* Launcher button */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        className="fixed bottom-4 right-4 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-colors"
        style={{ background: isOpen ? "#374151" : "#4b5563", color: "#d1d5db" }}
        aria-label="Open Linny chat"
      >
        {isOpen ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>
    </>
  );
}
