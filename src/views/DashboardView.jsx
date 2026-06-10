import { css } from "../data/constants";

export default function DashboardView({ sessions, onViewLog }) {
  const today = new Date().toDateString();
  const todaySessions = sessions.filter((s) => s.dateObj.toDateString() === today).length;
  const totalMsgs = sessions.reduce((acc, s) => acc + s.msgs, 0);

  return (
    <div style={{ padding: 24, overflowY: "auto" }}>
      <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 4 }}>Dashboard</div>
      <div style={{ fontSize: 13, color: "#888", marginBottom: 20 }}>Overzicht van chatbot activiteit</div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 12, marginBottom: 24 }}>
        {[
          ["Gesprekken vandaag", todaySessions],
          ["Totale berichten", totalMsgs],
          ["FAQ trefferpercentage", "72%"],
          ["Actieve sessies", sessions.length],
        ].map(([label, val]) => (
          <div key={label} style={{ background: "#f5f5f5", borderRadius: 8, padding: 14 }}>
            <div style={{ fontSize: 11, color: "#888", marginBottom: 6 }}>{label}</div>
            <div style={{ fontSize: 22, fontWeight: 500 }}>{val}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "white", border: "1px solid #eee", borderRadius: 12, padding: 18 }}>
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 14 }}>Recente gesprekken</div>
        {sessions.length === 0 ? (
          <div style={{ color: "#aaa", fontSize: 13, textAlign: "center", padding: 20 }}>Nog geen gesprekken. Start de chatbot.</div>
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
              {[...sessions].reverse().slice(0, 5).map((s) => (
                <tr key={s.id}>
                  <td style={{ padding: 10, fontFamily: "monospace", fontSize: 12, borderBottom: "1px solid #eee" }}>{s.id}</td>
                  <td style={{ padding: 10, borderBottom: "1px solid #eee" }}>{s.datetime}</td>
                  <td style={{ padding: 10, borderBottom: "1px solid #eee" }}>{s.msgs}</td>
                  <td style={{ padding: 10, borderBottom: "1px solid #eee" }}>
                    <button onClick={() => onViewLog(s)} style={{ padding: "4px 10px", border: "1px solid #ddd", borderRadius: 5, background: "none", fontSize: 12, cursor: "pointer", color: css.blue }}>
                      Bekijken
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
