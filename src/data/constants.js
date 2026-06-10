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
  { id: 5, q: "Wat verkoop je?", a: "Wij verkopen: Laptop Pro X (€1.299), Draadloze Oordopjes Z (€89), Smartwatch Fit (€199) en Mechanisch Toetsenbord (€149). Wat wil je weten?" },
  { id: 6, q: "Welke producten hebben jullie?", a: "Ons assortiment: Laptop Pro X (16GB RAM, 512GB SSD), Draadloze Oordopjes Z (Noise-cancelling), Smartwatch Fit (GPS, hartslagmeter) en Mechanisch Toetsenbord (TKL, RGB). Benieuwd naar meer info?" },
  { id: 7, q: "Wat is op voorraad?", a: "Al onze producten zijn beschikbaar: Laptop Pro X, Draadloze Oordopjes Z, Smartwatch Fit en Mechanisch Toetsenbord. Plaats je bestelling en je ontvangt het snel!" },
  { id: 8, q: "Hoeveel kost een laptop?", a: "De Laptop Pro X kost €1.299 en bevat 16GB RAM en 512GB SSD. Perfect voor werk en entertainment!" },
  { id: 9, q: "Wat zijn je oordopjes?", a: "De Draadloze Oordopjes Z kosten €89, hebben noise-cancelling en een batterijduur van 24 uur." },
  { id: 10, q: "Welke smartwatch verkoop je?", a: "De Smartwatch Fit voor €199 met GPS, hartslagmeter en waterdicht ontwerp. Ideaal voor sportliefhebbers!" },
  { id: 11, q: "Is er een toetsenbord?", a: "Ja! Het Mechanisch Toetsenbord kost €149, heeft Blue switches en RGB-verlichting." },
  { id: 12, q: "Wat is het goedkoopste product?", a: "De Draadloze Oordopjes Z voor €89. Beste prijs-kwaliteit verhouding!" },
  { id: 13, q: "Waar kan ik meer info krijgen?", a: "Je kunt me alles vragen! Stuur gerust een bericht over een product en ik help je graag verder." },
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
