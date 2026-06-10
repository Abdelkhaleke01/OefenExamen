import { useState } from "react";
import { css, ADMIN_EMAIL, ADMIN_PASSWORD } from "../data/constants";

export default function LoginView({ onLogin, onChatClick }) {
  const [email, setEmail] = useState("admin@webshop.nl");
  const [pw, setPw] = useState("admin123");
  const [error, setError] = useState("");

  function submit() {
    if (email === ADMIN_EMAIL && pw === ADMIN_PASSWORD) {
      setError("");
      onLogin();
    } else {
      setError("Onjuiste inloggegevens. Probeer het opnieuw.");
    }
  }

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", background: "#f5f5f5", padding: 20 }}>
      <div style={{ background: "white", borderRadius: 12, border: "1px solid #eee", padding: 32, maxWidth: 360, width: "100%" }}>
        <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 4 }}>Welkom terug</div>
        <div style={{ fontSize: 13, color: "#888", marginBottom: 24 }}>Log in om het admin-paneel te openen</div>
        {["E-mailadres", "Wachtwoord"].map((label, i) => (
          <div key={label} style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 12, color: "#888", marginBottom: 5 }}>{label}</label>
            <input
              type={i === 1 ? "password" : "email"}
              value={i === 0 ? email : pw}
              onChange={(e) => i === 0 ? setEmail(e.target.value) : setPw(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              style={{ width: "100%", padding: "9px 12px", border: "1px solid #ddd", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" }}
            />
          </div>
        ))}
        <button onClick={submit} style={{ width: "100%", padding: 10, background: css.navy, color: "white", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
          Inloggen
        </button>
        {error && <div style={{ fontSize: 12, color: "#E24B4A", marginTop: 8 }}>{error}</div>}
        <div style={{ marginTop: 16, textAlign: "center", fontSize: 12, color: "#aaa" }}>Demo: admin@webshop.nl / admin123</div>
        <div style={{ marginTop: 12, borderTop: "1px solid #eee", paddingTop: 12, textAlign: "center" }}>
          <button onClick={onChatClick} style={{ background: "none", border: "none", color: "#888", fontSize: 12, cursor: "pointer" }}>💬 Naar de chatbot</button>
        </div>
      </div>
    </div>
  );
}
