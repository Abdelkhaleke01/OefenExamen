import { useState } from "react";
import { css } from "../data/constants.js";

export default function BlockedWordsView({ blockedWords, setBlockedWords }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  function add() {
    const word = input.trim().toLowerCase();
    if (!word) { setError("Voer een woord in."); return; }
    if (blockedWords.includes(word)) { setError("Dit woord staat al in de lijst."); return; }
    setBlockedWords([...blockedWords, word]);
    setInput("");
    setError("");
  }

  function remove(word) {
    setBlockedWords(blockedWords.filter((w) => w !== word));
  }

  return (
    <div style={{ padding: 24, overflowY: "auto" }}>
      <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 4 }}>Verboden woorden</div>
      <div style={{ fontSize: 13, color: "#888", marginBottom: 20 }}>
        Berichten met deze woorden worden geblokkeerd en de chatbot stuurt een foutmelding terug.
      </div>

      {/* Toevoegen */}
      <div style={{ background: "white", border: "1px solid #eee", borderRadius: 12, padding: 18, marginBottom: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>Woord toevoegen</div>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            value={input}
            onChange={(e) => { setInput(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder="bijv. spam"
            style={{ flex: 1, padding: "9px 12px", border: "1px solid #ddd", borderRadius: 8, fontSize: 14, outline: "none" }}
          />
          <button onClick={add} style={{ padding: "9px 18px", background: css.navy, color: "white", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
            + Toevoegen
          </button>
        </div>
        {error && <div style={{ fontSize: 12, color: "#E24B4A", marginTop: 6 }}>{error}</div>}
      </div>

      {/* Lijst */}
      <div style={{ background: "white", border: "1px solid #eee", borderRadius: 12, padding: 18 }}>
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>
          Actieve lijst
          <span style={{ marginLeft: 8, fontSize: 12, color: "#888", fontWeight: 400 }}>{blockedWords.length} woord{blockedWords.length !== 1 ? "en" : ""}</span>
        </div>
        <div style={{ fontSize: 12, color: "#aaa", marginBottom: 14 }}>Klik op een woord om het te verwijderen.</div>
        {blockedWords.length === 0 ? (
          <div style={{ fontSize: 13, color: "#aaa", textAlign: "center", padding: 20 }}>Geen verboden woorden ingesteld.</div>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {blockedWords.map((w) => (
              <div
                key={w}
                onClick={() => remove(w)}
                title="Klik om te verwijderen"
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", background: "#fff0f0", border: "1px solid #fcc", borderRadius: 20, fontSize: 13, cursor: "pointer", color: "#A32D2D", transition: "all 0.15s" }}
                onMouseEnter={(e) => e.currentTarget.style.background = "#ffd5d5"}
                onMouseLeave={(e) => e.currentTarget.style.background = "#fff0f0"}
              >
                🚫 {w}
                <span style={{ fontSize: 11, opacity: 0.6 }}>✕</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Info box */}
      <div style={{ marginTop: 16, background: "#f0f6ff", border: "1px solid #c8dff8", borderRadius: 10, padding: 14, fontSize: 13, color: "#185FA5" }}>
        ℹ️ Wanneer een klant een bericht stuurt met een verboden woord, ontvangt hij een automatische foutmelding. Het bericht wordt niet doorgestuurd naar de AI en telt wél mee voor de sessielimiet.
      </div>
    </div>
  );
}
