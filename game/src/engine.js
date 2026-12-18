// Pure game engine: seeded deck, stops, boarding, driving, rival van.
import { PASSENGERS, ROUTES, DISTRICTS } from "./data.js";

export function makeRng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function shuffled(list, rng) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export function newGame(seed = 20261218) {
  const rng = makeRng(seed);
  return {
    seed, rng, screen: "title", route: 0, stop: 0,
    deck: shuffled(PASSENGERS, rng), waiting: [], seats: [null, null, null, null, null, null],
    rivalHand: [], tokens: 3, fares: 0, delivered: 0, strikes: 0, combo: 0,
    keepsakes: [], log: ["The depot clock says 23:47. One bus, nine routes, everyone home."],
    forgiven: false, thermosUsed: false, draft: [],
  };
}
export function currentDistrict(g) {
  return DISTRICTS[(g.route + g.stop) % 6];
}
export function rivalTarget(g) {
  return DISTRICTS[(g.route * 2 + g.stop + 3) % 6];
}
export function startRoute(g) {
  g.stop = 0; g.forgiven = false; g.thermosUsed = false;
  g.screen = "play";
  arrive(g);
}
export function arrive(g) {
  const here = currentDistrict(g);
  let bonus = 0, notes = [];
  g.seats = g.seats.map((p) => {
    if (p && p.home === here.id) {
      bonus++; const pay = p.fare + (g.route === 8 ? p.fare : 0) + (g.route === 6 ? 1 : 0);
      g.fares += pay; g.delivered++;
      notes.push(`${p.name} steps off at ${here.name} (+${pay} fares)`);
      return null;
    }
    return p;
  });
  g.combo = bonus;
  if (bonus >= 3 && g.keepsakes.includes("radio")) { g.fares += 2; notes.push("Night Radio combo bonus +2"); }
  // Rival van snatches one waiting passenger bound for its target district.
  const target = rivalTarget(g);
  const idx = g.waiting.findIndex((p) => p.home === target.id);
  if (idx >= 0 && g.stop > 0) {
    const [taken] = g.waiting.splice(idx, 1);
    g.rivalHand.push(taken);
    notes.push(`Rival van poached ${taken.name} (${target.name})`);
  }
  const draw = g.route === 2 ? 5 : 4;
  while (g.waiting.length < draw && g.deck.length) {
    const p = g.deck.pop();
    g.waiting.push({ ...p, left: p.patience });
  }
  g.tokens = 3 + (g.keepsakes.includes("bell") ? 1 : 0) + (g.route === 5 ? 1 : 0);
  g.log = [`Stop ${g.stop + 1}/${ROUTES[g.route].stops} — ${here.name} ${here.shape}. Board before patience runs out.`, ...notes, ...g.log].slice(0, 5);
}
export function board(g, waitingIndex) {
  if (g.tokens <= 0) return "No boarding tokens left — drive on.";
  const seat = g.seats.indexOf(null);
  if (seat < 0) return "Every seat is taken.";
  const [p] = g.waiting.splice(waitingIndex, 1);
  if (!p) return "";
  g.seats[seat] = p; g.tokens--;
  g.log = [`${p.name} boards, bound for ${p.home}. “${p.quip}.”`, ...g.log].slice(0, 5);
  return "";
}
export function drive(g) {
  const rain = g.route === 1 && !g.keepsakes.includes("umbrella");
  const still = [];
  for (const p of g.waiting) {
    p.left -= rain ? 2 : 1;
    if (p.left <= 0) {
      if (g.keepsakes.includes("scarf") && !g.forgiven) { g.forgiven = true; p.left = 1; still.push(p); g.log.unshift(`Lost Scarf: ${p.name} forgives you, once.`); }
      else { g.strikes++; g.log.unshift(`${p.name} storms off into the night. Strike ${g.strikes}/3.`); }
    } else still.push(p);
  }
  g.waiting = still;
  if (g.strikes >= 3) { g.screen = "lose"; return; }
  g.stop++;
  if (g.stop >= ROUTES[g.route].stops) {
    if (g.route >= ROUTES.length - 1) { g.screen = g.delivered >= 24 ? "win" : "lose"; return; }
    g.waiting = [];
    g.screen = "draft";
    g.draft = shuffled(g.deck.slice(0, 9), g.rng).slice(0, 3);
    return;
  }
  arrive(g);
}
export function useThermos(g) {
  if (!g.keepsakes.includes("thermos") || g.thermosUsed) return;
  g.thermosUsed = true;
  g.waiting.forEach((p) => p.left++);
  g.log.unshift("Hot tea all round: +1 patience for everyone waiting.");
}
export function pickDraft(g, choice) {
  if (choice.kind === "keepsake") g.keepsakes.push(choice.id);
  else { const p = g.deck.find((x) => x.id === choice.id); if (p) g.waiting.push({ ...p, left: p.patience + 2 }); }
  g.route++;
  startRoute(g);
}
