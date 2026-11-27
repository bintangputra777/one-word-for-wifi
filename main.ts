// One Word for Your Wi-Fi — make.fun bounty
// u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72
//
// Entry: a single word describing home Wi-Fi as it is actually lived.
// Wi-Fi does not merely drop; it vanishes exactly when you need it most,
// mid-call, mid-upload, mid-game — then comes back pretending nothing
// happened. It ghosts you.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Ghosting";

// Gate (from the kit): /output/entry.txt must be UTF-8 text of 1 to 20
// characters, not only white space, and exactly one word. Refuse to write
// anything that fails it rather than submitting an invalid entry.
if (
  WORD.length < 1 ||
  WORD.length > 20 ||
  WORD.trim() !== WORD ||
  /\s/.test(WORD)
) {
  throw new Error("entry word fails the 1-20 character single-word gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(WORD);
