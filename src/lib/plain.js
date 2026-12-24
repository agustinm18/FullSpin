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
