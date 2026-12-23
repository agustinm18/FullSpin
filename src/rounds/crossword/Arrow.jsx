// Small pixel arrows for the four directions a word can run.
const PIXELS = {
  across: ["..#..", "...#.", "#####", "...#.", "..#.."],
  diagonal: ["#....", ".#..#", "..#.#", "...##", ".####"],
};
// Down and rising are the other two, turned a quarter.
const TURNED = { down: ["across", 90], rising: ["diagonal", -90] };

export default function Arrow({ dir, className = "" }) {
  const [shape, turn] = TURNED[dir] ?? [dir, 0];
  return (
    <svg className={`cw-arrow ${className}`} viewBox="0 0 5 5" shapeRendering="crispEdges" aria-hidden="true">
      <g transform={`rotate(${turn} 2.5 2.5)`}>
        {PIXELS[shape].flatMap((line, y) =>
          [...line].map((p, x) => p === "#" && <rect key={`${x}${y}`} x={x} y={y} width="1" height="1" />)
        )}
      </g>
    </svg>
  );
}
