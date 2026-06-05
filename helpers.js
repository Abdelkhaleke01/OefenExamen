import { API_URL, PRODUCTS } from "../data/constants";

export function makeSessionId() {
  return "sess-" + Math.random().toString(36).slice(2, 8);
}

export function checkBlocked(text, blockedWords) {
  const lower = text.toLowerCase();
  return blockedWords.find((w) => w && lower.includes(w.toLowerCase()));
}

export function checkFAQ(text, faq) {
  const lower = text.toLowerCase();
  return faq.find((f) => {
    const words = f.q.toLowerCase().split(" ").filter((w) => w.length > 3);
    return words.some((w) => lower.includes(w));
  });
}

export async function callClaude(messages, config) {
  const toneMap = {
    Vriendelijk: "informeel en vriendelijk",
    Formeel: "formeel en zakelijk",
    Professioneel: "professioneel en behulpzaam",
  };
  const productContext = PRODUCTS.map((p) => `${p.name}: ${p.price}, ${p.specs}`).join("; ");
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: `Je bent ${config.name}, een ${toneMap[config.tone] || "vriendelijk"} AI-klantenservicemedewerker voor een webshop. Beantwoord vragen op basis van productdata. Max 3 zinnen. Productdata: ${productContext}`,
      messages,
    }),
  });
  const data = await response.json();
  return data.content?.map((c) => c.text || "").join("") || "Sorry, er ging iets mis.";
}
