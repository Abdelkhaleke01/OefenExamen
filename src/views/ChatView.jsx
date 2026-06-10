import { useState, useRef, useEffect } from "react";
import { css, PRODUCTS } from "../data/constants";
import { makeSessionId, checkBlocked, checkFAQ, callClaude } from "../utils/helpers";

export default function ChatView({ config, faq, blockedWords, onAdminClick, sessions, setSessions }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [msgCount, setMsgCount] = useState(0);
  const sessionId = useRef(makeSessionId());
  const bottomRef = useRef(null);

  useEffect(() => {
    setMessages([{ role: "assistant", text: config.welcome }]);
    setMsgCount(0);
  }, [config.name, config.welcome]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  async function send() {
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");

    const newCount = msgCount + 1;
    setMsgCount(newCount);
    const userMsg = { role: "user", text };
    const updatedMsgs = [...messages, userMsg];
    setMessages(updatedMsgs);

    setTyping(true);
    let reply;
    const blocked = checkBlocked(text, blockedWords);
    if (blocked) {
      await new Promise((r) => setTimeout(r, 400));
      reply = `Sorry, ik kan geen berichten verwerken die het woord "${blocked}" bevatten. Stel gerust een andere vraag!`;
    } else {
      const hit = checkFAQ(text, faq);
      if (hit) {
        await new Promise((r) => setTimeout(r, 600));
        reply = hit.a;
      } else {
        try {
          const history = updatedMsgs.slice(-6).map((m) => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: m.text,
          }));
          reply = await callClaude(history, config);
        } catch (error) {
          console.error("API Error:", error);
          reply = "Sorry, ik kan op dit moment geen verbinding maken. Probeer het later opnieuw!";
        }
      }
    }
    setTyping(false);

    const finalMsgs = [...updatedMsgs, { role: "assistant", text: reply }];
    setMessages(finalMsgs);

    setSessions((prev) => {
      const existing = prev.find((s) => s.id === sessionId.current);
      const now = new Date();
      if (existing) {
        return prev.map((s) =>
          s.id === sessionId.current ? { ...s, msgs: newCount, history: finalMsgs } : s
        );
      }
      return [...prev, { id: sessionId.current, datetime: now.toLocaleString("nl-NL"), dateObj: now, msgs: newCount, history: finalMsgs }];
    });
  }

  const initials = config.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, background: "var(--bg-primary, #fff)", height: "100%" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", background: css.navy, color: "white", flexShrink: 0 }}>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: css.blue, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 500, fontSize: 14 }}>{initials}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 500 }}>{config.name}</div>
          <div style={{ fontSize: 12, opacity: 0.6 }}>● Online</div>
        </div>
        <button onClick={onAdminClick} style={{ background: "none", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 6, padding: "6px 12px", color: "rgba(255,255,255,0.85)", fontSize: 12, cursor: "pointer" }}>
          Admin →
        </button>
      </div>

      {/* Berichten */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", gap: 8, maxWidth: "85%", alignSelf: m.role === "user" ? "flex-end" : "flex-start", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: m.role === "assistant" ? css.blue : "#3B6D11", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 500, color: "white", flexShrink: 0, alignSelf: "flex-end" }}>
              {m.role === "assistant" ? initials : "JK"}
            </div>
            <div style={{ padding: "10px 14px", borderRadius: 16, fontSize: 14, lineHeight: 1.5, background: m.role === "assistant" ? "#f1f1f1" : css.navy, color: m.role === "assistant" ? "#111" : "white", borderBottomLeftRadius: m.role === "assistant" ? 4 : 16, borderBottomRightRadius: m.role === "user" ? 4 : 16 }}>
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div style={{ display: "flex", gap: 8, alignSelf: "flex-start" }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: css.blue, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "white" }}>{initials}</div>
            <div style={{ padding: "12px 16px", borderRadius: 16, borderBottomLeftRadius: 4, background: "#f1f1f1", display: "flex", gap: 4 }}>
              {[0, 0.2, 0.4].map((d, i) => (
                <span key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: "#aaa", display: "inline-block", animation: `bounce 1s ${d}s infinite` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ padding: "12px 18px", borderTop: "1px solid #eee", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Stel een vraag..."
            style={{ flex: 1, padding: "10px 14px", border: "1px solid #ddd", borderRadius: 20, fontSize: 14, outline: "none" }}
          />
          <button onClick={send} disabled={!input.trim()} style={{ width: 38, height: 38, borderRadius: "50%", background: css.navy, border: "none", color: "white", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
            ➤
          </button>
        </div>
      </div>

      <style>{`@keyframes bounce{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-6px)}}`}</style>
    </div>
  );
}
