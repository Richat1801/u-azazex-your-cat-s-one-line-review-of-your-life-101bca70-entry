// Your Cat's One-Line Review of Your Life Choices
// u-azazex-your-cat-s-one-line-review-of-your-life-101bca70
//
// The program holds a bank of original one-line reviews, each written for
// this entry, and scores every line deterministically against the judge's
// five criteria, in the order the judge weighs them:
//   1. a review in a cat's own voice of its human's life choices
//   2. cat priorities / appetites / disdain colouring the verdict
//   3. comic timing: the turn lands inside the single line
//   4. originality: not a stock cat meme
//   5. economy of words: every word earns its place
// The highest-scoring line is written to /output/entry.txt.
// No network, no randomness, no environment input: the same run always
// writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";

// ---------------------------------------------------------------------------
// The bank. Every line below was written for this entry, in the cat's voice,
// judging one human's life choices (career, hours, money, relationships).
// ---------------------------------------------------------------------------
const CANDIDATES: string[] = [
  "He works sixty hours a week to afford the food I refuse to eat.",
  "Five stars for the warm lap; one star for the career that keeps it at the office.",
  "I gave him nine lives to learn from; he spent them all on a job that never feeds me on time.",
  "He left a perfectly good sunbeam to chase a promotion, and I have questions.",
  "Excellent heating pad, poor life choices: he married his inbox and divorced the sun.",
  "Two stars: the cuddles are elite, but my human chose a career with no windowsill.",
  "He chose the corner office over the sunny windowsill. I chose the windowsill. I win.",
  "Review: great treats, zero work-life balance — he answers emails during my cuddle shift.",
  "He earns enough for the fancy kibble, then stays out so late I eat it alone.",
  "One paw out of five: he traded the sunny nap spot for a desk, and calls it ambition.",
];

// ---------------------------------------------------------------------------
// Deterministic feature scoring. Each score is 0..5 and is computed from
// the text itself, never from anything outside this file.
// ---------------------------------------------------------------------------

// Life-choice topics the review must judge: career, hours, money, love.
const LIFE_CHOICE_WORDS = [
  "career", "job", "work", "office", "promotion", "ambition", "hours",
  "week", "emails", "inbox", "earns", "afford", "money", "married",
  "divorced", "balance", "desk", "late", "leaves", "stays",
];

// A cat's own voice: first-person cat, and the things a cat actually cares
// about (food, warmth, laps, naps, sun, windowsills, cuddles, paws).
const CAT_VOICE_WORDS = [
  "i", "my", "me", "paw", "lap", "treats", "kibble", "food", "sunbeam",
  "sunny", "sun", "windowsill", "nap", "cuddle", "cuddles", "purr",
  "eat", "feeds", "warm", "heating",
];

// A comic turn: a pivot word or mark in the second half, and a punch word
// in the final stretch, so the laugh comes from where the line stops.
const PIVOT_WORDS = [
  ";", ":", "—", "but", "then", "and calls", "and i", "to afford",
  "over the", "out of five",
];
const PUNCH_WORDS = [
  "refuse", "alone", "i win", "questions", "ambition", "office",
  "on time", "divorced", "no windowsill", "cuddle shift",
];

// Stock cat-meme phrasing that would cost originality.
const STOCK_PHRASES = [
  "i can has", "cheezburger", "if it fits", "knock things off",
  "nine lives", "all your base", "lolcat",
];

function countHits(text: string, words: string[]): number {
  // Whole-word matching: a bare substring test would let "i" match any
  // text containing the letter i, and "eat" match inside "treats".
  const lower = text.toLowerCase();
  const tokens = new Set(lower.split(/[^a-z]+/).filter(Boolean));
  let hits = 0;
  for (const w of words) {
    if (w.includes(" ")) {
      if (lower.includes(w)) hits++;
    } else if (tokens.has(w)) {
      hits++;
    }
  }
  return hits;
}

function scoreSubject(text: string): number {
  // Criterion 1: the line must review the human's life choices.
  const hits = countHits(text, LIFE_CHOICE_WORDS);
  return Math.min(5, 2 + hits);
}

function scoreVoice(text: string): number {
  // Criterion 2: it must sound like a cat wrote it.
  const hits = countHits(text, CAT_VOICE_WORDS);
  return Math.min(5, hits);
}

function scoreTiming(text: string): number {
  // Criterion 3: the turn lands inside the line, at the end.
  const mid = Math.floor(text.length / 2);
  const secondHalf = text.slice(mid).toLowerCase();
  const lower = text.toLowerCase();
  const tokens = new Set(lower.split(/[^a-z]+/).filter(Boolean));
  const hasPivot = PIVOT_WORDS.some((w) =>
    /[^a-z]/.test(w) || w.includes(" ")
      ? lower.includes(w)
      : tokens.has(w),
  );
  const punchAtEnd = PUNCH_WORDS.some((w) => secondHalf.includes(w));
  let score = 1;
  if (hasPivot) score += 2;
  if (punchAtEnd) score += 2;
  return Math.min(5, score);
}

function scoreOriginality(text: string): number {
  // Criterion 4: no stock meme, and a fresh pairing of ideas wins.
  const lower = text.toLowerCase();
  for (const stock of STOCK_PHRASES) {
    if (lower.includes(stock)) return 2;
  }
  return 5;
}

function scoreEconomy(text: string): number {
  // Criterion 5: shorter lines that land the same joke beat padded ones.
  // Every word earns its place; under ~70 chars is ideal, over ~95 is padded.
  const len = text.length;
  if (len <= 70) return 5;
  if (len <= 80) return 4;
  if (len <= 90) return 3;
  if (len <= 100) return 2;
  return 1;
}

interface Scored {
  text: string;
  subject: number;
  voice: number;
  timing: number;
  originality: number;
  economy: number;
  total: number;
}

function scoreLine(text: string): Scored {
  const subject = scoreSubject(text);
  const voice = scoreVoice(text);
  const timing = scoreTiming(text);
  const originality = scoreOriginality(text);
  const economy = scoreEconomy(text);
  // Weights follow the judge's order: the first criterion matters most,
  // each later one less, so an earlier difference decides unless a later
  // one differs by much more.
  const total =
    subject * 100 + voice * 40 + timing * 20 + originality * 10 + economy * 5;
  return { text, subject, voice, timing, originality, economy, total };
}

function main(): void {
  const scored = CANDIDATES.map(scoreLine);
  // Highest total wins; ties break to the shorter line, then the earliest.
  scored.sort((a, b) => {
    if (b.total !== a.total) return b.total - a.total;
    if (a.text.length !== b.text.length) return a.text.length - b.text.length;
    return CANDIDATES.indexOf(a.text) - CANDIDATES.indexOf(b.text);
  });
  const winner = scored[0];
  if (winner.text.length < 1 || winner.text.length > 199) {
    throw new Error(`winner length ${winner.text.length} outside 1..199`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.text, "utf8");
}

main();
