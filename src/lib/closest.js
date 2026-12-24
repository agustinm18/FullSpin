// Automatic spelling help: finds the word or phrase closest to what was typed.

// How many slips to forgive. Short words get none, because one slip often makes another real word.
const slipsFor = (letters) => (letters < 4 ? 0 : letters < 7 ? 1 : letters < 11 ? 2 : 3);

// Little words people leave out or mix up, like "king of the hill" for "king of hill"
const LITTLE = new Set(["a", "an", "and", "at", "de", "in", "of", "on", "the", "to"]);
const mainWords = (text) => {
  const words = text.split(" ");
  const main = words.filter((word) => !LITTLE.has(word));
  return main.length ? main : words;
};

// A number is never a spelling mistake: "phase 11" isn't "phase 10", nor "henry vii" "henry vi".
const numbers = (words) => words.filter((word) => /\d/.test(word) || /^[ivx]+$/.test(word)).join(" ");

// Slips between two words: a letter missing, added, changed, or swapped with its neighbor.
function slips(a, b) {
  let older = [];
  let last = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1];
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (same ? 0 : 1));
      const swapped = i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1];
      if (swapped) row[j] = Math.min(row[j], older[j - 2] + 1);
    }
    older = last;
    last = row;
  }
  return last[b.length];
}

// "caat" is "cat" with a letter repeated by accident, a likelier slip than any other.
const REPEATED = 0.5;
const hasRepeat = (typed, word) =>
  typed.length === word.length + 1 &&
  [...typed].some((letter, i) => letter === typed[i - 1] && typed.slice(0, i) + typed.slice(i + 1) === word);

const isSwap = (a, b) => a.length === b.length && slips(a, b) === 1 && [...a].sort().join() === [...b].sort().join();
const swappedStart = (a, b) => a[0] === b[1] && a[1] === b[0];

// Slips between two single words, or Infinity if they are too different to be the same word.
function wordSlips(typed, word, isReal) {
  if (typed === word) return 0;
  const shorter = Math.min(typed.length, word.length);
  if (word.length > 2 && hasRepeat(typed, word)) return REPEATED;
  if (shorter > 2 && !typed.endsWith("ss") && (typed === `${word}s` || word === `${typed}s`)) return 1;
  // A real word was probably meant: "chicken" isn't a misspelled "cricket". Swapped letters are
  // the exception, because "sliver" for "silver" is nearly always a slip.
  if (isReal(typed) && !(typed.length > 3 && isSwap(typed, word))) return Infinity;
  const allowed = slipsFor(Math.max(typed.length, word.length));
  if (Math.abs(typed.length - word.length) > allowed) return Infinity;
  // People rarely get the first letter wrong, and "house" isn't a misspelled "mouse".
  const count = slips(typed, word);
  if ((shorter < 7 || count > 1) && typed[0] !== word[0] && !swappedStart(typed, word)) return Infinity;
  return count <= allowed ? count : Infinity;
}

const joined = (words) => words.join("");

function phraseSlips(typed, phrase, isReal) {
  // Only the spaces are wrong: "discoball" or "cricke tball"
  if (typed.replaceAll(" ", "") === phrase.replaceAll(" ", "")) return REPEATED;

  const a = mainWords(typed);
  const b = mainWords(phrase);
  if (numbers(a) !== numbers(b)) return Infinity;
  // A space is missing or added, so compare the whole thing as one word, with one slip at most.
  if (a.length !== b.length) {
    const count = wordSlips(joined(a), joined(b), isReal);
    return count <= 1 ? count + 1 : Infinity;
  }
  // Otherwise every word has to be close, so "fox terrier" never becomes "rat terrier".
  const sure = joined(b.filter((word, i) => word === a[i])).length; // letters in words that match exactly
  return a.reduce((sum, word, i) => {
    let count = wordSlips(word, b[i], isReal);
    // A short word can have a slip too when the rest is right: "bowler ht"
    if (count === Infinity && sure > 5 && !isReal(word) && word[0] === b[i][0] && slips(word, b[i]) === 1) count = 1;
    return sum + count;
  }, 0);
}

// options: [spelling, answer] pairs. isReal says whether a word is a real one. Returns the answer with the closest spelling, or null if
// nothing is close or two different answers are equally close.
export function closest(options, typed, isReal) {
  let best = null;
  let fewest = Infinity;
  for (const [spelling, answer] of options) {
    const count = phraseSlips(typed, spelling, isReal);
    if (count < fewest) {
      best = answer;
      fewest = count;
    } else if (count === fewest && answer !== best) {
      best = null;
    }
  }
  return best;
}
