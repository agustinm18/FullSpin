import { TYPOS } from "../data/typos.js";
import { closest } from "./closest.js";
import { plain } from "./plain.js";
import { isRealWord } from "./realWords.js";

// Like plain(), but also drops an optional last word: "navy blue" and "navy" match.
export const matcher = (optional) => (text) => {
  const words = plain(text);
  return optional && words.endsWith(` ${optional}`) ? words.slice(0, -optional.length - 1) : words;
};

// Finds what the player typed. Returns { value, tier }, or null if it isn't on the list.
export function findAnswer({ tiers, aliases = {}, optional }, typed) {
  const same = matcher(optional);
  const want = same(typed);
  if (!want) return null;
  const alias = Object.keys(aliases).find((a) => same(a) === want);
  const target = alias ? same(aliases[alias]) : want;
  for (let tier = 0; tier < tiers.length; tier++) {
    const value = tiers[tier].find((a) => same(a) === target);
    if (value) return { value, tier };
  }
  return null;
}

const typosOf = new Map(Object.entries(TYPOS).map(([answer, list]) => [plain(answer), list.split(", ")]));

// Every accepted spelling of a question's answers, as [spelling, answer] pairs
function spellingsOf({ tiers, aliases = {}, optional }) {
  const same = matcher(optional);
  const answers = new Map(tiers.flat().map((answer) => [same(answer), answer]));
  const others = Object.entries(aliases).map(([alias, answer]) => [same(alias), answers.get(same(answer))]);
  return [...answers, ...others];
}

// For something findAnswer turned down: the answer the player probably meant, or null.
// The hand-written mistypings go first, then the automatic matching.
export function suggestAnswer(question, typed) {
  const same = matcher(question.optional);
  const want = same(typed);
  if (!want) return null;
  const isListed = (answer) => typosOf.get(plain(answer))?.some((typo) => same(typo) === want);
  return question.tiers.flat().find(isListed) ?? closest(spellingsOf(question), want, isRealWord);
}
