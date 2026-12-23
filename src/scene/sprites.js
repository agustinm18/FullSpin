// Small hand-placed pixel sprites. One letter is one scene pixel.
const COLORS = {
  W: "#f5f8ff", w: "#b4c2dd", // suit white, shade
  V: "#14223f", v: "#69d2ff", // visor, glare
  O: "#ff8552", o: "#c8532f", // suit orange, shade
  G: "#4a5b82", g: "#2c3959", // pack and boots
  Y: "#ffd27a", y: "#d99a3e", // scarf
  T: "#17544d", t: "#0c3436", H: "#2f8a72", // trees
  R: "#4c5672", r: "#2b3350", // rocks
  B: "#78d8ff",
};

export function sprite(rows, colors = COLORS) {
  const c = document.createElement("canvas");
  c.width = Math.max(...rows.map((r) => r.length));
  c.height = rows.length;
  const x = c.getContext("2d");
  rows.forEach((row, j) =>
    [...row].forEach((ch, i) => {
      if (!colors[ch]) return;
      x.fillStyle = colors[ch];
      x.fillRect(i, j, 1, 1);
    })
  );
  return c;
}

export const HEAD = [
  "....WWWWWW....",
  "..WWWWWWWWW...",
  "..WWWVVVVVVW..",
  ".WWWVVVVvvVV..",
  ".wWWVVVVVvVV..",
  ".wWWVVVVVVVV..",
  "..wwWVVVVVW...",
  "...wwwWWWW....",
];
export const BODY = {
  still: ["..GGYYYYYY....", ".GGGOOOOOO....", ".GGgOOOOOOo...", ".GGgWOOOOOW...", "..ggoooOOO...."],
  swingA: ["..GGYYYYYY....", ".GGGOOOOOO....", ".GGgOOOOOOOO..", ".GGgoOOOOO.WW.", "..ggoooOOO...."],
  swingB: ["..GGYYYYYY....", ".GGGOOOOOO....", ".GGgOOOOOO....", "WOOOoOOOOO....", "W.ggoooOOO...."],
  up: ["W.GGYYYYYY..W.", "OOGGOOOOOO.OO.", ".OGgOOOOOOOO..", ".GGgoOOOOO....", "..ggoooOOO...."],
};
export const LEGS = {
  still: ["....ooo.OOO...", "....oo...OO...", "....oo...OO...", "....gg...GG...", "....ggg..GGG.."],
  a: ["....oooOOO....", "...oo...OOO...", "..oo......OO..", ".gg........GG.", ".g.........GGG"],
  b: ["....ooOOO.....", "....ooOOO.....", "...oo..OO.....", "..ggg..GG.....", ".......GGG...."],
  c: ["....OOOooo....", "...OO...ooo...", "..OO......oo..", ".GG........gg.", ".G.........ggg"],
  d: ["....OOooo.....", "....OOooo.....", "...OO..oo.....", "..GGG..gg.....", ".......ggg...."],
  fall: ["....ooo.OOO...", "...oo....OO...", "...gg.....GG..", "...ggg....GGG.", ".............."],
  crouch: ["..............", "..............", "...ooooOOOO...", "...oo....OO...", "...ggg...GGG.."],
};

export function makeSprites() {
  return {
    head: sprite(HEAD),
    props: [
      sprite(["...H...", "..HTT..", "..HTt..", ".HTTTt.", "..HTt..", ".HTTTt.", "HTTTTtt", "...t...", "...t..."]),
      sprite(["..H..", ".HTt.", ".HTt.", "HTTtt", ".HTt.", "HTTtt", "..t.."]),
      sprite(["..RRR...", ".RRRrr..", "RRRRrrr.", "RRRrrrrr"]),
      sprite([".RR.", "RRrr", "Rrrr"]),
      sprite(["...B...", "...w...", "...w...", "..www..", "...w...", "...w...", "..w.w..", ".w...w."]),
      // A cabin with its lights on, which shows up best on the night side
      sprite(["..rr......", ".RRRRRRRR.", "RRRRRRRRRR", ".GGGGGGGg.", ".GYYGGYYg.", ".GYYGGYYg.", ".GGGGGGGg."]),
      sprite(["...wwww...", ".wwBBwwww.", "wwwBBwwwgg", "wwwwwwwwgg"]),
    ],
  };
}

// A rounded ship with a glass dome. (x, y) is the centre of the hull.
export function drawShip(ctx, x, y, time, sprites, carrying, thrust) {
  const row = (cx, yy, half, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(cx - half), yy, Math.round(half * 2), 1);
  };
  const flame = 3 + Math.round(2 * thrust) + (Math.floor(time * 14) % 2);
  for (const ex of [-12, 12]) {
    for (let j = 0; j < flame; j++) {
      row(x + ex, y + 9 + j, 3 - (j * 3) / flame, j < 2 ? "#e9fbff" : j < 4 ? "#7fdcff" : "#3a8fe0");
    }
  }
  ctx.globalAlpha = 0.34;
  for (let j = 0; j < 13; j++) row(x, y - 15 + j, 11 * Math.sqrt(1 - ((12 - j) / 13) ** 2), "#8fe0ff");
  ctx.globalAlpha = 1;
  if (carrying) ctx.drawImage(sprites.head, Math.round(x - 7), y - 11);
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = "#e9fbff";
  ctx.fillRect(x - 7, y - 11, 1, 5);
  ctx.fillRect(x - 6, y - 13, 1, 2);
  ctx.globalAlpha = 1;
  for (let j = -4; j <= 6; j++) {
    const half = 23 * Math.sqrt(1 - ((j - 0.5) / 6.8) ** 2);
    row(x, y + j, half, j < -1 ? "#f5f8ff" : j < 1 ? "#ff8552" : j < 4 ? "#b4c2dd" : "#66779e");
    if (j < 1) row(x - half + 3, y + j, 3, j < -1 ? "#c9d5ea" : "#c8532f");
  }
  for (let i = -2; i <= 2; i++) {
    ctx.fillStyle = Math.floor(time * 3) % 5 === i + 2 ? "#ffe3a8" : "#4a5b82";
    ctx.fillRect(x + i * 8 - 1, y + 2, 2, 2);
  }
  row(x - 12, y + 7, 4, "#2c3959");
  row(x + 12, y + 7, 4, "#2c3959");
  row(x - 12, y + 8, 3, "#2c3959");
  row(x + 12, y + 8, 3, "#2c3959");
}
