import { TIER_STAGES } from "../lib/scoring.js";

// Shared by the game (when the clock starts) and the scene (what it draws).
export const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export const DROP_MS = 2100; // leaving the ship to standing up
export const LAND_AT = 0.8; // touchdown, as a share of DROP_MS
// Planet turning between rounds. A better round goes further, so it takes a little longer.
export const travelMs = (degrees) => 1400 + degrees * 18;
export const PULL_BACK_MS = 1500; // camera pulling back to show the globe
export const LAP_MS = 5600; // the results lap

// Jetpack upgrade: float up, then a charge and burst for each rarity reached, then a last look
export const UPGRADE = { lift: 750, charge: 850, hold: 600, quick: 430, admire: 1300, land: 600 };

// Final rocket jump
export const COUNT_MS = 1650; // 3, 2, 1
export const LAUNCH_MS = COUNT_MS + 1900;

export const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
export const clamp01 = (k) => Math.max(0, Math.min(1, k));

// Every burst in an upgrade. Each rarity reached is one charge and one burst, and a
// rarity worth several more stages than the last fires the extra ones in quick succession.
function burstsFor({ from, tier }) {
  const { lift, charge, hold, quick } = UPGRADE;
  const bursts = [];
  let at = lift;
  let stages = 0;
  for (let i = 0; i <= tier; i++) {
    at += charge;
    for (let first = true; stages < TIER_STAGES[i]; first = false) {
      stages++;
      if (!first) at += quick;
      bursts.push({ at, rarity: i + 1, level: from + stages, quick: !first });
    }
    at += hold;
  }
  return bursts;
}

export function upgradeMs(upgrade) {
  const { hold, admire, land } = UPGRADE;
  return burstsFor(upgrade).at(-1).at + hold + admire + land;
}

// Where the upgrade has got to. `rarity` is how many tiers have been reached so far,
// and `level` is the jetpack stage being worn right now.
export function upgradeAt(upgrade, ms) {
  const { lift, charge, hold, admire, land } = UPGRADE;
  const bursts = burstsFor(upgrade);
  const next = bursts.find((b) => b.at > ms);
  const last = bursts.findLast((b) => b.at <= ms);
  const now = {
    rarity: last?.rarity ?? 0,
    level: last?.level ?? upgrade.from,
    quick: last?.quick ?? false,
    burstAgo: last ? ms - last.at : Infinity,
  };
  if (ms < lift) return { ...now, part: "lift", k: clamp01(ms / lift) };
  if (next && !next.quick && next.at - ms <= charge) {
    return { ...now, part: "charge", k: 1 - (next.at - ms) / charge };
  }
  if (next || now.burstAgo < hold) return { ...now, part: "hold", k: clamp01(now.burstAgo / hold) };
  const after = now.burstAgo - hold;
  if (after < admire) return { ...now, part: "admire", k: after / admire };
  return { ...now, part: "land", k: clamp01((after - admire) / land) };
}

// How long each in-between phase lasts. Reduced motion keeps only time to read.
export function phaseMs(phase, { upgrade, leg }) {
  const still = prefersStill();
  if (phase === "upgrade") return still ? 2200 : upgradeMs(upgrade);
  if (still) return 0;
  return { drop: DROP_MS, travel: travelMs(leg.degrees), launch: LAUNCH_MS }[phase];
}

// The lap starts with the rocket jump, which covers this share of the distance up close.
// Better jetpacks cover more of it.
export const launchShare = (stage) => (stage ? 0.12 + 0.006 * stage : 0.06);

// Share of the whole lap done, `ms` after the results appear. It starts at full speed,
// so the flight carries straight on from the jump.
export function lapProgress(ms, stage) {
  if (prefersStill()) return 1;
  const flown = launchShare(stage);
  return flown + (1 - flown) * (1 - (1 - clamp01(ms / LAP_MS)) ** 2.3);
}
