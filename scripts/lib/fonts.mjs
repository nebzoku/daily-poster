// Curated Google Fonts pairings that work at poster scale.
// Each day Claude picks the one that best suits the story, and the designer
// must use it. Leading, tracking and case are left to the designer.

export const FONT_PAIRS = [
  { id: "big-shoulders", display: "Big Shoulders Display", text: "JetBrains Mono" },
  { id: "anton", display: "Anton", text: "IBM Plex Mono" },
  { id: "archivo", display: "Archivo Black", text: "Archivo" },
  { id: "bebas", display: "Bebas Neue", text: "Space Mono" },
  { id: "instrument", display: "Instrument Serif", text: "Inter Tight" },
  { id: "dm", display: "DM Serif Display", text: "DM Mono" },
  { id: "fraunces", display: "Fraunces", text: "Manrope" },
  { id: "syne", display: "Syne", text: "Space Grotesk" },
  { id: "unbounded", display: "Unbounded", text: "Geist Mono" },
  { id: "bricolage", display: "Bricolage Grotesque", text: "Geist" },
  { id: "oswald", display: "Oswald", text: "Source Serif 4" },
  { id: "abril", display: "Abril Fatface", text: "Karla" },
  { id: "caslon", display: "Libre Caslon Display", text: "Libre Franklin" },
  { id: "gloock", display: "Gloock", text: "Schibsted Grotesk" },
  { id: "familjen", display: "Familjen Grotesk", text: "Newsreader" },
  { id: "six-caps", display: "Six Caps", text: "Work Sans" },
  { id: "playfair", display: "Playfair Display", text: "Mulish" },
  { id: "bodoni", display: "Bodoni Moda", text: "Jost" },
  { id: "cormorant", display: "Cormorant Garamond", text: "Hanken Grotesk" },
  { id: "dela", display: "Dela Gothic One", text: "Red Hat Mono" },
  { id: "rubik-mono", display: "Rubik Mono One", text: "Rubik" },
  { id: "major-mono", display: "Major Mono Display", text: "Public Sans" },
  { id: "chivo", display: "Chivo", text: "Chivo Mono" },
  { id: "alfa", display: "Alfa Slab One", text: "Sora" },
  { id: "young-serif", display: "Young Serif", text: "Instrument Sans" },
  { id: "tenor", display: "Tenor Sans", text: "Spectral" },
  { id: "bowlby", display: "Bowlby One SC", text: "Overpass Mono" },
  { id: "darker", display: "Darker Grotesque", text: "Lora" },
  { id: "anybody", display: "Anybody", text: "Azeret Mono" },
  { id: "climate", display: "Climate Crisis", text: "Inter" },
  { id: "tilt", display: "Tilt Warp", text: "Atkinson Hyperlegible" },
  { id: "fjalla", display: "Fjalla One", text: "Crimson Pro" },
  { id: "zilla", display: "Zilla Slab", text: "IBM Plex Sans" },
  { id: "antonio", display: "Antonio", text: "PT Serif" },
  { id: "league-gothic", display: "League Gothic", text: "Sometype Mono" },
  { id: "poiret", display: "Poiret One", text: "Figtree" },
  // Added 30 Nov 2026 (Ben: more typefaces in the mix): newer Google display faces.
  { id: "funnel", display: "Funnel Display", text: "Funnel Sans" },
  { id: "host-grotesk", display: "Host Grotesk", text: "Gelasio" },
  { id: "jacquard", display: "Jacquard 24", text: "Barlow" },
  { id: "doto", display: "Doto", text: "Outfit" },
  { id: "handjet", display: "Handjet", text: "IBM Plex Serif" },
  { id: "orbitron", display: "Orbitron", text: "Share Tech Mono" },   // from The League of Moveable Type; Google hosts it

  // Libre faces from independent foundries (SIL Open Font License), hosted on the site in
  // site/fonts/libre. The headline face isn't in Figma, so the brief offers it as a download;
  // the text face is always a Google one, so a paste needs only one font installed.
  { id: "terminal-grotesque", display: "Terminal Grotesque", text: "Martian Mono",
    libre: { foundry: "Velvetyne", designer: "Raphaël Bastide", url: "https://velvetyne.fr/fonts/terminal-grotesque/" } },
  { id: "absans", display: "Absans", text: "Literata",
    libre: { foundry: "Collletttivo", designer: "Valerio Monopoli", url: "https://www.collletttivo.it/typefaces/absans" } },
  { id: "mattone", display: "Mattone", text: "Albert Sans",
    libre: { foundry: "Collletttivo", designer: "Nunzio Mazzaferro", url: "https://www.collletttivo.it/typefaces/mattone" } },
  { id: "necto-mono", display: "Necto Mono", text: "Libre Baskerville",
    libre: { foundry: "Collletttivo", designer: "Marco Condello", url: "https://www.collletttivo.it/typefaces/necto-mono" } },
  { id: "ortica", display: "Ortica Linear", text: "Onest",
    libre: { foundry: "Collletttivo", designer: "Benedetta Bovani", url: "https://www.collletttivo.it/typefaces/ortica" } },
  { id: "ribes", display: "Ribes", text: "Fragment Mono",
    libre: { foundry: "Collletttivo", designer: "Luigi Gorlero", url: "https://www.collletttivo.it/typefaces/ribes" } },
  // Added 30 Nov 2026 (Ben downloaded them from Collletttivo, all SIL OFL).
  { id: "apfel-grotezk", display: "Apfel Grotezk", text: "EB Garamond",
    libre: { foundry: "Collletttivo", designer: "Luigi Gorlero", url: "https://www.collletttivo.it/typefaces/apfel-grotezk" } },
  { id: "aujournuit", display: "Aujournuit", text: "Inconsolata",
    libre: { foundry: "Collletttivo", designer: "Teo Gaudet", url: "https://www.collletttivo.it/typefaces/aujournuit" } },
  { id: "coconat", display: "Coconat", text: "Be Vietnam Pro",
    libre: { foundry: "Collletttivo", designer: "Sara Lavazza", url: "https://www.collletttivo.it/typefaces/coconat" } },
  { id: "halibut", display: "Halibut", text: "Cardo",
    libre: { foundry: "Collletttivo", designer: "Matteo Maggi", url: "https://www.collletttivo.it/typefaces/halibut" } },
  { id: "mazius-display", display: "Mazius Display", text: "Red Hat Text",
    libre: { foundry: "Collletttivo", designer: "Alberto Casagrande", url: "https://www.collletttivo.it/typefaces/mazius-display" } },
  { id: "ronzino", display: "Ronzino", text: "Libre Caslon Text",
    libre: { foundry: "Collletttivo", designer: "Luigi Gorlero and Nunzio Mazzaferro", url: "https://www.collletttivo.it/typefaces/ronzino" } },
  { id: "sinistre", display: "Sinistre", text: "Spline Sans Mono",
    libre: { foundry: "Collletttivo", designer: "Jules Durand", url: "https://www.collletttivo.it/typefaces/sinistre" } },
  { id: "sprat", display: "Sprat", text: "Epilogue",
    libre: { foundry: "Collletttivo", designer: "Ethan Nakache", url: "https://www.collletttivo.it/typefaces/sprat" } },
  // Added 30 Nov 2026: The League of Moveable Type and Tunera Type Foundry (SIL OFL).
  { id: "blackout", display: "Blackout", text: "Courier Prime",
    libre: { foundry: "The League of Moveable Type", designer: "Tyler Finck", url: "https://www.theleagueofmoveabletype.com/blackout" } },
  { id: "chunk", display: "Chunk Five", text: "Nunito Sans",
    libre: { foundry: "The League of Moveable Type", designer: "Meredith Mandel", url: "https://www.theleagueofmoveabletype.com/chunk" } },
  { id: "the-neue-black", display: "The Neue Black", text: "Crimson Text",
    libre: { foundry: "The League of Moveable Type", designer: "Tre Seals and Micah Rich", url: "https://www.theleagueofmoveabletype.com/the-neue-black" } },
  { id: "nyght-serif", display: "Nyght Serif", text: "Archivo Narrow",
    libre: { foundry: "Tunera Type Foundry", designer: "Maksym Kobuzan", url: "https://www.tunera.xyz/" } },
];

// The Twelve Posters of Christmas (Ben, 1 Dec 2026): on the twelve days (scripts/lib/festive.mjs) the pairing comes
// from this festive set instead: blackletter, engraved and carol-book faces, no novelty Christmas fonts.
export const FESTIVE_PAIRS = [
  { id: "unifraktur", display: "UnifrakturMaguntia", text: "IM Fell English" },
  { id: "grenze-gotisch", display: "Grenze Gotisch", text: "Grenze" },
  { id: "cinzel-decorative", display: "Cinzel Decorative", text: "Cormorant Garamond" },
  { id: "pirata", display: "Pirata One", text: "Spline Sans Mono" },
  { id: "im-fell-sc", display: "IM Fell English SC", text: "Spectral" },
  { id: "texturina", display: "Texturina", text: "DM Mono" },
  { id: "bodoni-moda", display: "Bodoni Moda", text: "Jost" },
  { id: "dm-serif", display: "DM Serif Display", text: "Courier Prime" },
];

// No typeface may appear in two briefs within this many days.
export const TYPE_COOLDOWN_DAYS = 14;

// Pairings whose faces haven't been used recently. `recent` is a list of earlier briefs.
// If too few are left (it shouldn't happen with this list), relax to a week, then to anything.
export function availablePairs(recent, date, daysBetween, list = FONT_PAIRS) {
  const usedWithin = (days) => {
    const used = new Set();
    for (const b of recent) {
      if (!b || !b.type || b.date === date) continue;
      const age = daysBetween(b.date, date);
      if (age > 0 && age <= days) { used.add(b.type.display); used.add(b.type.text); }
    }
    return used;
  };
  for (const days of [TYPE_COOLDOWN_DAYS, 7, 0]) {
    const used = usedWithin(days);
    const ok = list.filter((f) => !used.has(f.display) && !used.has(f.text));
    if (ok.length >= 3) return ok;
  }
  return list;
}

export function fontPair(id) {
  return [...FONT_PAIRS, ...FESTIVE_PAIRS].find((f) => f.id === id) || FONT_PAIRS[0];
}

const plus = (n) => n.replace(/ /g, "+");

// Stylesheet for the proof, and specimen pages so the designer can download them.
// Libre pairings use the site's own stylesheet (the libre face plus the Google text face),
// link the headline face to its foundry page, and add a zip of the font files and licence.
export function fontAssets(pair) {
  if (pair.libre) return {
    css: `/fonts/libre/${pair.id}.css`,
    displayUrl: pair.libre.url,
    textUrl: `https://fonts.google.com/specimen/${plus(pair.text)}`,
    download: `/fonts/libre/${pair.id}.zip`,
  };
  return {
    css: `https://fonts.googleapis.com/css2?family=${plus(pair.display)}&family=${plus(pair.text)}&display=swap`,
    displayUrl: `https://fonts.google.com/specimen/${plus(pair.display)}`,
    textUrl: `https://fonts.google.com/specimen/${plus(pair.text)}`,
  };
}
