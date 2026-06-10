import { PRODUCTS } from "../data/constants.js";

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
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error("API-sleutel niet ingesteld.");
  }

  const toneMap = {
    Vriendelijk: "informeel en vriendelijk",
    Formeel: "formeel en zakelijk",
    Professioneel: "professioneel en behulpzaam",
  };
  const productContext = PRODUCTS.map((p) => `${p.name}: ${p.price}, ${p.specs}`).join("; ");

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-allow-browser": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: `Je bent ${config.name}, een ${toneMap[config.tone] || "vriendelijk"} AI-klantenservicemedewerker voor een webshop. Beantwoord vragen op basis van productdata. Max 3 zinnen. Productdata: ${productContext}`,
      messages,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `HTTP ${response.status}`);
  }

  const data = await response.json();
  return data.content?.map((c) => c.text || "").join("") || "Sorry, er ging iets mis.";
}