// Scene timings in frames at 30 fps. The music in scripts/music.mjs follows these.
export const FPS = 30;
export const scenes = [
  { id: "open", dur: 180 },        // 0s   Most problems hide in plain sight
  { id: "name", dur: 210 },        // 6s   Robert Onuma. I fix what others miss.
  { id: "foundations", dur: 300 }, // 13s  Learn the machine. Then learn the money.
  { id: "captify", dur: 330 },     // 23s  Nobody asked.
  { id: "foresight", dur: 330 },   // 34s  The £20k-a-month leak.
  { id: "checkout", dur: 420 },    // 45s  Hired as an analyst. Trusted with the product.
  { id: "ai", dur: 270 },          // 59s  AI builds fast.
  { id: "quote", dur: 240 },       // 68s  A very strong member of our team.
  { id: "end", dur: 240 },         // 76s  Product. Delivery. Engineering. Available January 2027.
] as const;
export const TOTAL = scenes.reduce((a, s) => a + s.dur, 0); // 2520 = 84 s
export const startOf = (id: (typeof scenes)[number]["id"]) => {
  let t = 0;
  for (const s of scenes) { if (s.id === id) return t; t += s.dur; }
  return 0;
};
