import { FRAGMENT, VERTEX } from "./shader.js";
import { drawShip, makeSprites } from "./sprites.js";
import { MAX_STAGE, drawAstronaut, flameColors, powerOf, stageColor } from "./astronaut.js";
import { drawUpgrade } from "./upgradeFx.js";
import {
  COUNT_MS,
  DROP_MS,
  LAND_AT,
  LAUNCH_MS,
  PULL_BACK_MS,
  clamp01,
  easeInOut,
  lapProgress,
  launchShare,
  prefersStill,
  travelMs,
  upgradeAt,
} from "./timing.js";

const TAU = Math.PI * 2;
const TOP = Math.PI / 2;
const RAD = Math.PI / 180;
// How far forward the runner leans in full flight, in radians
const LEAN = 1.2;
// How high each jetpack flies on the results lap, as a share of the planet's radius
const altitudeOf = (stage) => (stage ? 0.08 + (0.34 * (stage - 1)) / (MAX_STAGE - 1) : 0);

// One race is one day. The sun's place in the sky, in degrees from the right-hand horizon:
// low on the start page, up through the first rounds, setting by the crossword, and gone for
// the last question. The final jump races round to the next sunrise.
const INTRO_SUN = 24;
const ROUND_SUN = [38, 62, 112, 142, 166, 191];
const NEXT_SUNRISE = 398;

const mix = (a, b, k) => a + (b - a) * k;

// A fixed random number from 0 to 1 for each n
const scatter = (n) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};

function seeded(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

function setupGl(canvas) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: false });
  if (!gl) return null;
  const compile = (type, source) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Space scene shader failed:", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const at = {};
  for (const n of ["uRes", "uPlanet", "uTurn", "uAir", "uTime", "uSky", "uSun", "uSunPos"]) {
    at[n] = gl.getUniformLocation(program, n);
  }
  return { gl, at };
}

// Draws the sky, planet, ship and runner behind the page.
// The page says where the ground goes: an element with data-horizon sets the
// planet's top edge, and one with data-globe frames the whole planet.
export function createScene(skyCanvas, actorCanvas) {
  let gpu = setupGl(skyCanvas);
  const ctx = actorCanvas.getContext("2d");
  const sprites = makeSprites();
  const still = prefersStill();

  let width = 0, height = 0, size = 3, W = 0, H = 0; // css px, css px per scene px, scene px
  let coarser = 0;
  let phase = "intro";
  let round = 0;
  let phaseAt = performance.now();
  let from = null; // camera when the phase began
  let cam = null; // { x, top, r } in css px
  let turn = 0; // radians the surface has turned
  let turnFrom = 0;
  let turnTo = 0;
  let launchTurn = 0;
  let leg = 0; // degrees the latest round earned
  let air = 0;
  let sun = INTRO_SUN;
  let sunFrom = sun;
  let sunTo = sun;
  let level = 0; // jetpack stage being worn, 0 for none
  let upgrade = { from: 0, to: 0 };
  let runner = null; // where the runner was last drawn
  let runnerFrom = null; // and where that was when the phase began
  let target = null; // where the page wants the camera
  let burst = -1; // which upgrade burst last shook the screen
  let arcs = []; // results ring: [degrees, color]
  let lapDeg = 0; // the whole lap, set when the final jump starts
  let lapTurn = 0; // how the planet was turned at that moment
  let lapped = false;
  let flags = []; // surface angles
  let dust = [];
  let landed = true;
  let shakeUntil = 0;
  let frame = 0, lastDraw = 0, lastTick = 0, slowFrames = 0;
  let meteor = null, nextMeteor = 2500;

  const random = seeded(77);
  const props = Array.from({ length: 84 }, (_, i) => ({
    angle: ((i + random() * 0.9) / 84) * TAU,
    kind: [0, 0, 1, 0, 1, 2, 3, 2, 4, 5, 6][Math.floor(random() * 11)],
  }));

  function resize() {
    width = innerWidth;
    height = innerHeight;
    size = (Math.min(width, height) < 560 ? 2 : 3) + coarser;
    W = Math.ceil(width / size);
    H = Math.ceil(height / size);
    for (const c of [skyCanvas, actorCanvas]) {
      c.width = W;
      c.height = H;
      c.style.width = `${W * size}px`;
      c.style.height = `${H * size}px`;
    }
    lastDraw = 0;
  }

  // Where the page wants the planet right now
  function aim() {
    const globe = document.querySelector("[data-globe]");
    if (globe) {
      const b = globe.getBoundingClientRect();
      const r = Math.min(b.width, b.height) * 0.3;
      // Below the middle, to leave the sky above for the jump
      return { x: b.left + b.width / 2, top: b.top + b.height * 0.59 - r, r };
    }
    const ground = document.querySelector("[data-horizon]");
    const top = ground ? ground.getBoundingClientRect().bottom : height * 0.65;
    return { x: width / 2, top, r: Math.max(width * 0.82, height * 0.78) };
  }

  function setPhase(next, { round: nextRound = 0, travelled = 0, segments = [], jetpack = 0, upgrade: latest, leg: earned } = {}) {
    // A speed run goes from round to round without leaving "play". The planet turns behind it.
    const rolling = next === "play" && phase === "play" && nextRound !== round;
    if (next === phase && !rolling) return;
    phase = next;
    round = nextRound;
    phaseAt = performance.now();
    from = cam;
    runnerFrom = runner;
    if (latest) upgrade = latest;
    if (earned) leg = earned.degrees;
    level = jetpack;
    burst = -1;
    turnFrom = turn;
    turnTo = turn;
    sun %= 360;
    sunFrom = sun;
    if (next === "drop" || next === "travel" || rolling) sunTo = ROUND_SUN[round];
    if (next === "launch") sunTo = NEXT_SUNRISE;
    if (next === "drop") {
      launchTurn = turn;
      flags = [];
      landed = false;
      arcs = [];
    }
    if (next === "travel" || rolling) turnTo = launchTurn + travelled * RAD;
    if (next === "launch") {
      // The lap is measured from a fresh flag, planted where the final jump starts.
      lapTurn = turn;
      lapped = false;
      arcs = segments;
      lapDeg = segments.reduce((sum, s) => sum + s[0], 0);
      flags = [TOP - turn];
    }
    if (still) {
      turn = turnTo;
      sun = sunTo;
      if (next === "drop") touchDown();
    }
    lastDraw = 0;
  }

  // Whether the planet is turning to the next round
  const moving = (ms) => phase === "travel" || (phase === "play" && turnTo !== turnFrom && ms < travelMs(leg));

  function touchDown() {
    landed = true;
    flags = [TOP - turn];
    if (still) return;
    shakeUntil = performance.now() + 260;
    puff(34);
  }

  function puff(count) {
    for (let i = 0; i < count; i++) {
      const side = i % 2 ? 1 : -1;
      dust.push({ x: 0, y: 0, vx: side * (12 + Math.random() * 62), vy: 6 + Math.random() * 34, life: 0.5 + Math.random() * 0.6, age: 0 });
    }
  }

  function update(now, dt) {
    const ms = now - phaseAt;
    target = aim();
    const move = { drop: DROP_MS * LAND_AT, done: PULL_BACK_MS }[phase];
    if (move && from && !still && ms < move) {
      const k = easeInOut(clamp01(ms / move));
      cam = {
        x: mix(from.x, target.x, k),
        top: mix(from.top, target.top, k),
        r: Math.exp(mix(Math.log(from.r), Math.log(target.r), k)),
      };
    } else cam = target;

    if (phase === "launch" && level && !still) {
      const k = clamp01((ms - COUNT_MS) / (LAUNCH_MS - COUNT_MS));
      cam = { ...target, top: target.top + height * 0.07 * easeInOut(k) };
      if (ms > COUNT_MS - 700 && k < 0.5) shakeUntil = now + 40;
    }
    if (phase === "upgrade" && !still) {
      const s = upgradeAt(upgrade, ms);
      if (s.part === "hold" && s.level !== burst) {
        burst = s.level;
        shakeUntil = now + 160 + s.rarity * 60;
      }
    }

    if (still) {
      if (phase === "done") turn = lapTurn + lapDeg * RAD;
      return;
    }
    const before = turn;
    const sunK = {
      drop: ms / (DROP_MS * LAND_AT),
      travel: ms / travelMs(leg),
      play: ms / travelMs(leg),
      launch: (ms - COUNT_MS) / (LAUNCH_MS - COUNT_MS),
    }[phase];
    sun = mix(sunFrom, sunTo, easeInOut(clamp01(sunK ?? 1)));
    if (phase === "intro") turn += dt * 0.022;
    if (phase === "travel" || phase === "play") turn = mix(turnFrom, turnTo, easeInOut(clamp01(ms / travelMs(leg))));
    if (phase === "launch") {
      const k = clamp01((ms - COUNT_MS) / (LAUNCH_MS - COUNT_MS));
      turn = lapTurn + lapDeg * RAD * launchShare(level) * k ** 1.8;
    }
    if (phase === "done") {
      const f = lapProgress(ms, level);
      turn = lapTurn + lapDeg * RAD * f;
      if (f === 1 && !lapped) {
        lapped = true;
        puff(16);
      }
    }
    air += (turn - before) * 1.28 + dt * 0.006; // the clouds slip ahead of the ground

    if (phase === "launch" && level && ms < COUNT_MS + 250 && Math.random() < 0.3 + ms / COUNT_MS) {
      // Dust blown sideways while the engine spins up
      for (const side of [-1, 1]) {
        dust.push({ x: side * 3 - 6, y: 0, vx: side * (30 + Math.random() * 70), vy: 4 + Math.random() * 20, life: 0.6, age: 0 });
      }
    }
    if (phase === "drop" && !landed && ms > DROP_MS * LAND_AT) touchDown();
    if (!level && Math.abs(turn - before) > dt * 0.25 && Math.random() < 0.6) {
      dust.push({ x: -4, y: 0, vx: -20 - Math.random() * 30, vy: 5 + Math.random() * 14, life: 0.45, age: 0 });
    }
    for (const p of dust) {
      p.age += dt;
      p.x += p.vx * dt;
      p.y = Math.max(0, p.y + p.vy * dt);
      p.vy -= 60 * dt;
      p.vx *= 1 - 1.6 * dt;
    }
    dust = dust.filter((p) => p.age < p.life);
  }

  function drawSky(now, x, y, r) {
    const globe = document.querySelector("[data-globe]") ? 1 : 0;
    const k = phase === "done" ? (still ? 1 : easeInOut(clamp01((now - phaseAt) / PULL_BACK_MS))) : phase === "drop" && from ? (from.r < height * 0.5 ? 1 - easeInOut(clamp01((now - phaseAt) / (DROP_MS * LAND_AT))) : 0) : globe;
    // Close up the sun follows the time of day. The whole globe is always lit from the upper right.
    const east = Math.cos(sun * RAD), high = Math.sin(sun * RAD);
    const light = [mix(east * 0.92, 0.62, k), mix(high * 0.92, 0.52, k), mix(-0.3, 0.42, k)];
    const len = Math.hypot(...light);
    const away = east * W * 0.4;
    const limb = y - Math.sqrt(Math.max(0, r * r - away * away)); // the horizon under the sun
    const sunX = mix(W / 2 + away, W * 0.98, k);
    const sunY = mix(limb - high * (y - r) * 0.62, H * (W < H ? 0.36 : 0.2), k);
    if (!gpu) {
      ctx.fillStyle = "#050914";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#16477a";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
      return;
    }
    const { gl, at } = gpu;
    gl.viewport(0, 0, W, H);
    gl.uniform2f(at.uRes, W, H);
    gl.uniform3f(at.uPlanet, x, H - y, r);
    gl.uniform1f(at.uTurn, turn % TAU);
    gl.uniform1f(at.uAir, air % TAU);
    gl.uniform1f(at.uTime, still ? 0 : (now / 1000) % 1000);
    gl.uniform1f(at.uSky, turn * 46);
    gl.uniform3f(at.uSun, light[0] / len, light[1] / len, light[2] / len);
    gl.uniform2f(at.uSunPos, sunX, H - sunY);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // Runs fn with (0, 0) on the ground at this surface angle and "up" pointing out.
  function onGround(x, y, r, angle, fn) {
    const a = angle + turn;
    const gx = x + Math.cos(a) * r;
    const gy = y - Math.sin(a) * r;
    if (gx < -20 || gx > W + 20 || gy < -20 || gy > H + 20) return;
    ctx.save();
    ctx.translate(Math.round(gx), Math.round(gy));
    ctx.rotate(TOP - a);
    fn();
    ctx.restore();
  }

  const altitude = (f) => altitudeOf(level) * Math.sin(Math.PI * clamp01(f)) ** 0.75;

  // Fire and smoke streaming out behind
  function plume(rx, y, k, time) {
    const colors = flameColors(level);
    const length = Math.round(W * (0.25 + powerOf(level) * 0.1) * clamp01(k * 3));
    for (let i = 8; i < length; i++) {
      const f = i / length;
      const half = 1.5 + f * (3 + powerOf(level) * 2) + Math.sin(i * 0.35 - time * 26) * 1.4;
      ctx.globalAlpha = (1 - f) * 0.62;
      ctx.fillStyle = f < 0.2 ? colors[1] : f < 0.5 ? colors[2] : "#dfe6f5";
      ctx.fillRect(rx - i, Math.round(y - half + f * 6), 1, Math.round(half * 2));
    }
    ctx.globalAlpha = 1;
  }

  // Speed lines rushing backwards
  function streaks(k, groundY) {
    const power = powerOf(level);
    const count = level ? 34 + power * 16 : 16;
    for (let i = 0; i < count; i++) {
      const speed = 1.5 + scatter(i) * 2;
      const length = Math.round(4 + k * 22 * speed * (0.4 + power * 0.2));
      const span = W + length;
      const x = span - ((scatter(i + 200) * span + k ** 1.8 * W * speed * (1.2 + power * 0.5)) % span) - length;
      ctx.globalAlpha = clamp01(k * 4) * (0.25 + scatter(i + 60) * 0.35);
      ctx.fillStyle = i % 5 || !level ? "#dcebff" : stageColor(level);
      ctx.fillRect(Math.round(x), Math.floor(scatter(i + 400) * (groundY + 30)), length, 1);
    }
    ctx.globalAlpha = 1;
  }

  // The colour of the score that covered this many degrees from the start
  function colorAt(degrees) {
    let sum = 0;
    for (const [length, color] of arcs) {
      sum += length;
      if (degrees <= sum) return color;
    }
    return arcs.at(-1)[1];
  }

  // Results: the ring round the planet, coloured by where the points came from
  function drawRing(x, y, r, ms) {
    const shown = clamp01((ms - PULL_BACK_MS * 0.6) / 500);
    const done = (still ? 1 : lapProgress(ms, level)) * lapDeg;
    const steps = Math.ceil(TAU * (r + 6) * 1.6);
    const alpha = still ? 1 : shown;
    // Two passes: a dark edge first, so the colours stay clear where they cross the jetpack
    for (const edge of [true, false]) {
      for (let i = 0; i < steps; i++) {
        const back = (i / steps) * 360; // degrees behind the runner
        const a = TOP + back * RAD;
        const s = done - back;
        const flown = s >= 0;
        if (edge && !flown) break;
        // The flown part of the ring rises and falls with the jump
        const out = r + 2 + (flown && lapDeg ? altitude(s / lapDeg) * r : 0);
        const px = Math.round(x + Math.cos(a) * out);
        const py = Math.round(y - Math.sin(a) * out);
        if (Math.abs(px - x) < 7 && py < y) continue; // keeps clear of the runner's boots
        const wide = edge ? 5 : flown ? 3 : 1;
        const inset = wide >> 1;
        ctx.globalAlpha = alpha * (edge ? 0.55 : flown ? 1 : 0.28);
        ctx.fillStyle = edge ? "#060b1c" : flown ? colorAt(s) : "#9db7e6";
        ctx.fillRect(px - inset, py - inset, wide, wide);
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawActors(now, x, y, r) {
    const time = now / 1000;
    const ms = now - phaseAt;
    const groundY = Math.round(y - r);
    const cx = Math.round(x);
    ctx.imageSmoothingEnabled = false;

    if (meteor) {
      const k = (now - meteor.at) / 700;
      if (k > 1) meteor = null;
      else {
        for (let i = 0; i < 22; i++) {
          const mx = Math.round(meteor.x + (k * 90 - i) * 1.6);
          const my = Math.round(meteor.y + (k * 90 - i) * 0.7);
          if (my > groundY - 24) continue;
          ctx.globalAlpha = (1 - i / 22) * Math.sin(k * Math.PI);
          ctx.fillStyle = "#dff3ff";
          ctx.fillRect(mx, my, i < 3 ? 2 : 1, 1);
        }
        ctx.globalAlpha = 1;
      }
    }

    // Trees, rocks and masts, only when close enough to read
    if (r > 190) {
      for (const p of props) {
        const s = sprites.props[p.kind];
        onGround(x, y, r, p.angle, () => ctx.drawImage(s, -Math.floor(s.width / 2), 1 - s.height));
      }
    }

    for (const f of flags) {
      onGround(x, y, r, f, () => {
        const wave = still ? 0 : Math.floor(time * 5) % 2;
        ctx.fillStyle = "#f5f8ff";
        ctx.fillRect(10 * (r > 190), -22, 1, 23);
        ctx.fillStyle = "#ff8552";
        ctx.fillRect(10 * (r > 190) + 1, -22, 9, 3);
        ctx.fillRect(10 * (r > 190) + 1, -19, 8 - wave, 3);
        ctx.fillStyle = "#c8532f";
        ctx.fillRect(10 * (r > 190) + 1, -17, 7 - wave, 1);
      });
    }

    // Ship: hovers on the start page, leaves once the runner has dropped
    // On a phone it waits just above the horizon, under the title.
    const narrow = W < 260;
    const crest = (phase === "drop" && from ? from.top : cam.top) / size;
    const perch = { x: Math.round(W * (narrow ? 0.5 : 0.2)), y: Math.round(narrow ? crest - 44 : H * 0.47) };
    if (phase === "drop" && from && from.r < height * 0.5) {
      // Racing again: the ship swoops in above the globe
      perch.x = cx - Math.round(Math.min(W * 0.22, 90));
      perch.y = Math.max(40, Math.round(from.top / size) - 34) - Math.round(50 * (1 - clamp01(ms / 160)));
    }
    const inShip = phase === "intro" || (phase === "drop" && ms < 160 && !still);
    if (phase === "intro") {
      drawShip(ctx, perch.x, perch.y + (still ? 0 : Math.round(Math.sin(time * 1.3) * 3)), time, sprites, true, 0);
      return;
    }
    if (phase === "drop" && !still) {
      const k = clamp01((ms - 260) / 1300);
      const rise = from ? groundY - from.top / size : 0; // the ship slides up as the camera follows the runner
      drawShip(ctx, Math.round(perch.x - k * k * W * 0.5), Math.round(perch.y + rise - k * k * H * 0.6), time, sprites, inShip, k);
    }
    if (inShip) return;

    // Runner
    if (phase === "upgrade" && !still) {
      drawUpgrade(ctx, { W, H, cx, groundY, ms, time, upgrade });
      return;
    }
    let rx = cx, ry = groundY + 1, pose = "still", throttle = 0, wind = 0.35, tilt = 0;

    if (phase === "drop" && !still) {
      if (!landed) wind = 1;
      const k = clamp01((ms - 160) / (DROP_MS * LAND_AT - 160));
      if (k < 1) {
        pose = "fall";
        rx = Math.round(mix(perch.x, cx, 1 - (1 - k) ** 1.6));
        // Height above the ground, so the runner never dips past the horizon
        const startHeight = Math.max(20, (from ? from.top / size : groundY) - perch.y);
        const fall = startHeight * (1 - k ** 2.4) + H * 0.06 * Math.sin(Math.PI * k ** 0.8);
        ry = groundY + 1 - Math.round(fall);
        // Heat trail
        if (k > 0.35) {
          for (let i = 0; i < 46; i++) {
            const f = i / 46;
            ctx.globalAlpha = (1 - f) * 0.8 * clamp01((k - 0.35) * 4);
            ctx.fillStyle = f < 0.2 ? "#fff0cf" : f < 0.5 ? "#ffb469" : "#ff7040";
            const jitter = Math.round((Math.random() - 0.5) * 8 * (1 - f));
            ctx.fillRect(rx - Math.round(i * 0.35) + jitter, ry - 18 - i, Math.max(1, Math.round(5 * (1 - f))), 1);
          }
          ctx.globalAlpha = 1;
        }
      } else if (ms < DROP_MS * 0.93) pose = "crouch";
    }

    if (moving(ms) && !still) {
      wind = 1;
      pose = `run${Math.floor(time * 13) % 4}`;
      if (level) {
        // With a jetpack, fly there. Better packs and better rounds fly higher.
        const k = clamp01(ms / travelMs(leg));
        const reach = 0.35 + 0.65 * clamp01(leg / 60);
        const lift = Math.sin(Math.PI * easeInOut(k) ** 0.9) * (12 + powerOf(level) * 8) * reach;
        if (lift > 2) {
          pose = "fly";
          throttle = k < 0.55 ? 1.25 : 0.7;
          tilt = Math.sin(Math.PI * k) * 0.75;
          ry -= Math.round(lift);
        }
      }
    }

    if (phase === "launch" && !still) {
      const count = clamp01(ms / COUNT_MS);
      const k = clamp01((ms - COUNT_MS) / (LAUNCH_MS - COUNT_MS));
      wind = 0.35 + 0.65 * Math.max(count * 0.6, k > 0 ? 1 : 0);
      if (k === 0) {
        // Leaning back into a crouch while the engine spins up
        pose = "crouch";
        rx -= Math.round(count * 5);
        throttle = level ? 0.3 + count * 0.9 * (0.75 + 0.25 * Math.sin(time * 30)) : 0;
        if (count > 0.4) rx += Math.round((Math.random() - 0.5) * 2 * count);
      } else {
        // Forward! The planet races past underneath.
        const burst = 1 - (1 - clamp01(k * 2.2)) ** 3;
        rx = Math.round(cx - 5 + burst * (5 + W * 0.1));
        streaks(k, groundY);
        if (level) {
          pose = "fly";
          throttle = 1.7;
          tilt = burst * LEAN;
          ry -= Math.round(burst * (12 + powerOf(level) * 7));
          ry = Math.max(ry, 64); // keeps the tallest wings on screen
          plume(rx, ry - 9, k, time);
        } else pose = `run${Math.floor(time * 20) % 4}`;
      }
    }

    if (phase === "done") {
      const f = still ? 1 : lapProgress(ms, level);
      const up = altitude(f) * r;
      ry -= Math.round(up);
      if (f < 1) {
        wind = 1;
        pose = level ? "fly" : `run${Math.floor(time * 13) % 4}`;
        throttle = level ? 1.1 : 0;
        tilt = level ? LEAN * clamp01((1 - f) * 7) : 0; // straightens up to land
      }
      // Blend in from wherever the launch left the runner
      const b = still ? 1 : easeInOut(clamp01(ms / PULL_BACK_MS));
      if (b < 1 && level && runnerFrom) {
        rx = Math.round(mix(runnerFrom.x, rx, b));
        ry = Math.round(mix(runnerFrom.y, ry, b));
      }
    }

    runner = { x: rx, y: ry };
    drawAstronaut(ctx, rx, ry, { pose, level, throttle, wind, tilt, time, sway: !still });
    if (phase === "done") drawRing(x, y, r, ms); // over the wings, so its end is never hidden

    for (const p of dust) {
      ctx.globalAlpha = 1 - p.age / p.life;
      ctx.fillStyle = "#ffe2bd";
      const s = p.age < p.life * 0.4 ? 2 : 1;
      ctx.fillRect(cx + Math.round(p.x), groundY - Math.round(p.y) - 1, s, s);
    }
    ctx.globalAlpha = 1;
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    const busy = ["drop", "upgrade", "launch"].includes(phase) || moving(now - phaseAt) || (phase === "done" && now - phaseAt < 7500);
    if (!busy && now - lastDraw < 30) return;
    const gap = now - lastTick;
    lastTick = now;
    lastDraw = now;

    // On a slow machine, use bigger pixels rather than a stuttering planet.
    slowFrames = gap > 55 && gap < 500 ? slowFrames + 1 : Math.max(0, slowFrames - 0.5);
    if (slowFrames > 14 && coarser < 2) {
      coarser++;
      slowFrames = 0;
      resize();
    }

    if (!still && !meteor && now > nextMeteor) {
      meteor = { x: Math.random() * W * 0.7, y: Math.random() * H * 0.3, at: now };
      nextMeteor = now + 4000 + Math.random() * 7000;
    }
    update(now, Math.min(gap / 1000, 0.08));
    const shake = now < shakeUntil ? Math.round(Math.sin(now / 14) * 2) : 0;
    const r = cam.r / size;
    const x = cam.x / size;
    const y = cam.top / size + r + shake;
    ctx.clearRect(0, 0, W, H);
    drawSky(now, x, y, r);
    drawActors(now, x, y, r);
  }

  const onLost = (e) => {
    e.preventDefault();
    gpu = null;
  };
  const onRestored = () => {
    gpu = setupGl(skyCanvas);
  };
  addEventListener("resize", resize);
  skyCanvas.addEventListener("webglcontextlost", onLost);
  skyCanvas.addEventListener("webglcontextrestored", onRestored);
  resize();
  cam = aim();
  frame = requestAnimationFrame(tick);

  return {
    setPhase,
    destroy() {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      skyCanvas.removeEventListener("webglcontextlost", onLost);
      skyCanvas.removeEventListener("webglcontextrestored", onRestored);
    },
  };
}
