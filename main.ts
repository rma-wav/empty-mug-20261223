// Empty Mug, 3 PM — one text, <=160 characters.
//
// RL one-liner method (applied before choosing the final line):
//
// IDEA FAMILIES (>=4) and CANDIDATES (>=20):
//
// Family A — needy text / relationship:
//  A1 hey. it's 3 p.m. and i'm still empty. not mad, just noticing
//     how fast you refill your phone battery.
//  A2 hey stranger. 3 p.m., empty again. should i ask the kettle,
//     or are we still pretending this is a relationship?
//  A3 it's 3 p.m. i'm empty. i've rehearsed this text 40 times.
//     the coaster says send it.
//  A4 hi. 3 p.m., still empty. even the printer gets fed more
//     often than this.
//  A5 hey. 3 p.m., empty. if this is a loyalty test, i am failing
//     beautifully and would like coffee.
//
// Family B — workplace / desk objects as witnesses:
//  B1 3 p.m. check-in: i'm empty, you're "in a meeting," and
//     somehow the water bottle got filled twice.
//  B2 not to be dramatic but it's 3 p.m., i'm empty, and the
//     stapler says this is how it starts.
//  B3 it's 3 p.m. and i'm empty. the plant got water. the laptop
//     got charge. i got a view.
//  B4 hi, it's 3 p.m. i'm empty. no rush, i'll just sit here being
//     a metaphor for your work-life balance.
//  B5 3 p.m. check-in from your mug: empty, patient, and one sigh
//     away from texting your manager.
//
// Family C — medical / emergency / morale:
//  C1 please refill me. it's 3 p.m. and i'm running on yesterday's
//     ring stain and pure delusion.
//  C2 emergency: 3 p.m., empty, morale critical. the tea bag next
//     door is making eye contact.
//  C3 please. it's 3 p.m. i'm empty and the afternoon is looking
//     at me like i owe it money.
//  C4 3 p.m. status: empty. i have seen things. mostly your
//     ceiling. coffee would help us both forget.
//  C5 not a crisis, just 3 p.m. and empty while you hydrate like
//     a houseplant with deadlines.
//
// Family D — jealousy / betrayal / other drinks:
//  D1 hey. 3 p.m., still empty. refill me before the water bottle
//     starts thinking it has a chance.
//  D2 hi from your desk. 3 p.m., empty, and the water bottle is
//     getting ideas above its station.
//  D3 3 p.m. and empty. do i need to start a group chat with the
//     kettle and your conscience?
//  D4 hey, 3 p.m. i'm empty and starting to understand why the
//     spoons left.
//  D5 refill? it's 3 p.m., i'm empty, and i've already told the
//     desk i'd be back by now.
//
// Family E — identity crisis / what a mug is for:
//  E1 3 p.m. update: still empty. i am now legally a tiny ceramic
//     bowl with abandonment issues.
//  E2 3 p.m. reminder that i am a mug, not a minimalist sculpture.
//     refill accordingly.
//  E3 it's 3 p.m. i'm empty. i've been sitting here holding air
//     like it's my job. refill me before i unionize.
//  E4 hi it's me, your mug. it's 3 p.m., i'm empty, and i've
//     started telling the desk plant things.
//  E5 hey. it's 3 p.m. and i'm still empty. refill me before i
//     accept i'm just a tiny bowl with abandonment issues.
//
// SCORING — 5 axes, 1-5 each: funny / in-voice (needy text) /
// on-subject (empty mug, 3 p.m., refill) / concrete anchor /
// deadpan twist in last clause. Top of the field:
//  A1  4/5/4/4/4 = 21   B3  5/3/4/5/5 = 22   C1  4/4/5/4/4 = 21
//  D1  4/5/5/4/4 = 22   E1  5/4/4/4/5 = 22   E5  5/5/5/5/5 = 25
//  A2  4/5/4/3/4 = 20   B1  4/4/4/5/4 = 21   E3  4/4/5/4/4 = 21
// Weak axes noted: B3 never actually begs; E1 reports instead of
// asking; A1's phone-battery twist is relatable but generic.
//
// PAIRWISE TOURNAMENT — top 5 (E5, B3, D1, E1, A1):
//  E5 vs A1: E5 wins — same needy opener, but the bowl/abandonment
//    twist could only be said by this mug; battery joke fits anyone.
//  B3 vs D1: D1 wins — B3 is a sharper list, but it observes; the
//    brief is begging, and D1 actually asks for the refill.
//  E1 vs D1: E1 wins on voice — "legally a tiny ceramic bowl" is
//    funnier than the water bottle's chances, though it lacks a plea.
//  Final, E5 vs E1: E5 wins — it keeps E1's identity-crisis twist,
//    adds the explicit "refill me" beg, opens like a real needy
//    text ("hey."), and lands the deadpan twist in the last clause.
//
// THREE COMPRESSIONS of the winner:
//  1. hey. it's 3 p.m. and i'm still empty. please refill me before
//     i accept that i'm just a tiny ceramic bowl with abandonment
//     issues.                                    (~124 chars, wordy)
//  2. hey. 3 p.m., still empty. refill me before i become a tiny
//     bowl with abandonment issues.             (~98 chars, loses
//     the resigned "accept i'm just" beat, which is the joke)
//  3. hey. it's 3 p.m. and i'm still empty. refill me before i
//     accept i'm just a tiny bowl with abandonment issues.
//     (109 chars — keeps opener, anchor, plea, and twist; chosen)
//
// Final pick targets 90-140 chars, one line, concrete 3 p.m. anchor,
// mug voice like a needy text, deadpan twist in the last clause.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "hey. it's 3 p.m. and i'm still empty. refill me before i accept i'm just a tiny bowl with abandonment issues.";

function validate(text: string): void {
  if (text.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > 160) {
    throw new Error(`entry is ${text.length} chars, limit is 160`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be exactly one line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

function main(): void {
  validate(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
  console.log(ENTRY);
}

main();
