import { useState } from "react";
import { css } from "../data/constants";

export default function LogsView({ sessions }) {
  const [dateFilter, setDateFilter] = useState("");
  const [viewing, setViewing] = useState(null);

  const filtered = dateFilter
    ? sessions.filter((s) => s.dateObj.toISOString().slice(0, 10) === dateFilter)
    : sessions;

  return (
    <div style={{ padding: 24, overflowY: "auto" }}>
      <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 4 }}>Gesprekslogboek</div>
      <div style={{ fontSize: 13, color: "#888", marginBottom: 16 }}>Inzicht in alle klantsessies</div>

      <div style={{ background: "white", border: "1px solid #eee", borderRadius: 12, padding: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
          <label style={{ fontSize: 13, color: "#888" }}>Filter op datum:</label>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            style={{ padding: "6px 10px", border: "1px solid #ddd", borderRadius: 6, fontSize: 13, outline: "none" }}
          />
          {dateFilter && (
            <button onClick={() => setDateFilter("")} style={{ padding: "6px 10px", border: "1px solid #ddd", borderRadius: 6, fontSize: 13, background: "none", cursor: "pointer", color: "#888" }}>
              Wissen
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div style={{ color: "#aaa", fontSize: 13, textAlign: "center", padding: 20 }}>Geen gesprekken gevonden.</div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr>
                {["Sessie-ID", "Datum/Tijd", "Berichten", "Actie"].map((h) => (
                  <th key={h} style={{ textAlign: "left", padding: "8px 10px", fontSize: 11, color: "#888", borderBottom: "1px solid #eee", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...filtered].reverse().map((s) => (
                <tr key={s.id}>
                  <td style={{ padding: 10, fontFamily: "monospace", fontSize: 12, borderBottom: "1px solid #f5f5f5" }}>{s.id}</td>
                  <td style={{ padding: 10, borderBottom: "1px solid #f5f5f5" }}>{s.datetime}</td>
                  <td style={{ padding: 10, borderBottom: "1px solid #f5f5f5" }}>{s.msgs}</td>
                  <td style={{ padding: 10, borderBottom: "1px solid #f5f5f5" }}>
                    <button onClick={() => setViewing(s)} style={{ padding: "4px 10px", border: "1px solid #ddd", borderRadius: 5, background: "none", fontSize: 12, cursor: "pointer", color: css.blue }}>
                      Bekijken
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {viewing && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: "white", borderRadius: 12, padding: 24, maxWidth: 420, width: "90%", border: "1px solid #eee" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <span style={{ fontWeight: 500 }}>Gesprek bekijken</span>
              <button onClick={() => setViewing(null)} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#888" }}>✕</button>
            </div>
            <div style={{ maxHeight: 320, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
              {(viewing.history || []).map((m, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: m.role === "assistant" ? css.blue : "#3B6D11", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "white", flexShrink: 0 }}>
                    {m.role === "assistant" ? "SB" : "K"}
                  </div>
                  <div style={{ padding: "8px 12px", borderRadius: 10, fontSize: 12, maxWidth: "85%", background: m.role === "assistant" ? "#f1f1f1" : css.navy, color: m.role === "assistant" ? "#111" : "white" }}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
