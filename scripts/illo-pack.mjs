// Encrypted reference packs for the illustration machine without a new secret per pack (Ben, 3 Dec 2026: a second
// illustration style, "B", from a second set of other artists' references; the repo is public, so they're only ever
// stored encrypted).
// The workflow already holds ILLO_REFS_KEY. From it, each pack derives its own X25519 key pair; only the PUBLIC key is
// committed (illo-refs/<pack>.pub), so anyone can encrypt a pack to it here without knowing the secret, and only the
// workflow (which has the secret) can open it.
//   node scripts/illo-pack.mjs pubkey <pack>              (workflow) write illo-refs/<pack>.pub from ILLO_REFS_KEY
//   node scripts/illo-pack.mjs encrypt <pack> <file.tar>  (anywhere) write illo-refs/<pack>.tar.enc for that public key
//   node scripts/illo-pack.mjs decrypt <pack> <out.tar>   (workflow) open it again with ILLO_REFS_KEY
import { createHash, createPrivateKey, createPublicKey, generateKeyPairSync, diffieHellman, createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = join(new URL("../", import.meta.url).pathname, "experiments", "claude-posters", "illo-refs");
const [mode, pack, file, alt] = process.argv.slice(2);   // alt: another file name in illo-refs/ for the .tar.enc (a second pack under the same key)
const encName = `${alt || pack}.tar.enc`;
if (!mode || !pack || !/^[a-z0-9-]+$/.test(pack)) { console.error("usage: illo-pack.mjs pubkey|encrypt|decrypt <pack> [file]"); process.exit(1); }
const MAGIC = Buffer.from("DPPACK1");
const SPKI = Buffer.from("302a300506032b656e032100", "hex"), PKCS8 = Buffer.from("302e020100300506032b656e04220420", "hex");
const rawPub = (k) => k.export({ format: "der", type: "spki" }).subarray(-32);
const pubFrom = (raw) => createPublicKey({ key: Buffer.concat([SPKI, raw]), format: "der", type: "spki" });
function packPrivate() {
  const secret = (process.env.ILLO_REFS_KEY || "").replace(/\s+/g, "");   // a key pasted on a phone can pick up spaces
  if (!secret) throw new Error("ILLO_REFS_KEY is not set");
  const d = createHash("sha256").update(`daily-poster illustration pack|${pack}|${secret}`).digest();
  return createPrivateKey({ key: Buffer.concat([PKCS8, d]), format: "der", type: "pkcs8" });
}
const aesKey = (priv, pub) => createHash("sha256").update(diffieHellman({ privateKey: priv, publicKey: pub })).digest();

if (mode === "pubkey") {
  writeFileSync(join(DIR, `${pack}.pub`), rawPub(createPublicKey(packPrivate())).toString("base64") + "\n");
  console.log(`wrote illo-refs/${pack}.pub`);
} else if (mode === "encrypt") {
  const recip = pubFrom(Buffer.from(readFileSync(join(DIR, `${pack}.pub`), "utf8").trim(), "base64"));
  const eph = generateKeyPairSync("x25519"), iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", aesKey(eph.privateKey, recip), iv);
  const body = Buffer.concat([c.update(readFileSync(file)), c.final()]);
  writeFileSync(join(DIR, encName), Buffer.concat([MAGIC, rawPub(eph.publicKey), iv, c.getAuthTag(), body]));
  console.log(`wrote illo-refs/${encName} (${body.length} bytes)`);
} else if (mode === "decrypt") {
  const b = readFileSync(join(DIR, encName));
  if (!b.subarray(0, 7).equals(MAGIC)) throw new Error("not a pack");
  const eph = pubFrom(b.subarray(7, 39)), iv = b.subarray(39, 51), tag = b.subarray(51, 67);
  const d = createDecipheriv("aes-256-gcm", aesKey(packPrivate(), eph), iv); d.setAuthTag(tag);
  writeFileSync(file, Buffer.concat([d.update(b.subarray(67)), d.final()]));
  console.log(`opened ${pack} into ${file}`);
} else throw new Error(`unknown mode ${mode}`);
