// Draws the crossword's squares: one spiral galaxy, seen through all of them.
// Everything is drawn at low resolution and scaled up with hard pixels,
// to match the sky behind the page.
import { seededRandom } from "../../lib/random.js";

export const PAD = 4; // spare pixels round the board, so the beam's glow isn't cut off

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const mix = (a, b, k) => a + (b - a) * k;
const smoothstep = (a, b, v) => {
  const k = clamp01((v - a) / (b - a));
  return k * k * (3 - 2 * k);
};

function hash(x, y) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y);
  let u = x - i, v = y - j;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v);
}
function fbm(x, y) {
  let sum = 0, size = 0.5;
  for (let i = 0; i < 5; i++) {
    sum += size * noise(x, y);
    [x, y] = [x * 1.62 - y * 1.21 + 7.3, x * 1.21 + y * 1.62 + 3.1]; // turn and shrink
    size *= 0.5;
  }
  return sum / 0.97;
}

// Ordered dither: the same fine grain as the sky
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const STEPS = 28;
// How strongly the galaxy shows, from 0 to 1. The rest is plain dark blue, so letters stand out.
const STRENGTH = 0.5;
const NIGHT = [0.05, 0.085, 0.17];

const STAR_COLORS = [[190, 216, 255], [255, 250, 240], [255, 222, 178]];

// Each puzzle's name gives its own galaxy: its lean, its spin and its clouds.
function galaxyFor(name) {
  const random = seededRandom(`${name} galaxy`);
  const lean = -0.35 - random() * 0.6;
  return {
    cos: Math.cos(lean),
    sin: Math.sin(lean),
    spin: random() < 0.5 ? -1 : 1,
    phase: random() * 6.28,
    x: (random() - 0.5) * 0.22,
    y: (random() - 0.5) * 0.22,
    seed: Math.floor(random() * 900),
  };
}

// Light at one point. x and y run from about -1 to 1 across the board.
function lightAt(g, x, y) {
  const n = g.seed;
  const warp = fbm(x * 1.7 + n, y * 1.7 + 11) - 0.5;
  const gas = fbm(x * 3.6 + warp * 1.6 + n, y * 3.6 + 41);
  const cloud = fbm(x * 1.5 + 71, y * 1.5 + warp + n);

  // The disk, tipped away from us
  const dx = x - g.x, dy = y - g.y;
  const u = dx * g.cos - dy * g.sin;
  const v = (dx * g.sin + dy * g.cos) / 0.62;
  const r = Math.hypot(u, v) + 1e-4;
  const swirl = 2 * Math.atan2(v, u) * g.spin + 5.2 * Math.log(r + 0.12) + g.phase + warp * 3.4;
  const arm = (0.5 + 0.5 * Math.cos(swirl)) ** 1.8;
  const lane = (0.5 + 0.5 * Math.cos(swirl + 1.25)) ** 4; // dust along the inside of each arm
  const disk = Math.exp(-r * 0.8);
  const bulge = Math.exp(-r * r * 9);

  const blue = arm * disk * (0.35 + gas) * 1.25 + disk * 0.16;
  const teal = smoothstep(0.4, 0.68, cloud) * (0.2 + gas * 0.52);
  const rose = smoothstep(0.52, 0.74, gas) * (arm * disk * 1.3 + smoothstep(0.58, 0.36, cloud) * 0.34);
  const dust = 1 - lane * smoothstep(0.36, 0.62, gas) * smoothstep(0.1, 0.35, r) * disk * 1.15;

  return [
    (0.045 + blue * 0.24 + teal * 0.05 + rose * 1.05) * dust + bulge * 0.58 + arm * disk * disk * 0.15,
    (0.085 + blue * 0.46 + teal * 0.46 + rose * 0.24) * dust + bulge * 0.36 + arm * disk * disk * 0.1,
    (0.19 + blue * 0.92 + teal * 0.54 + rose * 0.42) * dust + bulge * 0.17,
  ];
}

// Paints the squares. n is the size of one square, in canvas pixels.
// Returns what the twinkle and the finishing sweep need.
export function paintGalaxy(canvas, { name, squares, rows, cols, n }) {
  const W = cols * n, H = rows * n;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(W, H);
  const px = image.data;
  const g = galaxyFor(name);
  const half = Math.max(W, H) / 2;
  const stars = [];

  for (const { row, col } of squares) {
    const last = n - 2; // the pixel after it is the gap to the next square
    for (let ty = 0; ty <= last; ty++) {
      for (let tx = 0; tx <= last; tx++) {
        const edgeX = tx === 0 || tx === last, edgeY = ty === 0 || ty === last;
        if (edgeX && edgeY) continue; // stepped corner
        const x = col * n + tx, y = row * n + ty;
        const light = lightAt(g, (x - W / 2) / half, (y - H / 2) / half);
        const rim = edgeX || edgeY;
        const i = (y * W + x) * 4;
        const grain = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
        for (let c = 0; c < 3; c++) {
          let v = mix(NIGHT[c], 1 - Math.exp(-light[c] * 1.15), STRENGTH);
          if (rim) v = v * 1.15 + [0.13, 0.19, 0.27][c]; // a lit edge, like a window frame
          px[i + c] = (Math.floor(v * STEPS + grain) / STEPS) * 255;
        }
        px[i + 3] = 255;

        if (rim) continue;
        const chance = hash(x + g.seed, y + 500);
        const color = STAR_COLORS[Math.floor(hash(x, y + 900) * 3)];
        if (chance > 0.982) blend(px, i, color, 0.12 + 0.28 * hash(x + 300, y));
        if (chance > 0.997) stars.push({ x, y, color, pace: 0.8 + hash(x, y) * 1.6, i });
      }
    }
  }
  for (const s of stars) {
    s.dim = [px[s.i], px[s.i + 1], px[s.i + 2]];
    blend(px, s.i, s.color, 0.7);
  }
  ctx.putImageData(image, 0, 0);
  return { ctx, image, stars, W, H };
}

function blend(px, i, color, k) {
  for (let c = 0; c < 3; c++) px[i + c] = mix(px[i + c], color[c], k);
}

// Only the few bright stars change, so this costs almost nothing.
export function twinkle({ ctx, stars }, seconds) {
  for (const s of stars) {
    const k = 0.62 + 0.38 * Math.sin(seconds * s.pace * 2 + s.x);
    ctx.fillStyle = `rgb(${s.dim.map((v, c) => Math.round(mix(v, s.color[c], k * 0.75))).join(" ")})`;
    ctx.fillRect(s.x, s.y, 1, 1);
  }
}

// The finish: a bright wave crosses the board and leaves the galaxy glowing. k runs 0 to 1.
export function sweep({ ctx, image, W, H }, k) {
  const frame = new ImageData(new Uint8ClampedArray(image.data), W, H);
  const px = frame.data;
  const front = mix(-0.15, 1.2, k);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const behind = front - (x + H - y) / (W + H);
      const wave = Math.exp(-((behind / 0.09) ** 2));
      const gain = 1 + (behind > 0 ? 0.45 : 0) + wave * 0.9;
      px[i] = px[i] * gain + wave * 105;
      px[i + 1] = px[i + 1] * gain + wave * 88;
      px[i + 2] = px[i + 2] * gain + wave * 62;
    }
  }
  ctx.putImageData(frame, 0, 0);
}

// The active word: a glowing capsule from its first square to its last, so even
// a diagonal word can be followed by eye.
export function drawBeam(canvas, { from, to, rows, cols, n }) {
  const W = cols * n + PAD * 2, H = rows * n + PAD * 2;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(W, H);
  const middle = (square, side) => square[side] * n + PAD + (n - 1) / 2;
  const ax = middle(from, "col"), ay = middle(from, "row");
  const dx = middle(to, "col") - ax, dy = middle(to, "row") - ay;
  const radius = n * (dx && dy ? 0.4 : 0.46);

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const px = x + 0.5 - ax, py = y + 0.5 - ay;
      const along = clamp01((px * dx + py * dy) / (dx * dx + dy * dy || 1));
      const off = Math.hypot(px - dx * along, py - dy * along) - radius;
      if (off > PAD) continue;
      const line = Math.abs(off) < 0.75;
      const alpha = line ? 1 : off < 0 ? 0.2 : 0.55 * (1 - off / PAD);
      image.data.set(line ? [236, 248, 255, 255] : [120, 205, 255, alpha * 255], (y * W + x) * 4);
    }
  }
  ctx.putImageData(image, 0, 0);
}
