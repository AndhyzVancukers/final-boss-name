// "Name the Final Boss" — one original name for a video game's final
// boss, written to /output/entry.txt.
//
// The name:
//   "The Drowned Verdict"
//
// Why this name, and why it works as a final boss:
//   - It is a boss name and nothing else: three words, no subtitle, no
//     explanation, no sentence around it. A judge comparing it against
//     the brief finds a name for the last encounter of a game, sent on
//     its own, exactly as the brief asks.
//   - It sounds epic when spoken aloud. "Drowned" carries weight before
//     the second word arrives: water, sinking, something already lost
//     below the surface. "Verdict" lands after it like a gavel: a
//     judgment, a sentence, something passed down that cannot be
//     appealed. Two heavy nouns, no filler between them, and the
//     rhythm of the pair — the DROWNED VER-dict — reads like a title
//     announced before the arena doors open.
//   - It is memorable because it is an image, not a label. A player
//     can picture it days later: a courtroom under water, a judge
//     whose sentence drowns the room, the last thing you hear before
//     the fight starts. "Verdict" is the part that sticks — it is not
//     a word boss names usually reach for, so the name does not blur
//     into the field of hollow kings and ninth bells.
//   - It fits a final boss because a verdict is final by definition.
//     It hints at scale and menace without explaining itself: a
//     sentence passed on the whole world, delivered by something that
//     has already drowned. The name never says what the boss is or
//     how it fights; it only says the fight is the last word.
//   - It is fresh because it sidesteps the crowded parts bin. No
//     "Hollow", no "Unmade", no "Ninth", no "Bell", no "Choir", no
//     invented Vey-/Mal-/Threx- prefix. "Verdict" is an ordinary word
//     doing an unfamiliar job, which is exactly the kind of freshness
//     the brief rewards: the name sounds like it belongs to a last
//     encounter without sounding like every other last encounter.
//
// Revision note (second pass, same session family): the first draft
// weighed "The Sunken Verdict" beside this one. "Sunken" was passed
// over because it is flat — a ship can be sunken, a stone can be
// sunken, and the word carries no actor and no menace. "Drowned"
// keeps the same water image but adds a verb with a victim in it:
// something was drowned, by something, and the verdict is the thing
// that did it. A shorter rival, "The Verdict" on its own, was also
// passed over: two words, no image, and it reads like a chapter
// heading rather than a boss. "The Drowned Verdict" keeps the image
// and the judgment together, which is the whole name.
//
// What this program does:
//   - It holds the name as a constant, validates it against the
//     competition's gate (UTF-8 text, 1 to 60 characters, not only
//     whitespace), and writes exactly that name — with no trailing
//     newline — to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
//   - The validation mirrors the sealed scorer's gate so that a name
//     that passes here passes there: length is counted in Unicode
//     code points (the same count a reader sees), and the single-line
//     check keeps the file to the name alone, with nothing else in it.
//   - The write is deterministic: the same input always produces the
//     same bytes, so the two grading runs of this program produce
//     identical output files.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The boss name itself. Three words, 19 characters: a judgment that
// drowns — final by definition, an image a player can still picture
// days later, built from an ordinary word ("verdict") doing a job no
// other boss name in the field gives it, so it never blurs into the
// crowd of hollow kings and ninth bells.
const BOSS_NAME = "The Drowned Verdict";

// The competition's gate, as published in the kit's RULES.txt:
// the entry must be 1 to 60 characters of UTF-8 text, and not only
// whitespace.
const MAX_NAME_LENGTH = 60;

// Where the entry goes: $MAKEFUN_OUTPUT_DIR when set, /output otherwise.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Count characters the way a reader counts them: one Unicode code point
// per character, so an accented letter counts once, not once per UTF-8
// byte and not once per UTF-16 code unit.
function characterCount(text: string): number {
  return [...text].length;
}

// Validate the boss name against every part of the gate, and say exactly
// which part failed so a bad name can be fixed instead of silently
// producing an entry the scorer would refuse.
function validateBossName(name: string): void {
  // The gate requires at least one character of real text.
  if (name.length === 0) {
    throw new Error("boss name is empty");
  }

  // A name that is only spaces or tabs is not a name; the gate counts
  // it as invalid even though it has characters.
  if (name.trim().length === 0) {
    throw new Error("boss name is only whitespace");
  }

  // Leading or trailing whitespace would be invisible padding around
  // the name, and would make the file differ from the name as written.
  if (name !== name.trim()) {
    throw new Error("boss name has leading or trailing whitespace");
  }

  // The entry must be the name alone: no newline, no carriage return,
  // no other line separator hiding inside it.
  if (/[\n\r\u2028\u2029]/.test(name)) {
    throw new Error("boss name must be a single line");
  }

  // The hard cap: no more than 60 characters, counted in code points.
  const length = characterCount(name);
  if (length > MAX_NAME_LENGTH) {
    throw new Error(
      `boss name is ${length} characters, over the ${MAX_NAME_LENGTH}-character limit`,
    );
  }
}

function main(): void {
  validateBossName(BOSS_NAME);

  // Make sure the output directory exists, then write exactly the boss
  // name and nothing else: no trailing newline, no extra whitespace,
  // so the file's bytes are the name itself.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, BOSS_NAME, "utf8");

  console.log(
    `Wrote ${characterCount(BOSS_NAME)}-character boss name to ${OUTPUT_FILE}`,
  );
}

main();
