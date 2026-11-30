import { mkdirSync, writeFileSync } from "node:fs";

// One line defending a weird food combo: fries dipped in a milkshake.
// The defense argues on flavor logic + temperature + texture: hot, salty
// and crisp meeting cold, sweet and creamy is not a dare, it is the
// pairing salt and sugar were always heading toward. 142 characters,
// inside the gate's 1-199 character limit.
const ENTRY_LINE =
  "I dip fries in my milkshake because hot, salty, and crisp meeting cold, sweet, and creamy is the only peace treaty salt and sugar ever signed.";

// The gate only accepts 1-199 characters; fail loudly instead of
// submitting a line the scorer would refuse.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${ENTRY_LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY_LINE, "utf8");
