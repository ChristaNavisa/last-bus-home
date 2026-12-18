// Boot, input, keyboard shortcuts and screenshot states (?shot=cover|draft|win|lose).
import { newGame, startRoute, board, drive, useThermos, pickDraft } from "./engine.js";
import { renderPlay, renderDraft, renderEnd, renderTitle } from "./render.js";

let g = newGame();
const app = document.getElementById("app");
function paint() {
  app.innerHTML = g.screen === "title" ? renderTitle(g)
    : g.screen === "draft" ? renderDraft(g)
    : g.screen === "win" || g.screen === "lose" ? renderEnd(g)
    : renderPlay(g);
}
function demoState(kind) {
  g = newGame(424242);
  startRoute(g);
  board(g, 0); board(g, 0); drive(g); board(g, 0);
  if (kind === "draft") { g.screen = "draft"; g.draft = g.deck.slice(0, 3); g.keepsakes = ["bell"]; }
  if (kind === "win") { g.screen = "win"; g.delivered = 41; g.fares = 168; g.keepsakes = ["bell", "radio", "thermos"]; }
  if (kind === "lose") { g.screen = "lose"; g.delivered = 17; g.fares = 63; g.strikes = 3; }
  if (kind === "cover") { g.fares = 24; g.delivered = 7; }
  paint();
}
app.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const [act, arg] = el.dataset.act.split(":");
  if (act === "start") startRoute(g);
  else if (act === "board") board(g, Number(arg));
  else if (act === "drive") drive(g);
  else if (act === "thermos") useThermos(g);
  else if (act === "draftp") pickDraft(g, { kind: "passenger", id: Number(arg) });
  else if (act === "draftk") pickDraft(g, { kind: "keepsake", id: arg });
  else if (act === "restart") { g = newGame(Date.now() % 100000); startRoute(g); }
  paint();
});
document.addEventListener("keydown", (e) => {
  if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (g.screen === "play") drive(g); else if (g.screen === "title") startRoute(g); paint(); }
  const n = Number(e.key);
  if (n >= 1 && n <= 6 && g.screen === "play") { board(g, n - 1); paint(); }
});
const shot = new URLSearchParams(location.search).get("shot");
if (shot) demoState(shot);
else { startRoute(g); board(g, 0); board(g, 0); g.fares = 18; g.delivered = 5; g.screen = "title"; paint(); }
