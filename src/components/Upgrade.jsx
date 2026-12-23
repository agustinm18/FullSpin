import { useEffect, useState } from "react";
import { TIER_COLORS } from "../data/colors.js";
import titleCase from "./titleCase.js";
import { MAX_JETPACK, TIER_NAMES, TIER_POINTS } from "../lib/scoring.js";
import { stageColor } from "../scene/astronaut.js";
import { prefersStill, upgradeAt } from "../scene/timing.js";

const capitalize = (s) => s[0].toUpperCase() + s.slice(1);
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

// The words under the jetpack animation. The rarity isn't given away until it's reached.
export default function Upgrade({ game }) {
  const { upgrade, answers } = game;
  const answer = answers.findLast(Boolean);
  const gained = upgrade.to - upgrade.from;
  const [shown, setShown] = useState(
    prefersStill()
      ? { rarity: upgrade.tier + 1, stage: upgrade.to, final: true }
      : { rarity: 0, stage: upgrade.from, final: false }
  );

  useEffect(() => {
    if (prefersStill()) return;
    const began = performance.now();
    const id = setInterval(() => {
      const { part, rarity, level } = upgradeAt(upgrade, performance.now() - began);
      const final = part === "admire" || part === "land";
      setShown((s) =>
        s.stage === level && s.final === final ? s : { rarity, stage: level, final }
      );
    }, 40);
    return () => clearInterval(id);
  }, [upgrade]);

  const { rarity, stage, final } = shown;

  return (
    <div className="upgrade" style={{ "--c": TIER_COLORS[Math.max(0, rarity - 1)] }}>
      <p className="answer">“{titleCase(answer.value)}”</p>
      <p className="tier-name" key={rarity}>
        {rarity ? capitalize(TIER_NAMES[rarity - 1]) : "How rare is it?"}
      </p>
      <ol className="ladder" aria-hidden="true">
        {Array.from({ length: MAX_JETPACK }, (_, i) => (
          <li
            key={i}
            className={i >= stage ? "" : i >= upgrade.from ? "lit new" : "lit"}
            style={{ "--c": stageColor(i + 1) }}
          />
        ))}
      </ol>
      <p>{stage ? `Jetpack stage ${stage} of ${MAX_JETPACK}` : "No jetpack yet"}</p>
      <p className="gain" role="status">
        {final && `+${plural(gained, "stage")}, +${TIER_POINTS[answer.tier]} points`}
      </p>
    </div>
  );
}
