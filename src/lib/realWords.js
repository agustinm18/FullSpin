import { CROSSWORDS } from "../data/crosswords.js";
import { GROUP_SETS } from "../data/groups.js";
import { MORE_WORDS } from "../data/moreWords.js";
import { QUESTIONS } from "../data/questions.js";
import { plain } from "./plain.js";

// Real words, so a wrong guess isn't mistaken for a spelling mistake. The puzzles themselves
// supply thousands of them, and moreWords.js adds everyday words they don't have.
const texts = [
  MORE_WORDS,
  JSON.stringify([CROSSWORDS, GROUP_SETS]),
  ...QUESTIONS.flatMap((question) => [question.text, ...question.tiers.flat()]),
];
const words = new Set(texts.flatMap((text) => plain(text.replace(/[^\p{L}\p{M}'‘’]+/gu, " ")).split(" ")));

export const isRealWord = (word) => words.has(word);
