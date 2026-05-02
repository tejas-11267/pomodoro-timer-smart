export const QUOTES = [
  "Stay sharp.",
  "Focus fuels success.",
  "One step closer.",
  "You've got this.",
  "Deep work, deep results.",
  "Consistency beats intensity.",
  "Small steps, big leaps.",
  "Present moment, only moment.",
  "Discipline is freedom.",
  "Progress, not perfection.",
  "The grind is the glory.",
  "Trust the process.",
  "Silence the noise.",
  "Your future self will thank you.",
  "Embrace the struggle.",
  "Clarity comes from action.",
  "Be relentless.",
  "Focus is a superpower.",
  "Less talk, more work.",
  "Make it count.",
  "Excellence is a habit.",
  "Own your time.",
  "Stay in the zone.",
  "Breathe. Focus. Execute.",
  "You are unstoppable.",
  "Energy flows where focus goes.",
  "One thing at a time.",
  "Don't break the chain.",
  "Show up. Every day.",
  "Your only limit is you.",
  "Start before you're ready.",
  "Momentum is everything.",
];

export function getRandomQuote(excludeIndex = -1) {
  let idx;
  do {
    idx = Math.floor(Math.random() * QUOTES.length);
  } while (idx === excludeIndex && QUOTES.length > 1);
  return { quote: QUOTES[idx], index: idx };
}
