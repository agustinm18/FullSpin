// Strips what shouldn't matter: capitals, accents, punctuation, spacing and a leading "the", "a" or "an".
// "The  Barnard’s Star." and "barnards star" both become "barnards star".
export const plain = (text) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['‘’.!?]/g, "")
    .replace(/&/g, " and ")
    .replace(/[-\s]+/g, " ")
    .trim()
    .replace(/^(the|a|an) /, "");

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
