export const WIDTH = 360;
export const HEIGHT = 260;
export const RADIUS = 6;
const MIN_DOTS = 25;
const MAX_DOTS = 80;
const SPACING = 15; // centre to centre, so dots never overlap

export function makeDots(random) {
  const count = MIN_DOTS + Math.floor(random() * (MAX_DOTS - MIN_DOTS + 1));
  const dots = [];
  while (dots.length < count) {
    const x = 10 + random() * (WIDTH - 20);
    const y = 10 + random() * (HEIGHT - 20);
    if (dots.every((d) => Math.hypot(x - d.x, y - d.y) > SPACING)) dots.push({ x, y });
  }
  return dots;
}
