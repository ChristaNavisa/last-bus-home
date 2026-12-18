// LAST BUS HOME — roster, districts, routes and keepsakes.
export const DISTRICTS = [
  { id: "harbor", name: "Harbor", shape: "▲", color: "#2ec4b6" },
  { id: "market", name: "Market", shape: "●", color: "#ffb703" },
  { id: "campus", name: "Campus", shape: "■", color: "#ef476f" },
  { id: "garden", name: "Garden", shape: "◆", color: "#8ac926" },
  { id: "depot", name: "Depot", shape: "★", color: "#9b5de5" },
  { id: "hill", name: "Hillcrest", shape: "⬟", color: "#4cc9f0" },
];
const FIRST = ["Mara", "Jonas", "Priya", "Tomas", "Ines", "Kofi", "Lena", "Ravi", "Sofia", "Emil", "Nadia", "Oskar"];
const CALLINGS = ["night nurse", "violinist", "baker", "goalkeeper", "archivist", "ferry hand", "florist", "electrician", "poet", "midwife", "locksmith", "astronomer"];
const QUIPS = ["my cat waits up", "shift ends at dawn", "soup is still warm", "one stop, please", "rain in my shoes", "the porch light is on", "last tram missed me", "cake for my sister", "keys in my coat", "stars were loud tonight", "grandma counts my steps", "home before the bread rises"];
export const PASSENGERS = [];
for (let i = 0; i < 72; i++) {
  const d = DISTRICTS[i % 6];
  PASSENGERS.push({
    id: i,
    name: FIRST[i % 12] + " " + "ABCDEFGHJKLM"[Math.floor(i / 12)] + ".",
    calling: CALLINGS[(i * 5 + Math.floor(i / 12)) % 12],
    home: d.id,
    fare: 2 + ((i * 7) % 5),
    patience: 4 + ((i * 3) % 4),
    quip: QUIPS[(i * 11) % 12],
  });
}
export const ROUTES = [
  { name: "Route 9 · Harbor Loop", weather: "Clear night", stops: 6 },
  { name: "Route 4 · Market Rain", weather: "Rain: patience −1 faster", stops: 6 },
  { name: "Route 7 · Concert Rush", weather: "Rush: +1 waiting card", stops: 6 },
  { name: "Route 2 · Campus Lights", weather: "Clear night", stops: 6 },
  { name: "Route 5 · Garden Fog", weather: "Fog: rival van is bold", stops: 6 },
  { name: "Route 8 · Depot Shift", weather: "Shift change: +1 boarding token", stops: 6 },
  { name: "Route 3 · Hillcrest Wind", weather: "Wind: fares +1", stops: 6 },
  { name: "Route 6 · River Crossing", weather: "Clear night", stops: 6 },
  { name: "Route 1 · The Last Bus", weather: "Final run: every fare counts double", stops: 6 },
];
export const KEEPSAKES = [
  { id: "thermos", name: "Driver's Thermos", text: "+1 patience to everyone waiting, once per route" },
  { id: "bell", name: "Brass Bell", text: "+1 boarding token at every stop" },
  { id: "map", name: "Folded City Map", text: "See the rival van's next target district" },
  { id: "scarf", name: "Lost Scarf", text: "The first angry passenger each route forgives you" },
  { id: "radio", name: "Night Radio", text: "+2 fares for a combo of 3 or more delivered" },
  { id: "umbrella", name: "Spare Umbrella", text: "Rain no longer drains extra patience" },
];
export function districtOf(id) { return DISTRICTS.find((d) => d.id === id); }
