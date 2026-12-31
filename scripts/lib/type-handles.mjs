// Instagram handles for the type designers and foundries credited in captions (Ben, 7 Dec 2026: @ them, so they
// might reshare). Keys are the names exactly as fonts.mjs and showcase.json's typeUsed write them. Only add a
// handle that has been checked on the account itself: a wrong guess tags a stranger. Names without a handle stay
// plain text in the caption. Instagram allows at most 20 @mentions a caption; a Type line uses three or four.
export const TYPE_HANDLES = {
  // foundries
  "Undercase Type": "undercasetype",   // Ben, 10 Dec 2026
  "Impallari Type": "impallaritype",   // Ben, 10 Dec 2026
  "Google Fonts": "googlefonts",   // Ben, 10 Dec 2026 (he sent the account)
  "Collletttivo": "collletttivo",   // Ben, 7 Dec 2026
  "Pangram Pangram": "pangram.pangram",   // Ben, 19 Dec 2026 (instagram.com/pangram.pangram)
  "Off Type": "off____type",   // Ben, 19 Dec 2026 (instagram.com/off____type)
  "Colophon Foundry": "colophonfoundry",   // Ben, 28 Dec 2026 (instagram.com/colophonfoundry)
  // "Velvetyne": "",
  "Tunera Type Foundry": "tunera.xyz",   // Ben, 7 Dec 2026
  // "The League of Moveable Type": "",
  // "Etcetera Type Co": "",
  // designers
  "Phaedra Charles": "phaedra.xyz",   // Ben, 10 Dec 2026
  "Flavia Zimbardi": "flaviazim",   // Ben, 10 Dec 2026
  "Rodrigo Fuenzalida": "erre.efe",   // Ben, 10 Dec 2026
  "Jordan Egstad": "jordanegstad",   // Ben, 10 Dec 2026
  "Maksym Kobuzan": "mkobuzan",   // Ben, 7 Dec 2026
  // "Luigi Gorlero": "",
  // "Nunzio Mazzaferro": "",
  "Production Type": "productiontype",   // Ben, 31 Dec 2026 (checked: linked from productiontype.com/about)
};

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Replace every known name in a credit string with its @handle (longest names first, so "Tre Seals and Micah Rich"
// style lists and foundry names inside brackets both work).
export function tagHandles(text) {
  let out = text;
  for (const [name, handle] of Object.entries(TYPE_HANDLES).sort((a, b) => b[0].length - a[0].length)) {
    if (!handle) continue;
    out = out.replace(new RegExp(`(^|[^@\\w])${esc(name)}(?![\\w])`, "g"), `$1@${handle.replace(/^@/, "")}`);
  }
  return out;
}
