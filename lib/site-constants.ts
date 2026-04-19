export const SITE = {
  brand: "Lux Conscious",
  tagline: "Cleaning services",
  email: "Connect@luxconsciouscleaningservices.com",
  phoneDisplay: "(512) 608-3953",
  phoneTel: "+15126083953",
  waMePath: "15126083953",
  location: "Austin, Texas",
} as const;

export const waUrl = (text?: string): string => {
  const base = `https://wa.me/${SITE.waMePath}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
};
