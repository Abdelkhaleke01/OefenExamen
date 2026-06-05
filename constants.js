export const ADMIN_EMAIL = "admin@webshop.nl";
export const ADMIN_PASSWORD = "admin123";
export const API_URL = "https://api.anthropic.com/v1/messages";

export const PRODUCTS = [
  { name: "Laptop Pro X", price: "€1.299", specs: "16GB RAM, 512GB SSD, 15\" scherm" },
  { name: "Draadloze Oordopjes Z", price: "€89", specs: "Noise-cancelling, 24u batterij" },
  { name: "Smartwatch Fit", price: "€199", specs: "GPS, hartslagmeter, waterdicht" },
  { name: "Mechanisch Toetsenbord", price: "€149", specs: "TKL, Blue switches, RGB" },
];

export const INITIAL_FAQ = [
  { id: 1, q: "Wat zijn de bezorgtijden?", a: "Wij bezorgen maandag t/m zaterdag tussen 8:00 en 22:00 uur." },
  { id: 2, q: "Kan ik mijn bestelling retourneren?", a: "Ja, je kunt binnen 30 dagen retourneren. Stuur het artikel ongedragen terug." },
  { id: 3, q: "Hoeveel kost de verzending?", a: "Verzending is gratis bij bestellingen boven €40. Daaronder rekenen wij €3,95." },
  { id: 4, q: "Hoe lang duurt de levering?", a: "Besteld voor 23:59? Morgen in huis! Gemiddeld 1–2 werkdagen." },
];

export const INITIAL_BLOCKED = ["spam", "gratis", "oplichter", "hack", "nep", "scam"];

export const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "config",    label: "Configuratie", icon: "⚙️" },
  { id: "faq",       label: "FAQ Beheer", icon: "❓" },
  { id: "logs",      label: "Gesprekken", icon: "💬" },
  { id: "blocked",   label: "Verboden woorden", icon: "🚫" },
];

export const css = {
  navy: "#1A1A2E",
  blue: "#4A90D9",
  blueDark: "#185FA5",
  blueLight: "#E6F1FB",
};
