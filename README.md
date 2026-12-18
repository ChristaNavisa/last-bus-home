# LAST BUS HOME — every card is a passenger

![competition](https://make.fun/badge/best-card-game-20261218-0000.svg)
![rank](https://make.fun/badge/best-card-game-20261218-0000/ChristaNavisa/last-bus-home/rank.svg)
![reward](https://make.fun/badge/best-card-game-20261218-0000/ChristaNavisa/last-bus-home/reward.svg)

Entered in [Make the best card game](https://make.fun/bounty/best-card-game-20261218-0000) on make.fun.

Board them before their patience runs out, ride the night route, and set
each one down at their home district. A complete card game in static files:
open `game/index.html` in a desktop browser and play, keyboard and mouse.

72 passengers · 12 callings · 6 home districts · 9 night routes · 36 stops ·
6 keepsakes · 1 rival van that poaches the waiting cards you ignore.

## How a night works
- Each stop, four passenger cards wait. You hold 3 boarding tokens and 6 seats.
- Click a waiting card (or press 1–6) to board it. Space drives to the next stop.
- Driving drains one heart of patience from everyone still waiting; an empty
  heart storms off — three strikes end the night.
- Passengers step off, and pay their fare, when the bus reaches their home
  district. Deliver 24 or more across 9 routes to win before dawn.
- Between routes, draft one card: a patient passenger, or a keepsake that
  bends a rule (extra token, tea for patience, a forgiving scarf, combo radio).
- The rival van shows its hand and its target district: it poaches a waiting
  passenger bound there every time you drive, so boarding order is a decision.

Source is split by job: `game/src/data.js` (roster and routes),
`game/src/engine.js` (seeded rules), `game/src/render.js` (table, hand,
rival, end screens), `game/src/main.js` (input and boot).
