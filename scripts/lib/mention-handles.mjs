// Ben, 11 Dec 2026: tag the people and places a story mentions, not only the news source (he added Sonia Solicari
// and the Museum of the Home to the 069 carousel by hand). The brief writer lists them in story.mentions (the people,
// institutions, venues, prizes and places the article names that are likely to have an Instagram account; never
// private individuals). A name goes into the caption only once Ben has checked its handle on the account itself (as
// for source-handles.mjs and type-handles.mjs): a plain name adds nothing to the caption, so until then it is left out
// and the morning message lists it under "Handles to find".
export const MENTION_HANDLES = {
  "Hong Kong": "discoverhongkong",   // Ben, 31 Dec 2026 (Hong Kong Tourism Board; linked from discoverhongkong.com/eng/hktb.html)
};
const tag = (name) => `@${MENTION_HANDLES[name].replace(/^@/, "")}`;
const list = (xs) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);
// "With @a and @b": only names with a checked handle (null when there are none)
export function withLine(mentions) {
  const xs = [...new Set((mentions || []).map((m) => String(m).trim()).filter((m) => MENTION_HANDLES[m]))].slice(0, 4);
  return xs.length ? `With ${list(xs.map(tag))}` : null;
}
// Names that still need a checked handle (for the morning message)
export const missingMentions = (mentions) => (mentions || []).filter((m) => !MENTION_HANDLES[m]);
