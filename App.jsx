import { useState } from "react";
import { INITIAL_FAQ, INITIAL_BLOCKED } from "./data/constants";
import AdminSidebar from "./components/AdminSidebar";
import ChatView from "./views/ChatView";
import LoginView from "./views/LoginView";
import DashboardView from "./views/DashboardView";
import ConfigView from "./views/ConfigView";
import FAQView from "./views/FAQView";
import LogsView from "./views/LogsView";
import BlockedWordsView from "./views/BlockedWordsView";

export default function App() {
  const [view, setView] = useState("chat");
  const [adminPanel, setAdminPanel] = useState("dashboard");
  const [config, setConfig] = useState({
    name: "ShopBot",
    welcome: "Hoi! Ik ben ShopBot. Hoe kan ik je vandaag helpen?",
    tone: "Vriendelijk",
  });
  const [faq, setFaq] = useState(INITIAL_FAQ);
  const [sessions, setSessions] = useState([]);
  const [blockedWords, setBlockedWords] = useState(INITIAL_BLOCKED);
  const [logViewing, setLogViewing] = useState(null);

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", fontFamily: "system-ui, sans-serif" }}>
      {view === "admin" && (
        <AdminSidebar
          activePanel={adminPanel}
          onNavigate={setAdminPanel}
          onChatClick={() => setView("chat")}
        />
      )}

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {view === "chat" && (
          <ChatView
            config={config}
            faq={faq}
            blockedWords={blockedWords}
            onAdminClick={() => setView("login")}
            sessions={sessions}
            setSessions={setSessions}
          />
        )}
        {view === "login" && (
          <LoginView onLogin={() => setView("admin")} onChatClick={() => setView("chat")} />
        )}
        {view === "admin" && adminPanel === "dashboard" && (
          <DashboardView sessions={sessions} onViewLog={setLogViewing} />
        )}
        {view === "admin" && adminPanel === "config" && (
          <ConfigView config={config} setConfig={setConfig} />
        )}
        {view === "admin" && adminPanel === "faq" && (
          <FAQView faq={faq} setFaq={setFaq} />
        )}
        {view === "admin" && adminPanel === "logs" && (
          <LogsView sessions={sessions} />
        )}
        {view === "admin" && adminPanel === "blocked" && (
          <BlockedWordsView blockedWords={blockedWords} setBlockedWords={setBlockedWords} />
        )}
      </div>
    </div>
  );
}
