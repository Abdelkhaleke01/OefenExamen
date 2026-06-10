import { useState } from "react";
import { css } from "../data/constants";

export default function FAQView({ faq, setFaq }) {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);

  const filtered = faq.filter(
    (f) => !search || f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())
  );

  function openAdd() { setModal({ id: null, q: "", a: "" }); }
  function openEdit(f) { setModal({ ...f }); }

  function save() {
    if (!modal.q.trim() || !modal.a.trim()) return;
    if (modal.id) setFaq(faq.map((f) => f.id === modal.id ? { ...modal } : f));
    else setFaq([...faq, { ...modal, id: Date.now() }]);
    setModal(null);
  }

  function del(id) { setFaq(faq.filter((f) => f.id !== id)); }

  return (
    <div style={{ padding: 24, overflowY: "auto", position: "relative" }}>
      <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 4 }}>FAQ Beheer</div>
      <div style={{ fontSize: 13, color: "#888", marginBottom: 16 }}>Beheer veelgestelde vragen en antwoorden</div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Zoek een vraag..."
        style={{ width: "100%", padding: "8px 12px", border: "1px solid #ddd", borderRadius: 8, fontSize: 13, outline: "none", marginBottom: 12, boxSizing: "border-box" }}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map((f) => (
          <div key={f.id} style={{ background: "white", border: "1px solid #eee", borderRadius: 8, padding: "12px 14px", display: "flex", alignItems: "flex-start", gap: 10 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{f.q}</div>
              <div style={{ fontSize: 12, color: "#888" }}>{f.a.slice(0, 80)}{f.a.length > 80 ? "…" : ""}</div>
            </div>
            <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
              <button onClick={() => openEdit(f)} style={{ padding: 5, border: "1px solid #eee", borderRadius: 6, background: "none", cursor: "pointer", fontSize: 14 }}>✏️</button>
              <button onClick={() => del(f.id)} style={{ padding: 5, border: "1px solid #eee", borderRadius: 6, background: "none", cursor: "pointer", fontSize: 14 }}>🗑️</button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div style={{ fontSize: 13, color: "#aaa" }}>Geen FAQ-items gevonden.</div>}
      </div>

      <button
        onClick={openAdd}
        style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", border: "1px dashed #ccc", borderRadius: 8, background: "none", color: "#888", cursor: "pointer", fontSize: 13 }}
      >
        + Nieuwe vraag
      </button>

      {modal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: "white", borderRadius: 12, padding: 24, maxWidth: 400, width: "90%", border: "1px solid #eee" }}>
            <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
              <span>{modal.id ? "FAQ bewerken" : "Nieuwe FAQ"}</span>
              <button onClick={() => setModal(null)} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#888" }}>✕</button>
            </div>
            {[["Vraag", "q", "input"], ["Antwoord", "a", "textarea"]].map(([label, key, tag]) => (
              <div key={key} style={{ marginBottom: 14 }}>
                <label style={{ display: "block", fontSize: 12, color: "#888", marginBottom: 5 }}>{label}</label>
                {tag === "input"
                  ? <input value={modal[key]} onChange={(e) => setModal({ ...modal, [key]: e.target.value })} style={{ width: "100%", padding: "9px 12px", border: "1px solid #ddd", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
                  : <textarea value={modal[key]} onChange={(e) => setModal({ ...modal, [key]: e.target.value })} rows={3} style={{ width: "100%", padding: "9px 12px", border: "1px solid #ddd", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box", resize: "vertical" }} />
                }
              </div>
            ))}
            <button onClick={save} style={{ width: "100%", padding: 10, background: css.navy, color: "white", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer" }}>Opslaan</button>
          </div>
        </div>
      )}
    </div>
  );
}
