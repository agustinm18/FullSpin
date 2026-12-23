import { TIER_COLORS } from "../data/colors.js";
import { drawAstronaut, familyOf, flameColors, powerOf, reachOf } from "./astronaut.js";
import { clamp01, easeInOut, upgradeAt } from "./timing.js";

const RINGS = ["#ffffff", "#fff0a0", "#ff8ad8", "#5fd4ff"];
const TAU = Math.PI * 2;
const mix = (a, b, k) => a + (b - a) * k;
const rand = (n) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};

function pixelRing(ctx, x, y, radius, thick, color, alpha) {
  if (alpha <= 0 || radius <= 0) return;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  const steps = Math.ceil(TAU * radius);
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * TAU;
    ctx.fillRect(Math.round(x + Math.cos(a) * radius), Math.round(y + Math.sin(a) * radius), thick, thick);
  }
  ctx.globalAlpha = 1;
}

// The close-up where the jetpack powers up, one stage for each rarity reached.
export function drawUpgrade(ctx, { W, H, cx, groundY, ms, time, upgrade }) {
  const s = upgradeAt(upgrade, ms);
  const zoom = s.part === "lift" ? easeInOut(s.k) : s.part === "land" ? 1 - easeInOut(s.k) : 1;
  const aiming = s.part === "charge" ? s.rarity + 1 : Math.max(1, s.rarity); // rarity, 1 to 4
  const color = TIER_COLORS[aiming - 1];
  const family = familyOf(s.level);
  const power = powerOf(s.level);
  const flames = flameColors(s.level);
  const scale = 1 + 2 * zoom;
  const charge = s.part === "charge" ? s.k : 0;

  // Dim the world behind
  ctx.globalAlpha = 0.7 * zoom;
  ctx.fillStyle = "#040817";
  ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 1;

  const middle = Math.round(H * 0.36);
  const bob = Math.sin(time * 2.4) * 2 * zoom;
  const shiver = charge > 0.45 ? Math.round((Math.random() - 0.5) * 4 * charge) : 0;
  const x = cx + shiver + Math.round(reachOf(s.level) * 0.85 * zoom); // keeps big wings on screen
  const feet = mix(groundY + 1, middle + 32, zoom) + bob;
  const heart = feet - 10 * scale;

  // Slow rays, brighter for better jetpacks
  const glow = s.level ? 0.07 + power * 0.035 : 0;
  const strength = zoom * Math.max(glow, charge * 0.2);
  const reach = Math.max(W, H) * 0.75;
  const rays = 7 + Math.round(power * 2);
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * TAU + time * 0.22;
    const half = 0.1 + 0.025 * power;
    const fill = ctx.createRadialGradient(cx, heart, 8, cx, heart, reach);
    fill.addColorStop(0, family >= 4 ? flames[1 + (i % 3)] : color);
    fill.addColorStop(1, "transparent");
    ctx.globalAlpha = strength;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(cx, heart);
    ctx.lineTo(cx + Math.cos(a - half) * reach, heart + Math.sin(a - half) * reach);
    ctx.lineTo(cx + Math.cos(a + half) * reach, heart + Math.sin(a + half) * reach);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Later stages: the stars themselves start rushing past
  if (family >= 3 && zoom > 0) {
    const lines = family >= 4 ? 50 + (s.level - 9) * 12 : 34;
    for (let i = 0; i < lines; i++) {
      const a = rand(i) * TAU;
      const k = (rand(i + 500) + time * (0.5 + rand(i + 900) * 0.7)) % 1;
      const d = 34 + k * k * reach;
      const len = 2 + k * (family >= 4 ? 26 : 13);
      ctx.fillStyle = family >= 4 ? flames[i % 4] : "#ead2ff";
      ctx.globalAlpha = zoom * k * 0.85;
      for (let j = 0; j < len; j++) {
        ctx.fillRect(Math.round(cx + Math.cos(a) * (d + j)), Math.round(heart + Math.sin(a) * (d + j)), 1, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  // Charging: sparks spiral in, and rings close round the pack
  if (charge) {
    const count = 26 + aiming * 16;
    for (let i = 0; i < count; i++) {
      const start = rand(i + aiming * 60) * 0.5;
      const k = clamp01((charge - start) / 0.5);
      if (k <= 0 || k >= 1) continue;
      const a = rand(i + 40) * TAU + k * 2.6;
      const d = (1 - k * k) * (48 + rand(i + 80) * 60);
      ctx.globalAlpha = Math.min(1, k * 3);
      ctx.fillStyle = i % 4 ? color : "#ffffff";
      const dot = k > 0.6 || i % 3 ? 1 : 2;
      ctx.fillRect(Math.round(x - 10 + Math.cos(a) * d), Math.round(heart + Math.sin(a) * d), dot, dot);
    }
    ctx.globalAlpha = 1;
    for (const lag of [0, 0.3]) {
      const k = clamp01((charge - lag) / 0.7);
      if (k > 0 && k < 1) pixelRing(ctx, x - 6, heart, (1 - k) * 74, 1, color, k * 0.8);
    }
  }

  // Orbiting sparks for the top jetpacks
  const orbit = (front) => {
    if (family < 3 || zoom < 1) return;
    const n = family >= 4 ? 14 : 6;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + time * 2.2;
      if (Math.sin(a) > 0 !== front) continue;
      ctx.fillStyle = family >= 4 ? flames[i % 4] : "#e7c4ff";
      const ox = Math.round(cx + Math.cos(a) * 50);
      const oy = Math.round(heart + Math.sin(a) * 13 + Math.cos(a) * 8);
      ctx.fillRect(ox, oy, 2, 2);
      ctx.globalAlpha = 0.45;
      ctx.fillRect(Math.round(cx + Math.cos(a - 0.1) * 50), Math.round(heart + Math.sin(a - 0.1) * 13 + Math.cos(a - 0.1) * 8), 1, 1);
      ctx.globalAlpha = 1;
    }
  };
  orbit(false);

  const pop = s.burstAgo < 180 ? 1 + 0.22 * (1 - s.burstAgo / 180) : 1;
  drawAstronaut(ctx, x, feet + (pop - 1) * 30, {
    pose: zoom > 0.15 ? "fall" : "still",
    level: s.level,
    scale: scale * pop,
    throttle: s.level ? (0.55 + (s.part === "admire" ? 0.35 : 0) + charge * 0.6) * zoom : 0,
    wind: 0.5 + 0.5 * zoom,
    white: Math.max(clamp01((charge - 0.55) / 0.4), 1 - s.burstAgo / 260),
    time,
  });
  orbit(true);

  // Burst: flash, shock rings and sparks
  if (s.burstAgo < 1100) {
    const b = s.burstAgo;
    const loud = 0.5 + s.rarity * 0.12; // rarer answers burst harder
    ctx.globalAlpha = s.quick ? 0 : clamp01(1 - b / 240) * loud * 0.6; // no rapid full-screen flashes
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 1;
    for (let i = 0; i < s.rarity; i++) {
      const k = clamp01((b - i * 90) / 750);
      if (k > 0) pixelRing(ctx, cx, heart, 12 + (1 - (1 - k) ** 2) * reach * 0.8, i ? 1 : 2, s.rarity === 4 ? RINGS[i] : color, (1 - k) * 0.95);
    }
    const sparks = 22 + s.rarity * 24;
    for (let i = 0; i < sparks; i++) {
      const life = 420 + rand(i + 7) * 650;
      const k = b / life;
      if (k >= 1) continue;
      const a = rand(i + 21) * TAU;
      const d = 14 + (1 - (1 - k) ** 2.4) * (30 + rand(i + 33) * (50 + s.rarity * 22));
      ctx.globalAlpha = 1 - k;
      ctx.fillStyle = flames[i % 4];
      const dot = k < 0.45 ? 2 : 1;
      ctx.fillRect(Math.round(cx + Math.cos(a) * d), Math.round(heart + Math.sin(a) * d + k * k * 22), dot, dot);
    }
    ctx.globalAlpha = 1;
  }
}
