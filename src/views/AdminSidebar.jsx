import { css, NAV } from "../data/constants";

export default function AdminSidebar({ activePanel, onNavigate, onChatClick }) {
  return (
    <div style={{ width: 200, background: css.navy, color: "white", display: "flex", flexDirection: "column", flexShrink: 0 }}>
      <div style={{ padding: 16, fontSize: 13, fontWeight: 500, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        ShopBot Admin
        <span style={{ display: "block", fontSize: 10, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>Beheerportaal</span>
      </div>
      <nav style={{ flex: 1, padding: "12px 0" }}>
        {NAV.map((n) => (
          <div
            key={n.id}
            onClick={() => onNavigate(n.id)}
            style={{
              display: "flex", alignItems: "center", gap: 10, padding: "10px 16px",
              fontSize: 13, cursor: "pointer",
              color: activePanel === n.id ? "white" : "rgba(255,255,255,0.6)",
              background: activePanel === n.id ? "rgba(74,144,217,0.2)" : "transparent",
              borderLeft: `2px solid ${activePanel === n.id ? css.blue : "transparent"}`,
              transition: "all 0.15s",
            }}
          >
            {n.icon} {n.label}
          </div>
        ))}
      </nav>
      <button
        onClick={onChatClick}
        style={{ margin: 12, padding: "9px 14px", background: css.blue, color: "white", border: "none", borderRadius: 8, fontSize: 12, cursor: "pointer", fontWeight: 500 }}
      >
        💬 Naar chatbot
      </button>
    </div>
  );
}
