// Answers are stored in lower case. This is how they look on screen:
// "republic of the congo" becomes "Republic of the Congo".
const SMALL = new Set(["of", "the", "and", "a", "for", "in", "di", "de", "on", "to"]);
const CAPITALS = new Set(["ii", "iii", "iv", "vi", "viii", "tv", "cd", "dj", "uy", "vy"]);

export default function titleCase(text) {
  return text
    .split(" ")
    .map((word, i) => {
      if (CAPITALS.has(word)) return word.toUpperCase();
      if (i && SMALL.has(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}
