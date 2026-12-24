// The Twelve Posters of Christmas (Ben, 1 Dec 2026): the traditional twelve days. The BRIEFS run a day early, 24 December
// to 4 January (Ben, 23 Dec 2026), because each brief's posters go out the next day: so the posts on Instagram run
// Christmas Day to 5 January, the twelve days themselves.
// On those days the brief must be a Christmas story (from New Year's Day, New Year and winter festivities count too),
// every day has its own red-and-green palette with tints and shades, the typefaces come from a small festive set, and
// the brief carries photos of fairy lights for the light pattern every poster uses. No gold anywhere (STYLE.md).
// The ordinary colour wheel keeps turning underneath (colour.name and issue numbers carry on).
// Profile pictures follow the festive palettes instead (Ben, 24 Dec 2026): instagram/profile/dp-holly.png and so on,
// one per palette below in its lead colour, matched to the brief's own date like the story (Holly on 24 December,
// Laurel on 4 January), so festiveDay(today's London date) picks the picture. The wheel pictures come back on 5 January.

// Day 1 is the brief of 24 December (posted on Christmas Day); day 12 is the brief of 4 January (posted on 5 January).
export function festiveDay(date) {
  const y = +date.slice(0, 4), md = date.slice(5);
  const start = md >= "12-24" ? `${y}-12-24` : md <= "01-04" ? `${y - 1}-12-24` : null;
  if (!start) return 0;
  const t = (s) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
  const n = Math.round((t(date) - t(start)) / 86400000) + 1;
  return n >= 1 && n <= 12 ? n : 0;
}

// Twelve palettes, a red lead and a green lead alternating, each with the other colour as its dark (or mid), a frosty
// pale and a muted mid, so every day has both red and green. The highlight is never gold: frost blue or sugarplum.
export const FESTIVE_PALETTES = [
  { name: "Holly", colours: ["#D7263D", "#F4EFE6", "#7A8C7E", "#0F3B2C"] },
  { name: "Spruce", colours: ["#1E9E5A", "#EAF4EE", "#8E6E6E", "#4A0E17"] },
  { name: "Cranberry", colours: ["#B3123E", "#F6E9EC", "#6F8F7B", "#12352A"] },
  { name: "Ivy", colours: ["#3FAE49", "#EEF6E9", "#9A7070", "#3B0D12"] },
  { name: "Poinsettia", colours: ["#E8323C", "#FBEFE6", "#5F7F6C", "#0B2E24"] },
  { name: "Mistletoe", colours: ["#8CC63F", "#F2F7E8", "#8E5A5A", "#5A0F1A"] },
  { name: "Robin", colours: ["#E04A2F", "#F7EEE8", "#6E7F74", "#183A2F"] },
  { name: "Fir", colours: ["#13A05F", "#E4F1EA", "#A07D7D", "#3D0A12"] },
  { name: "Ruby", colours: ["#C21E56", "#F7E8EE", "#6C8A78", "#0E2C22"] },
  { name: "Mint", colours: ["#3DDC97", "#EAFBF3", "#A25E66", "#5C0B1E"] },
  { name: "Scarlet", colours: ["#F0302A", "#FDF0EA", "#5E7A68", "#102F25"] },
  { name: "Laurel", colours: ["#4C9A2A", "#EFF5E8", "#A06A6A", "#4D0B14"] },
];
const HIGHLIGHTS = [{ name: "Frost", hex: "#5FD0FF" }, { name: "Sugarplum", hex: "#D45CFF" }];

export function festiveFor(date) {
  const day = festiveDay(date);
  if (!day) return null;
  const p = FESTIVE_PALETTES[day - 1], h = HIGHLIGHTS[(day - 1) % 2];
  return {
    day, of: 12, title: "The Twelve Posters of Christmas", name: p.name,
    palette: { name: `Christmas · ${p.name}`, colours: p.colours },
    highlight: { ...h, use: "Sparingly, for a focal point: one small element that should catch the eye." },
    wheel: FESTIVE_PALETTES.map((x) => [x.name, x.colours[0]]),
  };
}

// What the story has to be, added to the brief's prompt.
export function festivePrompt(day) {
  const late = day >= 8;   // the briefs of 31 December to 4 January (posted 1 to 5 January)
  return `TODAY IS DAY ${day} OF THE TWELVE DAYS OF CHRISTMAS. For the twelve days the brief is "The Twelve Posters of Christmas": the story MUST be about Christmas or the festive season${late ? " (these posters go out from New Year's Day, so New Year and winter festivities, Twelfth Night and the end of the season count too)" : ""}: lights and decorations, food and baking, markets, winter weather and nature, traditions old and odd from around the world, gifts and toys, music, the science or history of something festive, a remarkable seasonal human story. Treat Christmas as a cultural season everyone can enjoy: avoid stories about religious doctrine or disputes, and everything else on the avoid list still applies. A run of festive briefs is the point, so a festive theme repeating is fine, but make each day's subject different (not two days about the same tradition, food or place). Headlines should feel festive without being twee.`;
}

// Photos of fairy lights added to every festive brief (as images with role "fairy-lights"): the light pattern each
// poster carries, taken from real photographs rather than drawn.
export const FAIRY_QUERIES = ["fairy lights bokeh", "string lights dark", "christmas lights close up"];
