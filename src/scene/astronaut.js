import { FAMILY_COLORS } from "../data/colors.js";
import { BODY, HEAD, LEGS, sprite } from "./sprites.js";

// Jetpack stages run from 1 to 18, in six families of three: silver, teal, violet,
// gold, nova and cosmic. Each stage adds tanks, wings or jets.
const FAMILY = [
  null,
  { light: "#f2f6ff", mid: "#b3bfd8", dark: "#66769a", trim: "#ff8552", glow: "#ffd9a8", wing: ["#ffb08c", "#ff8552", "#b8482a"] },
  { light: "#eafff9", mid: "#4be8c0", dark: "#168a7c", trim: "#0d5f70", glow: "#d6fff4", wing: ["#b6fff0", "#2fcfae", "#0f7280"] },
  { light: "#f0d9ff", mid: "#b25cff", dark: "#5f28b4", trim: "#ff9df2", glow: "#ffffff", wing: ["#ecd0ff", "#a44cf5", "#5a24a8"] },
  { light: "#fffbe6", mid: "#ffd75e", dark: "#c97f22", trim: "#67e6ff", glow: "#ffffff", wing: ["#fffbe0", "#ffd04a", "#cf8426"] },
  { light: "#ffe3ea", mid: "#ff4f7d", dark: "#a01745", trim: "#ffd75e", glow: "#fff6c8", wing: ["#ffd0db", "#ff3f72", "#98143f"] },
  { light: "#ffffff", mid: "#d6efff", dark: "#7b9fe6", trim: "#ff8ad8", glow: "#ffffff", wing: ["#ffffff", "#c9e6ff", "#7f9fe8"] },
];

// tanks: how many. wings: [start height, slope, length, thickness], all pointing backwards.
const STAGES = [
  null,
  { tanks: 1, tall: 8, wings: [] },
  { tanks: 1, tall: 10, wings: [[6, 0.7, 5, 3]] },
  { tanks: 2, tall: 10, wings: [[6, 0.7, 5, 3]] },
  { tanks: 2, tall: 11, wings: [[3, -0.5, 5, 3]] },
  { tanks: 2, tall: 12, wings: [[4, -0.7, 8, 4], [8, 0.5, 5, 3]] },
  { tanks: 3, tall: 12, wings: [[4, -0.6, 8, 4], [8, 0.55, 8, 4]] },
  { tanks: 1, tall: 13, core: true, wings: [[5, -0.85, 11, 4], [8, 0.5, 8, 4]] },
  { tanks: 2, tall: 13, core: true, wings: [[5, -0.8, 12, 5], [9, 0.55, 10, 4]] },
  { tanks: 3, tall: 13, core: true, wings: [[4, -0.95, 11, 4], [6, -0.15, 12, 4], [9, 0.6, 10, 4]] },
  { tanks: 2, tall: 14, core: true, wings: [[5, -0.8, 14, 5], [9, 0.65, 13, 5]] },
  { tanks: 3, tall: 14, core: true, wings: [[4, -0.95, 13, 5], [7, -0.05, 14, 4], [10, 0.65, 13, 5]] },
  { tanks: 3, tall: 14, core: true, wings: [[3, -1.1, 13, 5], [5, -0.4, 15, 5], [8, 0.25, 15, 5], [11, 0.75, 12, 5]] },
  { tanks: 3, tall: 15, core: true, wings: [[3, -1.2, 14, 6], [5, -0.45, 16, 6], [8, 0.25, 16, 6], [11, 0.8, 13, 6]] },
  { tanks: 3, tall: 15, core: true, halo: 1, wings: [[3, -1.2, 14, 6], [5, -0.45, 17, 6], [8, 0.25, 17, 6], [11, 0.8, 13, 6]] },
  { tanks: 4, tall: 15, core: true, halo: 1, wings: [[3, -1.2, 14, 6], [5, -0.45, 17, 6], [8, 0.25, 17, 6], [11, 0.8, 13, 6]] },
  { tanks: 3, tall: 15, core: true, halo: 1, tips: true, wings: [[3, -1.2, 15, 6], [5, -0.45, 18, 6], [8, 0.25, 18, 6], [11, 0.8, 14, 6]] },
  { tanks: 4, tall: 15, core: true, halo: 1, tips: true, wings: [[2, -1.4, 13, 6], [4, -0.75, 17, 6], [6, -0.15, 19, 6], [9, 0.4, 17, 6], [11, 0.95, 12, 5]] },
  { tanks: 4, tall: 16, core: true, halo: 2, tips: true, wings: [[2, -1.4, 14, 7], [4, -0.8, 18, 7], [6, -0.2, 21, 7], [9, 0.35, 19, 7], [12, 0.9, 14, 6]] },
];
export const MAX_STAGE = STAGES.length - 1;

export const familyOf = (stage) => Math.max(1, Math.ceil(stage / 3));
// Strength of the effects, from 1 at the first stage to 4 at the last
export const powerOf = (stage) => (stage ? 1 + ((stage - 1) / (MAX_STAGE - 1)) * 3 : 0);

const FLAMES = [
  null,
  ["#fff6dc", "#ffc04d", "#ff7a33", "#d8432a"],
  ["#f2fffb", "#7dffe0", "#22d3c0", "#1487c4"],
  ["#ffffff", "#f3b4ff", "#c061ff", "#6b38e8"],
  ["#ffffff", "#fff0a0", "#ffc233", "#f0802a"],
  ["#ffffff", "#ffd0a0", "#ff5f8a", "#b01e6a"],
  ["#ffffff", "#fff0a0", "#ff8ad8", "#5fd4ff"],
];
const RAINBOW = ["#ff7ad0", "#ffb35c", "#fff07a", "#7dffb0", "#6fd0ff"];

// How far the pack sticks out behind the runner's back
export const reachOf = (stage) =>
  stage ? STAGES[stage].tanks * 4 - 2 + Math.max(0, ...STAGES[stage].wings.map((w) => w[2])) : 0;

const POSES = {
  still: ["still", "still"],
  run0: ["swingA", "a"],
  run1: ["still", "b"],
  run2: ["swingB", "c"],
  run3: ["still", "d"],
  fall: ["up", "fall"],
  fly: ["swingA", "fall"],
  crouch: ["up", "crouch"],
};

// Room round the runner for the biggest pack
const W = 58, H = 40;
const BODY_X = 40, BODY_Y = 16; // where the body sits in that space
const FEET = BODY_Y + 18;
const NOZZLE = BODY_Y + 15; // where the flames start
const TANK_W = 4;
const MID_X = BODY_X + 7; // the runner's centre line

const cache = new Map();
const cached = (key, make) => {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key);
};

function canvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

const tankX = (n) => BODY_X + 2 - TANK_W - n * TANK_W; // left edge of the nth tank from the suit

function drawPack(x, stage) {
  const { tanks, tall, wings, core, halo = 0, tips } = STAGES[stage];
  const c = FAMILY[familyOf(stage)];
  const dot = (color, left, top, w = 1, h = 1) => {
    x.fillStyle = color;
    x.fillRect(Math.round(left), Math.round(top), w, h);
  };
  const top = NOZZLE - 1 - tall;
  const back = tankX(tanks - 1);

  for (let ring = 0; ring < halo; ring++) {
    const steps = 90 + ring * 30;
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const gap = i % 7 >= 5;
      dot(gap ? c.trim : "#fff3b8", back + 4 + Math.cos(a) * (9 + ring * 4), top + 7 + Math.sin(a) * (12 + ring * 3.5));
    }
  }

  wings.forEach(([start, slope, length, thick], n) => {
    for (let i = 0; i < length; i++) {
      const k = i / length;
      const deep = Math.max(1, Math.round((thick + 2) * (1 - k) ** 0.65));
      const y = top + start + slope * i;
      const left = back + 1 - i;
      dot(c.wing[1], left, y, 1, deep);
      dot(c.wing[0], left, y);
      if (deep > 2) dot(c.wing[2], left, y + deep - 1);
      if (tips && k > 0.45) dot(RAINBOW[n], left, y, 1, deep);
    }
  });

  for (let n = tanks - 1; n >= 0; n--) {
    // The tank nearest the suit is tallest
    const h = tall - n * 2;
    const left = tankX(n);
    const y = NOZZLE - 1 - h;
    dot(c.mid, left + 1, y, 2);
    dot(c.light, left, y + 1, 2, h - 1);
    dot(c.mid, left + 1, y + 1, 2, h - 1);
    dot(c.dark, left + 3, y + 1, 1, h - 1);
    dot(c.trim, left, y + Math.round(h * 0.62), 4);
    dot("#34415f", left + 1, NOZZLE - 1, 2);
  }

  if (core) {
    const cy = top + 5;
    const left = tankX(0);
    dot(c.trim, left, cy, 4, 4);
    dot(c.glow, left + 1, cy + 1, 2, 2);
  }
}

function compose(pose, level) {
  return cached(`${pose}/${level}`, () => {
    const c = canvas(W, H);
    const x = c.getContext("2d");
    if (level) drawPack(x, level);
    const [body, legs] = POSES[pose];
    const crouch = pose === "crouch";
    const rows = [...HEAD, ...BODY[body], ...(crouch ? LEGS.crouch.slice(2) : LEGS[legs])];
    x.drawImage(sprite(rows), BODY_X, BODY_Y + (crouch ? 2 : 0));
    return c;
  });
}

// Scale3x: triples pixel art and smooths its diagonals, so close-ups gain detail.
function enlarge(source) {
  const { width: w, height: h } = source;
  const src = new Uint32Array(source.getContext("2d").getImageData(0, 0, w, h).data.buffer);
  const out = canvas(w * 3, h * 3);
  const image = new ImageData(w * 3, h * 3);
  const dst = new Uint32Array(image.data.buffer);
  const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : src[y * w + x]);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const [a, b, c, d, e, f, g, i, j] = [
        at(x - 1, y - 1), at(x, y - 1), at(x + 1, y - 1),
        at(x - 1, y), at(x, y), at(x + 1, y),
        at(x - 1, y + 1), at(x, y + 1), at(x + 1, y + 1),
      ];
      const db = d === b && d !== i && b !== f;
      const bf = b === f && b !== d && f !== i;
      const id = i === d && i !== f && d !== b;
      const fi = f === i && f !== b && i !== d;
      const nine = [
        db ? d : e, (db && e !== c) || (bf && e !== a) ? b : e, bf ? f : e,
        (id && e !== a) || (db && e !== g) ? d : e, e, (bf && e !== j) || (fi && e !== c) ? f : e,
        id ? d : e, (fi && e !== g) || (id && e !== j) ? i : e, fi ? f : e,
      ];
      nine.forEach((v, n) => {
        dst[(y * 3 + Math.floor(n / 3)) * w * 3 + x * 3 + (n % 3)] = v;
      });
    }
  }
  out.getContext("2d").putImageData(image, 0, 0);
  return out;
}

function silhouette(source, color) {
  const c = canvas(source.width, source.height);
  const x = c.getContext("2d");
  x.drawImage(source, 0, 0);
  x.globalCompositeOperation = "source-in";
  x.fillStyle = color;
  x.fillRect(0, 0, c.width, c.height);
  return c;
}

function drawFlames(ctx, left, top, scale, level, throttle, time) {
  if (!level || throttle <= 0) return;
  const colors = FLAMES[familyOf(level)];
  const power = powerOf(level);
  const length = Math.round((4 + power * 2.2) * throttle * scale);
  for (let n = 0; n < STAGES[level].tanks; n++) {
    const cx = left + (tankX(n) + 2) * scale;
    const y0 = top + NOZZLE * scale;
    const flicker = length * (0.82 + 0.18 * Math.sin(time * 47 + n * 2)) + (Math.floor(time * 22 + n) % 2) * scale;
    for (let j = 0; j < flicker; j++) {
      const k = j / flicker;
      const half = Math.max(0.5, (1.1 + power * 0.16) * scale * (1 - k ** 1.4) + Math.sin(time * 38 + j * 0.8) * 0.3 * scale);
      const band = Math.min(3, Math.floor(k * 4.2 + ((j + Math.floor(time * 30)) % 2) * 0.3));
      ctx.globalAlpha = 1 - k * 0.55;
      ctx.fillStyle = colors[band];
      ctx.fillRect(Math.round(cx - half), Math.round(y0 + j), Math.max(1, Math.round(half * 2)), 1);
    }
  }
  ctx.globalAlpha = 1;
}

// Leaning forward: drawn large first, then turned and shrunk, which keeps the edges clean.
let turned = null;
function drawTilted(ctx, x, y, options) {
  const { tilt, scale = 1 } = options;
  turned ??= canvas(W * 3, (H + 34) * 3);
  const big = turned.getContext("2d");
  big.imageSmoothingEnabled = false;
  big.clearRect(0, 0, turned.width, turned.height);
  drawAstronaut(big, MID_X * 3, FEET * 3, { ...options, tilt: 0, scale: 3 });
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y - 9 * scale));
  ctx.rotate(tilt);
  ctx.scale(scale / 3, scale / 3);
  ctx.drawImage(turned, -MID_X * 3, -(FEET - 9) * 3);
  ctx.restore();
}

// (x, y) is the point between the feet. scale 1 is life size, 3 is the close-up.
// tilt is in radians, leaning forward.
export function drawAstronaut(ctx, x, y, options) {
  if (Math.abs(options.tilt ?? 0) > 0.04) return drawTilted(ctx, x, y, options);
  drawUpright(ctx, x, y, options);
}

function drawUpright(ctx, x, y, { pose = "still", level = 0, scale = 1, throttle = 0, wind = 0.35, white = 0, time = 0, sway = true }) {
  const left = Math.round(x - MID_X * scale);
  const top = Math.round(y - FEET * scale);

  drawFlames(ctx, left, top, scale, level, throttle, time);

  const small = compose(pose, level);
  const big = scale > 1.2;
  const art = big ? cached(`big/${pose}/${level}`, () => enlarge(small)) : small;
  const w = Math.round(W * scale), h = Math.round(H * scale);

  const scarf = () => {
    const drop = pose === "crouch" ? 2 : 0;
    const unit = Math.max(1, Math.round(scale));
    for (let i = 0; i < 9 * unit; i++) {
      const n = i / unit;
      const wave = sway ? Math.sin(time * (4 + wind * 9) - n * 0.9) * wind * 1.6 : 0;
      ctx.fillStyle = Math.floor(n) % 3 === 2 ? "#d99a3e" : "#ffd27a";
      ctx.fillRect(left + Math.round((BODY_X + 2) * scale) - i, top + Math.round((BODY_Y + 8 + drop + wave + (1 - wind) * n * 0.7) * scale), 1, 2 * unit);
    }
  };
  // Tucked behind a jetpack, or loose over the plain suit
  if (level) scarf();
  ctx.drawImage(art, left, top, w, h);
  if (!level) scarf();
  if (white > 0) {
    const flat = cached(`white/${big}/${pose}/${level}`, () => silhouette(art, "#ffffff"));
    ctx.globalAlpha = white;
    ctx.drawImage(flat, left, top, w, h);
    ctx.globalAlpha = 1;
  }
}

export const stageColor = (stage) => FAMILY_COLORS[familyOf(stage) - 1];
export const flameColors = (stage) => FLAMES[familyOf(stage)];
