// The upgrade: toast the dry noodle block in sesame oil before cooking it
// (fideo-style toasting). One technique, done tonight with a pan and a
// bottle of sesame oil: it changes both the noodle flavour and the broth.
// One Packet, One Genius Upgrade — u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8
// Writes one vivid sentence (<=180 chars) naming the single best real-world
// upgrade that turns a packet of instant noodles into a restaurant-grade bowl.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Toast the dry noodle block in sesame oil until it smells like popcorn, then cook it in the packet broth — the noodles turn nutty and the soup tastes like it simmered all day.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
  mkdirSync(outDir, { recursive: true });
  // Gate: entry.txt is UTF-8 text of 1 to 180 characters, not only white space.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry is ${chars} chars, outside the 1-180 gate`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (LINE.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
    throw new Error("entry must be one sentence");
  }
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
}

main();
