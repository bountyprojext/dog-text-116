// A dog's nose keeps the archive his owner forgot.
// One sausage fell behind the fridge on March 3 and never came back;
// he has checked the spot three times a day ever since, while his
// owner reads the vigil as staring at empty air.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CAP = 160;
const DESTINATION = "/output/entry.txt";

// Vigil first, the owner's misreading second, the nose's verdict last.
const timeline =
  "Since March 3, I have guarded the sausage you dropped behind the " +
  "fridge at 7, noon and midnight. You think I stare at nothing. " +
  "Nothing never smelled this good.";

function assertSendable(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is empty");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.length > CAP) {
    throw new Error(`entry is ${text.length} chars, cap is ${CAP}`);
  }
}

assertSendable(timeline);
mkdirSync(dirname(DESTINATION), { recursive: true });
writeFileSync(DESTINATION, timeline + "\n", "utf8");
console.log(timeline);
console.log(`(${timeline.length}/${CAP} characters)`);
