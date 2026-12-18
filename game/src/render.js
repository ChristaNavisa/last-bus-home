// Rendering: route map, bus seats, waiting hand, rival van, end screens.
import { DISTRICTS, ROUTES, KEEPSAKES, districtOf } from "./data.js";
import { currentDistrict, rivalTarget } from "./engine.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export function passengerCard(p, action) {
  const d = districtOf(p.home);
  const hearts = "♥".repeat(Math.max(0, p.left ?? p.patience)) + "♡".repeat(Math.max(0, p.patience - (p.left ?? p.patience)));
  return `<button class="card" data-act="${action}" style="--c:${d.color}">
    <span class="fare">${p.fare}◉</span><span class="shape">${d.shape}</span>
    <b>${esc(p.name)}</b><i>${esc(p.calling)}</i>
    <span class="home">home: ${d.name}</span>
    <span class="patience">${hearts}</span>
    <q>${esc(p.quip)}</q></button>`;
}
function routeMap(g) {
  const here = currentDistrict(g);
  const stops = DISTRICTS.map((d, i) => {
    const order = (g.route + i) % 6;
    const cls = d.id === here.id ? "now" : i < g.stop ? "done" : "";
    return `<span class="stop ${cls}" style="--c:${d.color}"><b>${d.shape}</b>${d.name}</span>`;
  }).join('<span class="rail"></span>');
  return `<div class="routemap">${stops}</div>`;
}
function hud(g) {
  return `<div class="hud">
    <span>🚌 ${ROUTES[g.route].name}</span><span>${ROUTES[g.route].weather}</span>
    <span class="big">Fares ${g.fares}◉</span><span>Delivered ${g.delivered}/24</span>
    <span class="strikes">Strikes ${"✖".repeat(g.strikes)}${"·".repeat(3 - g.strikes)}</span>
    <span>Boarding tokens ${"⬤".repeat(g.tokens)}</span>
    <span>Deck ${g.deck.length}</span></div>`;
}
export function renderPlay(g) {
  const target = rivalTarget(g);
  const seats = g.seats.map((p) => p
    ? `<div class="seat filled">${passengerCard(p, "none")}</div>`
    : `<div class="seat empty">empty seat</div>`).join("");
  const waiting = g.waiting.map((p, i) => passengerCard(p, "board:" + i)).join("");
  const rival = g.rivalHand.slice(-4).map((p) => `<span class="rivalcard" style="--c:${districtOf(p.home).color}">${districtOf(p.home).shape} ${esc(p.name)}</span>`).join("")
    || `<span class="rivalcard dim">no one poached yet</span>`;
  return `${hud(g)}${routeMap(g)}
  <section class="table">
    <div class="zone"><h2>🚌 Your bus — 6 seats</h2><div class="seats">${seats}</div></div>
    <div class="zone rival"><h2>🚐 Rival van hand (${g.rivalHand.length}) — hunting ${target.shape} ${target.name}</h2><div>${rival}</div>
      <p class="hint">It poaches a waiting ${target.name} passenger each time you drive. Board them first, or let it waste its grab.</p></div>
  </section>
  <section class="zone"><h2>🌧 Waiting at ${currentDistrict(g).name} — click a card to board (your hand)</h2>
    <div class="hand">${waiting || "<p>Nobody waiting. Drive on.</p>"}</div></section>
  <div class="actions">
    <button class="drive" data-act="drive">Drive to next stop ▸</button>
    ${g.keepsakes.includes("thermos") && !g.thermosUsed ? '<button data-act="thermos">☕ Pour tea (+1 patience)</button>' : ""}
    <span class="keeps">${g.keepsakes.map((id) => "✦ " + KEEPSAKES.find((k) => k.id === id).name).join("  ")}</span>
  </div>
  <div class="log">${g.log.map((l) => `<p>${esc(l)}</p>`).join("")}</div>`;
}
export function renderDraft(g) {
  const fresh = g.draft.map((p) => passengerCard({ ...p, left: p.patience + 2 }, "draftp:" + p.id)).join("");
  const keeps = KEEPSAKES.filter((k) => !g.keepsakes.includes(k.id)).slice(0, 3)
    .map((k) => `<button class="card keep" data-act="draftk:${k.id}"><span class="shape">✦</span><b>${k.name}</b><q>${k.text}</q></button>`).join("");
  return `${hud(g)}<h2 class="drafttitle">Route complete — draft 1 before ${ROUTES[g.route + 1].name}</h2>
  <p class="hint">Take a patient passenger into your hand, or a keepsake that bends a rule for the rest of the night.</p>
  <div class="hand">${fresh}${keeps}</div>
  <div class="log">${g.log.map((l) => `<p>${esc(l)}</p>`).join("")}</div>`;
}
export function renderEnd(g) {
  const win = g.screen === "win";
  return `<div class="end ${win ? "win" : "lose"}">
    <h2>${win ? "🌅 EVERYONE HOME" : "🌑 THE BUS GIVES UP"}</h2>
    <p>${win ? "Dawn over the depot. Every porch light you promised is on." : "Three passengers stormed off, or too few made it home. The night keeps the rest."}</p>
    <div class="scoreboard"><span>Delivered <b>${g.delivered}</b></span><span>Fares <b>${g.fares}◉</b></span>
    <span>Strikes <b>${g.strikes}/3</b></span><span>Rival poached <b>${g.rivalHand.length}</b></span>
    <span>Keepsakes <b>${g.keepsakes.length}</b></span></div>
    <button class="drive" data-act="restart">Drive another night ▸</button></div>`;
}
export function renderTitle(g) {
  return `<div class="title">
    <h1>LAST BUS HOME</h1>
    <p class="tag">Every card is a passenger. Board them before their patience runs out,
    ride the night route, and set each one down at their home district.</p>
    <p class="systems">72 passengers · 12 callings · 6 home districts · 9 night routes · 36 stops · 6 keepsakes · 1 rival van</p>
    <button class="drive" data-act="start">Start Route 9 ▸</button>
    <p class="hint">Click waiting cards to board (3 tokens a stop, 6 seats). Driving drains patience;
    an empty heart is a strike, three strikes end the night. Deliver 24+ by dawn to win.</p></div>
    ${renderPlayPreview(g)}`;
}
function renderPlayPreview(g) { return `<div class="preview">${renderPlay(g)}</div>`; }
