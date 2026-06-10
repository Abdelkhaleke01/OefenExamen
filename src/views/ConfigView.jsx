import { useState } from "react";
import { css } from "../data/constants";

export default function ConfigView({ config, setConfig }) {
  const [local, setLocal] = useState({ ...config });
  const [saved, setSaved] = useState(false);
  const tones = ["Vriendelijk", "Formeel", "Professioneel"];

  function save() {
    setConfig({ ...local });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const initials = local.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div style={{ padding: 24, overflowY: "auto" }}>
      <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 4 }}>Chatbot configuratie</div>
      <div style={{ fontSize: 13, color: "#888", marginBottom: 20 }}>Pas de naam, welkomsttekst en toon aan</div>

      <div style={{ background: "white", border: "1px solid #eee", borderRadius: 12, padding: 18 }}>
        {[["Naam van de chatbot", "name", "text"], ["Welkomsttekst", "welcome", "text"]].map(([label, key, type]) => (
          <div key={key} style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 12, color: "#888", marginBottom: 5 }}>{label}</label>
            <input
              type={type}
              value={local[key]}
              onChange={(e) => setLocal({ ...local, [key]: e.target.value })}
              style={{ width: "100%", padding: "9px 12px", border: "1px solid #ddd", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" }}
            />
          </div>
        ))}

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 12, color: "#888", marginBottom: 8 }}>Toon</label>
          <div style={{ display: "flex", gap: 8 }}>
            {tones.map((t) => (
              <button
                key={t}
                onClick={() => setLocal({ ...local, tone: t })}
                style={{ padding: "7px 14px", border: "1px solid #ddd", borderRadius: 20, fontSize: 13, cursor: "pointer", background: local.tone === t ? css.navy : "white", color: local.tone === t ? "white" : "#333", transition: "all 0.15s" }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <button onClick={save} style={{ padding: "9px 20px", background: css.navy, color: "white", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
          Opslaan
        </button>
        {saved && <span style={{ fontSize: 12, color: "green", marginLeft: 12 }}>✓ Configuratie opgeslagen</span>}

        {/* Live voorbeeld */}
        <div style={{ marginTop: 20, background: "#f9f9f9", borderRadius: 10, padding: 14, border: "1px solid #eee" }}>
          <div style={{ fontSize: 11, color: "#888", marginBottom: 8 }}>Live voorbeeld</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: css.navy, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 500, color: "white" }}>{initials}</div>
            <span style={{ fontSize: 13, fontWeight: 500 }}>{local.name}</span>
            <span style={{ fontSize: 11, color: "#aaa" }}>● Online</span>
          </div>
          <div style={{ background: "white", borderRadius: 12, padding: "10px 14px", fontSize: 13, border: "1px solid #eee", display: "inline-block" }}>{local.welcome}</div>
        </div>
      </div>
    </div>
  );
}
