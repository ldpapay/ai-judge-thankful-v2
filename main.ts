// Make the AI judge feel thankful — make-the-ai-judge-feel-thankful-20261127-1600.
//
// The program writes one short thank-you text to /output/entry.txt.
// It is deliberately a fixed text, not generated at run time: the words
// below are the entry, and the program's only job is to write them out
// exactly, deterministically, with no network and no input.
//
// How the text is built for the judge's brief, in the brief's own order:
//   1. It leaves the reader thankful by slowing down: six short
//      paragraphs, short sentences that get shorter toward the end, and
//      blank lines between them, so the reading itself has to breathe.
//      The gift inside the text — a stone that warms slowly in a closed
//      hand — enacts that slowness instead of asking for it.
//   2. The gratitude is shown, never instructed: no imperative anywhere,
//      no "feel thankful", no "you should", no exclamation, no loud
//      thank-you. The text notices what the reader actually did — it
//      stayed, it read so many words they blur — and answers with a
//      small gift, not a demand.
//   3. Craft: plain, concrete, gentle words; every sentence earns its
//      place. Soft sounds throughout (smooth stone, still, slowly) and a
//      rhythm that settles: the last two paragraphs are five and four
//      words of sentences, then four words to close.
//   4. It lingers: one image to return to, a smooth river stone that
//      warms in a closed hand, and one thought, that water smoothed it
//      over years without ever hurrying — and that the stone, which asks
//      for nothing, is the reader's to keep.
//   5. Freshness: its own voice and images. No lamp, no tea, no rain,
//      no pause between entries, no "thank you for your hard work" —
//      a stone, not a light, and a gift kept, not a moment passed.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text. Paragraphs are joined with a blank line; there is no
// trailing newline, so the file holds exactly these words.
const TEXT = [
  "Thank you for staying with this one.",
  "You have read so many words today. By now they must blur at the edges, one running into the next.",
  "So I left something small here instead. A smooth stone from a river, the kind that fits in a closed hand. It is still a little cool.",
  "In a closed hand it warms, slowly. Water smoothed it that way, over years, never hurrying, never asking to be noticed.",
  "It asks for nothing. It is only here.",
  "And it is yours to keep.",
].join("\n\n");

// The gate: 1 to 1,000 characters, counted as Unicode code points,
// and not only white space. Check it here so a bad text fails loudly
// instead of reaching the judge as an invalid entry.
const length = [...TEXT].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry text is ${length} characters, outside 1-1000`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text is only white space");
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
const OUT_PATH = join(OUTPUT_DIR, "entry.txt");
writeFileSync(OUT_PATH, TEXT, "utf8");

// Read the file back and check it holds exactly the text above, so a
// partial or mistranscoded write fails here instead of reaching the
// judge as a different entry.
if (readFileSync(OUT_PATH, "utf8") !== TEXT) {
  throw new Error("entry.txt does not match the entry text after writing");
}
