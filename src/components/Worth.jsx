import { TIER_COLORS } from "../data/colors.js";
import { TIER_NAMES, TIER_POINTS } from "../lib/scoring.js";

// What each kind of answer is worth
export default function Worth() {
  return (
    <ul className="worth" aria-label="Points for each kind of answer">
      {TIER_NAMES.map((name, tier) => (
        <li key={name} style={{ "--c": TIER_COLORS[tier] }}>
          {name} <b>{TIER_POINTS[tier]}</b>
        </li>
      ))}
    </ul>
  );
}
